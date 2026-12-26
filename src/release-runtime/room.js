"use strict";
// Companion Life: a purely local 2D room. Layout is part of the existing per-soul save;
// bank, collections, avatar model, animation files and Astra's own theme are not touched.
const FURNITURE = {
  bed:      { cost: 0, zone: "floor", icon: "🛏️", ru: "Кровать", en: "Bed", ja: "ベッド" },
  desk:     { cost: 0, zone: "floor", icon: "🪑", ru: "Письменный стол", en: "Writing desk", ja: "机" },
  chair:    { cost: 0, zone: "floor", icon: "🪑", ru: "Стул", en: "Chair", ja: "椅子" },
  rug:      { cost: 0, zone: "floor", icon: "🧶", ru: "Мягкий коврик", en: "Soft rug", ja: "ラグ" },
  board:    { cost: 0, zone: "wall", icon: "🖼️", ru: "Доска заметок", en: "Notice board", ja: "掲示板" },
  plant:    { cost: 0, zone: "shelf", icon: "🪴", ru: "Мини-суккулент", en: "Little succulent", ja: "小さな多肉植物" },
  sofa:     { cost: 24, zone: "floor", icon: "🛋️", ru: "Уютный диван", en: "Cozy sofa", ja: "ソファ" },
  bookcase: { cost: 18, zone: "floor", icon: "📚", ru: "Книжный шкаф", en: "Bookcase", ja: "本棚" },
  lamp:     { cost: 14, zone: "floor", icon: "💡", ru: "Торшер", en: "Floor lamp", ja: "フロアランプ" },
  tea:      { cost: 18, zone: "floor", icon: "🫖", ru: "Чайный столик", en: "Tea table", ja: "ティーテーブル" },
  fern:     { cost: 13, zone: "floor", icon: "🌿", ru: "Большой папоротник", en: "Tall fern", ja: "シダの鉢植え" },
  nightstand: { cost: 12, zone: "floor", icon: "🕯️", ru: "Тумбочка", en: "Nightstand", ja: "ナイトテーブル" },
  record:   { cost: 22, zone: "shelf", icon: "🎵", ru: "Проигрыватель", en: "Record player", ja: "レコードプレーヤー" },
  hourglass:{ cost: 9, zone: "shelf", icon: "⌛", ru: "Песочные часы", en: "Hourglass", ja: "砂時計" },
  aquarium: { cost: 28, zone: "shelf", icon: "🐠", ru: "Мини-аквариум", en: "Mini aquarium", ja: "ミニ水槽" },
  poster:   { cost: 10, zone: "wall", icon: "🌄", ru: "Постер «Рассвет»", en: "Sunrise poster", ja: "朝日のポスター" },
  clock:    { cost: 15, zone: "wall", icon: "🕰️", ru: "Настенные часы", en: "Wall clock", ja: "掛け時計" },
  garland:  { cost: 20, zone: "wall", icon: "✨", ru: "Гирлянда-звёзды", en: "Star garland", ja: "星のガーランド" }
};
const STYLES = {
  lavender: { cost: 0, ru: "Лавандовый уют", en: "Lavender cozy", ja: "ラベンダー" },
  mist: { cost: 0, ru: "Утренний туман", en: "Morning mist", ja: "朝霧" },
  peach: { cost: 0, ru: "Персиковый свет", en: "Peach light", ja: "ピーチ" },
  forest: { cost: 18, ru: "Лесная тишина", en: "Forest quiet", ja: "森の静けさ" },
  nocturne: { cost: 26, ru: "Ночной ноктюрн", en: "Night nocturne", ja: "夜想曲" },
  cafe: { cost: 22, ru: "Маленькое кафе", en: "Tiny café", ja: "小さなカフェ" }
};
const SLOTS = {
  wall1: "wall", wall2: "wall",
  shelf1: "shelf", shelf2: "shelf", shelf3: "shelf", shelf4: "shelf",
  floor1: "floor", floor2: "floor", floor3: "floor", floor4: "floor", floor5: "floor", floor6: "floor"
};
const BASE = { wall1: "f:board", shelf2: "f:plant", floor1: "f:bed", floor3: "f:desk", floor5: "f:rug", floor6: "f:chair" };
const LIGHTS = ["auto", "day", "warm", "night"];
const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
const arr = x => Array.isArray(x) ? x : [];
const number = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
const textOf = (o,l) => {const t = o?.[l] || o?.en;return Array.isArray(t) ? t[0] : String(t || "");};
const unique = a => [...new Set(a)];
const validKey = (x,o) => typeof x === "string" && own(o,x);
const emptyRoom = () => ({ version: 1, rev: 0, seeded: false, owned: [], styles: [], style: "lavender", lighting: "auto", slots: {} });
const ownedFurniture = r => unique([...Object.keys(FURNITURE).filter(x=>!FURNITURE[x].cost),...arr(r.owned).filter(x=>validKey(x,FURNITURE))]);
const ownedStyles = r => unique([...Object.keys(STYLES).filter(x=>!STYLES[x].cost),...arr(r.styles).filter(x=>validKey(x,STYLES))]);
const fits = (item,slot) => !!item && own(SLOTS,slot) && item.zones.includes(SLOTS[slot]);

// Collections remain untouched. Repeated copies of an earned kind are represented by one display
// tile with a count: displaying, moving or storing it does not consume any copies.
function inventory(s,r,lang,catalog = {}) {
  const out = [];
  const count = (rows,id) => arr(rows).reduce((n,x)=>n+(x?.id===id?1:0),0);
  for (const [id,f] of Object.entries(FURNITURE)) out.push({id:"f:"+id,kind:"furniture",art:id,icon:f.icon,name:textOf(f,lang),zones:[f.zone],cost:f.cost,owned:r.owned.includes(id),count:1});
  for (const [id,f] of Object.entries(catalog.presents || {})) {
    const n=count(s.things,id);
    if(n)out.push({id:"gift:"+id,kind:"gift",icon:f.icon,name:textOf(f,lang),zones:["shelf"],owned:true,count:n,cost:0});
  }
  for(const f of arr(catalog.finds)) if(arr(s.finds).some(x=>x?.id===f.id)) out.push({id:"find:"+f.id,kind:"find",icon:f.icon,name:textOf(f,lang),zones:["shelf"],owned:true,count:1,cost:0});
  for(const [id,f] of Object.entries(catalog.recipes || {})) {
    const n=number(s.workshop?.crafted?.[id]?.count);
    if(n)out.push({id:"craft:"+id,kind:"craft",icon:f.icon,name:textOf(f,lang),zones:["wreath","postcard"].includes(id)?["wall","shelf"]:["shelf"],owned:true,count:n,cost:0});
  }
  for(const f of arr(catalog.cards)) {
    const n=number(s.cards?.[f.id]?.n);
    if(n)out.push({id:"card:"+f.id,kind:"card",icon:f.icon,name:textOf(f,lang),zones:["wall","shelf"],owned:true,count:n,cost:0});
  }
  return out;
}

function ensureRoom(s,catalog) {
  const x = s.roomLayout && typeof s.roomLayout === "object" && !Array.isArray(s.roomLayout) ? s.roomLayout : emptyRoom();
  const r={version:1,rev:number(x.rev),seeded:true,owned:ownedFurniture(x),styles:ownedStyles(x),style:"lavender",lighting:"auto",slots:{}};
  r.style=r.styles.includes(x.style)?x.style:"lavender";
  r.lighting=LIGHTS.includes(x.lighting)?x.lighting:"auto";
  const list=inventory(s,r,"en",catalog), known=new Map(list.filter(v=>v.owned).map(v=>[v.id,v]));
  // The initial arrangement includes a small sample of things already earned. It is never repeated
  // on reopening or later discoveries; after that the user decides what to display.
  if(x.seeded!==true) {
    r.slots={...BASE};
    [["gift","shelf1"],["find","shelf3"],["craft","shelf4"],["card","wall2"]].forEach(([kind,slot])=>{
      const first=list.find(v=>v.kind===kind);
      if(first)r.slots[slot]=first.id;
    });
  } else {
    const used=new Set();
    for(const slot of Object.keys(SLOTS)) {
      const id=x.slots?.[slot];
      if(typeof id==="string" && !used.has(id) && fits(known.get(id),slot)) { r.slots[slot]=id;used.add(id); }
    }
  }
  const oldSlots=x.slots&&typeof x.slots==="object"?x.slots:{};
  const sameSlots=Object.keys(oldSlots).length===Object.keys(r.slots).length&&Object.keys(SLOTS).every(k=>oldSlots[k]===r.slots[k]);
  if(x.seeded!==true||!sameSlots||x.style!==r.style||x.lighting!==r.lighting||
     JSON.stringify(x.owned)!==JSON.stringify(r.owned)||JSON.stringify(x.styles)!==JSON.stringify(r.styles)) r.rev++;
  s.roomLayout=r;
  return r;
}

function view(s,lang,character,catalog){
  const r=ensureRoom(s,catalog), list=inventory(s,r,lang,catalog);
  const reverse=Object.fromEntries(Object.entries(r.slots).map(([slot,id])=>[id,slot]));
  return {
    character:String(character??""),rev:r.rev,coins:number(s.coins),style:r.style,lighting:r.lighting,
    styles:Object.entries(STYLES).map(([id,f])=>({id,name:textOf(f,lang),cost:f.cost,owned:r.styles.includes(id)})),
    slots:Object.entries(SLOTS).map(([id,zone])=>({id,zone,item:r.slots[id]||null})),
    inventory:list.map(v=>({...v,slot:reverse[v.id]||null}))
  };
}

// Synchronous transactions have no await between balance validation, debit and state mutation.
// Every operation is server validated. A stale/replayed request cannot spend a second time.
function action(s,p,catalog){
  const fail=why=>({ok:false,why});
  const r=ensureRoom(s,catalog);
  if(!p||!Number.isSafeInteger(p.rev)||p.rev!==r.rev)return fail("stale");
  const balance=number(s.coins);
  const done=(cost=0)=>{
    if(cost)s.coins=balance-cost;
    r.rev++;
    return {ok:true,rev:r.rev,coins:number(s.coins)};
  };
  if(p.action==="buyFurniture"){
    const id=typeof p.id==="string"&&p.id.startsWith("f:")?p.id.slice(2):"";
    if(!validKey(id,FURNITURE))return fail("unknown");
    if(r.owned.includes(id))return fail("owned");
    const cost=FURNITURE[id].cost;
    if(balance<cost)return fail("coins");
    r.owned.push(id);
    return done(cost);
  }
  if(p.action==="style"){
    if(!validKey(p.id,STYLES))return fail("unknown");
    if(r.style===p.id)return fail("same");
    const cost=r.styles.includes(p.id)?0:STYLES[p.id].cost;
    if(balance<cost)return fail("coins");
    if(!r.styles.includes(p.id))r.styles.push(p.id);
    r.style=p.id;
    return done(cost);
  }
  if(p.action==="lighting"){
    if(!LIGHTS.includes(p.id))return fail("unknown");
    if(r.lighting===p.id)return fail("same");
    r.lighting=p.id;
    return done();
  }
  if(!validKey(p.slot,SLOTS))return fail("slot");
  if(p.action==="remove"){
    if(typeof p.id!=="string"||r.slots[p.slot]!==p.id)return fail("stale");
    delete r.slots[p.slot];
    return done();
  }
  if(p.action!=="place"||typeof p.id!=="string")return fail("unknown");
  const items=new Map(inventory(s,r,"en",catalog).filter(x=>x.owned).map(x=>[x.id,x]));
  const item=items.get(p.id);
  if(!item)return fail("notOwned");
  if(!fits(item,p.slot))return fail("zone");
  if(r.slots[p.slot]===p.id)return fail("same");
  const source=Object.keys(r.slots).find(k=>r.slots[k]===p.id);
  const previous=r.slots[p.slot];
  if(source)delete r.slots[source];
  // Moving to an occupied slot swaps when both placements fit. Otherwise the displaced item
  // simply returns to the available inventory; no purchased or collected item is lost.
  if(source&&previous&&fits(items.get(previous),source))r.slots[source]=previous;
  r.slots[p.slot]=p.id;
  return done();
}
module.exports={emptyRoom,ensureRoom,view,action,FURNITURE,STYLES,SLOTS};
