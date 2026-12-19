// Companion Life — её помощь в дне: утренняя сводка, важные даты твоих людей, новые серии того, что
// ты смотришь (Shikimori), «пока тебя не было» и «работаем вместе». Здесь только данные и слова;
// когда и как она это говорит, решает index.ts (daysTick).

export const DAYS_FEATS = ["brief", "dates", "episodes", "away", "together"];

type Lang = "ru" | "en";
const ru = (lang: string) => lang !== "en";

export function plural(n: number, one: string, few: string, many: string) {
  const a = Math.abs(n) % 100, b = a % 10;
  return a > 10 && a < 20 ? many : b === 1 ? one : b >= 2 && b <= 4 ? few : many;
}
const pad = (n: number) => String(n).padStart(2, "0");

// ── важные даты: { id, name, what: birthday|anniversary|other, md: "MM-DD", year?, before: 0|1|3|7 } ──
export interface DateItem { id: string; name: string; what: "birthday" | "anniversary" | "other"; md: string; year: number; before: number; note: string }
export function cleanDates(raw: unknown): DateItem[] {
  if (!Array.isArray(raw)) return [];
  const out: DateItem[] = [];
  for (const r of raw.slice(0, 60)) {
    const o = (r && typeof r === "object" ? r : {}) as Record<string, unknown>;
    const name = String(o.name || "").replace(/\s+/g, " ").trim().slice(0, 40);
    const md = String(o.md || "");
    const m = md.match(/^(\d{2})-(\d{2})$/);
    if (!name || !m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1 || +m[2] > 31) continue;
    const year = Number(o.year);
    out.push({
      id: /^[a-z0-9]{4,12}$/.test(String(o.id)) ? String(o.id) : Math.random().toString(36).slice(2, 10),
      name, md, note: String(o.note || "").replace(/\s+/g, " ").trim().slice(0, 80),
      what: o.what === "anniversary" || o.what === "other" ? o.what : "birthday",
      year: Number.isInteger(year) && year > 1900 && year <= new Date().getFullYear() ? year : 0,
      before: [0, 1, 3, 7, 14].includes(Number(o.before)) ? Number(o.before) : 3
    });
  }
  return out;
}

// сколько дней до даты (0 — сегодня); 29 февраля в невисокосный год — 28-го
export function daysUntil(md: string, now: number) {
  const d = new Date(now), today = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const [m, day] = md.split("-").map(Number);
  for (const y of [d.getFullYear(), d.getFullYear() + 1]) {
    const last = new Date(y, m, 0).getDate();
    const t = new Date(y, m - 1, Math.min(day, last)).getTime();
    if (t >= today) return Math.round((t - today) / 86400000);
  }
  return 365;
}

export interface Upcoming { item: DateItem; days: number; turns: number }
export function upcomingDates(list: DateItem[], now: number, horizon = 14): Upcoming[] {
  const y = new Date(now).getFullYear();
  return list.map((item) => {
    const days = daysUntil(item.md, now), at = new Date(now + days * 86400000).getFullYear();
    return { item, days, turns: item.year ? at - item.year : 0 };
  }).filter((u) => u.days <= horizon).sort((a, b) => a.days - b.days || (y ? 0 : 0));
}

const WHAT: Record<Lang, Record<DateItem["what"], string>> = {
  ru: { birthday: "день рождения", anniversary: "годовщина", other: "" },
  en: { birthday: "birthday", anniversary: "anniversary", other: "" }
};
// «Сегодня день рождения у мамы — 55 лет!», «Через 3 дня годовщина: Мы с Олей»
export function dateLine(u: Upcoming, lang: string): string {
  const { item, days, turns } = u, L: Lang = ru(lang) ? "ru" : "en", w = WHAT[L][item.what];
  if (L === "ru") {
    const when = days === 0 ? "Сегодня" : days === 1 ? "Завтра" : `Через ${days} ${plural(days, "день", "дня", "дней")}`;
    const age = turns > 0 ? item.what === "birthday" ? ` — ${turns} ${plural(turns, "год", "года", "лет")}` : ` — ${turns}-я` : "";
    const head = item.what === "birthday" ? `${when} день рождения у: ${item.name}` : w ? `${when} ${w}: ${item.name}` : `${when}: ${item.name}`;
    return `${head}${age}${item.note ? ` (${item.note})` : ""}.`;
  }
  const when = days === 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`;
  const age = turns > 0 ? item.what === "birthday" ? ` — turning ${turns}` : ` — the ${turns}th` : "";
  return `${when}: ${item.name}'s ${w || "day"}${age}${item.note ? ` (${item.note})` : ""}.`;
}
// что сказать про даты: сегодняшние и те, о которых пора предупредить заранее
export function datesToTell(list: DateItem[], now: number): Upcoming[] {
  return upcomingDates(list, now, 14).filter((u) => u.days === 0 || u.days === u.item.before || (u.days === 1 && u.item.before >= 1));
}

// ── погода на день (Open-Meteo, daily) ──
export interface Forecast { max: number; min: number; rain: number; code: number }
export function parseForecast(j: unknown): Forecast | null {
  const d = (j as { daily?: Record<string, number[]> })?.daily;
  if (!d || !Array.isArray(d.temperature_2m_max)) return null;
  return { max: Math.round(d.temperature_2m_max[0]), min: Math.round(d.temperature_2m_min?.[0] ?? d.temperature_2m_max[0]), rain: Math.round(d.precipitation_probability_max?.[0] ?? 0), code: Math.round(d.weather_code?.[0] ?? 0) };
}
const deg = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");
export function forecastLine(f: Forecast, lang: string): string {
  const snow = (f.code >= 71 && f.code <= 77) || f.code === 85 || f.code === 86, storm = f.code >= 95, clear = f.code <= 1;
  if (ru(lang)) {
    const sky = storm ? "гроза" : snow ? "снег" : f.rain >= 50 ? "дождь" : clear ? "ясно" : "облачно";
    const tip = storm || f.rain >= 60 ? " Возьми зонт." : snow ? " Оденься потеплее." : f.max >= 27 ? " Не забудь воду." : f.max <= -10 ? " Очень холодно, шарф обязательно." : "";
    return `Сегодня ${sky}, днём до ${deg(f.max)}, ночью ${deg(f.min)}.${tip}`;
  }
  const sky = storm ? "storms" : snow ? "snow" : f.rain >= 50 ? "rain" : clear ? "clear skies" : "clouds";
  const tip = storm || f.rain >= 60 ? " Take an umbrella." : snow ? " Dress warm." : f.max >= 27 ? " Keep some water handy." : "";
  return `Today: ${sky}, up to ${f.max}°, down to ${f.min}° at night.${tip}`;
}

// ── новые серии: Shikimori (публичный список «смотрю» по нику, без ключа) ──
export interface Show { id: number; title: string; aired: number; total: number; watched: number; next: string }
export function parseRates(j: unknown): Show[] {
  if (!Array.isArray(j)) return [];
  return j.map((r) => {
    const a = (r?.anime || {}) as Record<string, unknown>;
    return { id: Number(a.id), title: String(a.russian || a.name || "").slice(0, 80), aired: Number(a.episodes_aired) || 0, total: Number(a.episodes) || 0, watched: Number(r?.episodes) || 0, next: String(a.next_episode_at || "") };
  }).filter((s) => s.id && s.title);
}
// известные серии: { [id]: aired } → что вышло нового с прошлой проверки (первая проверка только запоминает)
export function newEpisodes(seen: Record<string, number> | null, shows: Show[]): { fresh: { title: string; ep: number }[]; seen: Record<string, number> } {
  const next: Record<string, number> = {}, fresh: { title: string; ep: number }[] = [];
  for (const s of shows) {
    next[s.id] = s.aired;
    if (seen && seen[s.id] !== undefined && s.aired > seen[s.id]) fresh.push({ title: s.title, ep: s.aired });
  }
  return { fresh, seen: next };
}
export function episodesLine(list: { title: string; ep: number }[], lang: string): string {
  if (!list.length) return "";
  const one = (e: { title: string; ep: number }) => (ru(lang) ? `${e.ep} серия «${e.title}»` : `episode ${e.ep} of "${e.title}"`);
  const shown = list.slice(0, 3).map(one).join(", "), more = list.length > 3 ? (ru(lang) ? ` и ещё ${list.length - 3}` : ` and ${list.length - 3} more`) : "";
  return ru(lang) ? `Вышла ${shown}${more}!` : `Out now: ${shown}${more}!`;
}
export const shikimoriNick = (s: unknown) => String(s || "").trim().replace(/^https?:\/\/(?:www\.)?shiki(?:mori)?\.(?:one|me)\//i, "").split(/[/?#]/)[0].slice(0, 40);

// ── утренняя сводка ──
export interface BriefParts { forecast?: Forecast | null; reminders?: { text: string; at: number }[]; dates?: Upcoming[]; episodes?: { title: string; ep: number }[] }
export function briefText(p: BriefParts, lang: string): string {
  const out: string[] = [];
  if (p.forecast) out.push(forecastLine(p.forecast, lang));
  const rem = (p.reminders || []).slice(0, 3);
  if (rem.length) {
    const hm = (t: number) => { const d = new Date(t); return `${d.getHours()}:${pad(d.getMinutes())}`; };
    out.push(ru(lang) ? `По делам: ${rem.map((r) => `в ${hm(r.at)} ${r.text}`).join(", ")}.` : `On the list: ${rem.map((r) => `${r.text} at ${hm(r.at)}`).join(", ")}.`);
  }
  for (const u of (p.dates || []).slice(0, 2)) out.push(dateLine(u, lang));
  const ep = episodesLine(p.episodes || [], lang);
  if (ep) out.push(ep);
  return out.join(" ");
}

// ── пока тебя не было ──
export interface AwayParts { minutes: number; missed?: { text: string }[]; downloads?: string[]; episodes?: { title: string; ep: number }[] }
export function awayText(p: AwayParts, lang: string): string {
  const out: string[] = [];
  const missed = (p.missed || []).slice(0, 3);
  if (missed.length) out.push(ru(lang) ? `Пока тебя не было, было напоминание: ${missed.map((m) => m.text).join("; ")}.` : `While you were away, a reminder went off: ${missed.map((m) => m.text).join("; ")}.`);
  const dl = (p.downloads || []).slice(0, 3);
  if (dl.length) {
    const n = (p.downloads || []).length;
    out.push(ru(lang) ? `Скачалось: ${dl.join(", ")}${n > 3 ? ` и ещё ${n - 3}` : ""}.` : `Downloaded: ${dl.join(", ")}${n > 3 ? ` and ${n - 3} more` : ""}.`);
  }
  const ep = episodesLine(p.episodes || [], lang);
  if (ep) out.push(ep);
  return out.join(" ");
}
// имя скачанного файла для голоса: без расширения и мусора
export function fileWord(name: string) {
  return name.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/[_\-.]+/g, " ").replace(/\s*\(\d+\)$/, "").replace(/\s+/g, " ").trim().slice(0, 40);
}
export const PARTIAL = /\.(crdownload|part|partial|tmp|download|opdownload)$|^~\$|^\./i;

// ── работаем вместе ──
// { task, start, until, minutes, checks: [мс], said: [] } — проверки в середине и за 5 минут до конца
export interface Work { task: string; start: number; until: number; minutes: number; checks: number[]; said: number }
export function startWork(task: string, minutes: number, now: number): Work {
  const m = Math.max(10, Math.min(180, Math.round(Number(minutes) || 50)));
  const checks = [Math.round(m / 2)];
  if (m >= 30) checks.push(m - 5);
  return { task: String(task || "").replace(/\s+/g, " ").trim().slice(0, 80), start: now, until: now + m * 60000, minutes: m, checks: checks.map((x) => now + x * 60000), said: 0 };
}
export type WorkBeat = "start" | "check" | "almost" | "end";
const WORK_LINES: Record<Lang, Record<WorkBeat, string[]>> = {
  ru: {
    start: ["Работаем! {task} — я рядом и молчу.", "Поехали: {task}. Я тут, не отвлекаюсь и тебя не отвлекаю.", "Садимся за {task}. Через {min} мин. спрошу, как вышло."],
    check: ["Половина позади. Как там {task}?", "Ты молодец, что не бросаешь. {task} идёт?", "Тихонько проверяю: всё получается с {task}?"],
    almost: ["Ещё пять минут — и перерыв.", "Финишная прямая! Пять минут.", "Чуть-чуть осталось, держись."],
    end: ["Время! Получилось с {task}? Отдохни немножко.", "Всё, сессия закончилась. Горжусь тобой! Как {task}?", "Готово! {min} минут работы. Встань, потянись."]
  },
  en: {
    start: ["Let's work! {task} — I'm here and quiet.", "Off we go: {task}. I won't distract you.", "{task} it is. I'll ask how it went in {min} min."],
    check: ["Halfway there. How's {task} going?", "You're doing great. {task} moving along?", "Just checking quietly: is {task} working out?"],
    almost: ["Five more minutes, then a break.", "The home stretch! Five minutes.", "Almost there, hold on."],
    end: ["Time! Did {task} work out? Take a little rest.", "Session over. I'm proud of you! How's {task}?", "Done! {min} minutes of work. Stand up and stretch."]
  }
};
export function workLine(beat: WorkBeat, w: Work, lang: string, rnd = Math.random): string {
  const L: Lang = ru(lang) ? "ru" : "en", list = WORK_LINES[L][beat], task = w.task || (L === "ru" ? "дело" : "the task");
  return list[Math.floor(rnd() * list.length)].replace(/\{task\}/g, task).replace(/\{min\}/g, String(w.minutes));
}
// что пора сказать сейчас
export function workBeat(w: Work | null, now: number): WorkBeat | null {
  if (!w) return null;
  if (now >= w.until) return "end";
  const i = w.checks.findIndex((t, k) => now >= t && w.said <= k);
  if (i >= 0) return i === w.checks.length - 1 && w.checks.length > 1 ? "almost" : "check";
  return null;
}
// сводка сессий: сегодня, неделя, дней подряд
export interface WorkLog { day: string; task: string; minutes: number }
export function workStats(log: WorkLog[], today: string, now: number) {
  const days = new Set(log.map((x) => x.day));
  let streak = 0;
  for (let t = now; ; t -= 86400000) {
    const d = new Date(t), k = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    if (days.has(k)) streak++;
    else if (k !== today) break;
    if (streak > 400) break;
  }
  const weekAgo = new Date(now - 6 * 86400000), wk = `${weekAgo.getFullYear()}-${pad(weekAgo.getMonth() + 1)}-${pad(weekAgo.getDate())}`;
  return {
    today: log.filter((x) => x.day === today).reduce((a, x) => a + x.minutes, 0),
    week: log.filter((x) => x.day >= wk).reduce((a, x) => a + x.minutes, 0),
    sessions: log.length, streak
  };
}
