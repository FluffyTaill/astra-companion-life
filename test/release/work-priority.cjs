const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{PassThrough}=require('node:stream'),{EventEmitter}=require('node:events');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'cl-studio-work-'));process.env.APPDATA=tmp;process.env.USERPROFILE=tmp;process.env.COMPANION_LIFE_DOCS=path.join(tmp,'docs');
const cfg=path.join(tmp,'astra','astra','config'),root=path.join(tmp,'astra'),file=path.join(root,'anim_studio_work.json');
function write(rel,value){const f=path.join(cfg,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,value);}
function character(c){write('companion/pack/companion.toml',`[pet]\ncharacter = "${c}"\n`)}
character('first');write('companion/pack/characters/first/character.toml','[character]\nanimpack="base"\naddons=["anim-studio"]\n');
// This fixture is the real TOML produced by the Anim Studio 1.6.0 work generator.
// It contains Reading papers' own-pack state and actual file/code panel effects.
const fixturePath=process.argv[2]||path.join(__dirname,'fixtures','anim-studio-work.toml');
const fixture=fs.readFileSync(fixturePath,'utf8'),motion='as_reading';
assert(/^\[states\.as_reading\]/m.test(fixture)&&/\[states\.as_work_files\]\s*clip = "asb_reading"/.test(fixture)&&/\[states\.as_work_code\]\s*clip = "typing_clip"/.test(fixture));
write('companion/pack/animpacks/base/animpack.toml',fixture);
write('companion/pack/animpacks/anim-studio/animpack.toml','[states.as_only_addon]\nclip="as_only_addon"\n');
write('companion/pack/characters/second/character.toml','animpack="base"');
write('companion-life/settings.json',JSON.stringify({on:true,lang:'ru',play:true,talk:true,sharedSoul:true,deathMode:'off',quiet:{on:false},character:'cheerful',feats:{media:false}}));
const log=path.join(cfg,'logs','daemon.log');fs.mkdirSync(path.dirname(log),{recursive:true});
let time=Date.now(),realNow=Date.now;Date.now=()=>time;
function step(ms=1000){time+=ms}
function event(s){fs.appendFileSync(log,`${new Date(time).toISOString()} ${s}\n`)}
function state(name,trigger='change',from='idle'){event(`[anim] ${trigger} : ${from} -> ${name}`)}
function marker(patch={}){fs.writeFileSync(file,JSON.stringify({version:1,character:'first',active:true,kind:'files',state:'as_work_files',phase:'requested',expiresAt:time+40000,...patch}));}
const clear=()=>fs.rmSync(file,{force:true});state('idle');
const {internals:i,app}=require('../../dist/index.js');i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();i.soul.at=time;i.soul.energy=80;i.soul.life='alive';
const ctx={activeTriggers:['anim_play','anim_say','anim_say_soft','anim_say_bright'],fireTrigger:async(t,p)=>{sent.push([t,p]);if(t==='anim_play')state(p.state);},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const H=app.definition.ui.onCall,sent=[],call=(m,p={})=>H[m](p,ctx),auto=()=>i.directorContext(ctx);
let n=0;const ck=(x,msg)=>{assert(x,msg);n++;console.log('PASS',msg)};
(async()=>{
 try{
 let d=await call('animationDiagnostic');
 ck(d.states.find(x=>x.state===motion)?.testable,'applied animation in actual base pack is commandable');
 ck(d.states.find(x=>x.state==='as_work_files')?.note==='system'&&!d.states.find(x=>x.state==='as_work_code').testable,'work states are protected system states, not activity bindings');
 ck((await call('bindPastime',{character:'first',id:'read',state:motion})).ok,'Companion binding accepts same active pack as Anim Studio');
 ck(await i.directorMotion(auto(),motion),'normal imported motion plays through Companion trigger while idle');
 await i.directorMaintain(ctx);
 const before=sent.length;
 step();event('[interaction] action_start : none -> keyboard');
 ck(i.directorView().status==='astra-work'&&!i.directorView().work.state,'native work action protects before any body transition');
 ck(!(await i.directorMotion(auto(),motion)),'no automatic animation starts during pending work');
 ck(!(await i.directorVoice(auto(),'anim_say','interrupt')),'no unsolicited voice over work');
 ck((await call('testAnimation',{character:'first',state:motion})).note==='work','manual preview does not seize working model');
 await i.directorMaintain(ctx);
 ck(sent.length===before&&!i.behaviorDirector.motion,'own motion relinquished without idle/other cue');
 step();state('as_work_files','action_start',motion);
 ck(i.directorView().work.state==='as_work_files'&&i.directorView().work.phase==='confirmed','file work state actually observed');
 ck((await call('widgetState')).doing.includes('файлы'),'desktop widget displays observed file animation');
 step();state('as_work_code','change','as_work_files');
 ck(i.directorView().work.state==='as_work_code'&&(await call('widgetState')).doing.includes('код'),'code work state observed and displayed');
 const starts=[['tableGame',{action:'start',kind:'pairs'}],['hideStart',{}],['mini',{kind:'dice'}],['playGame',{kind:'catch'}],['desktopHideStart',{}]];
 for(const [m,p] of starts){const r=await call(m,p);ck(!r.ok&&r.note==='work',m+' blocks start during work');}
 await i.directorMaintain(ctx);ck(sent.length===before,'no idle or animation dispatched over native code state');
 step();event('[interaction] action_end : keyboard -> none');state('idle','action_end','as_work_code');
 ck(!i.astraWorkActive(),'action_end plus idle clears protection');
 step(66000);ck(await i.directorMotion(auto(),motion),'normal activity resumes after work without forced reset');
 step();state('idle');await i.directorMaintain(ctx);
 let round=await call('tableGame',{action:'start',kind:'pairs'});
 ck(round.ok,'game begins normally outside work');
 const balance=i.soul.coins;marker();
 ck(i.astraWorkStatus().source==='anim-studio'&&!i.astraWorkStatus().state,'verified marker protects requested (not observed) work');
 const rr=await call('tableGame',{action:'move',id:round.id,rev:round.rev,index:0});
 ck(rr.ok&&rr.outcome==='cancelled'&&rr.note==='work'&&i.soul.coins===balance,'in-progress board cancels without reward or penalty');
 ck(!i.canInviteGame(i.loadDb().soul,time),'game invitations suppressed by work marker');
 clear();
 ck(!i.astraWorkActive(),'deleted marker immediately releases absent native work');
 marker({character:'second'});ck(!i.astraWorkActive(),'other model marker ignored');
 marker({expiresAt:time-1});ck(!i.astraWorkActive(),'expired marker ignored');
 marker({expiresAt:time+300000});ck(!i.astraWorkActive(),'unbounded marker ignored');
 marker({state:'as_reading;anything'});ck(!i.astraWorkActive(),'invalid marker state ignored');
 marker({state:['as_work_files']});ck(!i.astraWorkActive(),'non-string marker state ignored');
 clear();
 // Native Catch runs outside work, then receives a work request just before its click.
 let child=new EventEmitter();child.stdout=new PassThrough();child.stdin=new PassThrough();child.unref=()=>{};child.kill=()=>{};
 ck(i.desktopHideStart(ctx,()=>child,'catch').ok,'desktop heart starts outside work');
 child.stdout.write('ready\n');marker();
 child.stdout.write('progress:1\nwin\n');child.emit('close');
 ck(i.soul.gameResult.outcome==='cancelled'&&i.soul.gameResult.note==='work'&&i.soul.coins===balance,'native game yields to new work, no click race payout');
 clear();
 step();event('[anim] action_start : idle -> as_work_files');
 ck(i.astraWorkActive(),'native detection works without marker');
 fs.appendFileSync(log,'unrelated output\n'.repeat(22000));
 ck(i.astraWorkStatus().state==='as_work_files','large noisy log retains recent working state after transition scrolls out');
 step();state('idle','action_end','as_work_files');ck(!i.astraWorkActive(),'actual end after noisy log releases protection');
 marker({phase:'confirmed',state:'as_work_code'});ck(i.astraWorkStatus().active&&!i.astraWorkStatus().state,'marker confirmation alone never claims visually observed state');clear();
 console.log(n+' work priority and integration tests passed; fixture generated by Anim Studio');
 }finally{Date.now=realNow;fs.rmSync(tmp,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
