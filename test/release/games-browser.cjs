const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const plugin=path.resolve(process.argv[2]||'.'),root=fs.mkdtempSync(path.join(os.tmpdir(),'game-browser-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="test-avatar"\n');
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'violet'},deathMode:'off',character:'cheerful',quiet:{on:false},feats:{media:false}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:Date.now(),coins:83,bond:76,energy:65,boredom:65,social:75,joy:65,life:'alive'}));
const {internals:i,app}=require(path.join(plugin,'dist/index.js'));i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const H=app.definition.ui.onCall,ctx={activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const call=(m,p={})=>H[m](p,ctx);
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
 i.soul.wish={kind:'play',game:'pairs',until:Date.now()+600000};
 await page.goto('http://astra-test.local/index.html');
 await page.locator('.tg-offer').waitFor();
 assert((await page.locator('.tg-offer').innerText()).includes('Найди пары'));
 await page.locator('.tg-offer .primary').click();await page.locator('#table-dialog[open]').waitFor();
 await page.getByRole('button',{name:'Начать',exact:true}).last().click();
 await page.waitForFunction(()=>document.querySelector('#table-dialog .tg-cell:not(:disabled)'));
 const deck=i.soul.tableRound.deck.slice();
 for(let j=0;j<4;j++)for(const k of deck.map((v,k)=>v===j?k:-1).filter(x=>x>=0))await page.locator(`#table-dialog [data-index="${k}"]`).click();
 await page.getByText('Отлично, получилось!',{exact:false}).waitFor();
 assert.equal(i.soul.coins,85);console.log('PASS actual page invitation and pair game completed through click controls');
 await page.locator('#table-dialog .tg-close').click();await page.locator('#table-dialog').waitFor({state:'hidden'});
 await page.locator('#pattern-start').click();await page.locator('#table-dialog[open]').waitFor();
 await page.locator('#table-dialog .tg-restart').click();
 await page.locator('#table-dialog .tg-cell.lit').first().waitFor();
 await page.waitForFunction(()=>document.querySelector('#table-dialog .tg-cell:not(:disabled)'),{},{timeout:10000});
 const first=i.soul.tableRound.pattern[0];await page.locator(`#table-dialog [data-index="${first}"]`).click();
 await page.waitForFunction(()=>document.querySelector('#table-dialog .tg-progress')?.textContent.includes('1/3'));
 await page.locator('#table-dialog .tg-close').click();await page.waitForFunction(()=>!document.querySelector('#table-dialog').open);
 console.log('PASS actual pattern preview, input and cancel');
 await page.locator('#catch-board-start').click();
 await page.locator('#table-dialog .tg-restart').click();
 await page.locator('#table-dialog .tg-cell.lit:not(:disabled)').click();
 await page.getByText('Отлично, получилось!',{exact:false}).waitFor();
 assert.equal(i.soul.coins,86);console.log('PASS actual heart fallback click and coin');
 await page.locator('#table-dialog .tg-close').click();
 await page.goto('http://astra-test.local/games-widget.html');
 await page.getByRole('button',{name:'Найди пары',exact:true}).click();
 await page.locator('.tg-restart').click();
 await page.locator('.tg-cell:not(:disabled)').first().click();
 await page.locator('.tg-close').click();
 await page.getByRole('button',{name:'Повтори узор',exact:true}).waitFor();
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS desktop game surface, no browser errors');
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
