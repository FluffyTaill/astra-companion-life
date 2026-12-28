// Companion Life — windows for the finer things: what is on and off, things and scenes, habits, what she
// thinks of you, her diary and its cards, the AI that looks at the screen, her character for Astra.
// Loaded before app.js, like windows.js.
const SOULFUL_I18N = {
  ru: {
    stiles: { items: "Порадовать её", scenes: "Сценки", opinions: "Что она о тебе думает", habits: "Её привычки", features: "Что включено" },
    dayIs: (m) => `день сегодня: ${m}`, playing: "Играет",
    itemsHint: "Каждая вещь радует по-своему, а ответ зависит от её настроения сегодня. Бесплатно, но не подряд.", itemWait: (m) => `через ${m < 60 ? `${m} мин` : `${Math.ceil(m / 60)} ч`}`,
    scenesHint: "Маленькие представления на полминуты. Раз в пару дней она затевает их сама.", sceneNow: "Идёт представление", sceneNo: "Сейчас не может: занята или устала",
    opHint: "Раз в несколько дней она делает вывод о тебе, и всегда говорит, почему. Ты решаешь, правда ли это.", opYes: "Верно", opNo: "Не так", opNone: "Пока присматривается. Ей нужно несколько дней вместе.", opKnows: "Знает точно", opWrong: "Ошиблась", artists: "Чаще всего слушаете",
    habHint: "Привычки появляются сами, со временем. У каждой они свои.", habNone: "Ещё не завелись.", habNext: (d) => `Следующая появится на ${d}-й день вместе.`, habSince: (d) => `с ${d}-го дня`,
    herDiary: "Её дневник", herNone: "Первая запись появится завтра, о сегодняшнем дне.", numbers: "Дни в цифрах", card: "Сделать открытку", cardSave: "Сохранить картинку", cardOpen: "Открыть папку", cardSaved: "Сохранено в Документы\\Companion Life\\cards",
    featHint: "Выключи всё, что не нравится. Остальное продолжит работать.", featAll: "Включить всё", featNone: "Выключить всё", featHere: "Управление",
    fgroups: { alive: "Какая она", meet: "Что она придумывает", about: "Что говорит о тебе", body: "Самочувствие", big: "Большие функции" },
    f: { dayMood: "Настроение на день", habits: "Свои привычки", gestures: "Движения под слова", sleep: "Засыпает, пока тебя нет", patStage: "Смущается, если гладить подряд", musings: "Мысли вслух", sulk: "Может обидеться", hobby: "Увлечения", wishes: "Просьбы и желания", affection: "Тёплые слова", greetings: "Приветствия", surprises: "Сюрприз при встрече", choices: "Вопросы с выбором", scenes: "Сама затевает сценки", finds: "Находки для полки", gifts: "Маленькие подарки тебе", letters: "Письмо раз в неделю", secrets: "Секреты", story: "Напоминает о новой главе", dream: "Копит на общую мечту", ach: "Объявляет достижения", plans: "Спрашивает о твоих планах", recall: "Вспоминает, что ты рассказывал", opinions: "Делает выводы о тебе", media: "Знает, что играет (название и исполнитель)", typing: "Замечает, что долго печатаешь или застрял", breaks: "Напоминает об отдыхе", late: "Отправляет спать ночью", bedtime: "Помнит, когда ты обычно ложишься", pc: "Замечает звук, батарею и кучу окон", evening: "Подводит итоги вечером", dayPlan: "Спрашивает план на день", focus: "Молчит, когда ты увлечён работой", ills: "Может заболеть", selfCare: "Сама ест и лечится из запасов",
      on: "Живёт своей жизнью", talk: "Говорит вслух", weather: "Погода влияет на неё", apps: "Говорит о твоих программах", care: "Напоминает пить воду и беречь глаза", games: "Спрашивает, как прошла игра", play: "Мини-игры", questions: "Задаёт вопросы", voiceMood: "Голос по настроению", sky: "Огоньки и звёзды вокруг", chatTone: "Чувствует тон твоих сообщений Astra", lifeMemory: "Замечает в чате планы и темы", eyes: "Смотрит на экран", album: "Снимает особые моменты" },
    you: "Как о тебе говорить", youAre: { "": "как написано", he: "он", she: "она" },
    syncTitle: "Характер в самой Astra", syncSame: "Совпадает: в чате Astra она такая же.", syncDiff: "Отличается от того, что здесь.", syncEmpty: "В Astra личность не задана.", syncWhy: "Astra не разрешает плагинам менять личность ИИ, поэтому последний шаг за тобой: скопируй, открой в Astra ИИ → Личность, вставь и сохрани.", syncCopy: "Скопировать для Astra", syncCopied: "Скопировано. Теперь в Astra: ИИ → Личность, вставь и сохрани.", syncPull: "Взять из Astra сюда",
    eTitle: "Кто смотрит", eNow: (n, m) => `Сейчас: ${n}${m && m !== "-" ? `, ${m}` : ""}`, eLocal: "Программа на этом ПК", eLocalHint: "Без ключа и без интернета, снимок не покидает компьютер. Подойдут Ollama, LM Studio, KoboldCpp, llama.cpp, Jan и vLLM.", eFind: "Найти программы", eFinding: "Ищу…", eNone: "Ничего не нашла. Запусти программу и включи в ней сервер, потом нажми ещё раз. В LM Studio это вкладка Developer.", eSees: "видит картинки", eBlind: "Модели без пометки картинок, скорее всего, не понимают.", eNoModel: "Моделей, которые видят картинки, тут нет.",
    ePull: "Скачать qwen3-vl:2b, около 2 ГБ", ePulling: (n) => `Скачиваю: ${n}%`, ePullErr: (e) => `Не скачалась: ${e}`, eOwn: "Свой адрес", eOwnPh: "http://localhost:5000/v1", eModelPh: "название модели", eUse: "Выбрать", eText: "Без ИИ для картинок", eTextHint: "Windows сама прочитает текст в окне, и Astra заговорит о нём. Ничего ставить не надо, но картинку и видео так не понять.", eCloud: "Облако", eCloudHint: "Лучше всех понимает картинку, но снимок уходит в интернет. Ключ впиши в Astra: Настройки → Плагины → Companion Life.", eWarn: "Прочитанный текст уйдёт тому ИИ, который работает в чате Astra."
  },
  en: {
    stiles: { items: "Amuse her", scenes: "Little scenes", opinions: "What she thinks of you", habits: "Her habits", features: "What is on" },
    dayIs: (m) => `today is ${m}`, playing: "Playing",
    itemsHint: "Each thing pleases her in its own way, and her answer goes with her mood today. Free, but not in a row.", itemWait: (m) => `in ${m < 60 ? `${m} min` : `${Math.ceil(m / 60)} h`}`,
    scenesHint: "Half-minute performances. Every couple of days she starts one herself.", sceneNow: "The show is on", sceneNo: "Not now: she is busy or tired",
    opHint: "Every few days she comes to a conclusion about you, always with the reason. You say whether it's true.", opYes: "True", opNo: "Not so", opNone: "Still watching. She needs a few days with you.", opKnows: "Knows for sure", opWrong: "Was wrong", artists: "You listen to most",
    habHint: "Habits come by themselves, with time. Everyone's are different.", habNone: "None yet.", habNext: (d) => `The next one comes on day ${d} together.`, habSince: (d) => `since day ${d}`,
    herDiary: "Her diary", herNone: "The first entry comes tomorrow, about today.", numbers: "Days in numbers", card: "Make a card", cardSave: "Save the picture", cardOpen: "Open the folder", cardSaved: "Saved to Documents\\Companion Life\\cards",
    featHint: "Switch off whatever you don't like. The rest keeps working.", featAll: "All on", featNone: "All off", featHere: "Controls",
    fgroups: { alive: "What she is like", meet: "What she comes up with", about: "What she says about you", body: "Her health", big: "Big functions" },
    f: { dayMood: "A mood for the day", habits: "Habits of her own", gestures: "Movements with words", sleep: "Falls asleep while you're away", patStage: "Gets shy when patted in a row", musings: "Thoughts aloud", sulk: "May sulk", hobby: "Hobbies", wishes: "Wishes", affection: "Warm words", greetings: "Greetings", surprises: "A surprise when you meet", choices: "Questions with a choice", scenes: "Starts scenes herself", finds: "Finds for the shelf", gifts: "Little gifts for you", letters: "A weekly letter", secrets: "Secrets", story: "Tells of a new chapter", dream: "Saves for the shared dream", ach: "Announces achievements", plans: "Asks about your plans", recall: "Recalls what you told her", opinions: "Draws conclusions about you", media: "Knows what plays (title and artist)", typing: "Notices long typing or being stuck", breaks: "Reminds you to rest", late: "Sends you to bed at night", bedtime: "Remembers your usual bedtime", pc: "Notices sound, battery and many windows", evening: "Sums up the evening", dayPlan: "Asks for the day's plan", focus: "Keeps quiet when you're absorbed", ills: "May fall ill", selfCare: "Eats and takes medicine from supplies herself",
      on: "Lives a life of her own", talk: "Talks aloud", weather: "Weather affects her", apps: "Talks about your programs", care: "Reminds of water and eyes", games: "Asks how the game went", play: "Little games", questions: "Asks questions", voiceMood: "Voice by mood", sky: "Lights and stars around her", chatTone: "Feels the tone of your messages to Astra", lifeMemory: "Notices plans and topics in the chat", eyes: "Looks at the screen", album: "Takes pictures of special moments" },
    you: "How to refer to you", youAre: { "": "as written", he: "he", she: "she" },
    syncTitle: "The character in Astra itself", syncSame: "The same: she is like this in Astra's chat too.", syncDiff: "Different from what is here.", syncEmpty: "No personality is set in Astra.", syncWhy: "Astra does not let plugins change the AI's personality, so the last step is yours: copy, open AI → Personality in Astra, paste and save.", syncCopy: "Copy for Astra", syncCopied: "Copied. Now in Astra: AI → Personality, paste and save.", syncPull: "Take Astra's here",
    eTitle: "Who looks", eNow: (n, m) => `Now: ${n}${m && m !== "-" ? `, ${m}` : ""}`, eLocal: "A program on this PC", eLocalHint: "No key and no internet, the picture never leaves the computer. Ollama, LM Studio, KoboldCpp, llama.cpp, Jan and vLLM will do.", eFind: "Find programs", eFinding: "Looking…", eNone: "Found nothing. Start the program and switch its server on, then try again. In LM Studio it is the Developer tab.", eSees: "sees pictures", eBlind: "Models without the mark most likely don't understand pictures.", eNoModel: "No models that see pictures here.",
    ePull: "Download qwen3-vl:2b, about 2 GB", ePulling: (n) => `Downloading: ${n}%`, ePullErr: (e) => `Download failed: ${e}`, eOwn: "Your own address", eOwnPh: "http://localhost:5000/v1", eModelPh: "model name", eUse: "Use", eText: "Without a picture AI", eTextHint: "Windows itself reads the text in the window, and Astra talks about it. Nothing to install, but pictures and video can't be understood this way.", eCloud: "Cloud", eCloudHint: "Understands pictures best, but the picture goes over the internet. Enter the key in Astra: Settings → Plugins → Companion Life.", eWarn: "The text read goes to the AI behind Astra's chat."
  }
};
const Z = () => st.soulful || {};
const sw = (on, label, click) => `<div class="opt sw"><div class="switch ${on ? "on" : ""}" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}" tabindex="0" onkeydown="(event.key === ' ' || event.key === 'Enter') && (event.preventDefault(), this.click())" onclick="${click}"></div><span>${label}</span></div>`;

// ── what is on: everything in one window ──
const featureCapability = {apps:"foreground",games:"foreground",eyes:["screenshots","foreground"],album:"screenshots",media:"media",typing:"idle",focus:"idle",sleep:"idle",favSong:"media"};
const BIG = ["on", "talk", "games", "play", "questions", "weather", "apps", "care", "voiceMood", "sky", "chatTone", "lifeMemory", "eyes", "album"];
function featuresCard() {
  const F = Z().features || {}, V = Z().feats || {}, S = st.soul || {};
  return `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="muted">${T("featHint")}</span><span class="row"><button class="btn" onclick="allFeats(true)">${T("featAll")}</button><button class="btn" onclick="allFeats(false)">${T("featNone")}</button></span></div>
    <h2 style="margin-top:14px">${T("fgroups").big}</h2><div class="feats">${BIG.map((k) => capSwitch(featureCapability[k],S[k], T("f")[k], `setSoul({${k}: ${!S[k]}})`)).join("")}</div>
    ${Object.entries(F).map(([g, ids]) => `<h2 style="margin-top:18px">${T("fgroups")[g]}</h2><div class="feats">${ids.map((k) => capSwitch(featureCapability[k],V[k], T("f")[k], `setFeat('${k}', ${!V[k]})`)).join("")}</div>`).join("")}</div>`;
}
// the switches that belong to one window, at its foot
function featFoot(ids) {
  const V = Z().feats || {};
  return ids?.length ? `<div class="feat-foot"><div class="muted">${T("featHere")}</div><div class="feats">${ids.map((k) => capSwitch(featureCapability[k],V[k], T("f")[k], `setFeat('${k}', ${!V[k]})`)).join("")}</div></div>` : "";
}
const setFeat = (id, on) => capOK(featureCapability[id])?setSoul({ feats: { [id]: on } }):toast(capReason(featureCapability[id]));
const allFeats = (on) => setSoul({ feats: Object.fromEntries(Object.values(Z().features || {}).flat().filter(k=>capOK(featureCapability[k])).map((k) => [k, on])) });

// ── things and scenes ──
function itemsCard() {
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("itemsHint")}</div><div class="tiles">${(Z().items || []).map((i) => `<button class="tile" onclick="giveItem('${i.id}')" ${i.wait ? 'style="opacity:.6"' : ""}>
    <span class="tile-icon" aria-hidden="true">${i.icon}</span><span class="tile-name">${esc(i.name)}</span><span class="tile-note">${i.wait ? T("itemWait")(i.wait) : "&nbsp;"}</span></button>`).join("")}</div></div>`;
}
async function giveItem(id) {
  const r = await call("giveItem", { id });
  toast(r.text || T("notNow"));
  await refresh();
}
function scenesCard() {
  const on = Z().scene;
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("scenesHint")}</div>${on ? `<div class="ok">${T("sceneNow")}</div>` : ""}<div class="tiles">${(Z().scenes || []).map((x) => `<button class="tile" onclick="playScene('${x.id}')" ${on ? "disabled" : ""}><span class="tile-icon" aria-hidden="true">${x.icon}</span><span class="tile-name">${esc(x.name)}</span><span class="tile-note">&nbsp;</span></button>`).join("")}</div></div>`;
}
async function playScene(id) {
  if (!(await call("scene", { id }))) toast(T("sceneNo"));
  await refresh();
}

// ── habits, and what she thinks of you ──
function habitsCard() {
  const H = Z().habits || [], next = Z().habitNext;
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("habHint")}</div>${H.length ? `<div class="ach">${H.map((h) => `<div><b>${h.icon} ${esc(h.name)}</b><span class="muted">${T("habSince")(h.since)}</span></div>`).join("")}</div>` : `<div>${T("habNone")}</div>`}
    ${next ? `<div class="muted" style="margin-top:12px">${T("habNext")(next)}</div>` : ""}</div>`;
}
function opinionsCard() {
  const o = Z().opinion, L = Z().opinions || [], yes = L.filter((x) => x.yes), no = L.filter((x) => !x.yes), A = Z().artists || [];
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("opHint")}</div>
    ${o ? `<div class="jc-ask"><div class="jc-say">${esc(o.text)}</div><div class="muted" style="margin-bottom:8px">${esc(o.why)}</div><div class="row"><button class="btn primary" onclick="answerOpinion(true)">${T("opYes")}</button><button class="btn" onclick="answerOpinion(false)">${T("opNo")}</button></div></div>` : L.length ? "" : `<div>${T("opNone")}</div>`}
    ${yes.length ? `<h2 style="margin-top:14px">${T("opKnows")}</h2>${yes.map((x) => `<div class="jc-line">${esc(x.text)}</div>`).join("")}` : ""}${no.length ? `<h2 style="margin-top:14px">${T("opWrong")}</h2>${no.map((x) => `<div class="jc-line muted"><s>${esc(x.text)}</s></div>`).join("")}` : ""}
    ${A.length ? `<h2 style="margin-top:14px">${T("artists")}</h2><div class="row">${A.map((a) => `<span class="chip" style="cursor:default">🎵 ${esc(a.name)} · ${a.n}</span>`).join("")}</div>` : ""}</div>`;
}
async function answerOpinion(yes) {
  const t = await call("answerOpinion", { yes });
  if (t) toast(t);
  await refresh();
}

// ── her diary, and a card of a day ──
let cardDay = "";
function herDiaryCard() {
  const D = Z().diary || [];
  return `<div class="card"><h2>${T("herDiary")}</h2>${D.length ? D.slice(0, 14).map((d) => `<div class="jc-line"><div class="row" style="justify-content:space-between"><span class="muted">${esc(d.day)} ${d.icon}</span><button class="btn" onclick="cardDay = cardDay === '${d.day}' ? '' : '${d.day}'; render()">${T("card")}</button></div>
    <p class="jc-text" style="margin:4px 0 8px">${esc(d.text)}</p>${cardDay === d.day ? `<img id="cardPic" alt="${esc(d.text)}" src="${drawCard(d)}" style="width:min(320px,100%);border-radius:14px;display:block;margin-bottom:8px"><div class="row"><button class="btn primary" onclick="saveDayCard()">${T("cardSave")}</button><button class="btn"${capDisabled("desktopOpen")} onclick="call('openCards')">${T("cardOpen")}</button></div>` : ""}</div>`).join("") : `<div class="muted">${T("herNone")}</div>`}</div>
    <h2 style="font-size:15px">${T("numbers")}</h2>`;
}
const CARD_SKY = { "🌞": ["#ff9a5a", "#ffd479"], "☁️": ["#5b7fb9", "#c4d7f2"], "😼": ["#8a3ffc", "#ff7ab6"], "🌷": ["#d8628f", "#ffd1dc"], "🌧️": ["#37475a", "#7f93a8"], "🌙": ["#1b1f4b", "#5d5aa8"], "🔥": ["#b3261e", "#ff9d4d"], "": ["#3b3a78", "#8b7cff"] };
let cardCache = {};
function drawCard(d) {
  const key = d.day + d.text + lang;
  if (cardCache[key]) return cardCache[key];
  const W = 1080, H = 1350, c = document.createElement("canvas"), g = c.getContext("2d"), [a, b] = CARD_SKY[d.icon] || CARD_SKY[""], her = st.persona?.herName || "";
  Object.assign(c, { width: W, height: H });
  const sky = g.createLinearGradient(0, 0, W * 0.4, H);
  sky.addColorStop(0, a);
  sky.addColorStop(1, b);
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  // a few lights, the same for the same day
  let seed = [...d.day].reduce((x, ch) => (x * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 46; i++) {
    g.globalAlpha = 0.12 + rnd() * 0.4;
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(rnd() * W, rnd() * H * 0.45, 2 + rnd() * 7, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
  g.font = "150px 'Segoe UI Emoji', sans-serif";
  g.textAlign = "center";
  g.fillStyle = "#fff";
  g.fillText(d.icon || "💜", W / 2, 300);
  g.font = "600 40px 'Segoe UI', sans-serif";
  g.fillText(d.day.split("-").reverse().join("."), W / 2, 400);
  g.fillStyle = "rgba(12,12,28,.5)";
  g.beginPath();
  g.roundRect(70, 460, W - 140, 730, 44);
  g.fill();
  // the words, as large as they fit
  g.textAlign = "left";
  g.fillStyle = "#fff";
  for (let size = 54; size >= 30; size -= 2) {
    g.font = `500 ${size}px 'Segoe UI', sans-serif`;
    const lines = [];
    let line = "";
    for (const w of d.text.split(" ")) {
      if (g.measureText(`${line} ${w}`).width > W - 260 && line) {
        lines.push(line);
        line = w;
      } else line = line ? `${line} ${w}` : w;
    }
    lines.push(line);
    const step = size * 1.42;
    if (lines.length * step > 630 && size > 30) continue;
    const top = 460 + (730 - lines.length * step) / 2 + size;
    lines.forEach((l, i) => g.fillText(l, 130, top + i * step));
    break;
  }
  g.textAlign = "center";
  g.font = "600 38px 'Segoe UI', sans-serif";
  g.fillText(her ? `${her} 💜` : "💜", W / 2, 1275);
  return (cardCache = { [key]: c.toDataURL("image/jpeg", 0.9) })[key];
}
async function saveDayCard() {
  const d = (Z().diary || []).find((x) => x.day === cardDay);
  await call("saveCardImage", { day: cardDay, data: drawCard(d) });
  toast(T("cardSaved"));
}

// ── her character in Astra itself ──
function syncCard() {
  const s = Z().sync || {};
  return `<div class="card"><h2>${T("syncTitle")}</h2><div class="${s.same ? "ok" : "notice"}">${s.same ? T("syncSame") : s.empty ? T("syncEmpty") : T("syncDiff")}</div>
    ${s.same ? "" : `<div class="muted" style="margin-bottom:10px">${T("syncWhy")}</div><div class="row"><button class="btn primary" onclick="copyPersona()">${T("syncCopy")}</button>${s.empty ? "" : `<button class="btn" onclick="pullAstra().then(refresh)">${T("syncPull")}</button>`}</div>`}</div>`;
}
async function copyPersona() {
  await call("copyPersona");
  toast(T("syncCopied"));
}
function youCard() {
  const v = st.soul?.userIs || "";
  return `<div class="card"><h2>${T("you")}</h2><div class="row">${["", "he", "she"].map((k) => `<span class="chip ${v === k ? "on" : ""}" onclick="setSoul({userIs: '${k}'})">${T("youAre")[k]}</span>`).join("")}</div></div>`;
}

// ── who looks at the screen ──
let finding = false, ownUrl = "", ownModel = "";
function eyesChoice() {
  const E = st.eyes || {}, F = E.found, P = E.pull, is = (id, m) => E.id === id && (!m || E.model === m);
  const ollama = F?.find((f) => f.id === "ollama");
  return `<div class="card"><h2>${T("eTitle")}</h2><div class="${E.why ? "notice" : "ok"}">${E.why ? T("eyesWhy")[E.why] : esc(T("eNow")(E.name, E.model))}</div>
    <h2 style="margin-top:16px">🖥️ ${T("eLocal")}</h2><div class="muted" style="margin-bottom:8px">${T("eLocalHint")}</div>
    <button class="btn" ${finding ? "disabled" : ""} onclick="findEyes()">${finding ? T("eFinding") : T("eFind")}</button>
    ${F && !F.length ? `<div class="muted" style="margin-top:8px">${T("eNone")}</div>` : ""}
    ${(F || []).map((f) => `<div style="margin-top:12px"><b>${esc(f.name)}</b><div class="row" style="margin-top:6px">${f.models.map((m) => `<span class="chip ${is(f.id, m.name) ? "on" : ""}" onclick="useEyes({provider: '${f.id}', model: ${js(m.name)}})">${m.sees ? "👁 " : ""}${esc(m.name)}</span>`).join("")}</div>${f.models.some((m) => m.sees) ? "" : `<div class="muted" style="margin-top:6px">${T("eNoModel")}</div>`}</div>`).join("")}
    ${F?.some((f) => f.models.some((m) => !m.sees)) ? `<div class="muted" style="margin-top:8px">👁 ${T("eSees")}. ${T("eBlind")}</div>` : ""}
    ${ollama && !ollama.models.some((m) => m.name.startsWith("qwen3-vl")) ? `<div style="margin-top:10px">${P?.busy ? `<span class="muted">${T("ePulling")(P.part)}</span>` : `<button class="btn" onclick="pullEyes()">${T("ePull")}</button>`}${P?.error ? `<div class="err" style="margin-top:8px">${esc(T("ePullErr")(P.error))}</div>` : ""}</div>` : ""}
    <details style="margin-top:12px"><summary class="muted">${T("eOwn")}</summary><div class="row" style="margin-top:8px"><input class="text" style="flex:2;min-width:200px" value="${esc(ownUrl || E.chosen?.url || "")}" placeholder="${T("eOwnPh")}" oninput="ownUrl = this.value"><input class="text" style="flex:1;min-width:140px" value="${esc(ownModel || (E.chosen?.provider === "custom" ? E.chosen.model : ""))}" placeholder="${T("eModelPh")}" oninput="ownModel = this.value"><button class="btn" onclick="useEyes({provider: 'custom', url: ownUrl || st.eyes.chosen?.url, model: ownModel || st.eyes.chosen?.model})">${T("eUse")}</button></div></details>
    <h2 style="margin-top:18px">🔤 ${T("eText")}</h2><div class="muted" style="margin-bottom:8px">${T("eTextHint")} ${T("eWarn")}</div><span class="chip ${is("text") ? "on" : ""}" onclick="useEyes({provider: 'text'})">${T("eUse")}</span>
    <h2 style="margin-top:18px">☁️ ${T("eCloud")}</h2><div class="muted" style="margin-bottom:8px">${T("eCloudHint")}</div><div class="row">${(E.clouds || []).map((c) => `<span class="chip ${is(c.id) ? "on" : ""}" onclick="useEyes({provider: '${c.id}'})">${esc(c.name)}</span>`).join("")}</div></div>`;
}
async function findEyes() {
  finding = true;
  render();
  try {
    await call("findEyes");
  } catch {}
  finding = false;
  await refresh();
}
const useEyes = (eyesAi) => setSoul({ eyesAi });
async function pullEyes() {
  await call("pullEyes", { model: "qwen3-vl:2b" });
  await refresh();
  const t = setInterval(async () => {
    const p = await call("pullState").catch(() => null);
    if (st.eyes) st.eyes.pull = p;
    if (!p?.busy) clearInterval(t);
    if (p?.busy) render();
    else await refresh();
  }, 2000);
}
