const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const plugin=path.resolve(process.argv[2]||'final-base');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'companion-browser-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="test-avatar"\n');
const now=Date.now(),day=new Date().toISOString().slice(0,10);
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'violet',accent:'',compact:false},deathMode:'off',character:'shy',quiet:{on:false},feats:{media:false}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:now,coins:83,bond:76,energy:65,boredom:25,social:75,joy:65,life:'alive',finds:[{id:'button',day}],gifts:[{day,text:'Старый подарок'}],things:[{id:'flower',day}],memories:[{day,text:'Старое воспоминание'}]}));
const {internals:i,app}=require(path.join(plugin,'dist','index.js'));i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const handlers=app.definition.ui.onCall;
const mock={activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const call=(name,p={})=>{if(!handlers[name])throw Error('Missing backend method '+name);return handlers[name](p,mock)};
(async()=>{
 const ch=(await import('@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await ch.executablePath(),headless:true,args:ch.args});
 try{
 const page=await browser.newPage({viewport:{width:1250,height:840}});
 const errors=[],badRequests=[],backendNames=[],openedSurfaces=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')badRequests.push(m.text())});
 await page.exposeFunction('backendCall',(name,p)=>{backendNames.push(name);return call(name,p)});await page.exposeFunction('openTestSurface',name=>{openedSurfaces.push(name);return true});
 await page.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.hostname==='astra-plugin.localhost'&&u.pathname==='/bridge/astra-bridge.js')return route.fulfill({contentType:'application/javascript',body:'window.astra={callBackend:(m,p)=>window.backendCall(m,p),widget:{getContext:async()=>({}),onContextChange:()=>()=>{},openSurface:async(name)=>window.openTestSurface(name)}};'});
  if(u.hostname==='astra-test.local'){
   let f=path.join(plugin,'ui',u.pathname.slice(1));if(!f.startsWith(path.join(plugin,'ui')+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});
   const ext=path.extname(f),type=({'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'})[ext]||'application/octet-stream';
   return route.fulfill({contentType:type,body:fs.readFileSync(f)});
  }
  return route.abort();
 });
 await page.addInitScript(()=>localStorage.setItem('cl-lang','ru'));
 await page.goto('http://astra-test.local/index.html');await page.waitForFunction(()=>window.astra&&document.querySelector('.plug')&&st.character==='test-avatar');
 const keys=await page.evaluate(()=>Object.values(SECTIONS).flatMap(x=>Object.keys(x)));
 const failed=[];
 for(const k of keys){
  try{await page.evaluate(k=>openWindow(k),k);await page.locator('.win-body').waitFor({state:'attached',timeout:6000});const text=await page.locator('.win-body').innerText({timeout:6000});assert(text.trim().length>0,'empty window');await page.evaluate(()=>closeWindow());}
  catch(e){failed.push([k,String(e.message).slice(0,200),await page.evaluate(()=>({win,body:document.querySelector(".win-body")?.innerText?.slice(0,100)}))]);try{await page.evaluate(()=>closeWindow())}catch{}}
 }
 console.log('Modal smoke:', keys.length,'sections; failures',JSON.stringify(failed));
 assert.equal(failed.length,0);
 await page.evaluate(()=>openWindow('workshop'));
 await page.locator('.workshop-recipe .workshop-effect').first().waitFor();
 await page.locator('[data-workshop-buy="metal"]').first().click();await page.waitForFunction(()=>st.journey.workshop.coins===78);
 await page.locator('[data-workshop-craft="charm"]').first().click();await page.waitForFunction(()=>st.journey.workshop.coins===75);
 assert(await page.locator('.workshop-recipe').filter({hasText:'Брелок'}).first().innerText().then(x=>x.includes('активен')));
 await page.evaluate(()=>openWindow('bond'));
 await page.locator('.relationship-options .btn').filter({hasText:'Десять минут рядом'}).click();await page.waitForFunction(()=>st.journey.relationship.tradition==='together');
 await page.locator('#relationship-phrase').fill('Наша фраза');
 await page.getByRole('button',{name:'Сохранить',exact:true}).click();await page.waitForFunction(()=>st.journey.relationship.phrase==='Наша фраза');
 assert(await page.locator('.relationship-progress').isVisible());
 console.log('PASS actual browser: workshop crafting, same balance, relationship selection & greeting saved');
 await page.evaluate(()=>openWindow('room'));await page.locator('.win-body').waitFor();
 if(await page.locator('.room-scene').count()){
  await page.locator('[data-room-tab="keepsakes"]').click();
  const item=await page.evaluate(()=>st.room.inventory.find(x=>x.id==='craft:charm'));
  assert(item?.owned);
  await page.locator('[data-room-id="craft:charm"]').click();
  const slot=await page.evaluate((zones)=>st.room.slots.find(x=>zones.includes(x.zone)&&!x.item)?.id||st.room.slots.find(x=>zones.includes(x.zone)).id,item.zones);
  await page.locator('[data-room-slot="'+slot+'"]').click();
  await page.waitForFunction(slot=>st.room.slots.some(x=>x.id===slot&&x.item==='craft:charm'),slot);
  assert(await page.locator('[data-room-slot="'+slot+'"][data-room-item="craft:charm"]').isVisible());
  await page.locator('[data-room-tab="furniture"]').click();
  const offer=await page.evaluate(()=>st.room.inventory.find(x=>x.kind==='furniture'&&!x.owned&&x.cost>0&&x.cost<=st.room.coins));
  assert(offer);await page.locator('[data-room-buy="'+offer.id+'"]').click();
  await page.waitForFunction(({id,cost})=>st.room.inventory.find(x=>x.id===id).owned&&st.room.coins===75-cost,offer);
  assert.equal(await page.evaluate(()=>st.room.coins),await page.evaluate(()=>st.journey.workshop.coins));
  console.log('PASS room in actual page: place crafted gift, buy furniture, shared coin balance');
 }
 await page.locator('.room-scene').first().scrollIntoViewIfNeeded();await page.locator('.room-scene').first().screenshot({path:'release-room-preview.png'});
 
 await call('setSoul',{patch:{appearance:{theme:'light'}}});await page.evaluate(()=>refresh());
 await page.evaluate(()=>openWindow('room'));await page.locator('.room-scene').first().scrollIntoViewIfNeeded();await page.locator('.room-scene').first().screenshot({path:'release-room-light-preview.png'});
 await page.evaluate(()=>openWindow('moves'));
 const mode=page.getByRole('combobox',{name:'Режим режиссёра'});
 if(await mode.count()||await page.evaluate(()=>!!st.director)){
  await mode.waitFor({timeout:8000});await mode.selectOption('quiet');
  await page.waitForFunction(()=>diag?.director?.mode==='quiet');
  assert.equal((await call('getState')).director.mode,'quiet');
  await mode.selectOption('adaptive');await page.waitForFunction(()=>diag?.director?.mode==='adaptive');
  console.log('PASS director controls through actual animation diagnostics page');
 }

 if(handlers.roomState){
  const before=backendNames.length;
  await page.goto('http://astra-test.local/room-widget.html?sample=1');
  await page.locator('.room-scene').waitFor();
  assert.equal(backendNames.length,before,'sample widget must not call backend');
  assert(await page.locator('#room-open-editor').isDisabled());
  await page.goto('http://astra-test.local/room-widget.html');
  await page.locator('.room-scene').waitFor();
  assert(await page.locator('[data-room-item="craft:charm"]').isVisible());
  await page.locator('#room-open-editor').click();await page.waitForFunction(()=>true);
  assert(openedSurfaces.includes('room-edit'));
  await page.goto('http://astra-test.local/room-widget.html?edit=1');
  await page.locator('.room-card').waitFor();
  await page.locator('[data-room-tab="styles"]').click();
  const free=await page.evaluate(()=>st.room.styles.find(x=>x.cost===0&&x.id!==st.room.style));
  assert(free);await page.locator('[data-room-style-id="'+free.id+'"]').click();
  await page.waitForFunction(id=>st.room.style===id,free.id);
  console.log('PASS desktop room widget preview is offline, shows actual saved items, opens surface, editor updates shared room');
 }
 assert.equal(errors.length,0,JSON.stringify(errors));
 console.log('PASS actual page JS: no exceptions; preview screenshots saved');
 if(badRequests.length)console.log('Browser console warnings:',badRequests.slice(0,5));
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
