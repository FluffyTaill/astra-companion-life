'use strict';
// Stable 1.8.5 uses the reviewed bundled runtime. Keep legacy TypeScript in the tree
// but never silently overwrite the checked runtime by building the old entry point.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
fs.rmSync(dist,{recursive:true,force:true});
fs.mkdirSync(dist,{recursive:true});
for(const f of ['index.js','room.js','games.js','platform.js'])fs.copyFileSync(path.join(root,'src','release-runtime',f),path.join(dist,f));
fs.cpSync(path.join(root,'starter'),path.join(dist,'starter'),{recursive:true});
console.log('Companion Life 1.8.6 runtime and starter assets ready');
