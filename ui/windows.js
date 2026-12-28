// Companion Life — how the page is laid out: how she feels, always on top; everything else is a tile
// that opens a window. A new section is a tile and a window, never another long card on the page.
// Loaded before app.js, like journey.js.
const WINDOWS_I18N = {
  ru: {
    voiceOff: "Голос Astra выключен, поэтому её фраз не слышно. Нажми «Голос» на панели внизу окна Astra.",
    wClose: "Закрыть", faces: { happy: "😊", calm: "🙂", bored: "😶", lonely: "🥺", sleepy: "😴", sulk: "😤", ill: "🤒", spirit: "🕯️", coma: "😵" }, moodNow: { happy: "Радостная", calm: "Спокойная", bored: "Скучает", lonely: "Ей одиноко", sleepy: "Сонная", sulk: "Обиделась", ill: "Приболела", spirit: "Она дух", coma: "Без сознания" },
    bars: { full: "Сытость", energy: "Бодрость", health: "Здоровье", joy: "Радость", social: "Общение", busy: "Занятость", bond: "Привязанность" },
    offNow: "Сейчас она не живёт своей жизнью.", turnOn: "Включить", wants: "Хочет", doingNow: "Сейчас", stepsLeft: "Осталось несколько шагов, чтобы она могла двигаться и говорить.", stepsGo: "Настроить",
    quick: { feed: "Покормить", play: "Поиграть", talk: "Заведи разговор", watch: "Смотреть вместе" }, groups: { her: "С ней", us: "Вы вместе", set: "Настройки" },
    tiles: { today: "Сегодня у неё", feed: "Покормить", presents: "Подарки", play: "Мини-игры", story: "Её история", dream: "Общая мечта", shelf: "Полка находок", workshop: "Мастерская", watch: "Смотреть вместе", bond: "Отношения", ach: "Достижения", gifts: "Шкатулка", memory: "Что она помнит", diary: "Дневник", stats: "Итоги", album: "Фотоальбом",
      talk: "Заводит разговор", eyes: "Смотрит на экран", fan: "Болеет в играх", words: "Конструктор реакций", phrases: "Её обычные фразы", character: "Характер", persona: "Личность", when: "Когда говорить", notice: "Что замечает", day: "Твой день", care: "Забота и запасы", moves: "Анимации", appearance: "Оформление", backup: "Копии", share: "Поделиться", setup: "Первые шаги" },
    tileAsks: "ждёт ответа", tileChapter: "новая глава", on: "включено", off: "выключено", tileLeft: (n) => `ещё ${n} мин`,
    achHow: "Открываются сами, пока вы вместе.", giftsHow: "Стихи, письма и секреты, которые она тебе оставила.",
    talkHint: "Она сама начинает разговор через ИИ Astra: о твоих планах, игре, работе или о своём. Говорит в характере из «Личности» и не повторяется.", talkPaces: { off: "Никогда", rare: "Редко, до 3 раз в день", normal: "Иногда, до 6 раз", often: "Часто, до 12 раз" }, talkCost: "Каждый разговор тратит запрос к ИИ Astra.",
    talkTry: "Заговори сейчас", talkNoChat: "Нужен плагин из каталога с разрешением писать в чат.", talkDenied: "Astra не разрешила писать в чат. Переустанови плагин из каталога и отметь это разрешение.", talkErr: (e) => `Не получилось: ${e}`, talkBusy: "Она уже подбирает слова", talkLast: "Последние разговоры", talkPersona: "Изменить личность", talkNothing: "Пока не о чем, попробуй чуть позже",
    eyesHint: "Перед разговором она смотрит на окно, которое сейчас открыто, и говорит о том, что видит. Снимок уходит только выбранному тобой ИИ и не сохраняется.", eyesOn: "Разрешить смотреть на экран", eyesPrivate: "Мессенджеры, почту, банки, пароли, приватные вкладки и окна входа узнаёт по программе и названию окна и не снимает. Если название не выдаёт личное, снимок всё же уйдёт, поэтому для важного выключай.", eyesKey: (n) => `Нужен ключ ${n}. Впиши его в Astra: Настройки → Плагины → Companion Life.`, eyesReady: (n) => `Готово, смотрит через ${n}.`,
    eyesTry: "Проверить", eyesWait: "Открой другое окно, она посмотрит через 5 секунд", eyesSaw: "Увидела", eyesWhy: { off: "Сначала разреши смотреть", key: "Нужен ключ ИИ", model: "Укажи модель в настройках плагина", base: "Укажи адрес API в настройках плагина", private: "Это окно личное, она не смотрит", nothing: "Ничего интересного не увидела", error: "Не получилось посмотреть" },
    watchHint: "Фильм, сериал или видео. Она сидит тихо, изредка говорит пару слов и запоминает, что вы смотрели.", watchPh: "что смотрим, например «Унесённые призраками»", watchGo: "Начать", watchStop: "Закончили", watchNow: (t, m) => `Смотрите${t ? `: ${t}` : " вместе"}. Сама закончит через ${m} мин.`, watchBlind: "Сейчас она не видит экран. Разреши это в «Смотрит на экран», тогда будет реагировать на сюжет.",
    fanHint: "Радуется победе, считает убийства, волнуется, когда мало здоровья, и утешает после поражения. Игры сами сообщают о событиях, это официальная возможность Valve, в игру ничего не вмешивается.", fanOn: "Болеть за меня", fanFound: { on: "готово", off: "найдена", no: "не найдена" }, fanRestart: "Перезапусти игру, чтобы она это подхватила.", fanDota: "Для Dota 2 добавь в Steam в параметры запуска:", fanMic: "Пока микрофон занят, например в Discord, она только показывает жестами. Это меняется в «Когда говорить».",
    lifeOn: "Живёт своей жизнью", shop: "Магазин"
  },
  en: {
    voiceOff: "Astra's voice is off, so her phrases can't be heard. Press “Voice” on the bar at the bottom of the Astra window.",
    wClose: "Close", faces: { happy: "😊", calm: "🙂", bored: "😶", lonely: "🥺", sleepy: "😴", sulk: "😤", ill: "🤒", spirit: "🕯️", coma: "😵" }, moodNow: { happy: "Happy", calm: "Calm", bored: "Bored", lonely: "Lonely", sleepy: "Sleepy", sulk: "Sulking", ill: "Unwell", spirit: "A spirit", coma: "Fainted" },
    bars: { full: "Fed", energy: "Energy", health: "Health", joy: "Joy", social: "Company", busy: "Busy", bond: "Attachment" },
    offNow: "She is not living her own life now.", turnOn: "Turn on", wants: "Wants", doingNow: "Now", stepsLeft: "A few steps are left before she can move and talk.", stepsGo: "Set up",
    quick: { feed: "Feed", play: "Play", talk: "Start a talk", watch: "Watch together" }, groups: { her: "With her", us: "You two", set: "Settings" },
    tiles: { today: "Today with her", feed: "Feed her", presents: "Presents", play: "Little games", story: "Her story", dream: "A dream for two", shelf: "Shelf of finds", workshop: "Workshop", watch: "Watch together", bond: "Relationship", ach: "Achievements", gifts: "Gift box", memory: "What she remembers", diary: "Diary", stats: "Totals", album: "Photo album",
      talk: "Starts talks", eyes: "Looks at the screen", fan: "Cheers in games", words: "Reaction builder", phrases: "Her usual phrases", character: "Character", persona: "Personality", when: "When to talk", notice: "What she notices", day: "Your day", care: "Care and supplies", moves: "Animations", appearance: "Appearance", backup: "Backups", share: "Share", setup: "First steps" },
    tileAsks: "waits for an answer", tileChapter: "a new chapter", on: "on", off: "off", tileLeft: (n) => `${n} min left`,
    achHow: "They reveal themselves while you are together.", giftsHow: "Poems, letters and secrets she left for you.",
    talkHint: "She begins a talk herself through Astra's AI: about your plans, a game, your work, or something of her own. She talks in the character from “Personality” and does not repeat herself.", talkPaces: { off: "Never", rare: "Rarely, up to 3 a day", normal: "Sometimes, up to 6", often: "Often, up to 12" }, talkCost: "Every talk takes one request to Astra's AI.",
    talkTry: "Say something now", talkNoChat: "Needs the plugin from the catalog with the chat permission.", talkDenied: "Astra did not allow writing to the chat. Reinstall the plugin from the catalog and tick that permission.", talkErr: (e) => `Didn't work: ${e}`, talkBusy: "She is choosing her words already", talkLast: "Latest talks", talkPersona: "Change her personality", talkNothing: "Nothing to talk about yet, try later",
    eyesHint: "Before a talk she looks at the window that is open and talks about what she sees. The picture goes only to the AI you chose and is not saved.", eyesOn: "Let her look at the screen", eyesPrivate: "Messengers, mail, banks, passwords, private tabs and sign-in windows are told by the program and the window's title, and are not captured. If a title gives nothing away the picture is still sent, so switch this off for anything important.", eyesKey: (n) => `Needs a key for ${n}. Enter it in Astra: Settings → Plugins → Companion Life.`, eyesReady: (n) => `Ready, looking through ${n}.`,
    eyesTry: "Try it", eyesWait: "Open another window, she looks in 5 seconds", eyesSaw: "Saw", eyesWhy: { off: "Allow looking first", key: "Needs an AI key", model: "Set the model in the plugin's settings", base: "Set the API address in the plugin's settings", private: "That window is private, she doesn't look", nothing: "Nothing interesting to see", error: "Couldn't look" },
    watchHint: "A film, a series or a video. She sits quietly, says a word now and then, and remembers what you watched.", watchPh: "what you're watching, e.g. Spirited Away", watchGo: "Begin", watchStop: "It's over", watchNow: (t, m) => `Watching${t ? `: ${t}` : " together"}. Ends by itself in ${m} min.`, watchBlind: "She can't see the screen now. Allow it in “Looks at the screen” and she'll react to the story.",
    fanHint: "She is glad when you win, counts your kills, worries when your health is low and comforts you after a loss. The games report these events themselves, an official Valve feature; nothing touches the game.", fanOn: "Cheer for me", fanFound: { on: "ready", off: "found", no: "not found" }, fanRestart: "Restart the game so it picks this up.", fanDota: "For Dota 2 add to its launch options in Steam:", fanMic: "While the microphone is in use, in Discord for example, she only gestures. Change it in “When to talk”.",
    lifeOn: "Lives a life of her own", shop: "Shop"
  }
};

// ── how she feels: always on top ──
function moodKey() {
  const j = J(), N = st.soul?.now || {};
  return j.life === "spirit" || j.life === "gone" ? "spirit" : j.life === "coma" ? "coma" : st.sulk ? "sulk" : j.ill || (N.health ?? 100) < 40 ? "ill" : N.mood || "calm";
}
function needsPanel() {
  const S = st.soul || {}, N = S.now || {}, j = J(), mood = moodKey(), dead = mood === "spirit";
  const v = { full: 100 - (N.hunger ?? st.hunger ?? 0), energy: N.energy, health: N.health ?? st.health, joy: N.joy, social: N.social, busy: 100 - (N.boredom ?? 0), bond: N.bond };
  const bar = (k) => `<div class="nd ${k !== "bond" && (v[k] ?? 100) < 25 ? "low" : ""}" style="--h:${ICON_HUE[`n_${k}`]}"><span class="nd-name">${iconSvg(`n_${k}`)}${T("bars")[k]}</span><b>${Math.round(v[k] ?? 0)}</b><i><u style="width:${Math.max(0, Math.min(100, v[k] ?? 0))}%"></u></i></div>`;
  const named = (st.pastimes || []).find((p) => p.state && p.state === N.animation?.state), chips = [];
  if (st.wish && !dead && !(st.wish==="play"&&N.director?.work?.active)) chips.push(`${T("wants")}: ${T("wishes")[st.wish] || esc(st.wish)}`);
  if (j.ill) chips.push(`${j.ill.icon} ${esc(j.ill.name)}. ${esc(j.ill.hint)}`);
  if (N.quiet) chips.push(`🤫 ${N.mic ? T("micNow") : T("quietNow")}`);
  if (Z().song) chips.push(`🎵 ${T("playing")}: ${esc([Z().song.artist, Z().song.title].filter(Boolean).join(" – "))}`);
  if (st.near?.routine && !dead) chips.push(`${st.near.routine.icon} ${T("busyNow")}: ${esc(st.near.routine.name)}`);
  if (st.near?.fav && !dead) chips.push(`💗 ${esc(st.near.fav)}`);
  if (N.animation?.state && N.animation.state !== "idle") chips.push(`${lang === "ru" ? "Состояние Astra" : "Astra state"}: ${esc(named ? T("names")[named.id] || named.id : N.animation.state)}`);
  return `<section class="needs">
    <div class="needs-head"><div class="face" aria-hidden="true"><span>${T("faces")[mood]}</span></div>
      <div style="flex:1;min-width:180px"><div class="mood">${T("moodNow")[mood]}</div><div class="muted">${esc(st.level?.name || "")} · ${T("together")(N.together || 1)}${Z().dayMood && !dead ? ` · ${Z().dayMood.icon} ${T("dayIs")(esc(Z().dayMood.name))}` : ""} · ${T("coins")(N.coins ?? st.coins ?? 0)}</div></div>
      <div class="row">${[["feed", "🍙"], ["play", "🎲"], ["talk", "💬"], ["watch", "🎬"]].map(([k, i]) => `<button class="btn quick" style="--h:${ICON_HUE[k]}" ${dead ? "disabled" : ""} onclick="${k === "talk" ? "talkNow()" : `openWindow('${k}')`}">${iconSvg(k, i)}${T("quick")[k]}</button>`).join("")}</div></div>
    ${S.on ? "" : `<div class="notice" style="margin:12px 0 0">${T("offNow")} <button class="btn primary" onclick="setSoul({on: true})">${T("turnOn")}</button></div>`}
    ${inviteCard()}
    <div class="bars">${["full", "energy", "health", "joy", "social", "busy", "bond"].map(bar).join("")}</div>
    ${chips.length ? `<div class="needs-chips">${chips.map((c) => `<span>${c}</span>`).join("")}</div>` : ""}</section>`;
}

// ── the sections: an icon, what is inside now (a short line), a dot when something waits ──
const SECTIONS = {
  her: {
    today: { icon: "✨", feats: ["surprises", "choices", "greetings"], body: () => todayCard(), note: () => (J().choice ? T("tileAsks") : J().story?.ready ? T("tileChapter") : ""), dot: () => !!(J().choice || J().story?.ready) },
    items: { icon: "🫧", body: () => itemsCard() },
    scenes: { icon: "🎪", feats: ["scenes", "chains"], body: () => scenesCard() + chainsCard(), dot: () => !!Z().scene },
    room: { icon: "🏠", body: () => roomCard() },
    calendar: { icon: "🎄", feats: ["advent", "seasons"], body: () => calendarCard(), note: () => (Y().advent ? `${Y().advent.doors.filter((d) => d.open).length}/${Y().advent.today}` : Y().season ? esc(Y().season.name) : ""), dot: () => !!Y().advent && !Y().advent.doors[Y().advent.today - 1].open },
    skill: { icon: "🎨", feats: ["skill"], body: () => skillCard(), note: () => (Y().skill ? esc(Y().skill.name) : "") },
    deeds: { icon: "🪄", feats: ["routine", "startle"], body: () => deedsCard(), note: () => `${Object.values(N().deeds?.on || {}).filter(Boolean).length}/${Object.keys(N().deeds?.on || {}).length}` },
    remind: { icon: "⏰", body: () => remindCard(), note: () => `${(N().reminders || []).length}`, dot: () => (N().reminders || []).some((r) => r.at - Date.now() < 3600000) },
    feed: { icon: "🍙", feats: ["selfCare"], body: () => feedCard(), note: () => `${T("bars").full}: ${Math.round(100 - (st.soul?.now?.hunger ?? st.hunger ?? 0))}`, dot: () => (st.soul?.now?.hunger ?? st.hunger ?? 0) > 75 },
    presents: { icon: "🎀", body: () => presentsCard(), note: () => T("coins")(st.soul?.now?.coins ?? st.coins ?? 0) },
    play: { icon: "🎲", feats: ["wishes"], body: () => playCard() + miniCard(), dot:()=>!!st.soul?.now?.gameInvitation },
    watch: { icon: "🎬", body: () => watchCard(), note: () => (st.watching ? T("tileLeft")(st.watching.left) : ""), dot: () => !!st.watching },
    story: { icon: "📖", feats: ["story", "secrets"], body: () => storyWindow(), note: () => `${J().story?.shown?.length || 0}/${J().story?.total || 0}` },
    dream: { icon: "🌠", feats: ["dream"], body: () => dreamCard(), note: () => (J().dream ? `${J().dream.part}%` : "") },
    workshop: { icon: "🛠️", body: () => workshopCard(), note: () => T("coins")(workshopData().coins) },
    shelf: { icon: "🗝️", feats: ["finds"], body: () => shelfCard() + workshopShelf(), note: () => `${(J().finds || []).filter((f) => f.name).length}/${(J().finds || []).length}` }
  },
  us: {
    morning: { icon: "☀️", feats: ["brief", "away", "episodes"], body: () => morningCard(), note: () => (D().shikimori ? "Shikimori" : ""), dot: () => (D().newEps || []).length > 0 },
    dates: { icon: "🎂", feats: ["dates"], body: () => datesCard(), note: () => `${(D().dates || []).length}` },
    together: { icon: "🤝", feats: ["together"], body: () => togetherCard(), note: () => (D().work ? "●" : ""), dot: () => !!D().work },
    bond: { icon: "💞", feats: ["affection", "sulk"], body: () => bondCard(), note: () => esc(st.level?.name || "") },
    opinions: { icon: "🤔", feats: ["opinions", "media"], body: () => opinionsCard(), note: () => (Z().opinion ? T("tileAsks") : ""), dot: () => !!Z().opinion },
    habits: { icon: "🫖", feats: ["habits", "hobby"], body: () => habitsCard(), note: () => `${(Z().habits || []).length}` },
    ach: { icon: "🏅", feats: ["ach"], body: () => achCard(), note: () => `${(st.achievements || []).filter((a) => a.at).length}` },
    gifts: { icon: "🎁", feats: ["gifts", "letters"], body: () => giftsCard(), note: () => `${(st.gifts || []).length}` },
    memory: { icon: "🧠", feats: ["recall", "plans"], body: () => memoryCard(), note: () => `${(st.memories || []).length}` },
    goals: { icon: "🎯", feats: ["goals"], body: () => goalsCard(), note: () => { const G = Y().goals || []; return G.length ? `${G.filter((g) => g.today).length}/${G.length}` : ""; }, dot: () => (Y().goals || []).some((g) => !g.today) && new Date().getHours() >= 20 },
    dreams: { icon: "💤", feats: ["dreams", "capsule"], body: () => dreamsCard(), note: () => `${(Y().dreams || []).length}`, dot: () => (Y().capsules || []).some((c) => c.opened && Date.now() - c.opened < 3 * 86400000) },
    yearcard: { icon: "🎆", feats: ["yearCard"], body: () => yearCard(), note: () => `${Y().year?.year || ""}`, dot: () => !!Y().yearTime },
    about: { icon: "📝", feats: ["aboutYou", "backoff", "firstWeek"], body: () => aboutCard(), note: () => `${Object.keys(N().about || {}).length}/${(N().aboutKeys || []).length}` },
    cards: { icon: "🃏", feats: ["cards"], body: () => cardsCard(), note: () => `${(N().cards || []).filter((c) => c.n).length}/${(N().cards || []).length}` },
    guests: { icon: "🚪", feats: ["guests", "favSong"], body: () => guestsCard(), note: () => esc(N().guest || ""), dot: () => !!N().guest },
    diary: { icon: "📔", feats: ["evening"], body: () => herDiaryCard() + chartCard() + diaryCard() },
    stats: { icon: "📊", body: () => statsCard() },
    album: { icon: "📷", body: () => albumCard() }
  },
  set: {
    features: { icon: "🎚️", body: () => featuresCard(), note: () => `${Object.values(Z().feats || {}).filter(Boolean).length}/${Object.keys(Z().feats || {}).length}` },
    talk: { icon: "💬", body: () => talkCard(), note: () => T("talkPaces")[st.soul?.talkFirst || "off"].split(",")[0] },
    eyes: { icon: "👀", body: () => eyesCard(), note: () => onOff(st.soul?.eyes) },
    fan: { icon: "📣", body: () => fanCard(), note: () => onOff(st.soul?.fan) },
    words: { icon: "✍️", body: () => wordsCard(), note: () => `${(st.soul?.rules || []).length}` },
    phrases: { icon: "🗨️", body: () => customCard() },
    character: { icon: "🎭", feats: ["dayMood", "musings", "patStage", "gestures"], body: () => characterCard() + youCard(), note: () => T("chars")[st.soul?.character] || "" },
    persona: { icon: "💗", body: () => syncCard() + personaCard(), note: () => (Z().sync?.same ? "✓ Astra" : "") },
    when: { icon: "🔔", feats: ["focus", "sleep", "late", "bedtime"], body: () => lifeCard() + rulesCard() },
    notice: { icon: "🌦️", feats: ["media", "typing", "breaks", "pc"], body: () => moreCard() },
    day: { icon: "🗓️", feats: ["dayPlan", "evening"], body: () => dayCard() },
    care: { icon: "💊", feats: ["ills", "selfCare"], body: () => careCard(), dot: () => !!J().ill },
    moves: { icon: "💃", body: () => pastimesCard() + starterCard() },
    appearance: { icon: "🎨", body: () => appearanceCard() },
    backup: { icon: "💾", body: () => backupCard() },
    share: { icon: "📤", body: () => shareCard() },
    setup: { icon: "🧩", body: () => setupCard(), note: () => (cmdState() === "ok" ? "✓" : "") }
  }
};
const onOff = (x) => T(x ? "on" : "off");
const sectionOf = (id) => SECTIONS.her[id] || SECTIONS.us[id] || SECTIONS.set[id];
function tiles() {
  return Object.entries(SECTIONS).map(([g, list]) => `<h2 class="group" style="--h:${ICON_HUE[`g_${g}`]}"><span class="badge sm">${iconSvg(`g_${g}`)}</span>${T("groups")[g]}<i></i><small>${Object.keys(list).length}</small></h2><div class="tiles menu">${Object.entries(list).map(([id, s]) => `<button class="tile" style="--h:${ICON_HUE[id] ?? 225}" id="tile-${id}" onclick="openWindow('${id}')">
    <span class="badge" aria-hidden="true">${iconSvg(id, s.icon)}</span><span class="tile-name">${T("tiles")[id]}</span><span class="tile-note">${s.note?.() || "&nbsp;"}</span>${s.dot?.() ? `<span class="dot"></span>` : ""}</button>`).join("")}</div>`).join("");
}

// ── the window ──
let win = "";
function windowHtml() {
  if (!win) return "";
  return `<div class="win-bg" onmousedown="event.target === this && closeWindow()"><div class="win ${win==="moves"?"win-animations":""}" role="dialog" aria-modal="true" aria-label="${esc(T("tiles")[win])}" tabindex="-1">
    <div class="win-head" style="--h:${ICON_HUE[win] ?? 225}"><span class="win-title"><span class="badge sm">${iconSvg(win, sectionOf(win).icon)}</span>${T("tiles")[win]}</span><button class="btn" onclick="closeWindow()" aria-label="${T("wClose")}">✕</button></div>
    <div class="win-body" id="winBody">${sectionOf(win).body()}${featFoot(sectionOf(win).feats)}</div></div></div>`;
}
function openWindow(id) {
  win = id;
  render();
  document.querySelector(".win")?.focus();
  if (id === "moves") void refreshAnimationDiagnostic();
  if (id === "room") void refresh().catch(() => {});
  if (id === "words") void refreshReactionDiagnostic();
}
function closeWindow() {
  const was = win;
  win = "";
  draft = null;
  render();
  document.getElementById(`tile-${was}`)?.focus();
}
document.addEventListener("keydown", (e) => {
  if (!win||document.getElementById("table-dialog")?.open) return;
  if (e.key === "Escape") closeWindow();
  // the tab key stays inside the window
  if (e.key === "Tab") {
    const f = [...document.querySelectorAll(".win button:not(:disabled), .win input, .win select, .win textarea, .win a[href], .win [tabindex='0']")];
    const at = f.indexOf(document.activeElement), to = e.shiftKey ? (at <= 0 ? f.length - 1 : -1) : at === f.length - 1 || at < 0 ? 0 : -1;
    if (to >= 0 && f[to]) {
      e.preventDefault();
      f[to].focus();
    }
  }
});

function render() {
  if (typeof applyAppearance === "function") applyAppearance(st.soul?.appearance);
  const S = st.soul || {}, body = document.getElementById("winBody"), at = body && body.dataset.win === win ? body.scrollTop : 0;
  document.getElementById("root").innerHTML = `
  <div class="top"><div class="plug" style="--h:${ICON_HUE.logo}"><span class="badge sm">${iconSvg("logo")}</span>Companion Life</div><button class="btn" onclick="toggleLang()">${lang === "ru" ? "EN" : "RU"}</button></div>
  ${needsPanel()}
  ${lifeBanner()}
  ${banner ? `<div class="${banner.cls}">${esc(banner.text)}</div>` : ""}
  ${st.voiceOff ? `<div class="err">🔇 ${T("voiceOff")}</div>` : ""}
  ${CLPlatform.linux(st)&&!capOK("engine")? `<div class="notice row"><span>${esc(capReason("engine"))}</span><button class="btn" onclick="openWindow('setup')">${capCopy().unavailableSetup}</button></div>`:""}
  ${!S.setup || cmdState() !== "ok" && capOK("engine") ? `<div class="notice row" style="justify-content:space-between"><span>${T("stepsLeft")}</span><button class="btn primary" onclick="openWindow('setup')">${T("stepsGo")}</button></div>` : ""}
  ${st.tampered ? `<div class="err">${esc(T("tampered")(String(st.tampered.at).slice(0, 10), T("tamperWhy")[st.tampered.why] || st.tampered.why))}</div>` : ""}
  ${restoreBanner()}
  ${tiles()}
  ${windowHtml()}`;
  const now = document.getElementById("winBody");
  if (now) {
    now.dataset.win = win;
    now.scrollTop = at;
  }
  document.body.classList.toggle("locked", !!win);
}

// ── the windows that are not cards of app.js / journey.js ──
function lifeCard() {
  const S = st.soul || {};
  return `<div class="card"><div class="opts">
    <div class="opt"><div class="switch ${S.on ? "on" : ""}" onclick="setSoul({on: ${!S.on}})"></div>${T("lifeOn")}</div>
    <div class="opt"><div class="switch ${S.talk ? "on" : ""}" onclick="setSoul({talk: ${!S.talk}})"></div>${T("soulTalk")}</div>
    <div class="opt">${T("soulPace")} <input type="range" min="30" max="300" value="${Math.round((S.pace || 1) * 100)}" onchange="setSoul({pace: this.value / 100})"> ${Math.round((S.pace || 1) * 100)}%</div>
    <button class="btn" onclick="nudge()">${T("nudge")}</button></div></div>`;
}
function presentsCard() {
  return `<div class="card"><h2>${T("presentsTitle")} <span class="muted">· ${T("coins")(st.coins || 0)}</span></h2><div class="muted" style="margin-bottom:10px">${T("presentsHint")} ${T("coinsHint")}</div>
    <div class="row">${(st.presents || []).map((p) => shopButton(p, `giveHer('${p.id}')`)).join("")}</div>
    ${(st.things || []).length ? `<h2 style="margin-top:16px">${T("thingsTitle")}</h2><div class="row">${st.things.map((t) => `<span class="chip" style="cursor:default" title="${esc(t.day)}">${t.icon} ${esc(t.name)}</span>`).join("")}</div>` : ""}</div>`;
}
function achCard() {
  const A = st.achievements || [], got = A.filter((a) => a.at);
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("achHow")}</div>
    ${got.length ? `<div class="ach">${got.map((a) => `<div><b>🏅 ${esc(a.title)}</b><span class="muted">${esc(a.at)}</span></div>`).join("")}</div>` : `<div class="muted">${T("achNone")}</div>`}
    ${A.length > got.length ? `<div class="muted" style="margin-top:12px">🔒 ${T("achHidden")(A.length - got.length)}</div>` : ""}</div>`;
}
function giftsCard() {
  const G = st.gifts || [], icon = { letter: "💌", secret: "🤫", tradition: "💌" };
  return `<div class="card"><div class="muted" style="margin-bottom:8px">${T("giftsHow")}</div>${G.length ? G.map((g) => `<div class="jc-line" style="white-space:pre-wrap">${icon[g.kind] || "🎁"} <span class="muted">${esc(g.day)}</span><br>${esc(g.text)}</div>`).join("") : `<div class="muted">${T("giftsEmpty")}</div>`}</div>`;
}
function storyWindow() {
  const s = J().story || {};
  return (s.ready ? todayCard() : "") + (storyCard() || (s.ready ? "" : `<div class="card"><div class="muted">${s.next ? (s.next.soon ? T("jStorySoon") : T("jStoryNext")(s.next.bond)) : ""}</div></div>`));
}

// ── she begins a talk ──
function talkCard() {
  const S = st.soul || {}, pace = S.talkFirst || "off";
  const trouble = !st.canAi ? T("talkNoChat") : st.aiBlocked === "permission" ? T("talkDenied") : st.aiBlocked ? T("talkErr")(st.aiBlocked) : "";
  return `<div class="card"><div style="margin-bottom:12px">${T("talkHint")}</div>
    <div class="row">${["off", "rare", "normal", "often"].map((k) => `<span class="chip ${pace === k ? "on" : ""}" onclick="setSoul({talkFirst: '${k}'})">${T("talkPaces")[k]}</span>`).join("")}</div>
    <div class="muted" style="margin:10px 0">${T("talkCost")}</div>${trouble ? `<div class="err">${esc(trouble)}</div>` : ""}
    <div class="row"><button class="btn primary" onclick="talkNow()">${T("talkTry")}</button><button class="btn" onclick="openWindow('persona')">${T("talkPersona")}</button></div>
    ${(st.openings || []).length ? `<h2 style="margin-top:16px">${T("talkLast")}</h2>${st.openings.map((x) => `<div class="jc-line">${esc(x)}</div>`).join("")}` : ""}</div>`;
}
let talkingNow = false;
async function talkNow() {
  if (talkingNow) return toast(T("talkBusy"));
  talkingNow = true;
  toast("…");
  try {
    const r = await call("talkNow");
    toast(r.ok ? r.text : r.why === "busy" ? T("talkBusy") : r.why === "no-chat" ? T("talkNoChat") : r.note === "permission" ? T("talkDenied") : r.why === "nothing" ? T("talkNothing") : T("talkErr")(r.note || r.why));
  } catch (e) {
    toast(T("talkErr")(e.message));
  }
  talkingNow = false;
  await refresh();
}

// ── her eyes ──
let looking = false;
function eyesCard() {
  const S = st.soul || {}, E = st.eyes || {};
  if(!capOK(["screenshots","foreground"]))return `<div class="card"><div class="muted">${esc(capCopy().captureOff)}</div>${capNote(["screenshots","foreground"])}${capSwitch(["screenshots","foreground"],S.eyes,T("eyesOn"),"")}</div>`;
  return `<div class="card"><div style="margin-bottom:12px">${T("eyesHint")}</div>
    <div class="opt"><div class="switch ${S.eyes ? "on" : ""}" onclick="setSoul({eyes: ${!S.eyes}})"></div>${T("eyesOn")}</div>
    <div class="muted" style="margin:10px 0">🔒 ${T("eyesPrivate")}</div>
    <div class="row"><button class="btn primary" ${looking ? "disabled" : ""} onclick="lookNow()">${looking ? T("eyesWait") : T("eyesTry")}</button></div>
    ${E.seen?.text ? `<div class="jc-line" style="margin-top:12px"><span class="muted">${T("eyesSaw")}:</span> ${esc(E.seen.text)}</div>` : ""}${E.error ? `<div class="muted" style="margin-top:8px">${esc(E.error)}</div>` : ""}</div>${eyesChoice()}`;
}
async function lookNow() {
  if(!capOK(["screenshots","foreground"]))return toast(capReason(["screenshots","foreground"]));
  looking = true;
  render();
  let r = {};
  try {
    r = await call("lookNow");
  } catch (e) {
    r = { why: "error" };
  }
  looking = false;
  toast(r?.seen ? `${T("eyesSaw")}: ${r.seen}` : T("eyesWhy")[r?.why] || T("eyesWhy").error);
  await refresh();
}

// ── watching together ──
let watchTitle = "";
function watchCard() {
  const w = st.watching;
  return `<div class="card"><div style="margin-bottom:12px">${T("watchHint")}</div>
    ${w ? `<div class="ok">${esc(T("watchNow")(w.title, w.left))}</div><button class="btn primary" onclick="watch(false)">${T("watchStop")}</button>`
      : `<div class="row"><input class="text" style="flex:1;min-width:220px" value="${esc(watchTitle)}" placeholder="${esc(T("watchPh"))}" oninput="watchTitle = this.value"><button class="btn primary" onclick="watch(true)">${T("watchGo")}</button></div>`}
    ${!capOK(["screenshots","foreground"])?`<p class="muted">${esc(capCopy().watching)}</p>`:st.soul?.eyes && !st.eyes?.why ? "" : `<div class="muted" style="margin-top:12px">${T("watchBlind")} <a href="#" onclick="openWindow('eyes'); return false">${T("tiles").eyes}</a></div>`}</div>`;
}
async function watch(on) {
  await call("watch", { on, title: watchTitle });
  watchTitle = "";
  await refresh();
}

// ── cheering in games ──
function fanCard() {
  const S = st.soul || {}, G = st.fan?.games || [];
  if(CLPlatform.linux(st))return `<div class="card"><p class="muted">${lang==="ru"?"Интеграция Steam/GSI ещё не проверена на Linux. Настройка сохранена, но недоступна в этой версии.":"Steam/GSI integration is not yet verified on Linux. The saved setting is preserved but unavailable in this version."}</p><div class="opt"><div class="switch ${S.fan?"on":""}" role="switch" aria-checked="${!!S.fan}" aria-disabled="true" style="opacity:.5;cursor:not-allowed"></div>${T("fanOn")}</div></div>`;
  return `<div class="card"><div style="margin-bottom:12px">${T("fanHint")}</div>
    <div class="opt"><div class="switch ${S.fan ? "on" : ""}" onclick="setFan(${!S.fan})"></div>${T("fanOn")}</div>
    ${S.fan ? `<div style="margin-top:12px">${G.map((g) => `<div class="jc-line">${esc(g.name)} <span class="muted">· ${T("fanFound")[g.on ? "on" : g.found ? "off" : "no"]}</span></div>`).join("")}</div>
      <div class="muted" style="margin-top:10px">${T("fanRestart")}</div>${G.some((g) => g.id === "dota2" && g.found) ? `<div class="muted" style="margin-top:6px">${T("fanDota")} <code>-gamestateintegration</code></div>` : ""}<div class="muted" style="margin-top:6px">${capOK("mic")?T("fanMic"):esc(capReason("mic"))}</div>` : ""}</div>`;
}
async function setFan(on) {
  if(CLPlatform.linux(st))return toast(lang==="ru"?"Интеграция Steam/GSI пока недоступна.":"Steam/GSI integration unavailable.");
  await call("setFan", { on });
  await refresh();
}
