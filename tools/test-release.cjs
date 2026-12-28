'use strict';
const path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),run=(file,args=[])=>{const r=spawnSync(process.execPath,[...(file.includes("test/release/")&&!file.includes("/linux-")?["-r",path.join(root,"test/release/windows-platform-mock.cjs")]:[]),path.join(root,file),...args],{cwd:root,stdio:'inherit'});if(r.status!==0)process.exit(r.status||1)};
run('tools/build-release.cjs');
for(const f of ['test-final-relationship.cjs','test-final-item-effects.cjs','test-final-workshop-auto.cjs','test-final-relationship-ui.cjs','test-final-workshop-ui.cjs','director-unit.cjs','room-backend.cjs','games.cjs','bindings.cjs','work-priority.cjs'])run('test/release/'+f);
run('test/release/release-smoke.cjs',[root]);
if(process.platform==='linux'){run('test/release/linux-platform.cjs');run('test/release/linux-adapter.cjs');}
console.log('Release 1.8.6 runtime checks complete');
