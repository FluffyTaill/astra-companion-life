const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const plugin=path.resolve(process.argv[2]||'.'),root=fs.mkdtempSync(path.join(os.tmpdir(),'game-browser-'));
process.env.APPDATA=path.join(root,'appdata');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
const config=path.join(process.env.APPDATA,'astra','astra','config'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="test-avatar"\n');
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,lang:'ru',talk:false,sharedSoul:false,play:true,appearance:{theme:'astra'},deathMode:'off',character:'cheerful',quiet:{on:false},feats:{media:false}}));
fs.writeFileSync(path.join(data,'soul-test-avatar.json'),JSON.stringify({at:Date.now(),coins:83,bond:76,energy:65,boredom:65,social:75,joy:65,life:'alive'}));
fs.mkdirSync(path.join(pack,'characters','test-avatar'),{recursive:true});
fs.writeFileSync(path.join(pack,'characters','test-avatar','character.toml'),'[character]\nanimpack="base"\naddons=["anim-studio"]\n');
for(const [id,names] of [['base',['idle','as_read','as_smile','as_lively_heart','yawn','think','wave','as_very_long_animation_state_for_desktop_layout_checks']],['anim-studio',['as_addon']]]){
 const d=path.join(pack,'animpacks',id);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'animpack.toml'),names.map(n=>`[states.${n}]\nclip="${n}"\n`).join(''));
}
const {internals:i,app}=require(path.join(plugin,'dist/index.js'));i.guard.test=true;i.resetSoul();i.switchSoul();i.loadSoul();
const H=app.definition.ui.onCall,ctx={activeTriggers:['anim_play','anim_say'],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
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


 const output=path.resolve(process.argv[3]||'../companion-layout-previews');fs.mkdirSync(output,{recursive:true});
 await page.goto('http://astra-test.local/index.html');
 await page.evaluate(()=>document.documentElement.setAttribute("data-theme","dark"));
 await page.locator('#tile-moves').waitFor();
 await page.locator('#tile-moves').click();await page.locator('#paste-read').waitFor();
 const rows=page.locator('.anim-row[data-activity]');
 const check=async(name)=>{
  const dims=await page.evaluate(()=>{
   const rect=e=>e.getBoundingClientRect();
   const body=document.querySelector('#winBody'),win=document.querySelector('.win-animations');
   const rows=[...document.querySelectorAll('.anim-row[data-activity]')].map(e=>{
      const c=e.querySelector('.anim-controls'),children=[...c.children].map(x=>({x:rect(x).x,y:rect(x).y,w:rect(x).width,h:rect(x).height,right:rect(x).right}));
      return {id:e.dataset.activity,controls:children,row:rect(e).width,x:rect(c).x,w:rect(c).width,right:rect(e).right};
   });
   return {rows,bodyClient:body.clientWidth,bodyScroll:body.scrollWidth,bodyHeight:body.clientHeight,scrollHeight:body.scrollHeight,winBottom:rect(win).bottom,viewHeight:innerHeight};
  });
  assert(dims.bodyScroll<=dims.bodyClient+1,'no horizontal overflow '+name);
  assert(dims.scrollHeight>dims.bodyHeight,'vertical scrolling available '+name);
  assert(dims.winBottom<=dims.viewHeight+1,'dialog fits viewport '+name);
  const r0=dims.rows[0];
  for(const r of dims.rows){
    assert(Math.abs(r.x-r0.x)<1.5&&Math.abs(r.w-r0.w)<1.5,'equal control grid geometry for all rows '+r.id);
    for(const c of r.controls)assert(c.right<=r.right+1,'controls contained in row '+r.id);
    if(name==='narrow'){
      assert(r.controls[0].y<r.controls[1].y&&Math.abs(r.controls[1].y-r.controls[3].y)<1,'responsive rows stack input above aligned actions');
    }else{
      assert(r.controls.every(c=>Math.abs(c.y-r.controls[0].y)<1&&Math.abs(c.h-r.controls[0].h)<1),'desktop same baseline and height '+r.id);
    }
  }
  await page.evaluate(()=>{const body=document.querySelector('#winBody'),heading=document.querySelector('.anim-section-heading');body.scrollTop+=heading.getBoundingClientRect().top-body.getBoundingClientRect().top-10});
  await page.evaluate(()=>{const toast=document.getElementById("toast");if(toast)toast.style.display="none";});
  await page.screenshot({path:path.join(output,name+'.png')});
  console.log('PASS '+name+': aligned controls, contained grid, scrollable and viewport-safe');
 };
 await check('dark');
 assert(await rows.filter({has:page.locator('.anim-preview:not(:disabled)')}).count()>0,'real found preview enabled');
 assert(await rows.filter({has:page.locator('.anim-preview:disabled')}).count()>0,'missing preview remains visible disabled');
 await page.locator('#paste-read').fill('as_read');
 await page.locator('#paste-read').press('Enter');
 await page.waitForFunction(()=>diag?.rows?.find(x=>x.id==='read')?.bound==='as_read');
 assert((await page.locator('[data-activity="read"] .anim-bound').innerText()).includes('as_read'),'saved mapping visible');
 const scroll=await page.evaluate(()=>{const e=document.querySelector('#winBody');e.scrollTop=150;return e.scrollTop;});
 await page.evaluate(()=>refreshAnimationDiagnostic());
 assert(Math.abs(await page.evaluate(()=>document.querySelector('#winBody').scrollTop)-scroll)<3,'refresh preserves scroll');
 await page.locator('.anim-guide summary').click();assert(await page.locator('.anim-guide details').evaluate(e=>e.open));
 await page.evaluate(()=>refreshAnimationDiagnostic());assert(await page.locator('.anim-guide details').evaluate(e=>e.open),'expanded guide retained');
 await page.locator('.anim-guide summary').click();
 await page.evaluate(async()=>{await call('setSoul',{patch:{appearance:{theme:'light'}}});await refresh()});
 await check('light');
 await page.setViewportSize({width:390,height:760});
 await page.evaluate(async()=>{await call('setSoul',{patch:{appearance:{theme:'astra'}}});await refresh()});
 await check('narrow');
 // At the bottom of the modal, the final controls remain reachable.
 await page.evaluate(()=>{const e=document.querySelector('#winBody');e.scrollTop=e.scrollHeight;});
 const bottom=await page.evaluate(()=>{const e=document.querySelector('#winBody');return Math.abs(e.scrollHeight-e.clientHeight-e.scrollTop)<2;});
 assert(bottom,'bottom of modal reachable');
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS actual assign and visible mapping, retained help/scroll, reachable bottom, no UI errors');
 }finally{await browser.close();fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
