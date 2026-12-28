const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'companion-bindings-'));process.env.APPDATA=tmp;process.env.USERPROFILE=tmp;
const cfg=path.join(tmp,'astra','astra','config');
function write(rel,value){const f=path.join(cfg,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,value);}
const character=c=>write('companion/pack/companion.toml',`[pet]\ncharacter = "${c}"\n`);
const manifest=(model,base,addons='["anim-studio-test"]')=>write(`companion/pack/characters/${model}/character.toml`,`[character]\nanimpack = "${base}"\naddons = ${addons}\n`);
const states=(pack,keys)=>write(`companion/pack/animpacks/${pack}/animpack.toml`,keys.map(x=>`[states.${x}]\nclip = "${x}"\nloop = false\n`).join(''));
character('first');manifest('first','base-a');manifest('second','base-b','[]');states('base-a',['idle','as_read','as_dance_custom']);states('base-b',['idle','as_other']);states('anim-studio-test',['as_only_addon','as_read']);
const {app,internals:i}=require('../../dist/index.js');i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();const ctx={activeTriggers:[],fireTrigger:async()=>{}};
const H=app.definition.ui.onCall,call=(m,p={})=>H[m](p,ctx);let n=0;
const ck=(x,msg)=>{assert(x,msg);console.log('PASS',msg);n++};
const rule={id:'test-rule',texts:['Хорошо!'],event:'pat'};
(async()=>{
 try{
 const d=await call('animationDiagnostic');
 ck(d.character==='first'&&d.states.find(x=>x.state==='as_read').testable,'active base state discovered even when duplicated in add-on');
 ck(d.states.find(x=>x.state==='as_only_addon').note==='addon-only'&&!d.states.find(x=>x.state==='as_only_addon').testable,'addon-only state not offered as runnable');
 ck(!d.states.find(x=>x.state==='idle').testable,'system state excluded');
 let r=await call('bindPastime',{character:'first',id:'read',state:'\t as_read\n'});
 ck(r.ok&&r.state==='as_read','paste trims surrounding whitespace');
 ck((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound==='as_read','actual activity binding saved');
 for(const [state,note] of [['as_ghost','unknown'],['as_only_addon','addon-only'],['as_read;echo x','format'],['idle','system'],['x'.repeat(121),'format'],[42,'format']]){
  r=await call('bindPastime',{character:'first',id:'read',state});ck(!r.ok&&r.note===note,'reject '+note);
 }
 ck((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound==='as_read','invalid paste preserves previous binding');
 let saved=await call('saveRule',{rule,animation:{character:'first',state:' as_read '}});
 ck(saved.animations[0].state==='as_read','reaction paste validated and saved');
 await assert.rejects(()=>call('saveRule',{rule,animation:{character:'first',state:'as_only_addon'}}),/addon-only/);n++;
 await assert.rejects(()=>call('saveRule',{rule,animation:{character:'first',state:'as_read;evil'}}),/format/);n++;
 ck(i.loadDb().soul.rules[0].animations[0].state==='as_read','invalid reaction does not replace existing mapping');
 character('second');i.switchSoul();
 ck((await call('bindPastime',{character:'first',id:'read',state:'as_read'})).note==='stale','late activity save rejected on character switch');
 await assert.rejects(()=>call('saveRule',{rule,animation:{character:'first',state:'as_read'}}),/stale/);n++;
 ck((await call('bindPastime',{character:'second',id:'read',state:'as_other'})).ok,'other model can have independent assignment');
 saved=await call('saveRule',{rule,animation:{character:'second',state:'as_other'}});
 ck(saved.animations.length===2,'reaction binding preserves other models');
 character('first');i.switchSoul();
 ck((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound==='as_read','return to model restores its previous assignment');
 // Update source pack after a stale list: backend re-reads the actual TOML instead of trusting UI suggestions.
 states('base-a',['idle','as_read','as_only_addon']);
 ck((await call('bindPastime',{character:'first',id:'read',state:'as_only_addon'})).ok,'newly applied base state accepted without a stale-list refresh');
 fs.unlinkSync(path.join(cfg,'companion/pack/animpacks/base-a/animpack.toml'));
 ck((await call('bindPastime',{character:'first',id:'read',state:'as_missing'})).note==='unreadable','unknown state on unavailable metadata has actionable distinct error');
 ck((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound==='as_only_addon','saved legacy binding retained while pack is unavailable');
 ck((await call('bindPastime',{character:'first',id:'read',state:''})).ok,'explicit Auto clears binding even if pack unreadable');
 saved=await call('saveRule',{rule:{...rule,texts:['Новая фраза']}});
 ck(saved.animations.length===2,'editing text without metadata preserves both animation assignments');
 saved=await call('saveRule',{rule,animation:{character:'first',state:''}});
 ck(saved.animations.length===1&&saved.animations[0].character==='second','phrase-only clear removes current model only');
 console.log(n+' binding tests passed');
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
