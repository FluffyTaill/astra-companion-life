// Local interactive room. UI sends identifiers and a revision, never prices, coins or ownership.
const ROOM_I18N={
 ru:{title:"Её комната",intro:"Уютное 2D-пространство, которое можно обустроить по-своему. Выбери вещь внизу, затем подходящее место в комнате. Купленные и подаренные вещи сохраняются.",
 note:"Это интерьер в плагине, не изменение 3D-модели Astra.", furniture:"Мебель", keepsakes:"Подарки и коллекция",styles:"Оформление",lighting:"Освещение",lights:{auto:"По времени",day:"День",warm:"Тёплый свет",night:"Ночь"},
 slot:{wall:"Стена",shelf:"Полка",floor:"Пол"},pick:"Выбрать предмет",empty:"Свободное место",buy:"Купить",apply:"Применить",buyStyle:"Купить и применить",owned:"У тебя есть",placed:"В комнате",stored:"В инвентаре",active:"Выбран",selected:"Выбрано",cancel:"Отмена",remove:"Убрать в инвентарь",selectHint:"Щёлкни предмет, затем место. При замене другая вещь сохранится в инвентаре.",pickHint:"Выбери предмет в инвентаре или прямо в комнате.",noItems:"Подарки, находки, карточки и вещи из мастерской появятся здесь, когда будут получены.",all:"Вся коллекция и воспоминания",free:"Бесплатно",price:"мон.",done:"Сохранено",balance:"Монеты",kind:{gift:"Подарки",find:"Находки",craft:"Ручная работа",card:"Карточки"},
 errors:{stale:"Комната обновилась. Проверь предметы и попробуй ещё раз.",coins:"Не хватает монет.",unknown:"Предложение недоступно.",owned:"Этот предмет уже куплен.",notOwned:"Сначала получи этот предмет.",zone:"Для этой вещи нужно другое место.",slot:"Такого места нет.",same:"Уже выбрано."},failed:"Не удалось сохранить комнату."},
 en:{title:"Her room",intro:"A cozy 2D space to make your own. Choose an item below, then choose a suitable spot in the room. Purchases and gifts are saved.",
 note:"This is the plugin's interior, not a change to Astra's 3D model.",furniture:"Furniture",keepsakes:"Gifts and collection",styles:"Interior palettes",lighting:"Lighting",lights:{auto:"By time",day:"Day",warm:"Warm light",night:"Night"},
 slot:{wall:"Wall",shelf:"Shelf",floor:"Floor"},pick:"Choose an item",empty:"Empty spot",buy:"Buy",apply:"Apply",buyStyle:"Buy & apply",owned:"Owned",placed:"In the room",stored:"In inventory",active:"Selected",selected:"Selected",cancel:"Cancel",remove:"Return to inventory",selectHint:"Choose an item, then a spot. A displaced item stays in inventory.",pickHint:"Choose an item in the inventory or in the room.",noItems:"Presents, finds, cards and handmade gifts will appear here after you earn them.",all:"Entire collection and memories",free:"Free",price:"coins",done:"Saved",balance:"Coins",kind:{gift:"Presents",find:"Finds",craft:"Handmade",card:"Cards"},
 errors:{stale:"The room changed. Check the items and try again.",coins:"Not enough coins.",unknown:"Offer unavailable.",owned:"Already purchased.",notOwned:"Get this item first.",zone:"This item needs another spot.",slot:"No such spot.",same:"Already selected."},failed:"Could not save the room."}
};
let roomTab="furniture",roomPicked=null,roomBusy=false;
const roomText=()=>ROOM_I18N[lang]||ROOM_I18N.en;
const roomData=()=>st.room||{character:"",rev:0,coins:0,style:"lavender",lighting:"auto",styles:[],slots:[],inventory:[]};
const roomItem=(id,R=roomData())=>R.inventory.find(x=>x.id===id);
const roomSelected=(R=roomData())=>roomPicked?.character===R.character?roomItem(roomPicked.id,R):null;
const roomFocus=(attr,id)=>{try{[...document.querySelectorAll(`[${attr}]`)].find(e=>e.getAttribute(attr)===id)?.focus({preventScroll:true})}catch{}};
const roomPrice=n=>n?`🪙 ${n}`:roomText().free;
function roomPick(id){
 if(roomBusy)return;const R=roomData(),item=roomItem(id,R);if(!item?.owned)return;
 roomPicked=roomSelected(R)?.id===id?null:{id,character:R.character};
 render();roomFocus("data-room-id",id);
}
function roomTabPick(id){if(!["furniture","keepsakes","styles"].includes(id))return;roomTab=id;render();roomFocus("data-room-tab",id)}
function roomClear(){roomPicked=null;render()}
function roomSlotPick(slot){
 if(roomBusy)return;
 const R=roomData(),spot=R.slots.find(x=>x.id===slot),item=roomSelected(R);
 if(!spot)return;
 if(!item){if(spot.item){roomPicked={id:spot.item,character:R.character};render();roomFocus("data-room-slot",slot)}else toast(roomText().pickHint);return}
 if(item.id===spot.item){roomPicked=null;render();roomFocus("data-room-slot",slot);return}
 if(!item.zones.includes(spot.zone)){toast(roomText().errors.zone);return}
 void roomAct("place",item.id,slot);
}
function roomRemove(){
 const item=roomSelected();
 if(item?.slot&&!roomBusy)void roomAct("remove",item.id,item.slot);
}
async function roomAct(action,id,slot){
 if(roomBusy)return;
 const R=roomData(),L=roomText();
 roomBusy=true;
 // Do not re-render at this point: disabling the existing controls preserves focus and prevents
 // rapid duplicated clicks while a single authoritative request is in flight.
 document.querySelectorAll(".room-card button").forEach(b=>b.disabled=true);
 try{
  const result=await call("roomAction",{character:R.character,rev:R.rev,action,id,slot});
  toast(result?.ok?L.done:L.errors[result?.why]||L.failed);
  if(result?.ok&&action==="buyFurniture"){roomPicked={id,character:R.character};roomTab="furniture"}
  if(result?.ok&&["place","remove","style","lighting"].includes(action))roomPicked=null;
  if(result?.why==="stale")roomPicked=null;
 }catch{toast(L.failed)}
 finally{
  roomBusy=false;
  try{await refresh()}catch{render()}
  if(win==="room"){
   if(slot)roomFocus("data-room-slot",slot);
   else if(action==="style")roomFocus("data-room-style-id",id);
   else if(action==="lighting")roomFocus("data-room-light",id);
   else roomFocus("data-room-id",id);
  }
 }
}
function roomPeriod(light){
 if(light!=="auto")return light==="warm"?"evening":light;
 const h=new Date().getHours();return h>=5&&h<11?"morning":h>=11&&h<17?"day":h>=17&&h<22?"evening":"night";
}
function roomSpotName(spot){
 return `${roomText().slot[spot.zone]||""} ${String(spot.id).replace(/^\D+/,"")}`;
}
function roomScene(R){
 const period=roomPeriod(R.lighting),picked=roomSelected(R);
 const style=R.style;
 return `<div class="room-scene ${picked?"room-editing":""}" data-room-skin="${esc(style)}" data-room-period="${esc(period)}" aria-label="${esc(roomText().title)}">
 <div class="room-wall" aria-hidden="true"></div><div class="room-floor" aria-hidden="true"></div>
 <div class="room-window" aria-hidden="true"><div class="room-window-sky"><i class="room-sun"></i><span class="room-stars">✦ · ✧ · ✦</span><div class="room-hills"></div></div><i class="room-window-cross"></i></div>
 <div class="room-wall-trim" aria-hidden="true"></div><div class="room-ledge" aria-hidden="true"></div>
 ${R.slots.map(spot=>{
  const item=roomItem(spot.item,R),name=roomSpotName(spot),compatible=!!picked&&picked.zones.includes(spot.zone),selected=picked?.id===item?.id&&!!item;
  return `<button class="room-slot ${item?"filled":"empty"} ${compatible?"target":""}" data-room-slot="${esc(spot.id)}" data-room-zone="${esc(spot.zone)}" data-room-item="${esc(item?.id||"")}" aria-pressed="${selected}" aria-label="${esc(name+": "+(item?.name||roomText().empty))}" title="${esc(name+": "+(item?.name||roomText().empty))}" ${roomBusy?"disabled":""} onclick="roomSlotPick(this.dataset.roomSlot)">
   ${item?roomArt(item):'<span aria-hidden="true" class="room-plus">+</span>'}</button>`;
 }).join("")}</div>`;
}
function roomInventory(R){
 const L=roomText(),picked=roomSelected(R),list=R.inventory.filter(x=>roomTab==="furniture"?x.kind==="furniture":x.kind!=="furniture");
 const card=item=>{
  const active=item.id===picked?.id,own=item.owned;
  const place=item.slot?L.placed:L.stored;
  return `<article class="room-item ${active?"picked":""} ${own?"owned":"shop"}"><button class="room-select" data-room-id="${esc(item.id)}" aria-label="${esc(item.name+(own?", "+place:""))}" aria-pressed="${active}" ${!own||roomBusy?"disabled":""} onclick="roomPick(this.dataset.roomId)">
   <div class="room-thumb" data-room-skin="${esc(R.style)}">${roomArt(item)}${item.count>1?`<span class="room-count">×${item.count}</span>`:""}</div><b>${esc(item.name)}</b><span class="muted">${esc(item.zones.map(z=>L.slot[z]).join(" / "))}</span></button>
   ${own?`<div class="room-item-state">${active?"✓ "+L.active:item.slot?L.placed:L.stored}</div>`:`<button class="btn room-purchase" data-room-buy="${esc(item.id)}" aria-label="${esc(L.buy+": "+item.name+", "+item.cost+" "+L.price)}" ${R.coins<item.cost||roomBusy?"disabled":""} onclick="roomAct('buyFurniture',this.dataset.roomBuy)">${L.buy} · ${roomPrice(item.cost)}</button>`}</article>`;
 };
 if(roomTab==="styles")return `<div class="room-palette-grid">${R.styles.map(s=>`<article class="room-palette ${s.id===R.style?"picked":""}"><div class="room-swatch" data-room-skin="${esc(s.id)}"><i></i><i></i><i></i></div><b>${esc(s.name)}</b><button class="btn" data-room-style-id="${esc(s.id)}" ${s.id===R.style||(!s.owned&&R.coins<s.cost)||roomBusy?"disabled":""} onclick="roomAct('style',this.dataset.roomStyleId)">${s.id===R.style?"✓ "+L.active:s.owned?L.apply:L.buyStyle+" · "+roomPrice(s.cost)}</button></article>`).join("")}</div>`;
 if(!list.length)return `<p class="muted room-empty-inventory">${esc(L.noItems)}</p>`;
 if(roomTab==="keepsakes")return ["gift","find","craft","card"].map(k=>{const a=list.filter(x=>x.kind===k);return a.length?`<div class="room-inventory-group"><h3>${L.kind[k]}</h3><div class="room-inventory">${a.map(card).join("")}</div></div>`:""}).join("");
 return `<div class="room-inventory">${list.map(card).join("")}</div>`;
}
function roomCard(){
 const L=roomText(),R=roomData(),item=roomSelected(R);
 if(roomPicked&&!item)roomPicked=null;
 const balance=typeof st.soul?.now?.coins==="number"&&st.character===R.character?st.soul.now.coins:R.coins;
 return `<section class="card room-card"><div class="room-heading"><div><h2>${esc(L.title)}</h2><p class="muted">${esc(L.intro)}</p></div><strong class="room-balance" aria-label="${esc(L.balance)}">🪙 ${balance??0}</strong></div>
 ${roomScene(R)}<div class="room-caption muted">${esc(st.persona?.herName||"")} ${T("faces")[moodKey()]||""} <span>${esc(L.note)}</span></div>
 <div class="room-editor" aria-live="polite">${item?`<div><b>${esc(L.selected)}: ${esc(item.name)}</b><p class="muted">${esc(L.selectHint)}</p></div><div class="row"><button class="btn" onclick="roomClear()">${L.cancel}</button>${item.slot?`<button class="btn" data-room-remove onclick="roomRemove()">${L.remove}</button>`:""}</div>`:`<span class="muted">${esc(L.pickHint)}</span>`}</div>
 <div class="room-light-row"><span>${L.lighting}</span><div class="room-light-buttons">${Object.entries(L.lights).map(([id,label])=>`<button class="btn ${R.lighting===id?"primary":""}" data-room-light="${id}" aria-pressed="${R.lighting===id}" ${roomBusy?"disabled":""} onclick="roomAct('lighting',this.dataset.roomLight)">${label}</button>`).join("")}</div></div>
 <div class="room-tabs" aria-label="${esc(L.pick)}">${["furniture","keepsakes","styles"].map(id=>`<button class="btn ${roomTab===id?"primary":""}" data-room-tab="${id}" aria-pressed="${roomTab===id}" onclick="roomTabPick(this.dataset.roomTab)">${L[id]}</button>`).join("")}</div>
 ${roomInventory({...R,coins:balance??R.coins})}
 <details class="room-old-collection"><summary>${esc(L.all)}</summary>${typeof roomCollectionCard==="function"?roomCollectionCard():""}</details></section>`;
}
