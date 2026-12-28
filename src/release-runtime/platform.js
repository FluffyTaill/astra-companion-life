'use strict';
// Platform boundary. Linux does not execute Win32 binaries, impersonate
// input, escalate privileges, or capture the desktop outside a consent portal.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto');
const linux=process.platform==='linux';
const win=process.platform==='win32';
const abs=(x)=>typeof x==='string'&&path.isAbsolute(x);
const home=()=>os.homedir();
const config=linux?path.join(abs(process.env.XDG_CONFIG_HOME)?process.env.XDG_CONFIG_HOME:path.join(home(),'.config'),'astra'):path.join(process.env.APPDATA||'','astra','astra','config');
const markerRoot=linux?config:path.join(process.env.APPDATA||'','astra');
const session=linux?(process.env.XDG_SESSION_TYPE==='wayland'||process.env.WAYLAND_DISPLAY?'wayland':process.env.DISPLAY?'x11':'unknown'):'windows';
const cmdCache=new Map();
function has(name){
  if(cmdCache.has(name))return cmdCache.get(name);
  const found=(process.env.PATH||'').split(path.delimiter).filter(abs).some(p=>{try{fs.accessSync(path.join(p,name),fs.constants.X_OK);return fs.statSync(path.join(p,name)).isFile();}catch{return false;}});
  cmdCache.set(name,found);return found;
}
const bus=()=>!!(process.env.DBUS_SESSION_BUS_ADDRESS||process.env.XDG_RUNTIME_DIR);
function run(file,args=[],input){
  if(!linux||!has(file))return Promise.resolve(null);
  return new Promise(resolve=>{
    let child;
    try{child=cp.execFile(file,args,{encoding:'utf8',timeout:3500,maxBuffer:128*1024,windowsHide:true},(err,out)=>resolve(err?null:String(out||'').trim()));
      child.once('error',()=>resolve(null));
      if(input!==undefined){child.stdin.on('error',()=>{});child.stdin.end(String(input),'utf8');}
      else child.stdin?.end();
    }catch{resolve(null);}
  });
}
function poll(fn,cb,ms){let stop=false,t;const step=async()=>{if(stop)return;try{const data=await fn();if(!stop)cb(data);}catch{}finally{if(!stop){t=setTimeout(step,ms);t.unref?.();}}};void step();return()=>{stop=true;clearTimeout(t);};}
function userDir(which){
  const fallback=path.join(home(),which==='DOWNLOAD'?'Downloads':which[0]+which.slice(1).toLowerCase());
  try { const raw=fs.readFileSync(path.join(abs(process.env.XDG_CONFIG_HOME)?process.env.XDG_CONFIG_HOME:path.join(home(),'.config'),'user-dirs.dirs'),'utf8');
    const line=raw.split(/\r?\n/).find(s=>s.startsWith('XDG_'+which+'_DIR='));
    const m=/^XDG_[A-Z]+_DIR="([^"\\`]+)"\s*$/.exec(line||'');
    if(m){const v=m[1].replace(/^\$HOME(?=\/|$)/,home());if(abs(v)&&!v.includes('$'))return v;}
  }catch{}
  return fallback;
}
const docs=process.env.COMPANION_LIFE_DOCS||path.join(linux?userDir('DOCUMENTS'):process.env.USERPROFILE||process.env.HOME||'.',...(linux?['Companion Life']:['Documents','Companion Life']));
const desktop=()=>linux?userDir('DESKTOP'):'';
const downloads=()=>linux?userDir('DOWNLOAD'):path.join(process.env.USERPROFILE||'','Downloads');
let engineCache={at:0,ok:false};
function engineAvailable(){
  if(Date.now()-engineCache.at<2000)return engineCache.ok;
  let ok=false;
  try{
    const dir=path.join(config,'logs');
    if(fs.existsSync(path.join(config,'companion','pack','companion.toml'))){
      const logs=fs.readdirSync(dir).filter(n=>/^daemon\.log(?:\.|$)/.test(n)).map(n=>path.join(dir,n)).map(f=>({f,s:fs.statSync(f)})).filter(x=>x.s.isFile()).sort((a,b)=>b.s.mtimeMs-a.s.mtimeMs);
      if(logs.length){const {f,s}=logs[0],fd=fs.openSync(f,'r');try{const n=Math.min(s.size,65536),buf=Buffer.alloc(n);fs.readSync(fd,buf,0,n,s.size-n);ok=/\[anim\] \w+ : \S+ -> \S+/.test(buf.toString());}finally{fs.closeSync(fd);}}
    }
  }catch{}
  engineCache={at:Date.now(),ok};return ok;
}
function capabilities(){
  if(!linux)return {platform:process.platform,session:'windows',desktopOverlay:true,screenshots:true,clipboard:true,desktopOpen:true,media:true,foreground:true,idle:true,presence:true,mic:true,volume:true,battery:true,windows:true,engine:true,shutdown:true,notifications:true,wallpaper:true,screenOff:true,pointer:true,packWrite:true,fan:true,notes:[]};
  const x11=session==='x11',media=bus()&&has('playerctl'),audio=has('wpctl')||has('pactl');
  const cap={platform:'linux',session,desktopOverlay:false,screenshots:false,clipboard:session==='wayland'?has('wl-copy'):x11&&(has('xclip')||has('xsel')),desktopOpen:has('xdg-open')&&session!=='unknown',media,foreground:x11&&has('xdotool'),idle:x11&&has('xprintidle'),presence:x11&&has('xprintidle'),mic:has('pactl'),volume:audio,battery:battery().bat>=0,windows:x11&&has('wmctrl'),engine:engineAvailable(),shutdown:false,notifications:bus()&&has('notify-send'),wallpaper:false,screenOff:false,pointer:false,packWrite:false,fan:false,notes:['Native overlay and automatic screen capture unavailable; board games remain available.','Desktop presence is unknown if idle detection is unavailable.','Pack edits/restart and shutdown are disabled until a supported native interface is verified.']};
  return cap;
}
async function mediaSample(){
  const empty={title:'',artist:'',playing:false,app:''};
  if(!capabilities().media)return empty;
  // MPRIS playerctl handles the active player. No shell interpolation.
  const out=await run('playerctl',['metadata','--format','{{status}}\n{{artist}}\n{{title}}\n{{playerName}}']);
  if(!out)return empty;
  const [status='',artist='',title='',app='']=out.split('\n');
  return {title:title.slice(0,120),artist:artist.slice(0,120),playing:status==='Playing',app:app.slice(0,60).toLowerCase()};
}
async function volume(){
  let out=await run('wpctl',['get-volume','@DEFAULT_AUDIO_SINK@']),m=/^Volume:\s*([\d.]+)(.*)$/.exec(out||'');
  if(m)return {vol:Math.min(100,Math.round(+m[1]*100)),mute:/MUTED/.test(m[2])?1:0};
  out=await run('pactl',['get-sink-volume','@DEFAULT_SINK@']);
  m=/(\d+)%/.exec(out||'');
  if(!m)return {vol:-1,mute:0};
  const muted=await run('pactl',['get-sink-mute','@DEFAULT_SINK@']);
  return {vol:Math.min(100,+m[1]),mute:/yes/i.test(muted||'')?1:0};
}
function battery(root='/sys/class/power_supply'){
  const read=(p)=>{try{return fs.readFileSync(p,'utf8').trim();}catch{return '';}};
  let values=[],ac=null;
  try{for(const n of fs.readdirSync(root)){
    const d=path.join(root,n),type=read(path.join(d,'type'));
    if(type==='Battery'){const raw=read(path.join(d,'capacity')),v=Number(raw);if(raw&&Number.isFinite(v)&&v>=0&&v<=100)values.push(v);}
    else if(['Mains','USB','USB_C'].includes(type)){const s=read(path.join(d,'online'));if(s==='0'||s==='1')ac=(ac===true||s==='1');}
  }}catch{}
  return {bat:values.length?Math.round(values.reduce((s,n)=>s+n,0)/values.length):-1,ac:ac===false?0:1};
}
async function sysSample(){
  const v=await volume(),b=battery();let wins=-1;
  if(capabilities().windows){const out=await run('wmctrl',['-l']);if(out!==null)wins=out?out.split('\n').length:0;}
  return {...v,...b,wins,seen:v.vol>=0||b.bat>=0||wins>=0};
}
async function micSample(){
  // PulseAudio/PipeWire-Pulse source-output metadata only; never record audio.
  if(!capabilities().mic)return null;
  const out=await run('pactl',['-f','json','list','source-outputs']);
  try{const rows=JSON.parse(out??'null');if(!Array.isArray(rows))return null;
    return rows.some(r=>!r.corked&&!/astra|sherpa|stt|vox/i.test(String(r.properties?.['application.process.binary']||r.properties?.['application.name']||'')))?1:0;
  }catch{return null;}
}
async function activitySample(){
  const cap=capabilities();let idleSec=null,proc='';
  if(cap.idle){const n=await run('xprintidle');if(n!==null&&/^\d+$/.test(n))idleSec=Math.min(86400,+n/1000);}
  if(cap.foreground){
    const pid=await run('xdotool',['getactivewindow','getwindowpid']);
    if(/^\d+$/.test(pid||''))try{proc=fs.readFileSync('/proc/'+pid+'/comm','utf8').trim().slice(0,60).toLowerCase();}catch{}
  }
  const mic=await micSample();
  return {idleSec:idleSec??301,seen:idleSec!==null,proc,path:0,turns:0,over:0,mic:mic??0,micKnown:mic!==null,pointer:[]};
}
async function open(target){if(!capabilities().desktopOpen)return false;if(typeof target!=='string'||!target||target.includes('\0')||!(abs(target)||/^https?:\/\/[^\s]+$/i.test(target)))return false;return (await run('xdg-open',[target]))!==null;}
async function clipboard(text){const cap=capabilities();if(!cap.clipboard)return false;const args=session==='wayland'?['wl-copy',[]]:has('xclip')?['xclip',['-selection','clipboard']]:['xsel',['--clipboard','--input']];return (await run(args[0],args[1],text))!==null;}
async function notify(title,text){if(!capabilities().notifications)return false;return (await run('notify-send',['--',String(title).slice(0,60),String(text).slice(0,240)]))!==null;}
async function key(kind){
  const media={pause:'play-pause',next:'next',prev:'previous'};
  if(media[kind])return capabilities().media&&(await run('playerctl',[media[kind]]))!==null;
  if(!['quieter','louder','mute'].includes(kind))return false;
  if(has('wpctl')&&(await run('wpctl',kind==='mute'?['set-mute','@DEFAULT_AUDIO_SINK@','toggle']:['set-volume','--limit','1.0','@DEFAULT_AUDIO_SINK@',kind==='louder'?'5%+':'5%-']))!==null)return true;
  return (await run('pactl',kind==='mute'?['set-sink-mute','@DEFAULT_SINK@','toggle']:['set-sink-volume','@DEFAULT_SINK@',kind==='louder'?'+5%':'-5%']))!==null;
}
// Linux HMAC key and sticky integrity record. Refuse insecure or missing
// existing keys instead of silently re-signing an old profile with a new key.
function seal(op,extra={},data=path.join(config,'companion-life')){
  const dir=path.join(data,'.integrity'),file=path.join(dir,'key.json');
  function secure(p,isDir){const s=fs.lstatSync(p);if(s.isSymbolicLink()||!(isDir?s.isDirectory():s.isFile())||(s.mode&0o077)||s.uid!==process.getuid())throw Error('Insecure integrity storage');}
  function write(obj,newFile=false){
    const t=path.join(dir,'.tmp-'+crypto.randomUUID());
    try{fs.writeFileSync(t,JSON.stringify(obj),{mode:0o600,flag:'wx'});if(newFile){fs.linkSync(t,file);}else fs.renameSync(t,file);}finally{try{fs.unlinkSync(t);}catch{}}
  }
  try{
    if(!fs.existsSync(dir))fs.mkdirSync(dir,{recursive:true,mode:0o700});secure(dir,true);
    let fresh=false,v;
    if(!fs.existsSync(file)){
      if(op!=='load')throw Error('Missing integrity key');
      // A previous signed soul or sealed setting proves this is not a fresh profile.
      for(const n of fs.readdirSync(data).filter(x=>x==='settings.json'||/^soul.*\.json$/.test(x))){
        const p=path.join(data,n);const obj=JSON.parse(fs.readFileSync(p,'utf8'));if(obj.seal||obj.sealed)throw Error('Existing signed profile without integrity key');
      }
      v={version:1,key:crypto.randomBytes(32).toString('hex'),sealed:false,mark:null};write(v,true);fresh=true;
    }
    secure(file,false);v=JSON.parse(fs.readFileSync(file,'utf8'));
    if(v.version!==1||!/^[a-f0-9]{64}$/.test(v.key)||typeof v.sealed!=='boolean')throw Error('Invalid integrity key');
    if(op==='load')return [v.key,fresh?1:0,v.sealed?1:0,v.mark?JSON.stringify(v.mark):'',''].join('|');
    if(op==='sealed')v.sealed=true;
    else if(op==='mark')v.mark=JSON.parse(extra.mark);
    else throw Error('Invalid integrity operation');
    write(v);return 'ok';
  }catch{return '';}
}
module.exports={linux,win,config,docs,markerRoot,session,capabilities,userDir,desktop,downloads,has,run,poll,mediaSample,sysSample,activitySample,battery,open,clipboard,notify,key,seal};
