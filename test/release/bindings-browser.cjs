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

 await page.goto('http://astra-test.local/index.html');
 await page.locator('#tile-moves').waitFor();
 await page.locator('#tile-moves').click();await page.locator('#paste-read').waitFor();
 assert.equal(await page.locator('#pastime-state-options option[value="as_read"]').count(),1);
 assert.equal(await page.locator('#pastime-state-options option[value="as_addon"]').count(),0);
 await page.locator('#paste-read').fill(' as_read ');
 await page.locator('#paste-read').press('Enter');
 await page.waitForFunction(()=>diag?.rows?.find(x=>x.id==='read')?.bound==='as_read');
 assert.equal((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound,'as_read');
 await page.locator('#paste-read').fill('as_addon');await page.locator('#paste-read').press('Enter');
 await page.locator('#toast').filter({hasText:'только в аддоне'}).waitFor();
 assert.equal(await page.locator('#paste-read').inputValue(),'as_addon');
 assert.equal((await call('animationDiagnostic')).rows.find(x=>x.id==='read').bound,'as_read');
 console.log('PASS real activity field supports paste/search, Enter and retains invalid input and previous mapping');
 await page.locator('#paste-read').fill('as_smile');
 await page.locator('#paste-read').locator('..').getByText('Назначить',{exact:true}).click();
 await page.waitForFunction(()=>diag?.rows?.find(x=>x.id==='read')?.bound==='as_smile');
 await page.locator('#paste-read').locator('..').getByText('Авто',{exact:true}).click();
 await page.waitForFunction(()=>diag?.rows?.find(x=>x.id==='read')?.bound==='');
 console.log('PASS explicit Assign and Auto controls');
 await page.evaluate(()=>openWindow('words'));
 await page.getByRole('button',{name:'+ Новая реакция',exact:true}).click();
 await page.locator('#wText').fill('Привет!');
 await page.locator('#reaction-animation:not(:disabled)').waitFor();
 assert.equal(await page.locator('#reaction-state-options option[value="as_read"]').count(),1);
 await page.locator('#reaction-animation').fill('as_read');
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();
 await page.waitForFunction(()=>!draft && st.soul.rules.length===1);
 assert.equal(i.loadDb().soul.rules[0].animations[0].state,'as_read');
 console.log('PASS real reaction paste saved exact model state');
 await page.getByRole('button',{name:'Изменить',exact:true}).click();
 await page.locator('#reaction-animation').fill('as_addon');
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();
 await page.locator('#toast').filter({hasText:'только в аддоне'}).waitFor();
 assert.equal(await page.locator('#reaction-animation').inputValue(),'as_addon');
 assert.equal(i.loadDb().soul.rules[0].animations[0].state,'as_read');
 failDiag=true;
 await page.getByRole('button',{name:'Обновить список',exact:true}).click();
 await page.locator('#reaction-animation:not(:disabled)').waitFor();
 await page.locator('#reaction-animation').fill('as_smile');
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();
 await page.waitForFunction(()=>!draft);
 assert.equal(i.loadDb().soul.rules[0].animations[0].state,'as_smile');
 console.log('PASS failed list fetch still allows verified exact state, addon error preserves old selection');
 await page.getByRole('button',{name:'Изменить',exact:true}).click();
 await page.getByRole('button',{name:'Только фраза',exact:true}).click();
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();
 await page.waitForFunction(()=>!draft);
 assert.equal(i.loadDb().soul.rules[0].animations.length,0);
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('PASS explicit phrase-only clear and no browser errors');
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
