// Exercise the actual UI and board handlers with an injected capability contract.
// Native platform detection is tested separately by the backend Linux port.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const plugin=path.resolve(process.argv[2]||'.'),root=fs.mkdtempSync(path.join(os.tmpdir(),'cl-platform-ui-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="test-avatar"\n');
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'violet'},deathMode:'off',character:'cheerful',quiet:{on:false},eyes:true,album:true,calls:true,feats:{media:true}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:Date.now(),coins:83,bond:76,energy:65,boredom:65,social:75,joy:65,life:'alive'}));
const {internals:i,app}=require(path.join(plugin,'dist/index.js'));i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const H=app.definition.ui.onCall,ctx={activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const keys=['desktopOverlay','screenshots','clipboard','desktopOpen','media','foreground','idle','mic','volume','battery','windows','engine','packWrite','shutdown','notifications','wallpaper','screenOff','pointer','presence'];
let caps={platform:'linux',session:'wayland',integrity:true,...Object.fromEntries(keys.map(k=>[k,false]))};
const calls=[];
async function call(m,p={}){calls.push([m,p]);if(!H[m])throw Error(m);const result=await H[m](p,ctx);return ['getState','widgetState','soulNow'].includes(m)?{...result,platformCapabilities:caps}:result;}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  const page=await browser.newPage({viewport:{width:1050,height:720}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('backendCall',call);
  await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.hostname==='astra-plugin.localhost')return route.fulfill({contentType:'application/javascript',body:'window.astra={callBackend:(m,p)=>window.backendCall(m,p),widget:{getContext:async()=>({}),onContextChange:()=>()=>{},openSurface:async()=>true}};'});if(u.hostname==='astra-test.local'){const f=path.join(plugin,'ui',u.pathname.slice(1));if(!f.startsWith(path.join(plugin,'ui')+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});return route.fulfill({contentType:({'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});}return route.abort();});
  await page.addInitScript(()=>localStorage.setItem('cl-lang','ru'));await page.goto('http://astra-test.local/index.html');await page.locator('.plug').waitFor();
  const ids=await page.evaluate(()=>Object.values(SECTIONS).flatMap(x=>Object.keys(x)));
  for(const id of ids){await page.evaluate(k=>openWindow(k),id);await page.locator('.win-body').waitFor();assert((await page.locator('.win-body').innerText()).trim().length,id);await page.evaluate(()=>closeWindow());}
  console.log('PASS Linux main UI smoke',ids.length,'sections');
  await page.evaluate(()=>openWindow('setup'));assert((await page.locator('.win-body').innerText()).includes('Linux · wayland'));const create=page.locator('[onclick="createCommands()"]');if(await create.count())assert(await create.isDisabled());
  await page.evaluate(()=>openWindow('eyes'));assert(await page.locator('.win-body [role=switch][aria-disabled=true]').count());assert.equal(await page.locator('[onclick="lookNow()"]').count(),0);assert((await page.locator('.win-body').innerText()).includes('Автоматические снимки экрана'));
  await page.evaluate(()=>openWindow('album'));assert(await page.locator('.win-body [role=switch][aria-disabled=true]').count());assert(await page.locator('[onclick="call(\'openAlbum\')"]').isDisabled());
  await page.evaluate(()=>openWindow('deeds'));assert(await page.locator('[onclick="errand(\'pause\')"]').isDisabled());assert(await page.locator('[onclick*="errand(\'shutdown\'"]').isDisabled());assert(!(await page.locator('[onclick*="errand(\'timer\'"]').isDisabled()));assert((await page.locator('.win-body').innerText()).includes('/home/'));
  await page.evaluate(()=>openWindow('remind'));assert((await page.locator('.win-body').innerText()).includes('Системные уведомления недоступны'));assert(!(await page.locator('[onclick="addReminder()"]').isDisabled()));
  const before=await call('getState');assert(before.soul.eyes&&before.soul.album&&before.soul.calls);assert(!calls.some(([m])=>m==='setSoul'),'render never mutates saved settings');console.log('PASS unavailable controls/notes, reminders kept, saved settings preserved');
  await page.evaluate(()=>openWindow('play'));assert((await page.locator('.win-body').innerText()).includes('Игры на рабочем столе недоступны'));
  await page.locator('#hide-start').click();await page.locator('#hide-dialog[open]').waitFor();await page.locator('#hide-dialog .hg-start').click();await page.locator('#hide-dialog .hg-target:not([hidden])').click();await page.getByText('Попалась!',{exact:false}).waitFor();await page.locator('#hide-dialog .hg-close').click();await page.locator('#hide-dialog').waitFor({state:'hidden'});
  const afterHide=i.soul.coins;assert(afterHide>83);
  await page.locator('#catch-start').click();await page.locator('#table-dialog[open] .tg-restart').click();await page.locator('#table-dialog .tg-cell.lit:not(:disabled)').click();await page.getByText('Отлично, получилось!',{exact:false}).waitFor();assert(i.soul.coins>afterHide);await page.locator('#table-dialog .tg-close').click();
  assert(!calls.some(([m,p])=>m==='desktopHideStart'||m==='playGame'&&p.kind==='catch'),'fallback never invokes desktop method');
  console.log('PASS main board hide and catch actual backend handlers, coin reward');
  await page.goto('http://astra-test.local/games-widget.html');await page.getByRole('button',{name:'Прятки на поле',exact:true}).click();await page.locator('.hg-start').click();await page.locator('.hg-target:not([hidden])').click();await page.getByText('Попалась!',{exact:false}).waitFor();await page.locator('.hg-close').click();await page.getByRole('button',{name:'Сердечко на поле',exact:true}).click();await page.locator('.tg-restart').click();await page.locator('.tg-cell.lit:not(:disabled)').click();await page.getByText('Отлично, получилось!',{exact:false}).waitFor();await page.locator('.tg-close').click();
  await page.goto('http://astra-test.local/hide-game.html');await page.locator('.hg-board').waitFor();await page.locator('.hg-start').click();await page.locator('.hg-target:not([hidden])').click();await page.getByText('Попалась!',{exact:false}).waitFor();
  assert(!calls.some(([m,p])=>m==='desktopHideStart'||m==='playGame'&&p.kind==='catch'));console.log('PASS games widget and legacy hide surface use browser board handlers');
  caps={...caps,platform:'win32'};await page.goto('http://astra-test.local/index.html');await page.locator('.plug').waitFor();await page.evaluate(()=>openWindow('play'));assert(await page.locator('#catch-board-start').count());assert(!(await page.locator('.win-body').innerText()).includes('Linux'));await page.evaluate(()=>openWindow('eyes'));assert(await page.locator('[onclick="lookNow()"]').count());assert(!(await page.locator('[onclick="lookNow()"]').isDisabled()));assert.equal(errors.length,0,errors.join('\n'));
  console.log('PASS Windows UI unaffected; no browser errors');
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
