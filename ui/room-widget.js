// Desktop view and its editor surface use the same validated room RPC as the plugin page.
let st={room:null,soul:{now:{}},persona:{}},lang=(navigator.language||"ru").startsWith("ru")?"ru":"en",win="room";
let roomCtx={formatId:"room",viewId:"",preview:new URLSearchParams(location.search).has("sample"),active:true};
const editing=()=>!!roomCtx.viewId||new URLSearchParams(location.search).has("edit");
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T=()=>({happy:"☺",calm:"",bored:"",lonely:"",sleepy:""});
const moodKey=()=>st.soul?.now?.mood||"calm";
const call=(m,p={})=>window.astra.callBackend(m,p);
const toast=t=>{document.getElementById("room-message").textContent=t||"";};
const roomWidgetLabel=()=>lang==="ru"?{title:"Её комната",edit:"Обустроить",hint:"Интерьер на рабочем столе",lost:"Комната обновится после подключения.",open:"Открой Companion Life → Комната."}:{title:"Her room",edit:"Decorate",hint:"Your desktop interior",lost:"Room will refresh when connected.",open:"Open Companion Life → Room."};
function roomSample(){
 const names={bed:["Кровать","Bed"],desk:["Стол","Desk"],chair:["Стул","Chair"],rug:["Коврик","Rug"],board:["Доска","Board"],plant:["Растение","Plant"]};
 const spots={wall1:["wall","board"],wall2:["wall"],shelf1:["shelf"],shelf2:["shelf","plant"],shelf3:["shelf"],shelf4:["shelf"],floor1:["floor","bed"],floor2:["floor"],floor3:["floor","desk"],floor4:["floor"],floor5:["floor","rug"],floor6:["floor","chair"]};
 const inventory=Object.entries(spots).filter(([,x])=>x[1]).map(([slot,[zone,id]])=>({id:"f:"+id,kind:"furniture",art:id,icon:"",name:names[id][lang==="ru"?0:1],zones:[zone],slot,owned:true,cost:0,count:1}));
 return {room:{character:"sample",rev:0,coins:42,style:"lavender",lighting:"day",inventory,slots:Object.entries(spots).map(([id,[zone,item]])=>({id,zone,item:item?"f:"+item:null})),styles:[]},character:"sample",soul:{now:{coins:42},appearance:{theme:"violet"}},persona:{}};
}
function render(){
 applyAppearance(st.soul?.appearance);
 const el=document.getElementById("room-root"),L=roomWidgetLabel();
 if(!st.room){el.innerHTML='<div class="room-widget-message">'+esc(L.lost)+'</div>';return;}
 if(editing()&&!roomCtx.preview){el.innerHTML=roomCard();return;}
 el.innerHTML='<div class="room-widget-shell"><div class="room-widget-head"><div><b>'+esc(L.title)+'</b><div class="room-widget-small">'+esc(L.hint)+'</div></div><button id="room-open-editor" class="btn" '+(roomCtx.preview||!roomCtx.active?'disabled':'')+' onclick="openRoomEditor()">'+esc(L.edit)+'</button></div>'+roomScene(st.room)+'</div>';
 el.querySelectorAll(".room-slot").forEach(b=>{b.disabled=true;b.tabIndex=-1;b.removeAttribute("onclick")});
}
function openRoomEditor(){
 if(roomCtx.preview||!roomCtx.active)return;
 try{const p=window.astra.widget?.openSurface("room-edit");if(p&&typeof p.catch==="function")p.catch(()=>toast(roomWidgetLabel().open));else toast(roomWidgetLabel().open);}
 catch{toast(roomWidgetLabel().open);}
}
let roomRefreshing=false;
async function refresh(){
 if(roomRefreshing)return;roomRefreshing=true;
 try{
  if(roomCtx.preview){st=roomSample();render();return;}
  if(!roomCtx.active)return;
  const r=await call("roomState");
  if(r?.ready===false){st.room=null;render();return;}
  if(!r?.room)throw Error("room");
  lang=r.lang==="ru"?"ru":"en";st=r;render();
 }catch{toast(roomWidgetLabel().lost);}
 finally{roomRefreshing=false;}
}
(async()=>{
 try{
  roomCtx={...roomCtx,...await window.astra.widget.getContext()};
  roomCtx.preview = !!roomCtx.preview || new URLSearchParams(location.search).has("sample");
  const stop=window.astra.widget.onContextChange(c=>{roomCtx={...roomCtx,...c};roomCtx.preview=!!roomCtx.preview||new URLSearchParams(location.search).has("sample");render();if(roomCtx.active&&!roomBusy)void refresh();});
  addEventListener("pagehide",()=>stop?.(),{once:true});
 }catch{}
 await refresh();
 setInterval(()=>{if(!document.hidden&&!roomBusy&&!roomCtx.preview&&roomCtx.active&&!roomPicked)void refresh()},10000);
})();
