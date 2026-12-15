// The year around her: seasons, the December calendar and the New Year, goals, dreams, letters to the future, what she learns.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-year-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life"), path.join(PACK, "characters", "her"), path.join(PACK, "animpacks", "a")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
fs.writeFileSync(path.join(PACK, "companion.toml"), 'character = "her"\n');
fs.writeFileSync(path.join(PACK, "characters", "her", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), ["idle", "think", "clap", "yawn", "shy"].map((s) => `[states.${s}]\nclip = "x"\n`).join(""));

const require = createRequire(import.meta.url);
const { internals: I, app } = require("./.build/plugin.cjs");
const Y = require("./.build/seasons.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I, call = app.definition.ui.onCall;
const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p]) };
const said = () => fired.filter((f) => f[0] === "anim_say").map((f) => f[1].text);
const off = Object.fromEntries(["seasons", "advent", "goals", "dreams", "capsule", "skill", "yearCard", "cards", "chains", "aboutYou", "firstWeek", "guests", "favSong", "startle"].map((k) => [k, false]));
const only = (...on) => I.saveSettings({ ...I.loadDb().soul, quiet: { on: false }, talk: true, lang: "ru", dndUntil: 0, vacation: false, feats: { ...off, ...Object.fromEntries(on.map((k) => [k, true])) } });
const at = (y, m, d, h = 14, min = 0) => new Date(y, m - 1, d, h, min);
const tick = (d, more = {}) => { soul.said = 0; soul.meetAt = 0; return I.seasonsTick(ctx, I.loadDb(), { now: d.getTime(), hour: d.getHours(), day: Y.ymdOf(d), here: true, free: true, have: new Set(["think", "clap", "yawn"]), play: async (s) => fired.push(["anim_play", { state: s }]), today: { work: 100 }, ...more }); };
const reset = () => { fired.length = 0; Object.assign(soul, { life: "alive", sulk: false, at: Date.now(), firstDay: "2026-01-01", energy: 80 }); Object.assign(I.activity(), { idleSec: 0, mic: 0, proc: "" }); };

test("content is whole in both languages", () => {
  assert.equal(Y.ADVENT.length, 31);
  for (const d of Y.ADVENT) assert.ok(d[0] && d[1].length > 10 && d[2].length > 10 && d[3] > 0);
  for (const s of Object.values(Y.SEASONS)) assert.ok(s.ru.length === 2 && s.en.length === 2);
  for (const k of Object.values(Y.SKILLS)) for (const l of ["ru", "en"]) assert.ok(k[l].name && k[l].gift && k[l].stages.length === Y.STAGE_AT.length);
  for (const l of ["ru", "en"]) for (const k of ["done", "mile", "evening", "lost"]) assert.ok(!/\{/.test(Y.goalLine(l, k, { goal: "x", n: 7 })));
  assert.deepEqual([0, 1, 2, 4, 5, 7, 8, 10, 11].map(Y.seasonOf), ["winter", "winter", "spring", "spring", "summer", "summer", "autumn", "autumn", "winter"]);
});

test("the December calendar: today's door and missed ones, each once; nothing ahead, nothing outside December", () => {
  const s = { coins: 0 };
  assert.equal(Y.openDoor(s, at(2026, 11, 30), 1, "ru"), null);
  assert.equal(Y.openDoor(s, at(2026, 12, 15), 16, "ru"), null);
  const r = Y.openDoor(s, at(2026, 12, 15), 15, "ru");
  assert.ok(r.text === Y.ADVENT[14][1] && s.coins === Y.ADVENT[14][3]);
  assert.equal(Y.openDoor(s, at(2026, 12, 15), 15, "ru"), null);
  assert.ok(Y.openDoor(s, at(2026, 12, 15), 3, "en").text === Y.ADVENT[2][2]);
  // the next December begins anew
  assert.ok(Y.openDoor(s, at(2027, 12, 15), 15, "ru"));
  assert.deepEqual(s.advent, { year: 2027, open: [15] });
});

test("the last hour of the year: four words, each once, and one after midnight", () => {
  const keys = [];
  for (let m = 0; m < 60; m++) {
    const n = Y.newYearLine(at(2026, 12, 31, 23, m), keys, "ru");
    if (n) keys.push(n.key);
  }
  assert.deepEqual(keys, ["h1", "m30", "m10", "m1"]);
  assert.equal(Y.newYearLine(at(2026, 12, 31, 22, 59), [], "ru"), null);
  assert.equal(Y.newYearLine(at(2027, 1, 1, 0, 5), keys, "en").key, "hny");
  assert.equal(Y.newYearLine(at(2027, 1, 1, 0, 5), ["hny"], "en"), null);
  assert.equal(Y.newYearLine(at(2027, 1, 1, 1, 0), [], "en"), null);
});

test("goals: days in a row, a best, a streak that broke yesterday", () => {
  const g = { text: "x" };
  for (const d of ["2026-12-10", "2026-12-11", "2026-12-12"]) Y.tickGoal(g, d);
  assert.equal(Y.streak(g, "2026-12-12"), 3);
  assert.equal(Y.streak(g, "2026-12-13"), 3); // today not ticked yet: still alive
  assert.equal(Y.streak(g, "2026-12-14"), 0);
  assert.equal(Y.lostStreak(g, "2026-12-14"), true);
  assert.equal(Y.lostStreak(g, "2026-12-13"), false);
  assert.equal(Y.lostStreak(g, "2026-12-15"), false);
  assert.deepEqual(Y.tickGoal(g, "2026-12-12"), { fresh: false, n: 3 });
  assert.deepEqual([Y.tickGoal(g, "2026-12-14").n, g.best], [1, 3]);
  assert.equal(Y.dayBefore("2026-03-01"), "2026-02-28");
  assert.equal(Y.dayBefore("2027-01-01"), "2026-12-31");
  assert.equal(Y.cleanGoal("  a{b}\n<c>  "), "a b c");
});

test("a dream is made of yesterday; a letter opens on its day and not before", () => {
  for (const l of ["ru", "en"]) for (let i = 0; i < 40; i++) assert.ok(!/undefined|\{/.test(Y.dreamOf({ games: 1, late: 50, music: 90, pats: 9, fed: 1, work: 400 }, { guest: true, film: true, weather: i % 2 ? "rain" : "snow" }, l)));
  assert.ok(Y.dreamOf(undefined, {}, "ru", () => 0).length > 20);
  const now = 1e12;
  assert.equal(Y.newCapsule("", "month", now), null);
  assert.equal(Y.newCapsule("x", "century", now), null);
  const c = Y.newCapsule("привет", "week", now);
  assert.equal(Y.openCapsules([c], now + 6 * 86400000, "ru"), 0);
  assert.equal(Y.openCapsules([c], now + 7 * 86400000, "ru"), 1);
  assert.ok(c.opened && c.reply);
  assert.equal(Y.openCapsules([c], now + 9 * 86400000, "ru"), 0);
});

test("what she learns: a stage after enough days, a keepsake at the last", () => {
  assert.deepEqual([0, 2.5, 3, 8, 16, 28, 60].map(Y.stageOf), [0, 0, 1, 2, 3, 4, 4]);
  const s = {};
  let ups = 0;
  for (let i = 0; i < 28; i++) ups += Y.practise(s, "draw", `d${i}`).up ? 1 : 0;
  assert.deepEqual([ups, Y.stageOf(s.skills.draw), s.skillDay], [4, 4, "d27"]);
  // a word of praise adds a little and is not the day's practice
  Y.practise(s, "cook", "d", 0.5);
  assert.deepEqual([s.skills.cook, s.skillDay], [0.5, "d27"]);
  assert.equal(Y.practise(s, "nope", "d"), null);
});

test("tick by tick: the New Year, the season, a dream, the calendar's call, goals, her learning, the year's card", async () => {
  reset();
  only("advent");
  assert.equal(await tick(at(2026, 12, 31, 23, 0)), true);
  assert.equal(await tick(at(2026, 12, 31, 23, 1)), true); // the calendar's door, then nothing more this minute
  assert.equal(await tick(at(2026, 12, 31, 23, 2)), false);
  assert.equal(await tick(at(2027, 1, 1, 0, 1)), true);
  assert.ok(said()[0].includes("час") && said().at(-1).includes("Новым годом"));
  reset();
  only("seasons");
  Object.assign(soul, { seasonSaid: "", snowSaid: 0, weather: { kind: "clear", temp: 0 } });
  assert.equal(await tick(at(2027, 3, 1)), true);
  assert.equal(await tick(at(2027, 3, 2)), false);
  assert.equal(said()[0], Y.SEASONS.spring.ru[1]);
  soul.weather.kind = "snow";
  assert.equal(await tick(at(2027, 11, 20)), true);
  assert.equal(await tick(at(2028, 1, 5)), false); // the same winter
  reset();
  only("dreams");
  soul.dreamDay = "";
  assert.equal(await tick(at(2027, 5, 5, 9)), true);
  assert.equal(await tick(at(2027, 5, 5, 10)), false);
  assert.equal(await tick(at(2027, 5, 6, 15)), false); // not in the afternoon
  assert.equal(I.seasonsState(I.loadDb().soul, "ru").dreams.length, 1);
  reset();
  only("goals");
  soul.goals = [];
  assert.equal(await call.addGoal({ text: "Зарядка" }), true);
  assert.equal(await call.addGoal({ text: "Зарядка" }), false);
  const id = soul.goals[0].id, day = Y.ymdOf(new Date());
  for (const n of [4, 3, 2]) soul.goals[0].days[Y.dayBefore(day, n)] = 1;
  Object.assign(soul, { goalMorn: "", goalEve: "" });
  assert.equal(await tick(new Date(new Date().setHours(10, 0))), true);
  assert.ok(said()[0].includes("Зарядка"));
  assert.equal(await tick(new Date(new Date().setHours(21, 0))), true);
  fired.length = 0;
  const r = await call.tickGoal({ id }, ctx);
  assert.ok(r.n === 1 && r.line && said()[0] === r.line);
  assert.equal((await call.tickGoal({ id }, ctx)).line, "");
  assert.equal(I.seasonsState(I.loadDb().soul, "ru").goals[0].today, true);
  assert.equal(await I.goalTick(ctx, "", "нет такой"), null);
  reset();
  only("skill");
  Object.assign(soul, { skill: "", skills: {}, skillDay: "", gifts: [] });
  assert.equal(await tick(at(2027, 6, 10)), true);
  assert.ok(Y.SKILLS[soul.skill]);
  soul.skills[soul.skill] = 27;
  assert.equal(await tick(at(2027, 6, 11)), true);
  assert.ok(soul.gifts[0].kind === "skill" && said().at(-1) === Y.SKILLS[soul.skill].ru.stages[4]);
  reset();
  only("yearCard");
  soul.yearSaid = 0;
  assert.equal(await tick(at(2027, 12, 20)), false);
  assert.equal(await tick(at(2027, 12, 27)), true);
  assert.equal(await tick(at(2027, 12, 28)), false);
});

test("a letter to the future from the page; the page gets everything it shows", async () => {
  reset();
  only("capsule", "advent", "seasons", "goals", "dreams", "skill", "yearCard");
  soul.capsules = [];
  assert.ok(await call.addCapsule({ text: "Привет, я", span: "week" }, ctx));
  assert.equal(await call.addCapsule({ text: "", span: "week" }, ctx), "");
  let st = I.seasonsState(I.loadDb().soul, "ru");
  assert.deepEqual([st.capsules[0].text, st.capsules[0].opened], ["", 0]);
  assert.equal(await tick(new Date(Date.now() + 8 * 86400000)), true);
  st = I.seasonsState(I.loadDb().soul, "ru");
  assert.ok(st.capsules[0].text === "Привет, я" && st.capsules[0].reply);
  for (const l of ["ru", "en"]) {
    const t = JSON.stringify(I.seasonsState(I.loadDb().soul, l));
    assert.ok(!/undefined|NaN|\[object/.test(t));
  }
  assert.ok(st.season.name && st.skills.length === 5 && st.year.year && st.spans.length === 5);
  const g = await call.getState({}, ctx);
  assert.ok(g.year && g.soulful.features.year.length === 7);
});
