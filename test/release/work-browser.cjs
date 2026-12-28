const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const plugin=path.resolve(process.argv[2]||'.'),root=fs.mkdtempSync(path.join(os.tmpdir(),'game-browser-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="test-avatar"\n');
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'violet'},deathMode:'off',character:'cheerful',quiet:{on:false},feats:{media:false}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:Date.now(),coins:83,bond:76,energy:65,boredom:65,social:75,joy:65,life:'alive'}));
fs.mkdirSync(path.join(pack,'characters','test-avatar'),{recursive:true});
fs.writeFileSync(path.join(pack,'characters','test-avatar','character.toml'),'[character]\nanimpack="base"\naddons=["anim-studio"]\n');
for(const [id,names] of [['base',['idle','as_read','as_smile']],['anim-studio',['as_addon']]]){
 const d=path.join(pack,'animpacks',id);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'animpack.toml'),names.map(n=>`[states.${n}]\nclip="${n}"\n`).join(''));
}
const {internals:i,app}=require(path.join(plugin,'dist/index.js'));i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const H=app.definition.ui.onCall,ctx={activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
let failDiag=false;const call=(m,p={})=>{if(failDiag&&m==="animationDiagnostic")throw Error("diagnostics unavailable");return H[m](p,ctx)};
(async()=>{
 const ch=(await import('@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await ch.executablePath(),headless:true,args:ch.args});
 try{
 const page=await browser.newPage({viewport:{width:1050,height:720}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.exposeFunction('backendCall',call);await page.exposeFunction('openTestSurface',x=>{console.log('Opened surface',x);return true;});
 await page.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.hostname==='astra-plugin.localhost')return route.fulfill({contentType:'application/javascript',body:'window.astra={callBackend:(m,p)=>window.backendCall(m,p),widget:{getContext:async()=>({}),onContextChange:()=>()=>{},openSurface:async(name)=>window.openTestSurface(name)}};'});
  if(u.hostname==='astra-test.local'){
   const f=path.join(plugin,'ui',u.pathname.slice(1));if(!f.startsWith(path.join(plugin,'ui')+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});
   return route.fulfill({contentType:({'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});
  }
  return route.abort();
 });
 await page.addInitScript(()=>localStorage.setItem('cl-lang','ru'));

 const workFile=path.join(process.env.APPDATA,'astra','anim_studio_work.json');
 const log=path.join(config,'logs','daemon.log');
 fs.mkdirSync(path.dirname(log),{recursive:true});
 const event=s=>fs.appendFileSync(log,`${new Date().toISOString()} ${s}\n`);
 fs.copyFileSync(path.join(__dirname,'fixtures','anim-studio-work.toml'),path.join(pack,'animpacks','base','animpack.toml'));
 event('[anim] change : idle -> idle');
 const marker=()=>fs.writeFileSync(workFile,JSON.stringify({version:1,character:'test-avatar',active:true,kind:'files',state:'as_work_files',phase:'requested',expiresAt:Date.now()+40000}));

 await page.goto('http://astra-test.local/index.html');
 await page.locator('#tile-moves').waitFor();await page.locator('#tile-moves').click();
 await page.locator('#paste-read').waitFor();
 assert.equal(await page.locator('#pastime-state-options option[value="as_reading"]').count(),1,'generated Anim Studio reading state is searchable');
 marker();await page.evaluate(()=>refreshAnimationDiagnostic());
 await page.getByText('Задача активна;', {exact:false}).waitFor();
 assert.equal(await page.getByText('Рабочая анимация подтверждена',{exact:false}).count(),0);
 event('[anim] action_start : idle -> as_work_files');await page.evaluate(()=>refreshAnimationDiagnostic());
 await page.getByText('Рабочая анимация подтверждена журналом Astra · файлы',{exact:false}).waitFor();
 event('[anim] change : as_work_files -> as_work_code');await page.evaluate(()=>refreshAnimationDiagnostic());
 await page.getByText('Рабочая анимация подтверждена журналом Astra · код',{exact:false}).waitFor();
 console.log('PASS actual diagnostics show pending versus confirmed files/code state');
 await page.evaluate(async()=>{await refresh();openWindow('play')});
 await page.locator('#catch-start').waitFor();
 assert(await page.locator('#catch-start').isDisabled());
 assert(await page.locator('#pairs-start').isDisabled());
 await page.getByText('Astra начала работу.',{exact:false}).waitFor();
 event('[anim] action_end : as_work_code -> idle');fs.rmSync(workFile,{force:true});
 await page.evaluate(()=>refresh());
 await page.waitForFunction(()=>!document.getElementById('pairs-start').disabled);
 console.log('PASS actual game buttons pause during work and resume on observed end');
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS no browser errors');
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
