'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),cp=require('node:child_process');
assert.equal(process.platform,'linux','Linux port must be tested on real Linux');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'companion-linux-'));
process.env.XDG_CONFIG_HOME=path.join(root,'xdg');process.env.COMPANION_LIFE_DOCS=path.join(root,'docs');
process.env.APPDATA=path.join(root,'wrong-windows-root');
delete process.env.DISPLAY;delete process.env.WAYLAND_DISPLAY;delete process.env.XDG_SESSION_TYPE;delete process.env.DBUS_SESSION_BUS_ADDRESS;delete process.env.XDG_RUNTIME_DIR;
process.env.PATH=path.join(root,'no-tools');fs.mkdirSync(process.env.PATH);
const config=path.join(process.env.XDG_CONFIG_HOME,'astra'),data=path.join(config,'companion-life'),pack=path.join(config,'companion','pack');
fs.mkdirSync(data,{recursive:true});fs.mkdirSync(pack,{recursive:true});fs.writeFileSync(path.join(pack,'companion.toml'),'[pet]\ncharacter="linux-test"\n');
fs.writeFileSync(path.join(data,'settings.json'),JSON.stringify({on:true,talk:false,play:true,sharedSoul:false,deathMode:'off',lang:'ru',quiet:{on:false},feats:{media:true}}));
const forbidden=[];
for(const k of ['spawn','spawnSync','execFile','execFileSync']){
 const orig=cp[k];cp[k]=function(file,...args){if(/powershell|reg\.exe|explorer\.exe|shutdown\.exe|cmd\.exe/i.test(String(file))){forbidden.push(file);throw Error('Windows executable invoked on Linux');}return orig.call(this,file,...args)};
}
const {app,internals:i}=require('../../dist/index.js'),platform=require('../../dist/platform.js'),H=app.definition.ui.onCall;
const ctx={language:'ru',activeTriggers:[],fireTrigger:async()=>{},setVariable:async()=>{},log:async()=>{},pushUI:async()=>{}};
const call=(n,p={})=>H[n](p,ctx);
let tests=0;const ck=(v,msg)=>{assert(v,msg);console.log('PASS',msg);tests++};
(async()=>{
 try{
  ck(platform.config===config&&platform.markerRoot===config,'official XDG config isolated from Windows APPDATA');
  ck(platform.capabilities().session==='unknown'&&!platform.capabilities().desktopOverlay&&!platform.capabilities().screenshots&&!platform.capabilities().engine&&!platform.capabilities().idle,'headless Linux capabilities truthful');
  ck((await platform.activitySample()).seen===false,'unknown idle not treated as present');
  await app.definition.onStart(ctx);ck(i.guard.ready&&/^[a-f0-9]{64}$/.test(i.guard.secret),'actual onStart creates private signing key');
  const key=path.join(data,'.integrity','key.json'),secure=path.dirname(key);
  ck((fs.statSync(key).mode&0o777)===0o600&&(fs.statSync(secure).mode&0o777)===0o700,'key mode 0600 and directory 0700');
  ck(!fs.existsSync(process.env.APPDATA),'no Windows directory written');
  i.resetSoul();i.switchSoul();i.loadSoul();
  let s=await call('getState');ck(s.character==='linux-test'&&s.platformCapabilities.platform==='linux'&&s.platformCapabilities.integrity,'actual UI bridge reports Linux & signing');
  ck(!s.platformCapabilities.mic&&!s.platformCapabilities.volume&&!s.platformCapabilities.idle&&!s.platformCapabilities.windows,'no observed system service is falsely advertised');
  ck((await call('widgetState')).platformCapabilities.platform==='linux'&&(await call('soulNow')).platformCapabilities.platform==='linux','all actual widget bridge states report capabilities');
  ck((await i.errand(ctx,'shutdown',1)).ok===false&&(await i.errand(ctx,'wall')).ok===false,'unsupported shutdown and wallpaper rejected');
  ck((await i.errand(ctx,'next')).ok===false,'missing MPRIS command returns failure');
  ck((await call('copyPersona'))===false,'missing clipboard tool rejected gracefully');
  ck((await call('openCards'))===false,'headless desktop open unavailable without Windows binary');
  ck((await call('starter',{on:true})).note==='platform','unsupported pack write is rejected before modifying');
  const begin=i.hideStart(Date.now(),()=>0);ck(begin.ok,'board game starts in actual Linux runtime');
  const hit=i.hideMove({action:'hit',id:begin.id,spot:begin.windows[0].spot},Date.now()+begin.windows[0].from+40);ck(hit.ok&&hit.outcome==='win','board game reward succeeds');
  ck(!i.hideMove({action:'hit',id:begin.id,spot:begin.windows[0].spot},Date.now()+1000).ok,'same game reward cannot repeat');
  i.saveSoul();const f=i.soulFile('linux-test'),saved=JSON.parse(fs.readFileSync(f));
  ck(/^[a-f0-9]{64}$/.test(saved.seal),'real game save HMAC signed');
  const previous=i.guard.secret;await i.startSeal();ck(i.guard.secret===previous&&i.guard.sealed,'restart reloads same key and sealed marker');
  i.resetSoul();i.switchSoul();i.loadSoul();s=await call('getState');
  ck(s.coins===saved.coins,'real reload preserves reward');
  ck(!i.guard.mark,'valid save not falsely tampered');
  const b=i.backupNow('linux-smoke');ck(fs.existsSync(b),'Linux backup built');
  ck(i.restoreBackup(b),'Linux actual backup restores');
  // Verify gate on loss of original key. No silent key creation/resigning.
  fs.renameSync(key,key+'.lost');
  await i.startSeal();ck(!i.guard.ready&&!i.guard.secret,'signed save without key fails closed');
  const before=fs.readFileSync(f);i.saveSoul();ck(fs.readFileSync(f).equals(before),'missing key cannot overwrite original signed state');
  assert.throws(()=>i.restoreBackup(b),/integrity-storage/);tests++;
  fs.renameSync(key+'.lost',key);await i.startSeal();ck(i.guard.secret===previous,'restoring original key restores integrity');
  ck(forbidden.length===0,'no Windows executable encountered on genuine Linux startup or UI calls');
  console.log(tests+' Linux integration checks passed');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1});
