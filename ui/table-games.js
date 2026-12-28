// The same accessible board runs in the plugin page and the desktop widget's game surface.
const TableGames=(()=>{
 const copy={
 ru:{pattern:"Повтори узор",pairs:"Найди пары","catch-board":"Поймай сердечко · игровое поле",catch:"Поймай сердечко",hide:"Прятки",patternHow:"Запомни последовательность символов, затем повтори её. Четыре раунда — от трёх до шести символов.",pairsHow:"Найди четыре одинаковые пары. У вас девять попыток, времени достаточно.",catchHow:"Одно сердечко появится на поле. Нажми на него за восемь секунд. Запасной вариант, если окно на рабочем столе не открылось.",watch:"Запоминай…",repeat:"Теперь твоя очередь",find:"Открывай карточки",ready:"Сердечко летит…",hit:"Лови!",win:"Отлично, получилось!",miss:"Не получилось. Ещё раунд?",cancelled:"Игра отменена, без штрафов.",work:"Astra начала работу. Игра завершена без штрафа; можно начать после задачи.",stale:"Раунд уже закончился.",busy:"Сейчас идёт другая игра или персонаж занят.",off:"Сначала включи Companion Life.",tired:"Она устала. Дай ей отдохнуть.",early:"Секундочку…",lost:"Связь с плагином потеряна.",again:"Ещё раз",close:"Закрыть",start:"Начать",later:"Позже",offer:"Она предлагает поиграть:",turn:(a,b)=>`Узор ${a}/6 · ${b}/${a}`,tries:(a,b)=>`Пары ${a}/4 · попытки ${b}/9`,symbols:["Звезда","Луна","Цветок","Кристалл"],card:i=>`Карточка ${i}`,heart:"Сердечко",empty:"Пусто",desktop:"Игра на рабочем столе",desktopFail:"Не получилось открыть окно. Попробуй игровое поле."},
 en:{pattern:"Repeat the pattern",pairs:"Find the pairs","catch-board":"Catch the heart · game board",catch:"Catch the heart",hide:"Hide and Seek",patternHow:"Remember the symbols and repeat them. Four rounds, from three to six symbols.",pairsHow:"Find four matching pairs in nine attempts.",catchHow:"Click the heart within eight seconds. A fallback if the desktop window doesn't open.",watch:"Memorize…",repeat:"Your turn",find:"Turn the cards",ready:"The heart is coming…",hit:"Catch it!",win:"Nicely played!",miss:"Not this time. Another round?",cancelled:"Cancelled, no penalty.",work:"Astra is working. The game paused without a penalty; start again after the task.",stale:"This round has ended.",busy:"Another game is running or the avatar is busy.",off:"Turn on Companion Life first.",tired:"She's tired. Let her rest.",early:"One moment…",lost:"The plugin is not responding.",again:"Play again",close:"Close",start:"Start",later:"Later",offer:"She wants to play:",turn:(a,b)=>`Pattern ${a}/6 · ${b}/${a}`,tries:(a,b)=>`Pairs ${a}/4 · attempts ${b}/9`,symbols:["Star","Moon","Flower","Crystal"],card:i=>`Card ${i}`,heart:"Heart",empty:"Empty",desktop:"Desktop game",desktopFail:"Couldn't open the overlay. Try the game board."}
 };
 const glyph=["✦","☾","✿","◆"], sleep=ms=>new Promise(r=>setTimeout(r,ms));
 function mount(root,{language="ru",kind,call,close}){
  const t=copy[language]||copy.en;
  let round=null,disposed=false,busy=false, timer=null, tickAt=0, lastRev=-1, workPoll=0, pollingWork=false;
  root.classList.add("tg");
  root.innerHTML=`<header><div><span class="tg-eyebrow">COMPANION LIFE</span><h2></h2></div><button class="btn tg-close" type="button"></button></header><p class="tg-how"></p><div class="tg-board" role="group"></div><div class="tg-footer"><div class="tg-text"><b class="tg-progress"></b><div class="tg-status" role="status" aria-live="polite"></div></div><button class="btn primary tg-restart" type="button"></button></div>`;
  const board=root.querySelector(".tg-board"),status=root.querySelector(".tg-status"),prog=root.querySelector(".tg-progress"),start=root.querySelector(".tg-restart");
  root.querySelector("h2").textContent=t[kind];root.querySelector(".tg-how").textContent=t[kind==="pattern"?"patternHow":kind==="pairs"?"pairsHow":"catchHow"];
  root.querySelector(".tg-close").textContent=t.close;root.querySelector(".tg-close").onclick=close;
  start.textContent=t.start;
  const buttons=Array.from({length:kind==="pattern"?4:kind==="pairs"?8:6},(_,i)=>{
    const b=document.createElement("button");b.type="button";b.className="tg-cell";b.dataset.index=i;
    b.onclick=()=>send("move",i);board.appendChild(b);return b;
  });
  board.dataset.kind=kind;board.setAttribute("aria-label",t[kind]);
  function paint(){
    if(disposed)return;const r=round,live=r?.outcome==="playing",dt=performance.now()-tickAt;
    start.hidden=!!live;start.disabled=busy;
    const view=(r&&live)?r:null;
    if(view){
      const remaining=Math.max(0,Math.ceil((view.left-dt)/1000));
      prog.textContent=kind==="pattern"?t.turn(view.level,view.step):kind==="pairs"?t.tries(view.matched,view.attempts):`${remaining} s`;
    }
    let reveal=-1;
    if(kind==="pattern"&&view?.preview?.length&&dt<view.revealMs){
      const position=Math.floor(Math.max(0,dt-400)/500);
      if(dt>=400&&position<view.preview.length&&(dt-400)%500<390)reveal=view.preview[position];
      status.textContent=t.watch;
    }else if(view)status.textContent=kind==="pattern"?t.repeat:kind==="pairs"?t.find:view.spot===null?t.ready:t.hit;
    buttons.forEach((b,i)=>{
      let face=null,matched=false,present=false,disabled=!view||busy;
      if(kind==="pattern"){
        face=i;present=reveal===i;disabled ||= !!view?.preview?.length;
        b.setAttribute("aria-label",t.symbols[i]);
      }else if(kind==="pairs"){
        face=view?.cards?.[i]?.face??null;matched=!!view?.cards?.[i]?.matched;
        disabled ||= matched||face!==null||dt<(view?.lockMs||0);
        b.setAttribute("aria-label",t.card(i+1)+(face===null?"":": "+t.symbols[face]));
      }else{
        present=view?.spot===i;disabled ||= !present;
        b.setAttribute("aria-label",t.card(i+1)+": "+(present?t.heart:t.empty));
      }
      b.classList.toggle("lit",present);b.classList.toggle("matched",matched);b.classList.toggle("revealed",face!==null);
      const label=kind==="catch-board"?(present?"♥":"·"):face===null?"?":glyph[face];
      if(b.textContent!==label)b.textContent=label;
      b.dataset.symbol=face===null?"":face;b.disabled=!!disabled;
    });
  }
  function end(r){
    round=null;prog.textContent="";status.textContent=(t[r.note]||t[r.outcome]||t.lost)+(r.coins?` +${r.coins} 🪙`:"");
    start.textContent=t.again;start.hidden=false;paint();
  }
  async function send(action,index){
    if(disposed||busy||(!round&&action!=="start"))return;
    busy=true;const old=round;
    try{
      const r=await call("tableGame",action==="start"?{action,kind}:{action,id:old.id,rev:old.rev,index});
      if(disposed){if(action==="start"&&r.ok&&r.id)call("tableGame",{action:"cancel",id:r.id}).catch(()=>{});return;}
      if(!r?.ok){
        if(r?.note!=="early")end({note:r?.note||"lost"});
      }else if(r.outcome!=="playing")end(r);
      else{round=r;tickAt=performance.now();lastRev=r.rev;paint();}
    }catch{if(!disposed)end({note:"lost"});}
    finally{busy=false;if(!disposed)paint();}
  }
  start.onclick=()=>send("start");
  timer=setInterval(()=>{
    if(disposed||!round||busy)return;
    const now=performance.now(),d=now-tickAt;paint();
    if(!pollingWork&&now-workPoll>1500){
      pollingWork=true;workPoll=now;
      call("soulNow",{}).then(n=>{if(!disposed&&round&&n?.director?.work?.active)send("state");}).catch(()=>{}).finally(()=>pollingWork=false);
    }
    if(d>=round.left||(kind==="pattern"&&round.preview?.length&&d>=round.revealMs)||
       (kind==="pairs"&&round.lockMs>0&&d>=round.lockMs)||(kind==="catch-board"&&round.spot===null&&d>=round.wait))send("state");
  },60);
  paint();return ()=>{disposed=true;clearInterval(timer);if(round)call("tableGame",{action:"cancel",id:round.id}).catch(()=>{});};
 }
 return {mount,copy};
})();
