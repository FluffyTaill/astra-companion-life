(async()=>{
 const root=document.getElementById("game-root"),call=(m,p={})=>window.astra.callBackend(m,p);
 let dispose=null,busy=false,state=null,lang="ru",t=TableGames.copy.ru,poll;
 const clear=()=>{dispose?.();dispose=null;clearInterval(poll);poll=null;busy=false};
 addEventListener("pagehide",clear,{once:true});
 async function show(){
  clear();try{state=await call("widgetState");lang=state.lang;t=TableGames.copy[lang]||TableGames.copy.en;applyAppearance(state.appearance);}catch{return void(root.textContent=t.lost);}
  root.className="";root.innerHTML="";
  const h=document.createElement("h2");h.className="gw-title";h.textContent="🎮 "+(lang==="ru"?"Мини-игры":"Mini-games");root.append(h);
  const offer=state.gameInvitation,desktop=CLPlatform.available(state,"desktopOverlay"),platformText=CLPlatform.words(lang);
  if(!desktop){const hint=document.createElement("p");hint.className="gw-status";hint.textContent=platformText.fallback;root.append(hint);}
  const msg=document.createElement("p");msg.className="gw-status";msg.setAttribute("role","status");
  if(offer&&offer.until>Date.now()){msg.textContent=t.offer+" "+(CLPlatform.gameKind(state,offer.kind)==="hide-board"?platformText.hide:CLPlatform.gameKind(state,offer.kind)==="catch-board"?platformText.catch:t[offer.kind]);root.append(msg);}
  const row=document.createElement("div");row.className="gw-row";root.append(row);
  for(const kind of (desktop?["pattern","pairs","catch","hide","catch-board"]:["pattern","pairs","hide","catch"])){
   const b=document.createElement("button");b.className="btn"+(offer?.kind===kind?" primary":"");b.textContent=!desktop&&kind==="hide"?platformText.hide:!desktop&&kind==="catch"?platformText.catch:t[kind];b.onclick=()=>play(kind);row.append(b);
  }
  if(offer){const b=document.createElement("button");b.className="btn";b.textContent=t.later;b.onclick=async()=>{await call("declineGame",{kind:offer.kind,until:offer.until});show()};row.append(b);}
  root.append(msg);
  async function play(kind){
   if(busy)return;
   kind=CLPlatform.gameKind(state,kind);
   if(kind==="hide-board"){dispose=HideGame.mount(root,{language:lang,call,close:show});return;}
   if(["pattern","pairs","catch-board"].includes(kind)){
    dispose=TableGames.mount(root,{language:lang,kind,call,close:show});return;
   }
   busy=true;try{
    const r=await call(kind==="hide"?"desktopHideStart":"playGame",{kind});
    if(!r.ok){msg.textContent=t[r.note]||(kind==="catch"?t.desktopFail:t.lost);return;}
    const cancel=document.createElement("button");cancel.className="btn";cancel.textContent=t.close;cancel.onclick=async()=>{await call("cancelGame");cancel.disabled=true;};row.append(cancel);
    let q=false;
    poll=setInterval(async()=>{if(q)return;q=true;try{const n=await call("soulNow");if(!n.game){clearInterval(poll);poll=null;msg.textContent=(n.gameResult?.note==="desktop"?t.desktopFail:t[n.gameResult?.note]||t[n.gameResult?.outcome]||"")+(n.gameResult?.coins?" +"+n.gameResult.coins+" 🪙":"");cancel.remove();busy=false;}else{msg.textContent=t.desktop+(n.gameProgress?.found!==undefined?` ${n.gameProgress.found}/${n.gameProgress.needed}`:"");}}catch{clearInterval(poll);poll=null;cancel.remove();busy=false;msg.textContent=t.lost;}finally{q=false;}},500);
    return;
   }catch{msg.textContent=t.lost;}finally{if(!poll)busy=false;}
  }
 }
 await show();
})();
