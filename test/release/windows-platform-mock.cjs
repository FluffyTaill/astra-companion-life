'use strict';
// Existing runtime regression fixtures use fake APPDATA paths, including native
// Windows event logs and PowerShell child mocks. Inject only into test process.
const Module=require('node:module'),path=require('node:path'),orig=Module._load;
Module._load=function(request,parent,isMain){
  const result=orig.apply(this,arguments);
  if(request==='./platform.js'&&parent?.filename.endsWith(path.join('dist','index.js'))){
    return {...result,linux:false,win:true,config:path.join(process.env.APPDATA||'','astra','astra','config'),markerRoot:path.join(process.env.APPDATA||'','astra'),docs:process.env.COMPANION_LIFE_DOCS||path.join(process.env.USERPROFILE||process.env.HOME||'.','Documents','Companion Life'),downloads:()=>path.join(process.env.USERPROFILE||'','Downloads'),capabilities:()=>({...result.capabilities(),platform:'win32',session:'windows',desktopOverlay:true,screenshots:true,clipboard:true,desktopOpen:true,media:true,foreground:true,idle:true,presence:true,mic:true,volume:true,battery:true,windows:true,engine:true,shutdown:true,notifications:true,wallpaper:true,screenOff:true,pointer:true,packWrite:true,notes:[]})};
  }
  return result;
};
