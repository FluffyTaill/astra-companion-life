// Companion Life — windows for what she does on the PC and for being near: her deeds and errands,
// reminders, what she knows of you, cards of moments, her theatre, guests, little games, chains.
// Loaded before app.js, like soulful.js.
const NEAR_I18N = {
  ru: {
    ntiles: { deeds: "Её дела на ПК", remind: "Напоминания", about: "Анкета о тебе", cards: "Карточки моментов", guests: "Гости" },
    nf: { routine: "Распорядок дня", chains: "Цепочки движений", startle: "Реакции: громкий звук, обида", backoff: "Говорит реже, если не отвечаешь", firstWeek: "Первая неделя знакомства", aboutYou: "Слова из анкеты о тебе",
      cards: "Карточки моментов", favSong: "Любимая песня", guests: "Гости" },
    nearGroup: "Рядом с тобой", busyNow: "По распорядку",
    deedsHint: "То, что она делает на компьютере сама. Всё выключено, пока ты не включишь.", deedsAsk: "Попроси её", deedsAskHint: "Это она делает только по твоей кнопке. То же можно попросить в чате Astra.",
    d: { musicCall: "Ставит музыку на паузу, когда ты в звонке, и возвращает после", musicNight: "Ночью делает музыку чуть тише (один раз)", screenOff: "Гасит экран, когда тебя долго нет", notes: "Оставляет записку-уведомление, если тебя нет 40 минут",
      noteDesk: "Кладёт записку ещё и файлом на рабочий стол (один файл)", wallpaper: "Меняет обои по времени суток из своей папки", morning: "При первом приходе за день открывает твой список" },
    offMin: "Гасить экран через, мин", listTitle: "Твой список: сайты, папки, программы", listHint: "По одному в строке: адрес сайта (https://…) или полный путь (C:\\…). Не больше восьми. Ничего другого она не откроет.", listSave: "Сохранить список",
    e: { pause: "⏯ Пауза / играть", next: "⏭ Следующий", prev: "⏮ Прошлый", quieter: "🔉 Тише", louder: "🔊 Громче", mute: "🔇 Без звука", screenOff: "🌙 Погасить экран", note: "💌 Записка сейчас" },
    timerMin: "мин", timerGo: "⏱ Таймер", offIn: "⏻ Выключить ПК через", offNo: "Отменить выключение", offAt: (t) => `ПК выключится в ${t}`, openIt: "Открыть",
    wallTitle: "Обои", wallHint: (n) => `Картинок в её папке: ${n}. Назови файл «утро», «день», «вечер» или «ночь», и он будет для этого времени; остальные идут по очереди.`, wallDir: "Открыть папку", wallNow: "Сменить сейчас", wallBack: "Вернуть мои обои",
    notesTitle: "Её последние записки", albumTip: "Фотографии на память она делает в окне «Альбом».",
    remHint: "Она скажет вслух и покажет уведомление Windows. Можно попросить и в чате Astra: «напомни в 18:30 про созвон».", remText: "о чём напомнить", remWhen: "когда", remEvery: "повтор",
    every: { 0: "один раз", 30: "каждые 30 мин", 60: "каждый час", 120: "каждые 2 часа", 180: "каждые 3 часа", 1440: "каждый день", 10080: "каждую неделю" }, remAdd: "Добавить", remNone: "Пока ничего не запланировано.", remBad: "Укажи текст и время в будущем", remTimer: "Таймер",
    aboutHint: "Заполни, что хочешь. Она будет иногда вспоминать это в своих словах, и ИИ Astra тоже это узнает.", ab: { food: "Любимая еда", drink: "Любимый напиток", game: "Любимая игра", pet: "Питомец (кто и как зовут)", hobby: "Увлечение", place: "Любимое место", music: "Любимая музыка" },
    aboutSave: "Сохранить", saved: "Сохранено",
    cardsHint: "Иногда из обычного дня выпадает карточка. Не чаще одной в день, а повторная превращается в монетки.", cardsGot: (a, b) => `Собрано ${a} из ${b}`, rare: { 1: "обычная", 2: "редкая", 3: "очень редкая" }, cardNo: "ещё не выпала",
    thHint: "Маленькая пьеса на минуту. Ты выбираешь реплики, а концовок у каждой три.", thEnds: "Концовки", thGo: "Играть", thEnd: (t) => `Конец: «${t}»`, thAgain: "Ещё раз", thNo: "Сейчас она не может играть", thUnknown: "???",
    guestsHint: "Отправь её карточку другу, у которого тоже Companion Life, а его карточку вставь сюда. Гостья придёт на день: она о ней расскажет и запишет в дневник. В карточке только имя и характер.", guestOut: "Собрать её в гости", guestCopied: "Карточка скопирована, отправь её другу. Файл лежит в папке визитов.",
    guestIn: "Принять гостью", guestPh: "вставь сюда карточку от друга", guestWhy: { bad: "Это не карточка гостя", today: "Сегодня гостья уже была", spirit: "Сейчас ей не до гостей" }, guestNow: (n) => `Сегодня в гостях: ${n}`, guestBook: "Гостевая книга", guestDir: "Папка визитов", guestFrom: (f) => `от ${f}`,
    miniTitle: "Игры прямо здесь", miniHint: (n) => `Монетки за победы: ещё ${n} сегодня.`, rps: { rock: "✊ Камень", scissors: "✌️ Ножницы", paper: "✋ Бумага" }, mDice: "🎲 Кости", mHeads: "🪙 Орёл", mTails: "🪙 Решка", mGuess: "🔢 Угадай число", mGuessGo: "Проверить", mCoins: (n) => ` +${n} 🪙`,
    chainsTitle: "Маленькие дела", chainsHint: "Несколько движений подряд, без слов. Раз в несколько часов она делает их сама.", chainNo: "В её наборе нет таких движений", chainBusy: "Сейчас не может"
  },
  en: {
    ntiles: { deeds: "Her deeds on the PC", remind: "Reminders", about: "About you", cards: "Cards of moments", guests: "Guests" },
    nf: { routine: "A day by the clock", chains: "Chains of movements", startle: "Reactions: a loud sound, a sulk", backoff: "Talks less when unanswered", firstWeek: "The first week", aboutYou: "Words from what she knows of you",
      cards: "Cards of moments", favSong: "Her favourite song", guests: "Guests" },
    nearGroup: "Being near", busyNow: "By her clock",
    deedsHint: "What she does on the computer by herself. All of it is off until you switch it on.", deedsAsk: "Ask her", deedsAskHint: "These she does only at your button. You can ask for the same in Astra's chat.",
    d: { musicCall: "Pauses the music while you are on a call, and brings it back after", musicNight: "Turns the music down a little at night (once)", screenOff: "Turns the screen off when you are long away", notes: "Leaves a note as a notice when you are away for 40 minutes",
      noteDesk: "Also puts the note as a file on the desktop (one file)", wallpaper: "Changes the wallpaper by the time of day, from her folder", morning: "Opens your list when you first come in the day" },
    offMin: "Screen off after, min", listTitle: "Your list: sites, folders, programs", listHint: "One per line: a web address (https://…) or a full path (C:\\…). Eight at most. She opens nothing else.", listSave: "Save the list",
    e: { pause: "⏯ Pause / play", next: "⏭ Next", prev: "⏮ Previous", quieter: "🔉 Quieter", louder: "🔊 Louder", mute: "🔇 Mute", screenOff: "🌙 Screen off", note: "💌 A note now" },
    timerMin: "min", timerGo: "⏱ Timer", offIn: "⏻ Turn the PC off in", offNo: "Cancel the shutdown", offAt: (t) => `The PC turns off at ${t}`, openIt: "Open",
    wallTitle: "Wallpaper", wallHint: (n) => `Pictures in her folder: ${n}. Name a file “morning”, “day”, “evening” or “night” and it is for that time; the rest take turns.`, wallDir: "Open the folder", wallNow: "Change now", wallBack: "Bring my wallpaper back",
    notesTitle: "Her latest notes", albumTip: "She takes pictures to remember in the “Album” window.",
    remHint: "She says it aloud and shows a Windows notice. You can also ask in Astra's chat: “remind me at 18:30 about the call”.", remText: "what to remind of", remWhen: "when", remEvery: "repeat",
    every: { 0: "once", 30: "every 30 min", 60: "every hour", 120: "every 2 hours", 180: "every 3 hours", 1440: "every day", 10080: "every week" }, remAdd: "Add", remNone: "Nothing is planned yet.", remBad: "Give a text and a time ahead", remTimer: "Timer",
    aboutHint: "Fill in what you like. She recalls it in her words now and then, and Astra's AI learns it too.", ab: { food: "Favourite food", drink: "Favourite drink", game: "Favourite game", pet: "A pet (who and what name)", hobby: "A hobby", place: "Favourite place", music: "Favourite music" },
    aboutSave: "Save", saved: "Saved",
    cardsHint: "Now and then an ordinary day brings a card. One a day at most, and a second copy turns into coins.", cardsGot: (a, b) => `${a} of ${b} collected`, rare: { 1: "common", 2: "rare", 3: "very rare" }, cardNo: "not yet",
    thHint: "A little play for a minute. You choose your lines, and each play has three endings.", thEnds: "Endings", thGo: "Play", thEnd: (t) => `The end: “${t}”`, thAgain: "Again", thNo: "She can't play now", thUnknown: "???",
    guestsHint: "Send her card to a friend who also has Companion Life, and paste their card here. The guest comes for a day: she tells you about her and writes it in the diary. A card holds a name and a character, nothing else.", guestOut: "Send her on a visit", guestCopied: "The card is copied, send it to your friend. The file is in the visits folder.",
    guestIn: "Welcome a guest", guestPh: "paste the card from your friend here", guestWhy: { bad: "This is not a guest card", today: "A guest has been here today", spirit: "She is in no state for guests" }, guestNow: (n) => `Visiting today: ${n}`, guestBook: "Guest book", guestDir: "Visits folder", guestFrom: (f) => `from ${f}`,
    miniTitle: "Games right here", miniHint: (n) => `Coins for wins: ${n} more today.`, rps: { rock: "✊ Rock", scissors: "✌️ Scissors", paper: "✋ Paper" }, mDice: "🎲 Dice", mHeads: "🪙 Heads", mTails: "🪙 Tails", mGuess: "🔢 Guess the number", mGuessGo: "Check", mCoins: (n) => ` +${n} 🪙`,
    chainsTitle: "Little doings", chainsHint: "A few movements in a row, without words. Every few hours she does them by herself.", chainNo: "Her set has no such movements", chainBusy: "Not now"
  }
};
const N = () => st.near || {};
const val = (id) => document.getElementById(id)?.value ?? "";

// ── her deeds on the PC, and errands ──
const deedCapability = {musicCall:["media","mic"],musicNight:["media","volume","mic"],screenOff:["screenOff","idle"],notes:["idle"],noteDesk:["idle"],wallpaper:["wallpaper"],morning:["desktopOpen","idle"]};
const errandCapability = {pause:"media",next:"media",prev:"media",quieter:"volume",louder:"volume",mute:"volume",screenOff:"screenOff",open:"desktopOpen",wall:"wallpaper",wallBack:"wallpaper",shutdown:"shutdown",shutdownNo:"shutdown"};
function deedsCard() {
  const D = N().deeds || { on: {}, list: [], notes: [] }, shut = D.shutdownAt;
  return `<div class="card"><div class="muted" style="margin-bottom:10px">${T("deedsHint")}</div>
    <div class="feats">${Object.keys(T("d")).map((k) => capSwitch(deedCapability[k],D.on[k], T("d")[k], `setDeeds({${k}: ${!D.on[k]}})`)).join("")}</div>
    ${D.on.screenOff && capOK(["screenOff","idle"]) ? `<div class="row" style="margin-top:10px"><span class="muted">${T("offMin")}</span><input class="text" id="offMin" type="number" min="5" max="120" value="${D.offMin}" style="width:90px" onchange="setDeeds({offMin: Number(this.value)})"></div>` : ""}
    <h2 style="margin-top:16px">${T("listTitle")}</h2><div class="muted" style="margin-bottom:8px">${CLPlatform.linux(st)?capCopy().pathHint:T("listHint")}</div>
    <textarea class="text" id="deedList" rows="4" style="width:100%" spellcheck="false">${esc((D.list || []).join("\n"))}</textarea>
    <div class="row" style="margin-top:8px"><button class="btn" onclick="setDeeds({list: val('deedList')})">${T("listSave")}</button>${(D.list || []).map((t, i) => `<button class="btn" title="${esc(t)}"${capDisabled("desktopOpen")} onclick="errand('open', ${i})">${T("openIt")}: ${esc(t.replace(/^https?:\/\//, "").split(/[\\/]/).filter(Boolean).pop() || t).slice(0, 24)}</button>`).join("")}</div>
    <h2 style="margin-top:16px">${T("wallTitle")}</h2><div class="muted" style="margin-bottom:8px">${T("wallHint")(D.wallPics || 0)}</div>
    <div class="row"><button class="btn"${capDisabled("desktopOpen")} onclick="call('openDir', {which: 'walls'})">${T("wallDir")}</button><button class="btn"${capDisabled("wallpaper")} onclick="errand('wall')">${T("wallNow")}</button>${D.wallBefore ? `<button class="btn"${capDisabled("wallpaper")} onclick="errand('wallBack')">${T("wallBack")}</button>` : ""}</div>
    ${(D.notes || []).length ? `<h2 style="margin-top:16px">${T("notesTitle")}</h2>${D.notes.map((n) => `<div class="jc-line"><span class="muted">${new Date(n.at).toLocaleString(lang)}</span><p class="jc-text" style="margin:4px 0">${esc(n.text)}</p></div>`).join("")}` : ""}
    <div class="muted" style="margin-top:12px">📷 ${T("albumTip")}</div></div>
  <div class="card"><h2>${T("deedsAsk")}</h2><div class="muted" style="margin-bottom:10px">${T("deedsAskHint")}</div>
    <div class="row">${Object.keys(T("e")).map((k) => `<button class="btn"${capDisabled(errandCapability[k])} onclick="errand('${k}')">${T("e")[k]}</button>`).join("")}</div>
    <div class="row" style="margin-top:10px"><input class="text" id="timerMin" type="number" min="1" max="600" value="10" style="width:80px" aria-label="${T("timerGo")}"><span class="muted">${T("timerMin")}</span><button class="btn" onclick="errand('timer', Number(val('timerMin')))">${T("timerGo")}</button></div>
    <div class="row" style="margin-top:10px">${shut ? `<span class="ok">${T("offAt")(new Date(shut).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" }))}</span><button class="btn primary"${capDisabled("shutdown")} onclick="errand('shutdownNo')">${T("offNo")}</button>`
      : `<button class="btn danger"${capDisabled("shutdown")} onclick="errand('shutdown', Number(val('offInMin')))">${T("offIn")}</button><input class="text" id="offInMin"${capDisabled("shutdown")} type="number" min="1" max="600" value="60" style="width:80px" aria-label="${T("offIn")}"><span class="muted">${T("timerMin")}</span>`}</div>${capNote(["media","volume","screenOff","shutdown","wallpaper","desktopOpen"])}</div>`;
}
async function setDeeds(patch) {
  if(Object.keys(patch).some(k=>deedCapability[k]&&!capOK(deedCapability[k])))return toast(capReason(Object.keys(patch).flatMap(k=>deedCapability[k]||[])));
  await call("setDeeds", { patch });
  await refresh();
}
async function errand(kind, arg) {
  if(!capOK(errandCapability[kind]))return toast(capReason(errandCapability[kind]));
  const r = await call("errand", { kind, arg });
  if (r.text) toast(r.text);
  await refresh();
}

// ── reminders ──
function remindCard() {
  const R = N().reminders || [], d = new Date(Date.now() + 3600000 - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  return `<div class="card"><div class="muted" style="margin-bottom:10px">${CLPlatform.linux(st)?(!capOK("notifications")?capCopy().reminder:(lang==="ru"?"Она скажет вслух и покажет системное уведомление. Можно попросить и в чате Astra.":"She speaks and shows a system notification. You can ask in Astra chat too.")):T("remHint")}</div>
    <div class="row"><input class="text" id="remText" style="flex:1;min-width:180px" maxlength="120" placeholder="${esc(T("remText"))}" aria-label="${esc(T("remText"))}">
      <input class="text" id="remAt" type="datetime-local" value="${d}" aria-label="${esc(T("remWhen"))}">
      <select class="text" id="remEvery" aria-label="${esc(T("remEvery"))}">${Object.entries(T("every")).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
      <button class="btn primary" onclick="addReminder()">${T("remAdd")}</button></div>
    <div style="margin-top:12px">${R.length ? R.map((r) => `<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid var(--line)"><span>${r.timer ? `⏱ ${T("remTimer")}` : esc(r.text)} <span class="muted">· ${new Date(r.at).toLocaleString(lang, { dateStyle: "short", timeStyle: "short" })}${r.every ? ` · ${T("every")[r.every]}` : ""}</span></span>
      <button class="btn danger" aria-label="✕ ${esc(r.text)}" onclick="delReminder('${r.id}')">✕</button></div>`).join("") : `<div class="muted">${T("remNone")}</div>`}</div></div>`;
}
async function addReminder() {
  const r = await call("addReminder", { text: val("remText"), at: new Date(val("remAt")).getTime(), every: Number(val("remEvery")) });
  if (!r) return toast(T("remBad"));
  await refresh();
}
async function delReminder(id) {
  await call("delReminder", { id });
  await refresh();
}

// ── what she knows of you ──
function aboutCard() {
  const A = N().about || {};
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("aboutHint")}</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${(N().aboutKeys || []).map((k) => `<label style="display:grid;gap:4px"><span class="muted">${T("ab")[k]}</span><input class="text" id="ab-${k}" maxlength="40" value="${esc(A[k] || "")}"></label>`).join("")}</div>
    <div class="row" style="margin-top:12px"><button class="btn primary" onclick="saveAbout()">${T("aboutSave")}</button></div></div>`;
}
async function saveAbout() {
  await call("setAbout", { about: Object.fromEntries((N().aboutKeys || []).map((k) => [k, val(`ab-${k}`)])) });
  toast(T("saved"));
  await refresh();
}

// ── cards of moments ──
function cardsCard() {
  const C = N().cards || [], got = C.filter((c) => c.n).length;
  return `<div class="card"><div class="muted" style="margin-bottom:6px">${T("cardsHint")}</div><div style="font-weight:700;margin-bottom:12px">${T("cardsGot")(got, C.length)}</div>
    <div class="tiles">${C.map((c) => `<div class="tile" style="cursor:default;${c.n ? "" : "opacity:.45"}" title="${c.n ? esc(c.text) : T("cardNo")}"><span class="tile-icon" aria-hidden="true">${c.n ? c.icon : "❔"}</span><span class="tile-name">${c.n ? esc(c.title) : T("thUnknown")}</span>
      <span class="tile-note">${c.n ? `${esc(c.text)}` : T("rare")[c.rare]}${c.n > 1 ? ` ×${c.n}` : ""}</span></div>`).join("")}</div></div>`;
}

// ── her theatre ──
let stageNow = null;
function theatreCard() {
  const P = N().plays || [], s = stageNow;
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("thHint")}</div>
    ${s ? `<div class="jc-ask"><div class="jc-say">${esc(s.line)}</div>${s.end ? `<div class="ok" style="margin:8px 0">${T("thEnd")(esc(s.title))}</div><div class="row"><button class="btn primary" onclick="stageGo('${s.id}')">${T("thAgain")}</button></div>`
      : `<div class="row" style="margin-top:8px">${s.options.map((o, i) => `<button class="btn primary" onclick="stageSay(${i})">${esc(o)}</button>`).join("")}</div>`}</div>` : ""}
    ${P.map((p) => `<div class="jc-line"><div class="row" style="justify-content:space-between"><b>${p.icon} ${esc(p.name)}</b><button class="btn" onclick="stageGo('${p.id}')">${T("thGo")}</button></div>
      <div class="muted" style="margin-top:4px">${T("thEnds")}: ${p.ends.map((e) => (e.got ? `«${esc(e.title)}»` : T("thUnknown"))).join(" · ")}</div></div>`).join("")}</div>`;
}
async function stageGo(id) {
  stageNow = await call("stage", { id });
  if (!stageNow) toast(T("thNo"));
  await refresh();
}
async function stageSay(n) {
  const r = await call("stage", { n });
  stageNow = r || null;
  await refresh();
}

// ── guests ──
function guestsCard() {
  const G = N().guests || [];
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("guestsHint")}</div>
    ${N().guest ? `<div class="ok" style="margin-bottom:10px">🚪 ${T("guestNow")(esc(N().guest))}</div>` : ""}
    <div class="row"><button class="btn primary" onclick="visitOut()">${T("guestOut")}</button><button class="btn"${capDisabled("desktopOpen")} onclick="call('openDir', {which: 'visits'})">${T("guestDir")}</button></div>
    <textarea class="text" id="guestText" rows="3" style="width:100%;margin-top:12px" spellcheck="false" placeholder="${esc(T("guestPh"))}" aria-label="${esc(T("guestPh"))}"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn" onclick="visitIn()">${T("guestIn")}</button></div>
    ${G.length ? `<h2 style="margin-top:16px">${T("guestBook")}</h2>${G.map((g) => `<div class="jc-line">🚪 <b>${esc(g.name)}</b> <span class="muted">· ${esc(g.day)}${g.from ? ` · ${T("guestFrom")(esc(g.from))}` : ""}</span></div>`).join("")}` : ""}</div>`;
}
async function visitOut() {
  const v = await call("visitOut");
  const box = document.getElementById("guestText");
  toast(capOK("clipboard")?T("guestCopied"):capCopy().guestManual);
  await refresh();
  if (document.getElementById("guestText") && box) document.getElementById("guestText").value = v.text;
}
async function visitIn() {
  const r = await call("visitIn", { text: val("guestText") });
  toast(r.ok ? r.text || T("guestNow")(r.name) : T("guestWhy")[r.why] || T("notNow"));
  await refresh();
}

// ── little games on the page (in the window of the games) ──
let miniSaid = "";
function miniCard() {
  return `<div class="card"><h2>${T("miniTitle")}</h2><div class="muted" style="margin-bottom:10px">${T("miniHint")(Math.max(0, N().miniLeft ?? 10))}</div>
    <div class="row">${Object.keys(T("rps")).map((k) => `<button class="btn" onclick="mini('rps', '${k}')">${T("rps")[k]}</button>`).join("")}</div>
    <div class="row" style="margin-top:8px"><button class="btn" onclick="mini('dice')">${T("mDice")}</button><button class="btn" onclick="mini('coin', 'heads')">${T("mHeads")}</button><button class="btn" onclick="mini('coin', 'tails')">${T("mTails")}</button></div>
    <form class="row" style="margin-top:8px" onsubmit="submitGuess(event)">
      <button type="button" class="btn" onclick="mini('guess')">${T("mGuess")}</button>
      <input class="text" id="guessN" type="number" min="1" max="10" step="1" required style="width:80px" aria-label="${T("mGuess")}">
      <button type="submit" class="btn">${T("mGuessGo")}</button>
    </form>
    ${miniSaid ? `<div class="jc-say" style="margin-top:12px" aria-live="polite">${esc(miniSaid)}</div>` : ""}</div>`;
}
function submitGuess(event) {
  event.preventDefault();
  const field = document.getElementById("guessN");
  if (field?.reportValidity()) mini("guess", field.valueAsNumber);
}
let miniBusy = false;
async function mini(kind, move) {
  if (miniBusy) return;
  miniBusy = true;
  try {
    const r = await call("mini", { kind, move });
    miniSaid = r.ok ? r.line + (r.coins ? T("mCoins")(r.coins) : "") : (T("pointerFail")[r.note] || T("notNow"));
    await refresh();
    if (kind === "guess" && r.ok && ["start", "resume", "higher", "lower", "invalid"].includes(r.answer))
      document.getElementById("guessN")?.focus();
  } catch { toast(T("notNow")); }
  finally { miniBusy = false; }
}

// ── chains (in the window of the scenes) ──
function chainsCard() {
  const C = N().chains || [];
  return `<div class="card"><h2>${T("chainsTitle")}</h2><div class="muted" style="margin-bottom:12px">${T("chainsHint")}</div><div class="tiles">${C.map((c) => `<button class="tile" ${c.fits ? "" : 'style="opacity:.5"'} onclick="playChain('${c.id}', ${c.fits})">
    <span class="tile-icon" aria-hidden="true">${c.icon}</span><span class="tile-name">${esc(c.name)}</span><span class="tile-note">${c.fits ? "&nbsp;" : "—"}</span></button>`).join("")}</div></div>`;
}
async function playChain(id, fits) {
  if (!fits) return toast(T("chainNo"));
  if (!(await call("chain", { id }))) toast(T("chainBusy"));
  await refresh();
}
