// Her help with your day: the morning summary, dates, new episodes, "while you were away", working together.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-days-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
process.env.USERPROFILE = appdata;
const CFG = path.join(appdata, "astra", "astra", "config"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life"), path.join(PACK, "characters", "her"), path.join(PACK, "animpacks", "a"), path.join(appdata, "Downloads")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
fs.writeFileSync(path.join(PACK, "companion.toml"), 'character = "her"\n');
fs.writeFileSync(path.join(PACK, "characters", "her", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), ["idle", "think", "clap", "yawn"].map((s) => `[states.${s}]\nclip = "x"\n`).join(""));

const require = createRequire(import.meta.url);
const { internals: I, app } = require("./.build/plugin.cjs");
const D = require("./.build/days.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I, call = app.definition.ui.onCall;
const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p]) };
const said = () => fired.filter((f) => f[0] === "anim_say").map((f) => f[1].text);
const at = (y, m, d, h = 14, min = 0) => new Date(y, m - 1, d, h, min);
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tick = (d, more = {}) => I.daysTick(ctx, I.loadDb(), { now: d.getTime(), hour: d.getHours(), day: ymd(d), here: true, free: true, have: new Set(["think", "clap"]), play: async (s) => fired.push(["anim_play", { state: s }]), ...more });
const setup = (patch = {}) => I.saveSettings({ ...I.loadDb().soul, quiet: { on: false }, talk: true, lang: "ru", dndUntil: 0, vacation: false, weather: false, feats: {}, ...patch });
const reset = () => { fired.length = 0; Object.assign(soul, { life: "alive", sulk: false, at: Date.now(), firstDay: "2026-01-01", work: null, lastReturn: null, missed: [], newEps: [], briefDay: "", datesSaid: {}, morningDay: "", meetAt: 0 }); Object.assign(I.activity(), { idleSec: 0, mic: 0, proc: "" }); };

test("даты: дни до, слова, когда напоминать", () => {
  const now = at(2026, 3, 10).getTime();
  assert.equal(D.daysUntil("03-10", now), 0);
  assert.equal(D.daysUntil("03-13", now), 3);
  assert.equal(D.daysUntil("03-09", now), 364);
  assert.equal(D.daysUntil("02-29", at(2027, 2, 27).getTime()), 1, "29 февраля в невисокосный год — 28-го");
  const list = D.cleanDates([{ name: "мама", md: "03-10", year: 1971, what: "birthday", before: 3 }, { name: "Саша", md: "03-13", before: 3 }, { name: "мы с Олей", md: "03-17", what: "anniversary", year: 2020, before: 7 }, { name: "", md: "03-10" }, { name: "x", md: "13-40" }]);
  assert.equal(list.length, 3);
  const tell = D.datesToTell(list, now);
  assert.deepEqual(tell.map((u) => u.item.name), ["мама", "Саша", "мы с Олей"]);
  assert.equal(D.dateLine(tell[0], "ru"), "Сегодня день рождения у: мама — 55 лет.");
  assert.equal(D.dateLine(tell[1], "ru"), "Через 3 дня день рождения у: Саша.");
  assert.match(D.dateLine(tell[2], "ru"), /^Через 7 дней годовщина: мы с Олей — 6-я\.$/);
  assert.equal(D.datesToTell(list, at(2026, 3, 11).getTime()).length, 0, "между «заранее» и днём — тишина");
});

test("сводка: погода, дела, даты и серии одной речью", () => {
  const f = D.parseForecast({ daily: { temperature_2m_max: [4.6], temperature_2m_min: [-2.2], precipitation_probability_max: [70], weather_code: [61] } });
  assert.deepEqual(f, { max: 5, min: -2, rain: 70, code: 61 });
  const t = D.briefText({ forecast: f, reminders: [{ text: "позвонить врачу", at: at(2026, 3, 10, 15, 5).getTime() }], episodes: [{ title: "Фрирен", ep: 12 }] }, "ru");
  assert.equal(t, "Сегодня дождь, днём до +5, ночью −2. Возьми зонт. По делам: в 15:05 позвонить врачу. Вышла 12 серия «Фрирен»!");
  assert.equal(D.briefText({}, "ru"), "");
});

test("новые серии: первая проверка только запоминает, потом — что вышло", () => {
  const rates = (n) => [{ episodes: 3, anime: { id: 52991, russian: "Фрирен", name: "Frieren", episodes: 28, episodes_aired: n } }];
  const a = D.newEpisodes(null, D.parseRates(rates(10)));
  assert.deepEqual(a.fresh, []);
  const b = D.newEpisodes(a.seen, D.parseRates(rates(11)));
  assert.deepEqual(b.fresh, [{ title: "Фрирен", ep: 11 }]);
  assert.equal(D.episodesLine(b.fresh, "ru"), "Вышла 11 серия «Фрирен»!");
  assert.equal(D.shikimoriNick("https://shikimori.one/Taill/list/anime"), "Taill");
});

test("пока тебя не было: пропущенное напоминание и скачанное — после приветствия", async () => {
  setup();
  reset();
  const now = at(2026, 3, 10, 16).getTime(), from = now - 2 * 3600000;
  fs.writeFileSync(path.join(appdata, "Downloads", "game_setup_v2.exe"), "x");
  fs.writeFileSync(path.join(appdata, "Downloads", "movie.mkv.crdownload"), "x");
  Object.assign(soul, { lastReturn: { at: now - 30000, from, told: false }, missed: [{ text: "выпить таблетку", at: from + 3600000 }] });
  assert.equal(await tick(new Date(now)), true);
  const t = said().at(-1);
  assert.match(t, /напоминание: выпить таблетку/);
  assert.match(t, /Скачалось: game setup v2/);
  assert.doesNotMatch(t, /movie/, "недокачанное не считается");
  fired.length = 0;
  assert.equal(await tick(new Date(now + 60000)), false, "второй раз не рассказывает");
});

test("утренняя сводка: раз в день, после приветствия; даты — в ней же", async () => {
  setup({ dates: [{ name: "мама", md: "03-10", what: "birthday", before: 3 }] });
  reset();
  const d = at(2026, 3, 10, 9);
  Object.assign(soul, { morningDay: ymd(d), meetAt: d.getTime() - 60000, reminders: [{ id: "r1", text: "созвон", at: at(2026, 3, 10, 12).getTime(), every: 0 }] });
  assert.equal(await tick(d), true);
  assert.match(said().at(-1), /По делам: в 12:00 созвон\. Сегодня день рождения у: мама\./);
  fired.length = 0;
  assert.equal(await tick(new Date(d.getTime() + 60000)), false, "дата уже сказана в сводке");
});

test("работаем вместе: старт, середина, пять минут, конец — и тишина между", async () => {
  setup();
  reset();
  const t0 = at(2026, 3, 10, 14).getTime();
  soul.work = D.startWork("курсовая", 50, t0);
  assert.deepEqual(soul.work.checks.map((x) => (x - t0) / 60000), [25, 45]);
  assert.equal(await tick(new Date(t0 + 10 * 60000)), false);
  assert.equal(await tick(new Date(t0 + 26 * 60000)), true);
  assert.equal(await tick(new Date(t0 + 46 * 60000)), true);
  assert.equal(await tick(new Date(t0 + 47 * 60000)), false);
  assert.equal(await tick(new Date(t0 + 51 * 60000)), true);
  assert.equal(soul.work, null);
  assert.equal(said().length, 3);
  assert.match(said()[0], /курсов|Половина|молодец|проверяю/);
  const st = D.workStats(soul.workLog, ymd(new Date(t0)), t0);
  assert.ok(st.today >= 50 && st.sessions >= 1);
});

test("страница: даты сохраняются чистыми, состояние для окон", async () => {
  setup();
  await call.setSoul({ patch: { dates: [{ name: "  Бабушка  ", md: "12-01", year: 1950 }, { name: "плохо", md: "99-99" }], shikimori: "https://shikimori.one/Taill" } });
  const s = I.loadDb().soul;
  assert.equal(s.dates.length, 1);
  assert.equal(s.dates[0].name, "Бабушка");
  assert.equal(s.shikimori, "Taill");
  const st = I.daysState(s, "ru");
  assert.equal(st.dates.length, 1);
  assert.deepEqual(st.feats, ["brief", "dates", "episodes", "away", "together"]);
});
