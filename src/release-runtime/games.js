'use strict';
// The round lives in backend memory; only validated answers can award a completed game.
// No player skill data, secrets, or transient round state is written to disk.
const {randomUUID}=require('node:crypto');
const KINDS=['pattern','pairs','catch-board'];
const TTL=120000, GAP=850;
const pick=(n,rnd)=>Math.min(n-1,Math.floor(rnd()*n));
const shuffle=(a,rnd)=>{for(let i=a.length-1;i>0;i--){const j=pick(i+1,rnd);[a[i],a[j]]=[a[j],a[i]];}return a;};
function create(kind,now=Date.now(),rnd=Math.random){
  if(!KINDS.includes(kind))return null;
  const r={kind,id:randomUUID(),rev:0,until:now+TTL,outcome:'playing',start:now};
  if(kind==='pattern'){
    r.pattern=Array.from({length:6},()=>pick(4,rnd));r.level=3;r.step=0;
    r.revealUntil=now+1600+500*r.level;
  }else if(kind==='pairs'){
    r.deck=shuffle([0,0,1,1,2,2,3,3],rnd);r.matched=[];r.open=[];r.attempts=0;r.unlock=0;
  }else{
    r.spot=pick(6,rnd);r.ready=now+700;r.until=now+8700;
  }
  return r;
}
function view(r,now=Date.now()){
  const a={ok:true,kind:r.kind,id:r.id,rev:r.rev,outcome:r.outcome,left:Math.max(0,r.until-now)};
  if(r.kind==='pattern')return {...a,level:r.level,step:r.step,preview:now<r.revealUntil&&r.outcome==='playing'?r.pattern.slice(0,r.level):[],revealMs:Math.max(0,r.revealUntil-now)};
  if(r.kind==='pairs'){
    const shown=r.open.length===2&&now>=r.unlock?[]:r.open;
    return {...a,attempts:r.attempts,matched:r.matched.length/2,lockMs:Math.max(0,r.unlock-now),cards:r.deck.map((v,i)=>({face:r.matched.includes(i)||shown.includes(i)?v:null,matched:r.matched.includes(i)}))};
  }
  return {...a,spot:now>=r.ready&&now<r.until&&r.outcome==='playing'?r.spot:null,wait:Math.max(0,r.ready-now)};
}
function move(r,p,now=Date.now()){
  if(!r||p.id!==r.id)return {ok:false,note:'stale'};
  if(p.action==='cancel'&&r.outcome==='playing'){r.outcome='cancelled';return view(r,now);}
  if(r.outcome!=='playing')return {ok:false,note:'stale'};
  if(now>=r.until){r.outcome=r.kind==='catch-board'?'miss':'cancelled';return view(r,now);}
  if(p.action==='state')return view(r,now);
  if(p.action!=='move'||p.rev!==r.rev||!Number.isInteger(p.index))return {ok:false,note:'stale'};
  const i=p.index;
  if(r.kind==='pattern'){
    if(now<r.revealUntil||i<0||i>3)return {ok:false,note:'early'};
    r.rev++;
    if(i!==r.pattern[r.step])r.outcome='miss';
    else if(++r.step>=r.level){
      if(r.level===6)r.outcome='win';
      else{r.step=0;r.level++;r.revealUntil=now+1600+500*r.level;}
    }
  }else if(r.kind==='pairs'){
    if(i<0||i>=8||r.matched.includes(i)||now<r.unlock)return {ok:false,note:'early'};
    if(r.open.length===2)r.open=[];
    if(r.open.includes(i))return {ok:false,note:'early'};
    r.rev++;r.open.push(i);
    if(r.open.length===2){
      r.attempts++;
      if(r.deck[r.open[0]]===r.deck[r.open[1]]){r.matched.push(...r.open);r.open=[];}
      else r.unlock=now+GAP;
      if(r.matched.length===8)r.outcome='win';
      else if(r.attempts>=9)r.outcome='miss';
    }
  }else{
    if(now<r.ready||i<0||i>5)return {ok:false,note:'early'};
    if(i!==r.spot)return view(r,now);
    r.rev++;r.outcome='win';
  }
  return view(r,now);
}
module.exports={KINDS,create,move,view};
