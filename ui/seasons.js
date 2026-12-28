// Companion Life — windows for the year around her: the December calendar, goals, her dreams and
// letters to the future, what she is learning, her room, the year in one card.
// Loaded before app.js, like near.js.
const SEASONS_I18N = {
  ru: {
    ytiles: { calendar: "Календарь и праздники", goals: "Общие цели", dreams: "Сны и письма в будущее", skill: "Она учится", room: "Её комната", yearcard: "Итоги года" },
    yf: { seasons: "Времена года и первый снег", advent: "Декабрьский календарь и Новый год", goals: "Общие цели", dreams: "Рассказывает сны", capsule: "Письма в будущее", skill: "Учится чему-то своему", yearCard: "Итоги года" },
    yearGroup: "Год вместе", seasonNow: (n) => `Сейчас ${n}`,
    advHint: "Каждый день декабря своё окошко с маленьким подарком. Пропущенные тоже можно открыть. В новогоднюю ночь она считает минуты вместе с тобой.", advWait: "Календарь откроется 1 декабря. Каждый день будет окошко с подарком, а 31-го она встретит с тобой Новый год.",
    advOpen: "Открыть", advLater: "рано", advGot: (a, b) => `Открыто ${a} из ${b}`, advCoins: (n) => ` +${n} 🪙`,
    goalsHint: "До пяти привычек на каждый день. Отмечай сам или скажи ей в чате Astra. Она считает дни подряд, радуется серии и напоминает вечером.", goalPh: "например: английский 30 минут", goalAdd: "Добавить", goalDone: "Готово сегодня", goalIsDone: "✓ сегодня сделано",
    goalRow: (n, b) => `подряд: ${n} · рекорд: ${b}`, goalNone: "Целей пока нет.", goalFull: "Не больше пяти целей, и без повторов",
    dreamsTitle: "Что ей снилось", dreamsNone: "Утром она расскажет первый сон. Он складывается из вчерашнего дня.",
    capTitle: "Письмо в будущее", capHint: "Напиши себе письмо. Она спрячет его и вернёт в срок со своим ответом. До срока прочитать нельзя.", capPh: "Привет, будущий я…", capGo: "Спрятать",
    spans: { week: "на неделю", month: "на месяц", quarter: "на 3 месяца", half: "на полгода", year: "на год" }, capWait: (d) => `откроется ${d}`, capFrom: (d) => `написано ${d}`, capHer: "Она", capEmpty: "Напиши хоть пару слов",
    skillHint: "Она сама выбрала себе занятие и занимается каждый день, когда вы вместе. Через месяц у неё получится, и она что-то тебе подарит.", skillNone: "Она выберет себе занятие на третий день знакомства.", skillStage: (a, b) => `ступень ${a} из ${b}`,
    skillNext: (n) => `до следующей: ${n} дн.`, skillTop: "научилась!", praise: "Похвалить", praised: "сегодня уже хвалил", skillOther: "Сменить занятие (прежние успехи сохранятся)",
    roomHint: "Здесь всё, что у неё есть: подарки, находки, карточки, то, чему она учится. Комната меняется по времени суток и времени года.", roomEmpty: "Пока пусто. Подарки и находки появятся здесь.",
    roomParts: { gifts: "Подарки", finds: "Находки", cards: "Карточки", made: "Сделала сама" },
    yearHint: "Всё, что вы прожили вместе, на одной открытке. В конце декабря она сама о ней напомнит.", yearSave: "Сохранить картинкой", yearTitle: (y) => `Наш ${y} год`,
    yr: { days: "дней вместе", pats: "поглаживаний", hours: "часов рядом", music: "часов музыки", fed: "раз накормил", cards: "карточек", endings: "концовок в театре", guests: "гостей", streak: "дней подряд, рекорд цели", finds: "находок", dreams: "снов рассказано" },
    yrSong: "Наша песня", yrArtist: "Чаще всего слушали", yrLevel: "Мы с тобой"
  },
  en: {
    ytiles: { calendar: "Calendar and holidays", goals: "Goals for two", dreams: "Dreams and letters ahead", skill: "She is learning", room: "Her room", yearcard: "The year in a card" },
    yf: { seasons: "Seasons and the first snow", advent: "The December calendar and the New Year", goals: "Goals for two", dreams: "Tells her dreams", capsule: "Letters to the future", skill: "Learns something of her own", yearCard: "The year in a card" },
    yearGroup: "A year together", seasonNow: (n) => `It is ${n} now`,
    advHint: "Every day of December has a door with a little gift. Missed ones can be opened too. On New Year's night she counts the minutes with you.", advWait: "The calendar opens on December 1. A door with a gift every day, and on the 31st she sees the New Year in with you.",
    advOpen: "Open", advLater: "not yet", advGot: (a, b) => `${a} of ${b} opened`, advCoins: (n) => ` +${n} 🪙`,
    goalsHint: "Up to five habits for every day. Tick them yourself or tell her in Astra's chat. She counts the days in a row, is glad of a streak and reminds you in the evening.", goalPh: "e.g. English for 30 minutes", goalAdd: "Add", goalDone: "Done today", goalIsDone: "✓ done today",
    goalRow: (n, b) => `in a row: ${n} · best: ${b}`, goalNone: "No goals yet.", goalFull: "Five goals at most, and no repeats",
    dreamsTitle: "What she dreamt", dreamsNone: "In the morning she will tell her first dream. It is made of your yesterday.",
    capTitle: "A letter to the future", capHint: "Write yourself a letter. She hides it and gives it back on the day, with her answer. It can't be read before.", capPh: "Hello, future me…", capGo: "Hide it",
    spans: { week: "for a week", month: "for a month", quarter: "for 3 months", half: "for half a year", year: "for a year" }, capWait: (d) => `opens ${d}`, capFrom: (d) => `written ${d}`, capHer: "She", capEmpty: "Write a word or two",
    skillHint: "She chose something to learn by herself and practises every day you are together. In a month she'll manage it, and give you something.", skillNone: "She will choose something to learn on your third day together.", skillStage: (a, b) => `stage ${a} of ${b}`,
    skillNext: (n) => `to the next: ${n} d.`, skillTop: "she has learnt it!", praise: "Praise her", praised: "praised today", skillOther: "Change what she learns (earlier progress is kept)",
    roomHint: "Everything she has is here: presents, finds, cards, what she is learning. The room changes with the time of day and the season.", roomEmpty: "Empty so far. Presents and finds will appear here.",
    roomParts: { gifts: "Presents", finds: "Finds", cards: "Cards", made: "Made by her" },
    yearHint: "All you two have lived through, on one card. At the end of December she reminds you of it herself.", yearSave: "Save as a picture", yearTitle: (y) => `Our year ${y}`,
    yr: { days: "days together", pats: "pats", hours: "hours side by side", music: "hours of music", fed: "times fed", cards: "cards", endings: "theatre endings", guests: "guests", streak: "days in a row, a goal's best", finds: "finds", dreams: "dreams told" },
    yrSong: "Our song", yrArtist: "Heard most", yrLevel: "You and I"
  }
};
const Y = () => st.year || {};
const dateOf = (ms) => new Date(ms).toLocaleDateString(lang);

// ── the December calendar ──
function calendarCard() {
  const A = Y().advent, S = Y().season;
  return `<div class="card">${S ? `<div style="font-weight:700;margin-bottom:8px">${S.icon} ${T("seasonNow")(esc(S.name))}</div>` : ""}
    ${A ? `<div class="muted" style="margin-bottom:6px">${T("advHint")}</div><div style="font-weight:700;margin-bottom:12px">${T("advGot")(A.doors.filter((d) => d.open).length, A.today)}</div>
    <div class="tiles">${A.doors.map((d) => (d.open ? `<div class="tile" style="cursor:default" title="${esc(d.text)}"><span class="tile-icon" aria-hidden="true">${d.icon}</span><span class="tile-name">${d.n}</span><span class="tile-note">${esc(d.text)}</span></div>`
      : `<button class="tile" ${d.can ? "" : 'disabled style="opacity:.4"'} onclick="openDoor(${d.n})"><span class="tile-icon" aria-hidden="true">${d.n === A.today ? "🎁" : "🚪"}</span><span class="tile-name">${d.n}</span><span class="tile-note">${d.can ? T("advOpen") : T("advLater")}</span></button>`)).join("")}</div>`
      : `<div class="muted">${T("advWait")}</div>`}</div>`;
}
async function openDoor(n) {
  const r = await call("openDoor", { n });
  if (r) toast(r.text + T("advCoins")(r.coins));
  await refresh();
}

// ── goals ──
function goalsCard() {
  const G = Y().goals || [];
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("goalsHint")}</div>
    ${G.length ? G.map((g) => `<div class="jc-line"><div class="row" style="justify-content:space-between"><b>${esc(g.text)}</b><span class="row">${g.today ? `<span class="ok">${T("goalIsDone")}</span>` : `<button class="btn primary" onclick="tickGoal('${g.id}')">${T("goalDone")}</button>`}
      <button class="btn danger" aria-label="✕ ${esc(g.text)}" onclick="delGoal('${g.id}')">✕</button></span></div>
      <div class="row" style="margin-top:6px"><span aria-hidden="true">${g.week.map((d) => (d ? "🟩" : "⬜")).join("")}</span><span class="muted">${g.streak >= 3 ? "🔥 " : ""}${T("goalRow")(g.streak, g.best)}</span></div></div>`).join("") : `<div class="muted">${T("goalNone")}</div>`}
    ${G.length < 5 ? `<div class="row" style="margin-top:12px"><input class="text" id="goalText" maxlength="60" style="flex:1;min-width:180px" placeholder="${esc(T("goalPh"))}" aria-label="${esc(T("goalPh"))}"><button class="btn" onclick="addGoal()">${T("goalAdd")}</button></div>` : ""}</div>`;
}
async function addGoal() {
  if (!(await call("addGoal", { text: val("goalText") }))) return toast(T("goalFull"));
  await refresh();
}
async function tickGoal(id) {
  const r = await call("tickGoal", { id });
  if (r?.line) toast(r.line);
  await refresh();
}
async function delGoal(id) {
  await call("delGoal", { id });
  await refresh();
}

// ── her dreams, and letters to the future ──
function dreamsCard() {
  const D = Y().dreams || [], C = Y().capsules || [];
  return `<div class="card"><h2>${T("dreamsTitle")}</h2>${D.length ? D.map((d) => `<div class="jc-line"><span class="muted">${esc(d.day)} 💤</span><p class="jc-text" style="margin:4px 0">${esc(d.text)}</p></div>`).join("") : `<div class="muted">${T("dreamsNone")}</div>`}</div>
  <div class="card"><h2>${T("capTitle")}</h2><div class="muted" style="margin-bottom:10px">${T("capHint")}</div>
    <textarea class="text" id="capText" rows="4" maxlength="600" style="width:100%" placeholder="${esc(T("capPh"))}" aria-label="${esc(T("capTitle"))}"></textarea>
    <div class="row" style="margin-top:8px"><select class="text" id="capSpan" aria-label="${esc(T("capTitle"))}">${(Y().spans || []).map((k) => `<option value="${k}" ${k === "month" ? "selected" : ""}>${T("spans")[k]}</option>`).join("")}</select><button class="btn primary" onclick="addCapsule()">${T("capGo")}</button></div>
    ${C.map((c) => `<div class="jc-line"><div class="row" style="justify-content:space-between"><span class="muted">${c.opened ? "💌" : "🔒"} ${T("capFrom")(dateOf(c.made))}${c.opened ? "" : ` · ${T("capWait")(dateOf(c.open))}`}</span><button class="btn danger" aria-label="✕" onclick="delCapsule('${c.id}')">✕</button></div>
      ${c.opened ? `<p class="jc-text" style="margin:6px 0;white-space:pre-wrap">${esc(c.text)}</p><div class="muted">${T("capHer")}: ${esc(c.reply)}</div>` : ""}</div>`).join("")}</div>`;
}
async function addCapsule() {
  const t = await call("addCapsule", { text: val("capText"), span: val("capSpan") });
  toast(t || T("capEmpty"));
  await refresh();
}
async function delCapsule(id) {
  await call("delCapsule", { id });
  await refresh();
}

// ── what she is learning ──
function skillCard() {
  const K = Y().skill, L = Y().skills || [];
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("skillHint")}</div>
    ${K ? `<div class="jc-ask"><div style="font-weight:700">${K.icon} ${esc(K.name)} <span class="muted">· ${T("skillStage")(K.stage + 1, K.stages)}</span></div><div class="jc-say" style="margin:8px 0">${esc(K.line)}</div>
      <div class="nd"><i><u style="width:${K.next ? Math.round(((K.xp - K.at) / (K.next - K.at)) * 100) : 100}%"></u></i></div>
      <div class="row" style="margin-top:8px;justify-content:space-between"><span class="muted">${K.next ? T("skillNext")(Math.ceil(K.next - K.xp)) : T("skillTop")}</span><button class="btn primary" ${Y().praised ? "disabled" : ""} onclick="praise()">${Y().praised ? T("praised") : T("praise")}</button></div></div>
      <div class="muted" style="margin:14px 0 8px">${T("skillOther")}</div>` : `<div class="muted" style="margin-bottom:10px">${T("skillNone")}</div>`}
    <div class="row">${L.map((k) => `<button class="btn ${K?.id === k.id ? "primary" : ""}" onclick="setSkill('${k.id}')">${k.icon} ${esc(k.name)}${k.stage ? ` · ${k.stage + 1}` : ""}</button>`).join("")}</div></div>`;
}
async function setSkill(id) {
  const t = await call("setSkill", { id });
  if (t) toast(t);
  await refresh();
}
async function praise() {
  const t = await call("praise");
  if (t) toast(t);
  await refresh();
}

// ── her room ──
const ROOM_SKY = { morning: ["#ffd9a0", "#ffeed6"], day: ["#8ec5ff", "#e3f2ff"], evening: ["#ff9a76", "#5b4b8a"], night: ["#141a3c", "#3b3470"] };
const ROOM_DECOR = { winter: "❄️ 🎄 ❄️", spring: "🌸 🌷 🌸", summer: "☀️ 🌻 ☀️", autumn: "🍂 🍁 🍂" };
function roomCollectionCard() {
  const h = new Date().getHours(), part = h >= 5 && h < 11 ? "morning" : h >= 11 && h < 17 ? "day" : h >= 17 && h < 22 ? "evening" : "night", [a, b] = ROOM_SKY[part], dark = part === "night" || part === "evening";
  const gifts = (st.things || []).map((t) => [t.icon, t.name]), finds = (J().finds || []).filter((f) => f.name).map((f) => [f.icon, f.name]), cards = (N().cards || []).filter((c) => c.n).map((c) => [c.icon, c.title]);
  const crafted = (J().workshop?.recipes || []).filter((r) => r.latest).map((r) => [r.icon, r.name]);
  const made = [Y().skill && [Y().skill.icon, Y().skill.name], N().guest && ["🚪", N().guest], Z().dayMood && [Z().dayMood.icon, Z().dayMood.name]].filter(Boolean);
  const shelf = (title, list) => (list.length ? `<div style="margin-top:14px"><div class="muted" style="margin-bottom:6px">${title}</div><div style="display:flex;flex-wrap:wrap;gap:6px;padding:10px;border-radius:12px;background:rgba(127,127,127,.12);border-bottom:4px solid rgba(127,127,127,.3)">
    ${list.map(([i, n]) => `<span title="${esc(n)}" role="img" aria-label="${esc(n)}" style="font-size:28px;line-height:1.2">${i}</span>`).join("")}</div></div>` : "");
  const all = gifts.length + finds.length + cards.length + crafted.length;
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("roomHint")}</div>
    <div style="border-radius:16px;padding:18px;background:linear-gradient(160deg, ${a}, ${b});color:${dark ? "#fff" : "#222"};text-align:center">
      <div style="font-size:22px;letter-spacing:6px" aria-hidden="true">${ROOM_DECOR[Y().season?.id] || "✨ ✨ ✨"}</div>
      <div style="font-size:64px;line-height:1.3" aria-hidden="true">${T("faces")[moodKey()]}</div>
      <div style="font-weight:700">${[esc(st.persona?.herName || ""), N().routine ? `${N().routine.icon} ${esc(N().routine.name)}` : ""].filter(Boolean).join(" · ")}</div></div>
    ${all ? "" : `<div class="muted" style="margin-top:12px">${T("roomEmpty")}</div>`}${shelf(T("roomParts").gifts, gifts)}${shelf(T("roomParts").finds, finds)}${shelf(T("roomParts").cards, cards)}${shelf(T("roomParts").made, made)}${shelf(workshopText().shelf, crafted)}</div>`;
}

// ── the year in one card ──
function yearRows() {
  const F = Y().year || {}, R = T("yr");
  return ["days", "hours", "pats", "fed", "music", "finds", "cards", "guests", "streak", "dreams"].filter((k) => F[k] > 0).map((k) => [Math.round(F[k]), R[k]]);
}
function drawYear() {
  const F = Y().year || {}, W = 1080, H = 1350, c = document.createElement("canvas"), g = c.getContext("2d"), rows = yearRows().slice(0, 8);
  Object.assign(c, { width: W, height: H });
  const sky = g.createLinearGradient(0, 0, W * 0.5, H);
  sky.addColorStop(0, "#2b1a5a");
  sky.addColorStop(1, "#d8628f");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  let seed = (F.year || 1) * 7919;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  g.fillStyle = "#fff";
  for (let i = 0; i < 70; i++) {
    g.globalAlpha = 0.15 + rnd() * 0.5;
    g.beginPath();
    g.arc(rnd() * W, rnd() * H, 1.5 + rnd() * 5, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
  g.textAlign = "center";
  g.font = "bold 84px 'Segoe UI', sans-serif";
  g.fillText(T("yearTitle")(F.year), W / 2, 170);
  g.font = "40px 'Segoe UI', sans-serif";
  g.globalAlpha = 0.85;
  g.fillText([st.persona?.herName, st.soul?.name].filter(Boolean).join(" + ") || "Companion Life", W / 2, 240);
  g.globalAlpha = 1;
  rows.forEach(([n, label], i) => {
    const y = 370 + i * 96;
    g.textAlign = "right";
    g.font = "bold 72px 'Segoe UI', sans-serif";
    g.fillText(String(n), 400, y);
    g.textAlign = "left";
    g.font = "42px 'Segoe UI', sans-serif";
    g.fillText(label, 440, y - 6);
  });
  g.textAlign = "center";
  g.font = "38px 'Segoe UI', 'Segoe UI Emoji', sans-serif";
  const foot = [F.song && `🎵 ${T("yrSong")}: ${F.song}`, !F.song && F.artist && `🎵 ${T("yrArtist")}: ${F.artist}`, F.level && `💞 ${T("yrLevel")}: ${F.level}`].filter(Boolean);
  foot.forEach((t, i) => g.fillText(t.length > 46 ? `${t.slice(0, 45)}…` : t, W / 2, H - 150 + i * 60));
  return c.toDataURL("image/jpeg", 0.9);
}
function yearCard() {
  const F = Y().year || {}, rows = yearRows(), desc = `${T("yearTitle")(F.year)}: ${rows.map(([n, l]) => `${n} ${l}`).join(", ")}`;
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("yearHint")}</div>
    <img alt="${esc(desc)}" src="${drawYear()}" style="width:min(360px,100%);border-radius:14px;display:block;margin-bottom:10px">
    <div class="row"><button class="btn primary" onclick="saveYear()">${T("yearSave")}</button><button class="btn"${capDisabled("desktopOpen")} onclick="call('openCards')">${T("cardOpen")}</button></div></div>`;
}
async function saveYear() {
  await call("saveCardImage", { day: `${Y().year?.year}-00-00`, data: drawYear() });
  toast(T("cardSaved"));
}
