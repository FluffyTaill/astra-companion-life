// Companion Life — the widget for Astra's home screen: how she feels now, her last words, a few buttons.
// One page for every size and for the bigger view; which of them it is comes from Astra (the context).
const WT = {
  ru: { mood: { happy: "Радостная", calm: "Спокойная", bored: "Скучает", lonely: "Одиноко", sleepy: "Сонная", sulk: "Обижена", ill: "Болеет", spirit: "Дух", coma: "Без сознания" },
    bars: { full: "Сытость", energy: "Бодрость", health: "Здоровье", joy: "Радость", social: "Общение", busy: "Занятость", bond: "Привязанность" },
    feed: "Покормить", cheer: "Порадовать", more: "Подробнее", foods: "Чем покормить", items: "Чем порадовать", days: (n) => `вместе ${n} дн.`, voiceOff: "Голос Astra выключен. Включи «Голос» внизу окна.", off: "Она сейчас отдыхает", lost: "Плагин не отвечает", full: "Она сыта", later: "Чуть позже", goals: (a, b) => `цели: ${a}/${b}`, next: (t, x) => `⏰ ${t} ${x}` },
  en: { mood: { happy: "Happy", calm: "Calm", bored: "Bored", lonely: "Lonely", sleepy: "Sleepy", sulk: "Sulking", ill: "Ill", spirit: "A spirit", coma: "Fainted" },
    bars: { full: "Fed", energy: "Energy", health: "Health", joy: "Joy", social: "Company", busy: "Busy", bond: "Attachment" },
    feed: "Feed", cheer: "Cheer up", more: "More", foods: "What to feed her", items: "What to cheer her with", days: (n) => `${n} days together`, voiceOff: "Astra's voice is off. Switch “Voice” on at the bottom of the window.", off: "She is resting now", lost: "The plugin does not answer", full: "She is full", later: "A little later", goals: (a, b) => `goals: ${a}/${b}`, next: (t, x) => `⏰ ${t} ${x}` }
};
const FACE = { happy: "😊", calm: "🙂", bored: "😶", lonely: "🥺", sleepy: "😴", sulk: "😤", ill: "🤒", spirit: "🕯️", coma: "😵" };
// what the gallery shows before the widget is placed: no calls are made there
const SAMPLE = { lang: (navigator.language || "ru").startsWith("ru") ? "ru" : "en", on: true, mood: "happy", voiceOff: false, level: "", days: 12, bars: { full: 80, energy: 72, health: 100, joy: 88, social: 64, busy: 70, bond: 34 }, doing: "", words: "", foods: [], items: [], goals: null, next: null };
const wesc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let ctx = { formatId: "card", viewId: "", preview: new URLSearchParams(location.search).has("sample"), active: true }, s = null, note = "", busy = false;
const L = () => WT[s?.lang] || WT.en;
const bar = (k) => `<div class="b ${k !== "bond" && s.bars[k] < 25 ? "low" : ""}" style="--h:${ICON_HUE[`n_${k}`]}">${iconSvg(`n_${k}`)}<span>${L().bars[k]}</span><b>${s.bars[k]}</b><i><u style="width:${s.bars[k]}%"></u></i></div>`;
const face = () => `<div class="face" aria-hidden="true"><span>${FACE[s.mood] || "🙂"}</span></div>`;
const btn = (icon, label, act, bare) => `<button style="--h:${ICON_HUE[icon] ?? 225}" ${bare ? `class="bare" title="${label}" aria-label="${label}"` : ""} ${busy || ctx.preview || !ctx.active ? "disabled" : ""} onclick="${act}">${iconSvg(icon)}${bare ? "" : label}</button>`;
const buttons = (bare) => btn("feed", L().feed, "feedHer('')", bare) + btn("items", L().cheer, "give('')", bare) + btn("bond", L().more, "more()", bare);
// a card never scrolls: it is drawn whole, then plainer and plainer until it fits its place
function draw() {
  const el = document.getElementById("w");
  for (let k = 0; k <= 5; k++) {
    paint(el, k);
    if (ctx.viewId || ctx.formatId === "icon" || el.scrollHeight <= el.clientHeight + 1) return;
  }
}
addEventListener("resize", () => draw());
// plain: 1 no reminder, 2 the buttons as icons by her name, 3 four bars, 4 one line of words and the voice as a sign, 5 no words
function paint(el, plain) {
  if (!s) return void (el.innerHTML = note ? `<div class="sub">${wesc(note)}</div>` : "");
  const t = L(), small = ctx.formatId === "icon" && !ctx.viewId, big = !!ctx.viewId, low = Object.keys(s.bars).find((k) => k !== "bond" && s.bars[k] < 25);
  el.className = small ? "icon" : big ? "big" : "card";
  if (small) {
    el.innerHTML = `${face()}<div class="mood">${t.mood[s.mood]}</div>${low ? `<div class="need">${iconSvg(`n_${low}`)}${t.bars[low]} ${s.bars[low]}</div>` : ""}`;
    el.title = s.gameInvitation?.name || s.words || "";
    return;
  }
  const sub = [s.doing, s.level, t.days(s.days), s.goals ? t.goals(...s.goals) : ""].filter(Boolean).join(" · ");
  const keys = big || plain < 3 ? ["full", "energy", "health", "joy", "social", "busy", "bond"] : ["full", "energy", "joy", "social"];
  el.innerHTML = `<div class="head">${face()}<div class="who"><div class="mood">${s.on ? t.mood[s.mood] : t.off}</div><div class="sub" title="${wesc(sub)}">${s.voiceOff && !big && plain > 3 ? `<span title="${wesc(t.voiceOff)}">🔇</span> ` : ""}${wesc(sub)}</div></div>${!big && plain > 1 ? `<div class="row tight">${buttons(true)}</div>` : ""}</div>
    <div class="bars">${keys.map(bar).join("")}</div>
    ${s.voiceOff && (big || plain < 4) ? `<div class="warn">🔇 ${t.voiceOff}</div>` : ""}${s.words && plain < 5 ? `<div class="say ${plain > 3 ? "one" : ""}" title="${wesc(s.words)}">${wesc(s.words)}</div>` : ""}
    ${s.gameInvitation && s.gameInvitation.until>Date.now() && (big||plain<4) ? `<div class="row"><button ${busy||ctx.preview?"disabled":""} onclick="games()">🎮 ${wesc(s.gameInvitation.name)} · ${s.lang==="ru"?"Сыграем?":"Play?"}</button></div>`:""}
    ${s.next && (big || plain < 1) ? `<div class="sub">${wesc(t.next(s.next.time, s.next.text))}</div>` : ""}
    ${big ? `<h3>${t.foods}</h3><div class="list">${s.foods.map((f) => `<button ${busy ? "disabled" : ""} onclick="feedHer('${f.id}')">${f.icon} ${wesc(f.name)}${f.cost ? ` · ${f.cost} 🪙` : ""}</button>`).join("")}</div>
      <h3>${t.items}</h3><div class="list">${s.items.map((i) => `<button ${busy || i.wait ? "disabled" : ""} onclick="give('${i.id}')">${i.icon} ${wesc(i.name)}</button>`).join("")}</div><div class="foot" role="status">${wesc(note)}</div>`
      : plain < 2 ? `<div class="row">${buttons(false)}</div>` : ""}`;
}
async function load() {
  if (ctx.preview) s = SAMPLE;
  else try {
    s = await window.astra.callBackend("widgetState", {});
    if (typeof applyAppearance === "function") applyAppearance(s?.appearance);
    if (note === WT.ru.lost || note === WT.en.lost) note = "";
  } catch {
    note = L().lost;
  }
  draw();
}
async function act(method, params) {
  if (busy || ctx.preview || !ctx.active) return;
  busy = true;
  draw();
  try {
    const r = await window.astra.callBackend(method, params);
    note = r?.text || (r?.why === "full" ? L().full : r?.ok ? "" : L().later);
  } catch {
    note = L().lost;
  }
  busy = false;
  await load();
}
// with no choice made: something she has and that is free
const feedHer = (food) => act("widgetFeed", { food });
const give = (id) => act("widgetGive", { id });
const more = () => window.astra.widget?.openSurface("details").catch(() => {});
const games = () => window.astra.widget?.openSurface("games").catch(() => {});
(async () => {
  try {
    ctx = { ...ctx, ...(await window.astra.widget.getContext()) };
    const stop = window.astra.widget.onContextChange((c) => {
      ctx = { ...ctx, ...c };
      draw();
    });
    addEventListener("pagehide", () => stop?.(), { once: true });
  } catch {}
  await load();
  // quietly, every ten seconds, while it is seen
  setInterval(() => !document.hidden && !busy && !ctx.preview && ctx.active && load(), 10000);
})();
