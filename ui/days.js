// Companion Life — windows for her help with your day: the morning summary and "while you were away",
// your people's important dates, new episodes from Shikimori, working together.
// Loaded before app.js, like seasons.js.
const DAYS_I18N = {
  ru: {
    dtiles: { morning: "Утро и новости", dates: "Важные даты", together: "Работаем вместе" },
    df: { brief: "Утренняя сводка", dates: "Напоминает о датах", episodes: "Новые серии (Shikimori)", away: "«Пока тебя не было»", together: "Работает вместе с тобой" },
    daysGroup: "Помощь в дне",
    mornHint: "Утром, после «доброе утро», она коротко расскажет: погоду на день, напоминания на сегодня, ближайшие даты и вышедшие серии. А когда ты вернёшься после получаса и дольше — что случилось без тебя: напоминание, которое ты пропустил, что скачалось, вышедшие серии.",
    mornNeeds: "Погода берётся из места, выбранного в Astra (Настройки → Общие → погода). Если его нет — сводка без погоды.",
    epTitle: "Новые серии", epHint: "Впиши свой ник на Shikimori: она будет раз в три часа смотреть твой список «Смотрю» и скажет, когда выйдет новая серия. Список должен быть открытым. Читается только он.",
    epPh: "ник на shikimori.one", epSave: "Сохранить", epCheck: "Проверить сейчас", epShows: (n) => `В списке «Смотрю»: ${n}`, epNick: "Такого ника нет на Shikimori или список закрыт.", epNone: "Ник не указан.", epNew: "Ждут рассказа:",
    datesHint: "Дни рождения и даты твоих людей. Она напомнит заранее (как выберешь) и в сам день. Если указать год — скажет, сколько исполняется.",
    dName: "Кто или что", dDate: "Дата", dYear: "Год (если знаешь)", dWhat: { birthday: "День рождения", anniversary: "Годовщина", other: "Другое" }, dBefore: { 0: "только в день", 1: "за день", 3: "за 3 дня", 7: "за неделю", 14: "за 2 недели" },
    dNote: "Заметка (идея подарка…)", dAdd: "Добавить", dNone: "Пока нет ни одной даты.", dIn: (n) => (n === 0 ? "сегодня!" : n === 1 ? "завтра" : `через ${n} дн.`), dBad: "Нужны имя и дата",
    togHint: "Скажи, чем займёшься, и сколько. Она сядет рядом и будет молчать, спросит, как дела, в середине и за 5 минут до конца, а в конце поздравит. Можно и в чате Astra: «давай поработаем час над курсовой».",
    togTask: "Чем займёмся", togTaskPh: "например: курсовая, глава 2", togMin: "Минут", togGo: "Начать", togStop: "Закончить", togNow: (t, m) => `Идёт: «${t || "дело"}», ещё ${m} мин.`,
    togStats: (a) => `Сегодня: ${a.today} мин · за неделю: ${a.week} мин · сессий всего: ${a.sessions}${a.streak > 1 ? ` · ${a.streak} дн. подряд 🔥` : ""}`, togLog: "Последние сессии"
  },
  en: {
    dtiles: { morning: "Mornings and news", dates: "Important dates", together: "Working together" },
    df: { brief: "The morning summary", dates: "Reminds of dates", episodes: "New episodes (Shikimori)", away: "\"While you were away\"", together: "Works alongside you" },
    daysGroup: "Help with the day",
    mornHint: "In the morning, after \"good morning\", she briefly tells you the day's weather, today's reminders, dates coming up and new episodes. When you come back after half an hour or more — what happened without you: a reminder you missed, what downloaded, new episodes.",
    mornNeeds: "The weather comes from the place chosen in Astra (Settings → General → weather). Without it the summary skips the weather.",
    epTitle: "New episodes", epHint: "Enter your Shikimori nickname: every three hours she looks at your \"Watching\" list and tells you when a new episode is out. The list must be public. Only it is read.",
    epPh: "nickname on shikimori.one", epSave: "Save", epCheck: "Check now", epShows: (n) => `In "Watching": ${n}`, epNick: "No such nickname on Shikimori, or the list is private.", epNone: "No nickname yet.", epNew: "Waiting to be told:",
    datesHint: "Birthdays and dates of your people. She reminds you ahead (as you choose) and on the day. With a year she tells how old they turn.",
    dName: "Who or what", dDate: "Date", dYear: "Year (if known)", dWhat: { birthday: "Birthday", anniversary: "Anniversary", other: "Other" }, dBefore: { 0: "on the day only", 1: "a day before", 3: "3 days before", 7: "a week before", 14: "2 weeks before" },
    dNote: "Note (a present idea…)", dAdd: "Add", dNone: "No dates yet.", dIn: (n) => (n === 0 ? "today!" : n === 1 ? "tomorrow" : `in ${n} d.`), dBad: "A name and a date are needed",
    togHint: "Say what you'll do and for how long. She sits beside you quietly, checks in halfway and 5 minutes before the end, and cheers at the end. In Astra's chat too: \"let's work on my essay for an hour\".",
    togTask: "What we'll do", togTaskPh: "e.g. essay, chapter 2", togMin: "Minutes", togGo: "Start", togStop: "Finish", togNow: (t, m) => `On: "${t || "the task"}", ${m} min left.`,
    togStats: (a) => `Today: ${a.today} min · this week: ${a.week} min · sessions: ${a.sessions}${a.streak > 1 ? ` · ${a.streak} days in a row 🔥` : ""}`, togLog: "Recent sessions"
  }
};
const D = () => st.days || {};
const dEsc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ── mornings, "while you were away", episodes ──
function morningCard() {
  const d = D();
  return `<div class="card"><div class="muted" style="margin-bottom:10px">${T("mornHint")}</div><div class="muted">${T("mornNeeds")}</div></div>
    <div class="card"><div style="font-weight:700;margin-bottom:6px">${T("epTitle")}</div><div class="muted" style="margin-bottom:10px">${T("epHint")}</div>
      <div class="row"><input class="text" id="shikiNick" maxlength="40" style="flex:1;min-width:180px" value="${dEsc(d.shikimori)}" placeholder="${dEsc(T("epPh"))}" aria-label="${dEsc(T("epPh"))}"><button class="btn" onclick="saveShiki()">${T("epSave")}</button>${d.shikimori ? `<button class="btn primary" onclick="checkEps()">${T("epCheck")}</button>` : ""}</div>
      <div class="muted" style="margin-top:8px">${d.epError === "nick" ? `<span class="err">${T("epNick")}</span>` : d.shikimori ? T("epShows")(d.shows || 0) : T("epNone")}</div>
      ${(d.newEps || []).length ? `<div style="margin-top:8px">${T("epNew")} ${d.newEps.map((e) => `${e.ep} — ${dEsc(e.title)}`).join(", ")}</div>` : ""}</div>`;
}
async function saveShiki() { await setSoul({ shikimori: val("shikiNick") }); await checkEps(); }
async function checkEps() { await call("checkEpisodes"); await refresh(); }

// ── important dates ──
function untilDays(md) {
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(), [m, d] = md.split("-").map(Number);
  for (const y of [now.getFullYear(), now.getFullYear() + 1]) { const t = new Date(y, m - 1, Math.min(d, new Date(y, m, 0).getDate())).getTime(); if (t >= t0) return Math.round((t - t0) / 86400000); }
  return 365;
}
function datesCard() {
  const list = [...(D().dates || [])].sort((a, b) => untilDays(a.md) - untilDays(b.md)), opt = (o, v) => Object.entries(o).map(([k, n]) => `<option value="${k}" ${String(k) === String(v) ? "selected" : ""}>${n}</option>`).join("");
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("datesHint")}</div>
    ${list.length ? list.map((x) => { const n = untilDays(x.md), [m, d] = x.md.split("-"); return `<div class="jc-line"><div class="row" style="justify-content:space-between"><b>${x.what === "birthday" ? "🎂" : x.what === "anniversary" ? "💍" : "📌"} ${dEsc(x.name)}</b>
      <span class="row"><span class="${n <= 3 ? "ok" : "muted"}">${d}.${m}${x.year ? `.${x.year}` : ""} · ${T("dIn")(n)}</span><button class="btn danger" aria-label="✕ ${dEsc(x.name)}" onclick="delDate('${x.id}')">✕</button></span></div>
      <div class="muted">${T("dWhat")[x.what]} · ${T("dBefore")[x.before]}${x.note ? ` · ${dEsc(x.note)}` : ""}</div></div>`; }).join("") : `<div class="muted">${T("dNone")}</div>`}
    <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:8px"><input class="text" id="dName" maxlength="40" style="flex:1;min-width:150px" placeholder="${dEsc(T("dName"))}" aria-label="${dEsc(T("dName"))}">
      <input class="text" id="dDate" type="date" aria-label="${dEsc(T("dDate"))}"><select id="dWhat" aria-label="${dEsc(T("dWhat").birthday)}">${opt(T("dWhat"), "birthday")}</select>
      <select id="dBefore" aria-label="${dEsc(T("dBefore")[3])}">${opt(T("dBefore"), 3)}</select></div>
    <div class="row" style="margin-top:8px"><input class="text" id="dNote" maxlength="80" style="flex:1;min-width:180px" placeholder="${dEsc(T("dNote"))}" aria-label="${dEsc(T("dNote"))}"><label class="row muted" style="gap:6px"><input type="checkbox" id="dYear" checked>${T("dYear")}</label><button class="btn primary" onclick="addDate()">${T("dAdd")}</button></div></div>`;
}
async function addDate() {
  const name = val("dName").trim(), date = val("dDate");
  if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return toast(T("dBad"));
  const [y, m, d] = date.split("-");
  const item = { name, md: `${m}-${d}`, year: document.getElementById("dYear")?.checked ? Number(y) : 0, what: val("dWhat"), before: Number(val("dBefore")), note: val("dNote") };
  await setSoul({ dates: [...(D().dates || []), item] });
}
async function delDate(id) { await setSoul({ dates: (D().dates || []).filter((x) => x.id !== id) }); }

// ── working together ──
function togetherCard() {
  const d = D(), w = d.work, s = d.stats || { today: 0, week: 0, sessions: 0, streak: 0 };
  return `<div class="card"><div class="muted" style="margin-bottom:12px">${T("togHint")}</div>
    ${w ? `<div class="row" style="justify-content:space-between"><b>${T("togNow")(dEsc(w.task), Math.max(0, Math.round((w.until - Date.now()) / 60000)))}</b><button class="btn" onclick="stopWork()">${T("togStop")}</button></div>`
      : `<div class="row" style="flex-wrap:wrap;gap:8px"><input class="text" id="togTask" maxlength="80" style="flex:1;min-width:180px" placeholder="${dEsc(T("togTaskPh"))}" aria-label="${dEsc(T("togTask"))}">
        <label class="row muted" style="gap:6px">${T("togMin")}<input class="text" id="togMin" type="number" min="10" max="180" step="5" value="50" style="width:72px"></label><button class="btn primary" onclick="startWork()">${T("togGo")}</button></div>`}
    <div class="muted" style="margin-top:12px">${T("togStats")(s)}</div>
    ${(d.log || []).length ? `<div style="margin-top:10px;font-weight:700">${T("togLog")}</div>${d.log.map((x) => `<div class="muted">${dEsc(x.day)} · ${x.minutes} ${lang === "ru" ? "мин" : "min"} · ${dEsc(x.task || "—")}</div>`).join("")}` : ""}</div>`;
}
async function startWork() { await call("startWork", { task: val("togTask"), minutes: Number(val("togMin")) || 50 }); await refresh(); }
async function stopWork() { await call("stopWork"); await refresh(); }
