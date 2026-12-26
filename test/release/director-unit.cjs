const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'companion-director-test-'));process.env.APPDATA=tmp;process.env.USERPROFILE=tmp;
const cfg=path.join(tmp,'astra','astra','config'),pack=path.join(cfg,'companion','pack');function write(rel,value){const f=path.join(cfg,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,value);}
function character(c){write('companion/pack/companion.toml',`character = "${c}"\n`)}
for(const c of ['first','second']){write(`companion/pack/characters/${c}/character.toml`,`animpack = "${c}"`);write(`companion/pack/animpacks/${c}/animpack.toml`,'[states.idle]\n[states.wave]\n[states.as_read]\n[states.yawn]\n[states.think]\n[states.drag]\n')}
character('first');const log=path.join(cfg,'logs','daemon.log.test');fs.mkdirSync(path.dirname(log),{recursive:true});let time=Date.now();const origNow=Date.now;Date.now=()=>time;function step(ms){time+=ms};function state(s,at=time){fs.appendFileSync(log,`${new Date(at).toISOString()} [anim] change : idle -> ${s}\n`)};state('idle');
const {app,internals:I}=require('../../dist/index.js');
I.guard.test=true;I.guard.ready=true;const settings={...I.loadDb().soul,on:true,talk:true,quiet:{on:false},weather:false,sky:false,props:false,dndUntil:0,deathMode:'off',sharedSoul:true,persona:I.cleanPersona({},'cheerful'),feats:{}};I.saveSettings(settings);I.soul.at=time;I.soul.firstDay='2026-12-26';I.soul.char='first';
const calls=[];let fail=false,hold=null;
const ctx={language:'ru',activeTriggers:['anim_play','anim_say','anim_say_soft','anim_say_bright'],fireTrigger:async(t,p)=>{calls.push([t,p]);if(fail)throw Error('test failed');if(hold)await hold;if(t==='anim_play')state(p.state);},setVariable:async()=>{}};
const api=app.definition.ui.onCall;const auto=()=>I.directorContext(ctx);
(async()=>{
assert(await I.directorMotion(auto(),'wave'));assert.equal(calls.at(-1)[1].state,'wave');
await I.directorMaintain(ctx);assert.equal(I.directorView().status,'playing');
assert.equal(await I.directorMotion(auto(),'think'),false,'concurrent autonomous motion must not replace the first');
step(13000);await I.directorMaintain(ctx);assert.equal(calls.at(-1)[1].state,'idle');assert.equal(I.directorView().state,'');
assert.equal(await I.directorMotion(auto(),'wave'),false,'avoid repetitive state');
assert.equal(await I.directorMotion(auto(),'unknown'),false);assert.equal(await I.directorMotion(auto(),'drag'),false);
assert(await I.directorMotion(auto(),'think'));await I.directorMaintain(ctx);step(2000);state('as_work');step(13000);const n=calls.length;await I.directorMaintain(ctx);assert.equal(calls.length,n,'foreign motion never reset to idle');
state('idle');step(66000);assert(await I.directorMotion(auto(),'wave'));await I.directorMaintain(ctx);step(1000);state('wave');step(13000);const n2=calls.length;await I.directorMaintain(ctx);assert.equal(calls.length,n2,'external re-entry of same state must not be reset');
state('idle');step(66000);fail=true;assert.equal(await I.directorMotion(auto(),'think'),false);fail=false;assert.equal(I.directorView().state,'');
assert(await I.directorVoice(auto(),'anim_say','one'));assert.equal(await I.directorVoice(auto(),'anim_say','two'),false);step(5000);assert(await I.directorVoice(auto(),'anim_say','three'));
step(5000);I.soul.game={kind:'catch',character:'first'};assert.equal(await I.directorMotion(auto(),'wave'),false);assert.equal(await I.directorVoice(auto(),'anim_say','auto-game interrupted'),false);I.soul.game=null;
const stale=auto();character('second');I.switchSoul();state('idle');assert.equal(await I.directorMotion(stale,'think'),false);assert(await I.directorMotion(auto(),'think'));await I.directorMaintain(ctx);step(13000);await I.directorMaintain(ctx);
await api.setSoul({patch:{directorMode:'quiet'}},ctx);assert.equal((await api.animationDiagnostic({},ctx)).director.mode,'quiet');assert.equal(await I.directorMotion(auto(),'wave'),false);assert(await I.directorMotion(ctx,'wave',{source:'manual'}));
await I.directorMaintain(ctx);step(13000);await I.directorMaintain(ctx);
await api.setSoul({patch:{directorMode:'adaptive'}},ctx);const result=await api.animationDiagnostic({},ctx);assert.equal(result.director.mode,'adaptive');assert.equal(result.character,'second');assert(result.states.some(x=>x.state==='wave'));
// In-flight dispatch is claimed synchronously, manual actions cannot race an asynchronous auto command.
step(66000);let release;hold=new Promise(res=>release=res);const pending=I.directorMotion(auto(),'think');assert.equal(I.behaviorDirector.requesting,true);assert.equal(await I.directorMotion(ctx,'wave'),false);release();hold=null;assert(await pending);await I.directorMaintain(ctx);step(13000);await I.directorMaintain(ctx);
// Real entry point: profile-bound diagnostics preview remains functional, rejects unavailable states.
assert.equal((await api.testAnimation({character:'second',state:'ghost'},ctx)).ok,false);
assert.equal((await api.testAnimation({character:'second',state:'wave'},ctx)).ok,true);
assert.equal((await api.stopAnimationTest({character:'second'},ctx)).ok,true);
// SDK activeTriggers is a Set. Missing/empty listener lists never dispatch in production.
step(66000);state('idle');I.guard.test=false;assert.equal(await I.directorMotion(I.directorContext({...ctx,activeTriggers:undefined}),'wave'),false);assert.equal(await I.directorMotion(I.directorContext({...ctx,activeTriggers:new Set()}),'wave'),false);assert(await I.directorMotion(I.directorContext({...ctx,activeTriggers:new Set(['plugin__companion_life__anim_play'])}),'wave'));I.guard.test=true;await I.directorMaintain(ctx);step(13000);await I.directorMaintain(ctx);
assert.equal((await api.getState({},ctx)).director.mode,'adaptive');
// The two tick calls coalesce rather than mutating the diary/needs twice concurrently.
await api.setSoul({patch:{on:false}},ctx);await Promise.all([I.soulTick(ctx),I.soulTick(ctx)]);assert.equal(I.behaviorDirector.tick,false);
console.log('Director: ownership, external same-state reentry, repeat cooldown, game priority, model switch, unsupported states, failed triggers, speech cooldown, mode, manual diagnostics and serialized tick PASS');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{Date.now=origNow;fs.rmSync(tmp,{recursive:true,force:true})});
