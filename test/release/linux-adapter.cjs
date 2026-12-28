'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'cl-adapter-')),bin=path.join(root,'bin'),logs=path.join(root,'args');
fs.mkdirSync(bin);process.env.PATH=bin;process.env.XDG_CONFIG_HOME=path.join(root,'cfg');process.env.DISPLAY=':7';process.env.XDG_SESSION_TYPE='x11';delete process.env.WAYLAND_DISPLAY;process.env.DBUS_SESSION_BUS_ADDRESS='unix:path=/fixture';process.env.FIXTURE_ARGS=logs;process.env.FIXTURE_PID=String(process.pid);
const make=(name,body)=>fs.writeFileSync(path.join(bin,name),'#!/bin/sh\n'+body+'\n',{mode:0o700});
make('xprintidle','printf "1500"');make('xdotool','printf "%s" "$FIXTURE_PID"');make('wmctrl','printf "1 title\\n2 title\\n"');make('wpctl','if [ "$1" = get-volume ]; then printf "Volume: 0.42 [MUTED]";else printf "%s\\n" "$@" >> "$FIXTURE_ARGS";fi');make('pactl',`printf '%s' '[{"corked":false,"properties":{"application.name":"Voice App"}}]'`);make('playerctl','if [ "$1" = metadata ]; then printf "Playing\\nArtist\\nTitle\\nMusic App";else printf "%s\\n" "$@" >> "$FIXTURE_ARGS";fi');make('xdg-open','printf "%s\\n" "$@" >> "$FIXTURE_ARGS"');make('xclip','printf "%s\\n" "$@" >> "$FIXTURE_ARGS"; /bin/cat >> "$FIXTURE_ARGS"');make('notify-send','printf "%s\\n" "$@" >> "$FIXTURE_ARGS"');make('wl-copy','/bin/cat >> "$FIXTURE_ARGS"');
const P=()=>{delete require.cache[require.resolve('../../dist/platform.js')];return require('../../dist/platform.js')};
(async()=>{try{
 let p=P(),cap=p.capabilities();assert.equal(cap.session,'x11');assert.ok(cap.idle&&cap.foreground&&cap.windows&&cap.media&&cap.mic&&cap.volume&&cap.clipboard);
 const a=await p.activitySample();assert.equal(a.idleSec,1.5);assert.ok(a.seen&&a.proc&&a.mic===1&&a.micKnown);assert.equal(a.pointer.length,0);
 const s=await p.sysSample();assert.equal(s.vol,42);assert.equal(s.mute,1);assert.equal(s.wins,2);
 assert.deepEqual(await p.mediaSample(),{title:'Title',artist:'Artist',playing:true,app:'music app'});
 assert.ok(await p.key('next'));assert.ok(await p.key('mute'));assert.ok(await p.open('/tmp/folder with spaces;echo SAFE'));assert.ok(await p.clipboard('clipboard ; $(not executed)'));assert.ok(await p.notify('-title','text'));
 assert.equal(await p.open('--dangerous'),false);assert.equal(await p.open('file:///tmp/a'),false);
 const args=fs.readFileSync(logs,'utf8');assert.match(args,/next\n/);assert.match(args,/set-mute\n@DEFAULT_AUDIO_SINK@\ntoggle/);assert.match(args,/\/tmp\/folder with spaces;echo SAFE/);assert.match(args,/clipboard ; \$\(not executed\)/);assert.match(args,/--\n-title\ntext/);
 const battery=path.join(root,'battery');fs.mkdirSync(battery);for(const [name,type,key,val] of [['BAT0','Battery','capacity','37'],['AC','Mains','online','0']]){const d=path.join(battery,name);fs.mkdirSync(d);fs.writeFileSync(path.join(d,'type'),type);fs.writeFileSync(path.join(d,key),val);}
 assert.deepEqual(p.battery(battery),{bat:37,ac:0});
 // Wayland with Xwayland DISPLAY must not query input/windows globally.
 process.env.XDG_SESSION_TYPE='wayland';process.env.WAYLAND_DISPLAY='wayland-1';p=P();cap=p.capabilities();
 assert.equal(cap.session,'wayland');assert.ok(!cap.idle&&!cap.foreground&&!cap.windows&&!cap.pointer&&!cap.screenshots);assert.ok(cap.clipboard&&cap.media);
 const w=await p.activitySample();assert.equal(w.seen,false);assert.equal(w.proc,'');assert.ok(w.micKnown);assert.ok(await p.clipboard('Wayland copy'));
 console.log('PASS Linux X11/Wayland optional-tool integration fixtures: actual argv, system, media, clipboard and permission-aware decision paths');
 }finally{fs.rmSync(root,{recursive:true,force:true});}})().catch(e=>{console.error(e);process.exitCode=1});
