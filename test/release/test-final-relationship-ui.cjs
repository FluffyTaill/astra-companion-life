const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const {internals:i}=require('../../dist/index.js');
let s={life:'alive',bond:90,joy:45,social:45,coins:20,finds:[],gifts:[]};
const day='2026-12-26',today={work:20};let toast='',el={value:'Встреча <3'},ctx;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={character:'avatar',journey:{relationship:i.relationshipView(s,'ru',day,today)}};
const src=fs.readFileSync('ui/app.js','utf8');
const code=src.slice(src.indexOf('const RELATION_UI ='),src.indexOf('function bondCard()'));
ctx=vm.createContext({lang:'ru',st,esc,document:{getElementById:()=>el},call:async(n,p)=>{assert.equal(n,'relationshipSet');assert.equal(p.character,'avatar');return i.relationshipSet(s,p,day,today)},toast:t=>toast=t,refresh:async()=>st.journey.relationship=i.relationshipView(s,'ru',day,today)});
vm.runInContext(code,ctx);
const render=()=>vm.runInContext('relationshipCard()',ctx);
(async()=>{
 let html=render();assert(html.includes('Понимание без слов'));assert(html.includes('Ваша традиция'));assert(html.includes('id="relationship-phrase"'));
 await vm.runInContext("setRelationship('tradition','together')",ctx);assert.equal(s.relationship.tradition,'together');assert(render().includes('0/10'));
 await vm.runInContext("setRelationship('phrase')",ctx);assert.equal(s.relationship.phrase,'Встреча <3');assert(render().includes('Встреча &lt;3'));assert.equal(toast,'Сохранено');
 i.relationshipProgress(s,day,{work:30},'ru');await ctx.refresh();assert(render().includes('Сегодня уже выполнили'));
 s.bond=20;await ctx.refresh();html=render();assert(html.includes('Появится на уровне'));assert(!html.includes('id="relationship-phrase"'));
 console.log('PASS relationship UI stages, selecting tradition, escaped custom greeting, progress, locked controls');
})().catch(e=>{console.error(e);process.exit(1)});
