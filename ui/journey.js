// Companion Life — the page's newer half: her story, choices, the shelf, the dream, her health and the
// way back, and the words you give her yourself. Loaded before app.js, whose st, T, esc, call, refresh,
// toast and render it uses when its functions run.
const JOURNEY_I18N = {
  ru: {
    jTitle: "Сегодня у неё", jQuiet: "Пока тихо. Она что-нибудь придумает, когда вы встретитесь.", jAsks: "Она спрашивает", jChapter: (n, t) => `Глава ${n}. ${t}`, jListen: "Послушать", jStory: "Её история", jStoryNext: (b) => `Следующая глава откроется, когда привязанность дойдёт до ${b}.`, jStorySoon: "Следующая глава – через день-другой.", jStoryEnd: "История рассказана. Дальше пишете вместе.",
    jYou: "Твой ответ", jRecent: "Недавние сюрпризы",
    shelfTitle: "Полка находок", shelfHint: "Вещицы находятся сами, пока вы вместе. Некоторые – только в особое время.", shelfUnknown: "Ещё не найдено",
    dreamTitle: "Общая мечта", dreamHint: "Выберите цель. Копится сама, пока ты за компьютером, а ласка её ускоряет.", dreamCard: "Открытка",
    perksTitle: "Что даёт близость",
    supTitle: "Запасы", supHint: "Проголодается или заболеет – справится сама.", supHave: (n, m) => `есть ${n} из ${m}`, supFull: "Больше не помещается", medGive: "Дать лекарство", medNone: "Лекарства нет – купи в запасах", medWell: "Она здорова", notNow: "Сейчас не получится", tired: "Она слишком устала или приболела",
    lifeTitle: "Если о ней забыть", lifeHint: "Падает только от долгого голода, пока ПК включён. Сначала болезнь, потом двое суток обморока, когда помогает любая еда.",
    lifeModes: { off: "Ничего не случится", soft: "Станет духом, можно вернуть", hard: "Хардкор: навсегда" }, lifeAsk: "Теперь о ней надо заботиться по-настоящему. Что будет, если надолго забыть её покормить?", hardSure: "Хардкор: если она умрёт, вернуть её будет нельзя. Включить?", yes: "Да", no: "Нет",
    vacation: "Отпуск: ничего не падает", shared: "Один прогресс на все модельки", memory: "Замечать в чате мои планы и спрашивать, как прошло (читается только на этом ПК)",
    comaTitle: "Она без сознания", comaHint: (h) => `Дай ей что-нибудь поесть или лекарство, и она очнётся. Осталось примерно ${h} ч.`,
    spiritTitle: "Она стала духом", spiritHint: "Она рядом. Три короткие встречи, и она вернётся. Спешить некуда, ничего не сгорит.", spiritWait: (m) => `Она набирается сил. Загляни через ${m < 60 ? `${m} мин` : `${Math.ceil(m / 60)} ч`}.`,
    s0: "Вспомни что-нибудь ваше", s1: "Где она прячется?", s2: "Позови её по имени", callName: (n) => (n ? `Позвать: ${n}` : "Позвать её"), cold: "Холодно… поищи ещё", newLife: "Начать новую жизнь", newLifeSure: "Прежняя останется в памяти, но привязанность начнётся с начала. Точно?",
    goneTitle: "Её больше нет", goneHint: "Это был хардкор. Можно начать новую жизнь, прежняя останется в списке.", returns: (n) => `Возвращалась ради тебя: ${n}`, past: "Прошлые жизни", pastLine: (p) => `до ${p.until} · дней вместе: ${p.days} · ${p.level}`,
    bondToday: (g, m) => `Сегодня привязанность выросла на ${g.toFixed(1)}. За день бывает до ${m}, и чем вы ближе, тем медленнее.`, herBd: "Её день рождения",
    wTitle: "Конструктор реакций", wHint: "Свяжи событие со своей фразой и движением аватара. Всё работает без запросов к ИИ; несколько строк — случайная реплика.", wNew: "+ Новая реакция", wEmpty: "Пока нет своих реакций.", wText: "Что сказать", wTextPh: "{name}, уже {time}! Пора пить чай.", wWhen: "Когда", wMore: "Дополнительные условия", wMood: "Её настроение", wAny: "любое", wHours: "Часы", wDays: "Дни", wApp: "Открыта программа", wAppPh: "например, chrome", wWeather: "Погода", wLevel: "Дружба не ниже", wDate: "Дата", wEvery: "Не чаще, чем раз в", wMin: "мин", wChance: "Вероятность", wQuiet: "Даже в тихие часы и в играх", wSave: "Сохранить", wTry: "▶ Проверить", wCancel: "Отмена", wDel: "Удалить", wEdit: "Изменить", wNeed: "Напиши хотя бы одну фразу", wVars: "Подстановки",
    wDayNames: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"], wMoods: { happy: "радостная", calm: "спокойная", bored: "скучает", lonely: "одиноко", sleepy: "сонная" }, wSky: { clear: "ясно", cloud: "облачно", rain: "дождь", snow: "снег", storm: "гроза" },
    wEvents: { time: "Время от времени", arrive: "Первая встреча за день", back: "Я вернулся", pat: "Её погладили", feed: "Её покормили", present: "Ей подарили подарок", music: "Заиграла музыка", app: "Открыл программу", gameStart: "Начал играть", gameEnd: "Закончил играть", gameWon: "Победа в CS2 / Dota 2", gameLost: "Поражение в CS2 / Dota 2", won: "Выиграл у неё в мини-игру", task: "Astra выполняет задачу", work90: "Полтора часа без перерыва", sick: "Она заболела", batteryLow: "Садится батарея", newDay: "Наступил новый день" },
    wAnim: "Анимация текущей модели", wNoAnim: "Только фраза", wAnimRefresh: "Обновить список", wAnimLoading: "Читаю наборы анимаций…", wAnimUnavailable: "Список пока недоступен. Можно вставить точное имя: при сохранении плагин проверит текущий набор заново.", wAnimMissing: "Нет в наборе (фраза останется)", wAnimOther: "Назначено для другой модели", wAnimHint: "Вставь скопированное as_… или найди состояние в поле. В Anim Studio включи «В набор персонажа» и примени. Привязка для каждой модели отдельно. Если аватар занят, будет только фраза.",
    wAnimGameHint: "Для реакции во время игры разреши её в дополнительных условиях — «Даже в тихие часы и в играх».",
    wAnimTestSent: "Фраза и команда анимации отправлены в Astra.", wAnimTestPhrase: "Фраза отправлена; проверь озвучку.", wAnimSkipped: "Фраза отправлена, но движение пропущено.", wAnimErrors: { work:"Astra работает. Попробуй после завершения задачи.", stale: "Активная модель изменилась. Обнови список.", unknown: "Нет состояния у активной модели. В Anim Studio проверь модель, включи «В набор персонажа», примени и обнови.", format:"Вставь точное имя состояния, например as_read.", system:"Системное состояние нельзя назначить.", unreadable:"Набор активной модели недоступен для проверки. Проверь собственный набор в Anim Studio и обнови.", "addon-only":"Состояние только в аддоне. В Anim Studio включи «В набор персонажа», примени и обнови.", busy: "Аватар занят, спит или выполняет другую анимацию.", commands: "Команды не активны. Проверь «Первые шаги».", quiet: "Сейчас выключены реплики, тихие часы, звонок или режим «Не мешать».", "no-text": "Напиши хотя бы одну фразу.", limit: "Достигнут предел количества правил или привязок.", error: "Не удалось выполнить действие." },
    wVarNames: { name: "имя", time: "время", day: "день недели", days: "дней вместе", level: "дружба", coins: "монеты", hunger: "голод", health: "здоровье", temp: "градусы", app: "программа" },
    cTitle: "Заменить её обычные фразы", cHint: "Выбери ситуацию и впиши свои варианты, по одному в строке. Половину времени она скажет их.",
    keyNames: { hum: "Напевает", phone: "В телефоне", think: "Задумалась", peek: "Выглядывает", yay: "Радуется", heart: "Шлёт сердечко", spin: "Кружится", shy: "Смущается", stretch: "Потягивается", sleepy: "Сонная", nap: "Засыпает", sigh: "Вздыхает", lonely: "Ей одиноко", call: "Зовёт тебя", snack: "Перекусывает", pat: "Её гладят", back: "Ты вернулся", backLong: "Тебя долго не было", missed: "Не было несколько дней", morning: "Доброе утро", late: "Поздно ночью", lateDeep: "Глубокая ночь", break: "Пора отдохнуть", typingLong: "Долго печатаешь", stuck: "Застрял", gameEnd: "После игры", question: "Задаёт вопрос", musicLike: "Нравится музыка", affection: "Тёплые слова", hungry: "Голодная", monday: "Понедельник", friday: "Пятница", weekend: "Выходные", dream: "Рассказывает сон", water: "Выпей воды", eyes: "Отдых глазам", praised: "Её похвалили", hurt: "Её обидели", fed: "Её покормили", fedLove: "Любимая еда", full: "Наелась", sick: "Ей нехорошо", present: "Получила подарок", sulk: "Дуется", sulkMakeup: "Помирились", levelUp: "Новый уровень дружбы", musingHappy: "Мысли: радость", musingCalm: "Мысли: покой", musingBored: "Мысли: скука", musingLonely: "Мысли: одиночество", musingSleepy: "Мысли: сонливость", spirit: "Когда она дух" }
  },
  en: {
    jTitle: "Today with her", jQuiet: "Quiet so far. She'll think of something when you meet.", jAsks: "She asks", jChapter: (n, t) => `Chapter ${n}. ${t}`, jListen: "Listen", jStory: "Her story", jStoryNext: (b) => `The next chapter opens when attachment reaches ${b}.`, jStorySoon: "The next chapter comes in a day or two.", jStoryEnd: "The story is told. You write the rest together.",
    jYou: "Your answer", jRecent: "Recent surprises",
    shelfTitle: "The shelf of finds", shelfHint: "Things turn up by themselves while you're together. Some only at special times.", shelfUnknown: "Not found yet",
    dreamTitle: "A dream for two", dreamHint: "Choose a goal. It fills up while you're at the computer, and pats speed it up.", dreamCard: "Postcard",
    perksTitle: "What closeness brings",
    supTitle: "Supplies", supHint: "Hungry or ill, she'll manage by herself.", supHave: (n, m) => `${n} of ${m}`, supFull: "No room for more", medGive: "Give a medicine", medNone: "No medicine – buy one in supplies", medWell: "She is well", notNow: "Not now", tired: "She is too tired or unwell",
    lifeTitle: "If she is forgotten", lifeHint: "Only long hunger with the PC on takes her down. First illness, then two days of fainting, when any food helps.",
    lifeModes: { off: "Nothing happens", soft: "Becomes a spirit, can return", hard: "Hardcore: for good" }, lifeAsk: "She needs real care now. What happens if she goes unfed for long?", hardSure: "Hardcore: if she dies, she can't come back. Turn it on?", yes: "Yes", no: "No",
    vacation: "Vacation: nothing fades", shared: "One progress for all models", memory: "Notice my plans in the chat and ask how they went (read only on this PC)",
    comaTitle: "She has fainted", comaHint: (h) => `Give her something to eat or a medicine and she'll come round. About ${h} h left.`,
    spiritTitle: "She is a spirit now", spiritHint: "She's near. Three short meetings and she's back. No hurry, nothing is lost.", spiritWait: (m) => `She's gathering strength. Come back in ${m < 60 ? `${m} min` : `${Math.ceil(m / 60)} h`}.`,
    s0: "Remember something of yours", s1: "Where is she hiding?", s2: "Call her name", callName: (n) => (n ? `Call: ${n}` : "Call her"), cold: "Cold… try elsewhere", newLife: "Begin a new life", newLifeSure: "The old one stays in memory, but attachment starts over. Sure?",
    goneTitle: "She is gone", goneHint: "This was hardcore. You can begin a new life; the old one stays on the list.", returns: (n) => `Came back for you: ${n}`, past: "Past lives", pastLine: (p) => `until ${p.until} · days together: ${p.days} · ${p.level}`,
    bondToday: (g, m) => `Attachment grew by ${g.toFixed(1)} today. Up to ${m} a day, and slower the closer you are.`, herBd: "Her birthday",
    wTitle: "Reaction builder", wHint: "Link an event to your own phrase and an avatar movement. No AI request needed; several lines pick a random phrase.", wNew: "+ New reaction", wEmpty: "No reactions of your own yet.", wText: "What to say", wTextPh: "{name}, it's {time}! Time for tea.", wWhen: "When", wMore: "More conditions", wMood: "Her mood", wAny: "any", wHours: "Hours", wDays: "Days", wApp: "Program open", wAppPh: "e.g. chrome", wWeather: "Weather", wLevel: "Friendship at least", wDate: "Date", wEvery: "At most once in", wMin: "min", wChance: "Chance", wQuiet: "Even in quiet hours and games", wSave: "Save", wTry: "▶ Test", wCancel: "Cancel", wDel: "Delete", wEdit: "Edit", wNeed: "Write at least one phrase", wVars: "Fill-ins",
    wDayNames: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], wMoods: { happy: "happy", calm: "calm", bored: "bored", lonely: "lonely", sleepy: "sleepy" }, wSky: { clear: "clear", cloud: "cloudy", rain: "rain", snow: "snow", storm: "storm" },
    wEvents: { time: "Now and then", arrive: "First meeting of the day", back: "I came back", pat: "She is patted", feed: "She is fed", present: "She gets a present", music: "Music starts", app: "I open a program", gameStart: "I start a game", gameEnd: "I finish a game", gameWon: "Win in CS2 / Dota 2", gameLost: "Loss in CS2 / Dota 2", won: "I win her little game", task: "Astra is doing a task", work90: "Ninety minutes without a break", sick: "She falls ill", batteryLow: "Battery is low", newDay: "A new day begins" },
    wAnim: "Current model's animation", wNoAnim: "Phrase only", wAnimRefresh: "Refresh list", wAnimLoading: "Reading animation packs…", wAnimUnavailable: "List unavailable. Paste an exact name; the current pack will be checked again when saving.", wAnimMissing: "Missing from pack (phrase remains)", wAnimOther: "Assigned to another model", wAnimHint: "Paste the copied as_… or search in the field. Enable In character pack in Anim Studio, Apply. Each model has its own binding. A busy model will only say the phrase.",
    wAnimGameHint: "For reactions during a game, enable «Even in quiet hours and games» in More conditions.",
    wAnimTestSent: "Phrase and animation command sent to Astra.", wAnimTestPhrase: "Phrase sent; check the voice.", wAnimSkipped: "Phrase sent, but the motion was skipped.", wAnimErrors: { work:"Astra is working. Try again after the task.", stale: "The active model changed. Refresh the list.", unknown: "State not found for this model. Enable In character pack in Anim Studio, Apply and refresh.", format:"Paste the exact state name, e.g. as_read.", system:"System states cannot be assigned.", unreadable:"The current model’s pack is unreadable. Check its own pack in Anim Studio and refresh.", "addon-only":"Addon-only state. Enable In character pack in Anim Studio, Apply and refresh.", busy: "Avatar is busy, asleep or performing another motion.", commands: "Commands are inactive. Check First steps.", quiet: "Speech is disabled, quiet hours, a call or Do not disturb is active.", "no-text": "Write at least one phrase.", limit: "Rule or binding limit reached.", error: "Couldn't carry out the action." },
    wVarNames: { name: "name", time: "time", day: "weekday", days: "days together", level: "friendship", coins: "coins", hunger: "hunger", health: "health", temp: "degrees", app: "program" },
    cTitle: "Replace her usual phrases", cHint: "Pick a situation and write your own lines, one per line. She'll use them half the time.", keyNames: {}
  }
};

const J = () => st.journey || {};
const js = (x) => JSON.stringify(x).replace(/"/g, "&quot;");

// ── when she is not well: above everything else ──
let newLifeSure = false, hardSure = false;
function lifeBanner() {
  const j = J();
  if (j.life === "coma") return `<div class="card jc-bad"><h2>🤒 ${T("comaTitle")}</h2><div>${T("comaHint")(j.coma?.hoursLeft ?? 48)}</div>
    <div class="row" style="margin-top:10px"><button class="btn primary" onclick="feedHer('cookie')">🍪</button><button class="btn" onclick="medicine()">💊 ${T("medGive")}</button></div></div>`;
  if (j.life === "spirit" || j.life === "gone") {
    const sp = j.spirit;
    let body = "";
    if (sp) {
      const dots = `<div class="jc-steps">${[0, 1, 2].map((n) => `<i class="${n < sp.step ? "on" : n === sp.step ? "now" : ""}"></i>`).join("")}</div>`;
      const step = sp.wait > 0 ? `<div class="muted">${T("spiritWait")(sp.wait)}</div>`
        : `<b>${T(`s${sp.step}`)}</b><div class="row" style="margin-top:8px">${sp.step === 0 ? sp.moments.map((m, n) => `<button class="btn" onclick="callBackStep(0, ${n})">${esc(m)}</button>`).join("")
          : sp.step === 1 ? sp.hideouts.map((h, n) => `<button class="btn" onclick="callBackStep(1, ${n})">${h.icon} ${esc(h.name)}</button>`).join("")
          : `<button class="btn primary" onclick="callBackStep(2, 0)">🕯️ ${esc(T("callName")(sp.name))}</button>`}</div>`;
      body = `<div style="margin-bottom:10px">${T("spiritHint")}</div>${dots}${step}`;
    } else body = `<div>${T("goneHint")}</div>`;
    return `<div class="card jc-spirit"><h2>🕯️ ${j.life === "gone" ? T("goneTitle") : T("spiritTitle")}</h2>${body}
      <div class="row" style="margin-top:14px;justify-content:flex-end">${newLifeSure ? `<span class="muted">${T("newLifeSure")}</span><button class="btn danger" onclick="beginNewLife()">${T("yes")}</button><button class="btn" onclick="newLifeSure = false; render()">${T("no")}</button>`
        : `<button class="btn ${j.life === "gone" ? "primary" : ""}" onclick="newLifeSure = true; render()">${T("newLife")}</button>`}</div></div>`;
  }
  // an older life: asked once what forgetting her may lead to
  if (st.soul?.on && j.life && !j.mode) return `<div class="notice"><div style="margin-bottom:8px">${T("lifeAsk")}</div>${modeButtons()}</div>`;
  return "";
}
function modeButtons() {
  if (hardSure) return `<div class="row"><span>${T("hardSure")}</span><button class="btn danger" onclick="hardSure = false; setSoul({deathMode: 'hard'})">${T("yes")}</button><button class="btn" onclick="hardSure = false; render()">${T("no")}</button></div>`;
  return `<div class="row">${["off", "soft", "hard"].map((m) => `<span class="chip ${J().mode === m ? "on" : ""}" onclick="${m === "hard" && J().mode !== "hard" ? "hardSure = true; render()" : `setSoul({deathMode: '${m}'})`}">${T("lifeModes")[m]}</span>`).join("")}</div>`;
}

// ── today: her question, a chapter, the latest surprises ──
let reading = false, openChapter = -1;
function todayCard() {
  const j = J(), s = j.story || {}, parts = [];
  if (j.choice) parts.push(`<div class="jc-ask"><div class="muted">${T("jAsks")}</div><div class="jc-say">${j.choice.icon} ${esc(j.choice.ask)}</div>
    <div class="row">${j.choice.options.map((o, n) => `<button class="btn" onclick="answerChoice(${n})">${esc(o)}</button>`).join("")}</div></div>`);
  if (s.ready) parts.push(`<div class="jc-ask"><div class="jc-say"><b>📖 ${esc(T("jChapter")(s.ready.n + 1, s.ready.title))}</b></div>
    ${reading ? `<p class="jc-text">${esc(s.ready.text)}</p><div class="jc-say">${esc(s.ready.ask)}</div><div class="row">${s.ready.options.map((o, n) => `<button class="btn" onclick="answerStory(${n})">${esc(o)}</button>`).join("")}</div>`
    : `<button class="btn primary" onclick="reading = true; render()">${T("jListen")}</button>`}</div>`);
  const sup = (j.surprises || []).map((x) => `<div class="jc-line"><span class="muted">${esc(x.day)}</span> ${esc(x.text)}</div>`).join("");
  return `<div class="card"><h2>${T("jTitle")}</h2>${parts.join("") || `<div class="muted">${T("jQuiet")}</div>`}
    ${sup ? `<details style="margin-top:10px"><summary class="muted">${T("jRecent")}</summary>${sup}</details>` : ""}</div>`;
}
function storyCard() {
  const s = J().story;
  if (!s?.shown?.length) return "";
  return `<div class="card"><h2>${T("jStory")} <span class="muted">· ${s.shown.length}/${s.total}</span></h2>
    ${s.shown.map((c, i) => `<div class="jc-line"><a href="#" onclick="openChapter = ${openChapter === i ? -1 : i}; render(); return false">${esc(T("jChapter")(i + 1, c.title))}</a>
      ${openChapter === i ? `<p class="jc-text">${esc(c.text)}</p><p class="muted">${T("jYou")}: ${esc(c.option)}</p><p class="jc-text">${esc(c.reply)}</p>` : ""}</div>`).join("")}
    <div class="muted" style="margin-top:8px">${s.ready ? "" : s.next ? (s.next.soon ? T("jStorySoon") : T("jStoryNext")(s.next.bond)) : T("jStoryEnd")}</div></div>`;
}

// ── the shelf, and the dream ──
function shelfCard() {
  const F = J().finds || [], got = F.filter((f) => f.name);
  return `<div class="card"><h2>${T("shelfTitle")} <span class="muted">· ${got.length}/${F.length}</span></h2><div class="muted" style="margin-bottom:10px">${T("shelfHint")}</div>
    <div class="jc-shelf">${F.map((f) => (f.name ? `<div class="jc-find"><div class="jc-icon">${f.icon}</div><b>${esc(f.name)}</b><div class="muted">${esc(f.text)}</div></div>`
      : `<div class="jc-find jc-none"><div class="jc-icon">?</div><div class="muted">${esc(f.hint || T("shelfUnknown"))}</div></div>`)).join("")}</div></div>`;
}
function dreamCard() {
  const j = J(), d = j.dream, D = j.dreams || [], done = D.filter((x) => x.day), open = D.filter((x) => !x.day);
  return `<div class="card"><h2>${T("dreamTitle")}</h2>
    ${d ? `<div>${d.icon} ${esc(d.name)} <span class="muted">· ${d.part}%</span></div><div class="jc-bar"><i style="width:${d.part}%"></i></div>`
    : open.length ? `<div class="muted" style="margin-bottom:8px">${T("dreamHint")}</div><div class="row">${open.map((x) => `<button class="btn" onclick="setDream('${x.id}')">${x.icon} ${esc(x.name)}</button>`).join("")}</div>` : ""}
    ${done.length ? `<div class="jc-cards">${done.map((x) => `<div class="jc-card" style="background:linear-gradient(150deg,${x.colors[0]},${x.colors[1]})"><div class="jc-icon">${x.icon}</div><div class="jc-cardtext"><b>${esc(x.name)}</b><p>${esc(x.text)}</p><span>${esc(x.day)}</span></div></div>`).join("")}</div>` : ""}</div>`;
}
function perksLine() {
  const P = J().perks || [], at = st.level?.index ?? 0;
  return `<h2 style="margin-top:14px">${T("perksTitle")}</h2>${P.map((p, i) => `<div class="jc-line" style="${i > at ? "opacity:.5" : ""}">${i <= at ? "✓" : "🔒"} <b>${esc(st.level?.levels?.[i] || "")}</b> <span class="muted">${esc(p)}</span></div>`).join("")}
    ${J().returns ? `<div class="muted" style="margin-top:8px">🕯️ ${T("returns")(J().returns)}</div>` : ""}
    ${(J().past || []).length ? `<div class="muted" style="margin-top:8px">${T("past")}: ${J().past.map((p) => esc(T("pastLine")(p))).join("; ")}</div>` : ""}`;
}

// ── her health, supplies, what forgetting her leads to ──
function careCard() {
  const j = J(), S = st.soul || {};
  const sw = (k, label) => `<div class="opt" style="width:100%"><div class="switch ${S[k] ? "on" : ""}" onclick="setSoul({${k}: ${!S[k]}})"></div>${label}</div>`;
  return `<div class="card">
    ${j.ill ? `<div class="notice">${j.ill.icon} <b>${esc(j.ill.name)}</b>. ${esc(j.ill.hint)}</div>` : ""}
    <h2>${T("supTitle")}</h2><div class="muted" style="margin-bottom:8px">${T("supHint")}</div>
    <div class="row">${(j.supplies || []).map((x) => `${shopButton(x, `buySupply('${x.id}')`)}<span class="muted">${T("supHave")(x.have, x.max)}</span>`).join(" ")}
      <button class="btn" onclick="medicine()">💊 ${T("medGive")}</button></div>
    <h2 style="margin-top:14px">${T("lifeTitle")}</h2><div class="muted" style="margin-bottom:8px">${T("lifeHint")}</div>${modeButtons()}
    <div class="opts" style="gap:10px;margin-top:14px">${sw("vacation", T("vacation"))}${sw("sharedSoul", T("shared"))}${sw("lifeMemory", T("memory"))}
      <div class="opt">${T("herBd")} <input class="text" style="width:80px" value="${esc(j.herBirthday || "")}" placeholder="07-21" onchange="setSoul({herBirthday: this.value})"></div></div></div>`;
}

// ── your own words ──
let draft = null; // the rule being written
let reactionDiag = null, reactionDiagLoading = false, reactionDiagSeq = 0, reactionBusy = false;
function reactionState(rule, character) { return rule.animations?.find(a => a.character === character)?.state || ""; }
async function refreshReactionDiagnostic() {
  const seq = ++reactionDiagSeq;
  reactionDiagLoading = true; render();
  try {
    const d = await call("animationDiagnostic");
    if (seq !== reactionDiagSeq) return;
    reactionDiag = d;
    if (draft && draft.animationCharacter !== d.character) {
      if (draft.animationChanged) toast(T("wAnimErrors").stale);
      draft.animationCharacter = d.character;
      draft.animationState = reactionState(draft, d.character);
      draft.animationChanged = false;
    }
  } catch { if (seq === reactionDiagSeq) reactionDiag = null; }
  finally { if (seq === reactionDiagSeq) { reactionDiagLoading = false; if (win === "words") render(); } }
}
function reactionBindingForm(d) {
  const diag = reactionDiag, name = d.animationState || "", available = diag?.states?.filter(x => x.testable) || [];
  const character=diag?.character||d.animationCharacter||st.character||"",b=bindingCopy();
  const valid = available.some(x => x.state === name);
  const unavailable=!!name&&!!diag&&!valid;
  const disabled=reactionBusy||reactionDiagLoading||!character?"disabled":"";
  return `<div class="jc-line" style="margin-top:12px;padding:8px 0">
    <div class="row" style="justify-content:space-between"><strong>${T("wAnim")}</strong><button class="btn" onclick="refreshReactionDiagnostic()" ${reactionBusy || reactionDiagLoading ? "disabled" : ""}>${T("wAnimRefresh")}</button></div>
    ${reactionDiagLoading ? `<div class="muted">${T("wAnimLoading")}</div>` : !diag?.character ? `<div class="muted">${T("wAnimUnavailable")}</div>` : ""}
    <label class="muted" for="reaction-animation">${esc(character||"—")}</label>
    <div class="row"><input class="text" style="flex:1;min-width:145px" type="text" id="reaction-animation" aria-label="${T("wAnim")}" placeholder="${b.paste}" list="reaction-state-options" autocomplete="off" spellcheck="false" maxlength="120" value="${esc(name)}" oninput="selectReactionAnimation(this.value)" ${disabled}>
    <button class="btn" onclick="clearReactionAnimation()" ${disabled}>${T("wNoAnim")}</button></div>
    ${bindingOptions("reaction-state-options",available)}
    ${unavailable?`<div class="muted">${T("wAnimMissing")}. ${b.errors[diag.states?.find(x=>x.state===name)?.note]||""}</div>`:""}
    <div class="muted" style="margin-top:5px">${T("wAnimHint")}</div>
    ${["gameStart", "gameWon", "gameLost"].includes(d.event) && !d.quiet ? `<div class="muted" style="margin-top:5px">${T("wAnimGameHint")}</div>` : ""}
    </div>`;
}
function selectReactionAnimation(state) {
  const character=reactionDiag?.character||draft?.animationCharacter||st.character;
  if (!draft || !character || reactionDiagLoading) return;
  draft.animationCharacter = character;
  draft.animationState = state;
  draft.animationChanged = true;
}
function clearReactionAnimation(){selectReactionAnimation("");render();}
function reactionRequest(d) {
  return { rule: { ...d, level: Number(d.level) }, character: d.animationCharacter, ...(d.animationChanged ? { animation: { character: d.animationCharacter, state: d.animationState.trim() } } : {}) };
}
function reactionError(e) {
  const errors = T("wAnimErrors"), msg = String(e?.message || e || "");
  return Object.keys(errors).map(k => msg.includes(k) ? errors[k] : "").find(Boolean) || errors.error;
}
const emptyRule = () => ({ texts: "", event: "time", mood: "", from: "", to: "", days: [], app: "", weather: "", level: 0, date: "", every: 120, chance: 100, quiet: false, on: true });
function ruleLine(r) {
  const W = T("wEvents"), bits = [W[r.event] || r.event];
  const character = reactionDiag?.character || st.character;
  const state = reactionState(r, character);
  if (state) bits.push("↝ " + esc(state));
  else if (r.animations?.length) bits.push(T("wAnimOther"));
  if (r.mood) bits.push(T("wMoods")[r.mood]);
  if (r.from !== r.to) bits.push(`${r.from}:00–${r.to}:00`);
  if (r.days.length) bits.push(r.days.map((d) => T("wDayNames")[d]).join(" "));
  if (r.app) bits.push(esc(r.app));
  if (r.weather) bits.push(T("wSky")[r.weather]);
  if (r.date) bits.push(esc(r.date));
  if (r.chance < 100) bits.push(`${r.chance}%`);
  return bits.join(" · ");
}
function wordsCard() {
  const R = st.soul?.rules || [];
  return `<div class="card"><h2>${T("wTitle")}</h2><div class="muted" style="margin-bottom:10px">${T("wHint")}</div>
    ${R.map((r) => `<div class="jc-rule"><div class="switch ${r.on ? "on" : ""}" onclick="toggleRule('${r.id}')"></div>
      <div style="flex:1;min-width:0"><div class="jc-cut">${esc(r.texts[0])}${r.texts.length > 1 ? ` <span class="muted">+${r.texts.length - 1}</span>` : ""}</div><div class="muted">${ruleLine(r)}</div></div>
      <button class="btn" onclick="editRule('${r.id}')">${T("wEdit")}</button></div>`).join("") || (draft ? "" : `<div class="muted">${T("wEmpty")}</div>`)}
    ${draft ? ruleForm() : `<div class="row" style="margin-top:10px"><button class="btn primary" onclick="editRule('')">${T("wNew")}</button></div>`}</div>`;
}
function ruleForm() {
  const d = draft, set = (k, v = "this.value") => `draft.${k} = ${v}`;
  const eventCap={music:"media",app:"foreground",gameStart:"foreground",gameEnd:"foreground",work90:"idle",back:"idle",batteryLow:"battery"};
  const sel = (k, opts, any) => `<select class="text" style="width:auto" onchange="${set(k)}">${any ? `<option value="">${T("wAny")}</option>` : ""}${Object.entries(opts).map(([v, n]) => `<option value="${v}" ${String(d[k]) === v ? "selected" : ""}>${esc(n)}${k==="event"&&!capOK(eventCap[v])?" · "+esc(capCopy().unavailable):""}</option>`).join("")}</select>`;
  const num = (k, lo, hi, w = 64) => `<input class="text" style="width:${w}px" type="number" min="${lo}" max="${hi}" value="${d[k]}" oninput="${set(k)}">`;
  const levels = Object.fromEntries((st.level?.levels || []).map((n, i) => [i, n]));
  return `<div class="jc-form">
    <label>${T("wText")}</label><textarea id="wText" class="text" rows="3" placeholder="${esc(T("wTextPh"))}" oninput="${set("texts")}">${esc(d.texts)}</textarea>
    <div class="row" style="margin:6px 0 12px"><span class="muted">${T("wVars")}:</span>${Object.entries(T("wVarNames")).map(([k, n]) => `<span class="chip" onclick="addVar('${k}')">${esc(n)}</span>`).join("")}</div>
    <div class="opts"><div class="opt">${T("wWhen")} ${sel("event", T("wEvents")).replace('onchange="draft.event = this.value"', 'onchange="setEvent(this.value)"')}</div>
      <div class="opt">${T("wApp")} <input class="text" style="width:150px" value="${esc(d.app)}" placeholder="${esc(T("wAppPh"))}" oninput="${set("app")}"></div></div>
    ${capNote(eventCap[d.event])}
    ${reactionBindingForm(d)}
    <details ${d.open ? "open" : ""} ontoggle="draft && (draft.open = this.open)" style="margin-top:12px"><summary class="muted">${T("wMore")}</summary><div class="opts" style="margin-top:10px">
      <div class="opt">${T("wHours")} ${num("from", 0, 23)} – ${num("to", 0, 24)}</div>
      <div class="opt">${T("wDays")} ${[1, 2, 3, 4, 5, 6, 0].map((i) => `<span class="chip ${d.days.includes(i) ? "on" : ""}" onclick="toggleDay(${i})">${T("wDayNames")[i]}</span>`).join("")}</div>
      <div class="opt">${T("wMood")} ${sel("mood", T("wMoods"), true)}</div><div class="opt">${T("wWeather")} ${sel("weather", T("wSky"), true)}</div>
      <div class="opt">${T("wLevel")} ${sel("level", levels)}</div>
      <div class="opt">${T("wDate")} <input class="text" style="width:80px" value="${esc(d.date)}" placeholder="12-31" oninput="${set("date")}"></div>
      <div class="opt">${T("wEvery")} ${num("every", 1, 10080, 80)} ${T("wMin")}</div><div class="opt">${T("wChance")} ${num("chance", 1, 100)} %</div>
      <div class="opt"><div class="switch ${d.quiet ? "on" : ""}" onclick="draft.quiet = !draft.quiet; render()"></div>${T("wQuiet")}</div></div></details>
    <div class="row" style="margin-top:14px;justify-content:flex-end">${d.id ? `<button class="btn danger" onclick="removeRule()">${T("wDel")}</button>` : ""}<button class="btn" onclick="draft = null; render()">${T("wCancel")}</button><button class="btn" onclick="hearRule()" ${reactionBusy ? "disabled" : ""}>${T("wTry")}</button><button class="btn primary" onclick="saveRule()" ${reactionBusy ? "disabled" : ""}>${T("wSave")}</button></div></div>`;
}
function editRule(id) {
  const r = (st.soul?.rules || []).find((x) => x.id === id);
  draft = r ? { ...r, texts: r.texts.join("\n"), from: r.from === r.to ? "" : r.from, to: r.from === r.to ? "" : r.to, days: [...r.days], open: !!(r.mood || r.days.length || r.weather || r.level || r.date || r.from !== r.to || r.chance < 100 || r.quiet) } : emptyRule();
  draft.animationCharacter = reactionDiag?.character || st.character || "";
  draft.animationState = reactionState(draft, draft.animationCharacter);
  draft.animationChanged = false;
  render();
  document.getElementById("wText")?.focus();
}
function addVar(k) {
  const el = document.getElementById("wText"), at = el.selectionStart ?? el.value.length;
  draft.texts = `${el.value.slice(0, at)}{${k}}${el.value.slice(el.selectionEnd ?? at)}`;
  render();
  const now = document.getElementById("wText");
  now.focus();
  now.selectionStart = now.selectionEnd = at + k.length + 2;
}
// a moment may be answered each time; "now and then" keeps its two hours
function setEvent(v) {
  if ([10, 120].includes(Number(draft.every))) draft.every = v === "time" ? 120 : 10;
  draft.event = v;
  render();
}
function toggleDay(i) {
  draft.days = draft.days.includes(i) ? draft.days.filter((d) => d !== i) : [...draft.days, i];
  render();
}
async function saveRule() {
  if (!draft.texts.trim()) return toast(T("wNeed"));
  if (reactionBusy) return;
  reactionBusy = true; render();
  try {
    await call("saveRule", reactionRequest(draft));
    draft = null;
    await refresh();
  } catch (e) { toast(reactionError(e)); }
  finally { reactionBusy = false; render(); }
}
async function hearRule() {
  if (!draft.texts.trim()) return toast(T("wNeed"));
  if (reactionBusy) return;
  reactionBusy = true; render();
  try {
    const r = await call("testReaction", reactionRequest(draft));
    if (!r?.ok) toast(T("wAnimErrors")[r?.note] || T("wAnimErrors").error);
    else toast(r.animation === "sent" ? T("wAnimTestSent") : r.animation === "none" ? T("wAnimTestPhrase") : T("wAnimSkipped") + " " + (T("wAnimErrors")[r.animation] || ""));
  } catch (e) { toast(reactionError(e)); }
  finally { reactionBusy = false; render(); }
}
async function removeRule() {
  await call("deleteRule", { id: draft.id });
  draft = null;
  await refresh();
}
async function toggleRule(id) {
  const r = st.soul.rules.find((x) => x.id === id);
  await call("saveRule", { rule: { ...r, on: !r.on } });
  await refresh();
}

// ── what the buttons do ──
async function answerChoice(n) {
  const r = await call("answerChoice", { n });
  if (r) toast(r);
  await refresh();
}
async function answerStory(n) {
  reading = false;
  const r = await call("answerStory", { n });
  if (r) toast(r);
  await refresh();
}
async function setDream(id) {
  await call("setDream", { id });
  await refresh();
}
async function buySupply(id) {
  const r = await call("buySupply", { id });
  if (r?.why) toast(r.why === "full" ? T("supFull") : r.why === "coins" ? T("needCoins") : T("notNow"));
  await refresh();
}
async function medicine() {
  const r = await call("medicine");
  toast(r?.text || (r?.why === "none" ? T("medNone") : r?.why === "well" ? T("medWell") : T("notNow")));
  await refresh();
}
async function callBackStep(step, n) {
  const r = await call("callBack", { step, n });
  if (r?.r === "cold") toast(T("cold"));
  await refresh();
}
async function beginNewLife() {
  newLifeSure = false;
  await call("newLife");
  await refresh();
}
