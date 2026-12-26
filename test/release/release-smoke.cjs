const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const plugin=path.resolve(process.argv[2]||'final-base');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'companion-life-release-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});
function character(id){fs.writeFileSync(path.join(pack,'companion.toml'),`[pet]\ncharacter = "${id}"\n`)}
character('test-avatar');
const now=Date.now(),day=new Date().toISOString().slice(0,10);
const settings={on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'violet',accent:'#aabbcc',compact:false},deathMode:'off',character:'shy',quiet:{on:false},feats:{media:false}};
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify(settings));
const legacy={at:now,coins:83,bond:76,energy:65,boredom:25,social:75,joy:65,life:'alive',finds:[{id:'button',day}],gifts:[{day,text:'Старый подарок'}],things:[{id:'flower',day}],memories:[{day,text:'Старое воспоминание'}]};
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify(legacy));
const {internals:i,app}=require(path.join(plugin,'dist','index.js'));
i.guard.test=true;
const handlers=app.definition.ui.onCall;
const mock={activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const call=(name,p={})=>handlers[name](p,mock);
let count=0;const ck=(x,msg)=>{assert(x,msg);console.log('PASS',msg);count++};
(async()=>{
 try{
 i.resetSoul();i.switchSoul();i.loadSoul();
 let st=await call('getState');
 ck(st.character==='test-avatar','UI state reads actual selected character');
 ck(st.journey.workshop.coins===83&&st.soul.now.bond===76,'legacy save preserves coins and relationship');
 ck(st.journey.workshop.materials.find(x=>x.id==='thread').have===2,'legacy find credited exactly once');
 ck(st.journey.relationship.tradition===''&&st.journey.relationship.count===0,'new relationship state defaults for legacy save');
 ck(st.soul.appearance.theme==='violet'&&st.soul.appearance.accent==='#aabbcc','legacy interface settings retained');
 ck(st.gifts.some(x=>x.text==='Старый подарок')&&st.memories.some(x=>x.text==='Старое воспоминание'),'legacy gifts and memories retained');
 const oldRev=st.journey.workshop.rev;
 let r=await call('workshopAction',{action:'buy',id:'metal',rev:oldRev,character:st.character});ck(r.ok&&r.coins===78,'real bridge buys workshop material with exact price');
 ck((await call('workshopAction',{action:'buy',id:'metal',rev:oldRev,character:st.character})).why==='stale','real bridge rejects stale duplicate purchase');
 st=await call('getState');
 r=await call('workshopAction',{action:'craft',id:'charm',rev:st.journey.workshop.rev,character:st.character});ck(r.ok&&r.coins===75,'real bridge crafts item and charges exactly once');
 st=await call('getState');ck(st.journey.workshop.recipes.find(x=>x.id==='charm').passive,'crafted effect visible through real state');
 r=await call('relationshipSet',{action:'tradition',id:'together',rev:st.journey.relationship.rev,character:st.character});ck(r.ok,'real bridge chooses tradition');
 st=await call('getState');r=await call('relationshipSet',{action:'phrase',text:'Привет!',rev:st.journey.relationship.rev,character:st.character});ck(r.ok,'real bridge saves greeting');
 st=await call('getState');ck(st.journey.relationship.phrase==='Привет!','saved greeting visible');
 if(st.room){
  ck(st.room.character===st.character&&st.room.coins===75,'room uses same real balance and active character');
  const avail=st.room.inventory.find(x=>x.id==='craft:charm');ck(!!avail&&avail.owned,'crafted gift appears in room without repurchase');
  const slot=st.room.slots.find(x=>avail.zones.includes(x.zone)&&!x.item)||st.room.slots.find(x=>avail.zones.includes(x.zone));
  ck(!!slot,'crafted gift has a compatible room slot');
  const rev=st.room.rev;
  r=await call('roomAction',{character:st.character,rev,action:'place',id:avail.id,slot:slot.id});
  ck(r.ok,'real bridge places workshop gift in room');
  st=await call('getState');ck(st.room.slots.some(x=>x.id===slot.id&&x.item===avail.id)&&st.journey.workshop.coins===75,'placed gift does not spend coins or leave workshop ownership');
  ck((await call('roomAction',{character:st.character,rev,action:'remove',id:avail.id,slot:slot.id})).why==='stale','room rejects old revision');
 }
 i.saveSoul();const file=i.soulFile(st.character);let saved=JSON.parse(fs.readFileSync(file,'utf8'));
 ck(saved.coins===75&&saved.workshop.crafted.charm.count===1&&saved.relationship.phrase==='Привет!','real save contains previous and new state');
 i.resetSoul();i.switchSoul();i.loadSoul();st=await call('getState');
 ck(st.journey.workshop.coins===75&&st.journey.workshop.recipes.find(x=>x.id==='charm').latest.count===1&&st.journey.relationship.phrase==='Привет!','real reload preserves gifts and traditions');
 const backup=i.backupNow('release-smoke');ck(fs.existsSync(backup),'real backup produced');
 if(st.room){
  ck(st.room.slots.some(x=>x.item==='craft:charm'),'real reload restores room placement');
  const furniture=st.room.inventory.find(x=>x.kind==='furniture'&&!x.owned&&x.cost>0&&x.cost<=st.room.coins);ck(!!furniture,'at least one purchasable room item');
  const cost=furniture.cost;r=await call('roomAction',{character:st.character,rev:st.room.rev,action:'buyFurniture',id:furniture.id});ck(r.ok,'real bridge purchases furniture');
  let bought=await call('getState');ck(bought.room.coins===75-cost&&bought.journey.workshop.coins===75-cost,'room and workshop share exact balance');
  i.restoreBackup(backup);st=await call('getState');ck(st.room.coins===75&&st.room.slots.some(x=>x.item==='craft:charm'),'real backup restores room layout and balance');
 }

 let oldChar=st.character;
 character('other-avatar');i.switchSoul();let other=await call('getState');
 ck(other.character==='other-avatar'&&other.journey.relationship.phrase!=='Привет!','separate avatar save isolated');
 ck((await call('workshopAction',{action:'buy',id:'metal',rev:st.journey.workshop.rev,character:oldChar})).why==='stale','stale previous avatar request rejected');
 character('test-avatar');i.switchSoul();st=await call('getState');
 ck(st.journey.workshop.coins===75&&st.journey.relationship.phrase==='Привет!','switch back restores own state');
 const begin=i.hideStart(Date.now(),()=>0);ck(begin.ok,'existing hide-game starts in mock environment');
 const hit=i.hideMove({action:'hit',id:begin.id,spot:begin.windows[0].spot},Date.now()+begin.windows[0].from+40);
 ck(hit.ok&&hit.outcome==='win','existing hide-game scores valid hit');
 ck(!i.hideMove({action:'hit',id:begin.id,spot:begin.windows[0].spot},Date.now()+1000).ok,'hide-game reward cannot be repeated');
 i.restoreBackup(backup);st=await call('getState');
 ck(st.journey.workshop.coins===75&&st.journey.relationship.phrase==='Привет!','restoring backup returns verified contents');
 console.log(count+' real bridge/save/backup smoke checks passed');
 }finally{fs.rmSync(root,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
