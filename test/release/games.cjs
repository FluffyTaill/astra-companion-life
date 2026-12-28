const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{EventEmitter}=require('node:events'),{PassThrough}=require('node:stream');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'cl-games-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});
const character=id=>fs.writeFileSync(path.join(pack,'companion.toml'),`[pet]\ncharacter="${id}"\n`);
character('test-avatar');const now=Date.now();
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,deathMode:'off',character:'cheerful',quiet:{on:false},feats:{media:false}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:now,coins:20,bond:76,energy:65,boredom:60,social:75,joy:65,life:'alive'}));
const G=require('../../dist/games.js'),{internals:i,app}=require('../../dist/index.js');
i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const events=[],ctx={activeTriggers:[],fireTrigger:async(...x)=>events.push(x),setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const H=app.definition.ui.onCall,call=(m,p={})=>H[m](p,ctx),ck=(x,msg)=>{assert(x,msg);console.log('PASS',msg)};
const t=Date.now(),zero=()=>0;
(async()=>{
try{
 let r=G.create('pattern',t,zero), p=G.view(r,t);
 ck(p.preview.length===3&&p.level===3,'pattern shows only current sequence');
 ck(G.move(r,{id:r.id,action:'move',rev:0,index:0},t+100).note==='early','early answer rejected');
 p=G.move(r,{id:r.id,action:'move',rev:0,index:0},r.revealUntil);
 ck(p.step===1&&p.preview.length===0,'valid input progresses without showing the remaining answer');
 ck(G.move(r,{id:r.id,action:'move',rev:0,index:0},r.revealUntil+1).note==='stale','duplicate revision rejected');
 p=G.move(r,{id:r.id,action:'move',rev:r.rev,index:1},r.revealUntil+2);
 ck(p.outcome==='miss','wrong answer ends pattern');
 r=G.create('pairs',t,zero);ck(G.view(r,t).cards.every(c=>c.face===null),'pairs deck initially hidden');
 let a=r.deck.findIndex(v=>v!==r.deck[0]);p=G.move(r,{id:r.id,action:'move',rev:0,index:0},t);
 ck(p.cards[0].face===r.deck[0]&&p.attempts===0,'only first card revealed');
 p=G.move(r,{id:r.id,action:'move',rev:1,index:a},t+1);ck(p.attempts===1&&p.lockMs>0,'mismatched cards temporarily visible');
 ck(!G.move(r,{id:r.id,action:'move',rev:2,index:3},t+2).ok,'no clicks while mismatch is shown');
 ck(G.view(r,t+2000).cards.every(c=>c.face===null),'mismatched cards flip back');
 let rt=await i.tableGame(ctx,{action:'start',kind:'pattern'},t,zero);ck(rt.ok,'real backend starts memory game');
 ck((await call('mini',{kind:'dice'})).note==='busy','new game blocks competing minigame');
 ck((await call('tableGame',{action:'start',kind:'pairs'})).note==='busy','new game blocks duplicate start');
 let clock=t+4000;
 for(let level=3;level<=6;level++){
   for(let j=0;j<level;j++)rt=await i.tableGame(ctx,{action:'move',id:rt.id,index:0,rev:rt.rev},clock++);
   clock+=6000;
 }
 ck(rt.outcome==='win'&&rt.coins===2&&i.soul.coins===22,'memory game awards exactly two coins');
 ck(!(await i.tableGame(ctx,{action:'move',id:rt.id,index:0,rev:rt.rev},clock)).ok&&i.soul.coins===22,'no replay reward');
 rt=await i.tableGame(ctx,{action:'start',kind:'pairs'},t,zero);
 const deck=i.soul.tableRound.deck.slice();clock=t+1;
 for(let j=0;j<4;j++)for(const k of deck.map((x,i)=>x===j?i:-1).filter(x=>x!==-1)){
  rt=await i.tableGame(ctx,{action:'move',id:rt.id,index:k,rev:rt.rev},clock++);
 }
 ck(rt.outcome==='win'&&rt.coins===2&&i.soul.coins===24,'real pairs game wins and rewards');
 rt=await i.tableGame(ctx,{action:'start',kind:'catch-board'},t,zero);
 ck((await i.tableGame(ctx,{action:'move',id:rt.id,index:0,rev:0},t+100)).note==='early','fallback heart cannot be caught before appearance');
 rt=await i.tableGame(ctx,{action:'state',id:rt.id},t+800);
 ck(rt.spot===0,'fallback heart is visible at authoritative position');
 rt=await i.tableGame(ctx,{action:'move',id:rt.id,index:0,rev:0},t+900);
 ck(rt.outcome==='win'&&rt.coins===1&&i.soul.coins===25,'fallback catches real heart, shared single coin reward');
 rt=await call('tableGame',{action:'start',kind:'pairs'});let before=i.soul.coins;
 ck((await call('tableGame',{action:'cancel',id:rt.id})).outcome==='cancelled'&&i.soul.coins===before,'cancel leaves coins unchanged');
 rt=await call('tableGame',{action:'start',kind:'pairs'});character('other-avatar');i.switchSoul();
 ck(!(await call('tableGame',{action:'move',id:rt.id,rev:0,index:0})).ok,'stale board cannot award switched avatar');
 character('test-avatar');i.switchSoul();
 i.soul.wishAt=0;i.soul.wish=null;
 const st=i.loadDb().soul;
 ck(i.relationshipInvite(i.soul,st,{now:t,day:new Date(t).toISOString().slice(0,10),mood:'happy',allowed:true},zero),'relationship invites without launching game');
 const invite=(await call('soulNow')).gameInvitation;
 ck(invite.kind==='pattern'&&(await call('widgetState')).gameInvitation.kind==='pattern','specific invitation exposed on plugin and widget');
 ck((await call('declineGame',{kind:invite.kind,until:invite.until})).ok&&!(await call('soulNow')).gameInvitation,'decline cleans up and no forced game');
 ck(!i.canInviteGame({...st,dndUntil:t+3600000},t)&&!i.canInviteGame({...st,play:false},t)&&!i.canInviteGame({...st,directorMode:'quiet'},t),'quiet/DND/games off prohibit invitations');
 // Exact native catch protocol: fake child, not actual Windows overlay.
 const child=new EventEmitter();child.stdout=new PassThrough();child.stdin=new PassThrough();child.unref=()=>{};child.kill=()=>{};
 let encoding;
 ck(i.desktopHideStart(ctx,(file,args)=>{encoding=args.at(-1);return child;},'catch').ok,'native heart does not require a matching avatar animation');
 ck(encoding.length<30000&&Buffer.from(encoding,'base64').toString('utf16le').includes("'catch'"),'native command fits Windows command-line size');
 child.stdout.write('ready\nprogress:1\nwin\n');
 ck(i.soul.gameResult.kind==='catch'&&i.soul.gameResult.outcome==='win'&&i.soul.coins===before+1,'native heart scores from verified click');
 ck(!events.some(x=>x[0]==='anim_play'),'heart never imposes hand pose');
 child.emit('close');
 ck(i.soul.coins===before+1,'native process closure cannot duplicate payout');
 console.log('Game tests complete');
}finally{fs.rmSync(root,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
