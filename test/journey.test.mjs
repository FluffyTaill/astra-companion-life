// Surprises, story, choices, the shelf, illness, the spirit and back, one life for every model, your own words.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-journey-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config"), DATA = path.join(CFG, "companion-life"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), DATA, path.join(PACK, "characters", "one"), path.join(PACK, "animpacks", "a")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
const wear = (id) => fs.writeFileSync(path.join(PACK, "companion.toml"), `character = "${id}"\n`);
wear("one");
fs.writeFileSync(path.join(PACK, "characters", "one", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), '[states.idle]\nclip = "a"\n[states.think]\nclip = "t"\n');
// two models, each with a life of its own from before
fs.writeFileSync(path.join(DATA, "soul-one.json"), JSON.stringify({ bond: 22, coins: 5, at: 1, firstDay: "2026-11-01" }));
fs.writeFileSync(path.join(DATA, "soul-two.json"), JSON.stringify({ bond: 71, coins: 90, at: 1, firstDay: "2026-10-01" }));

const require = createRequire(import.meta.url);
const { internals: I } = require("./.build/plugin.cjs");
const JN = require("./.build/journey.cjs");
const W = require("./.build/words.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I;
const fired = [];
const ctx = { fireTrigger: async (t, p) => fired.push([t, p]), activeTriggers: [] };
const set = (patch) => I.saveSettings({ ...I.loadDb().soul, ...patch });
const HOUR = 3600000;

test("one life for every model: the closest one is taken, all stay on disk, a model changed keeps it; switched off, each has its own again", () => {
  soul.char = "one";
  I.loadSoul();
  assert.equal(soul.bond, 71);
  soul.coins = 123;
  wear("two");
  assert.equal(I.switchSoul(), false);
  assert.equal(soul.coins, 123);
  assert.equal(JSON.parse(fs.readFileSync(path.join(DATA, "soul-one.json"), "utf8")).bond, 22);
  wear("one");
  I.switchSoul();
  I.setSharedSoul(false);
  assert.equal(soul.bond, 22);
  I.setSharedSoul(true);
  assert.deepEqual([soul.bond, soul.coins], [71, 123]);
});

test("health: only days of hunger take her all the way, in hours of the PC; never when it is off; illness alone does not", () => {
  const s = { health: 100, hunger: 95, energy: 60 };
  let h = 0;
  while (JN.alive(s) && h < 100) { JN.healthTick(s, 60, { mode: "soft" }); h++; }
  assert.equal(s.life, "coma");
  assert.ok(h >= 12 && h <= 18, `${h} hours`);
  const off = { health: 100, hunger: 100, energy: 5 };
  for (let i = 0; i < 100; i++) JN.healthTick(off, 60, { mode: "off" });
  assert.ok(JN.alive(off) && off.health === 10);
  const ill = { health: 100, hunger: 20, energy: 60, ill: { kind: "cold" } };
  for (let i = 0; i < 100; i++) JN.healthTick(ill, 60, { mode: "soft" });
  assert.equal(ill.health, 25);
});

test("a faint needs two days and time with you; a meal ends it; then a spirit: three meetings bring her back with a fifth of attachment less", () => {
  const s = { life: "coma", coma: { at: 0, min: 0 }, bond: 50, energy: 5, hunger: 100 };
  assert.equal(JN.comaTick(s, 47 * HOUR, 300, true), false);
  assert.equal(JN.comaTick({ life: "coma", coma: { at: 0, min: 0 } }, 100 * HOUR, 300, false), false, "not while you are away");
  assert.equal(JN.comaTick(s, 49 * HOUR, 1, true), true);
  const saved = structuredClone(s);
  JN.rescue(saved);
  assert.ok(JN.alive(saved) && saved.health > 40 && saved.bond === 50);
  JN.die(s, "soft", 1000);
  assert.equal(JN.spiritStep(s, 1, 1000), "no", "in order");
  assert.equal(JN.spiritStep(s, 0, 1000), "step");
  assert.equal(JN.spiritStep(s, 1, 2000), "wait");
  assert.equal(JN.spiritStep(s, 1, 1000 + JN.STEP_GAP), "step");
  assert.equal(JN.spiritStep(s, 2, 1e9), "back");
  assert.deepEqual([s.life, s.bond, s.returns], ["alive", 40, 1]);
  const hard = { bond: 50 };
  JN.die(hard, "hard", 5);
  assert.equal(JN.spiritStep(hard, 0, 1e12), "no");
});

test("fainted for real: fed on the page she comes round; as a spirit an old backup does not bring her back, the three meetings do", async () => {
  Object.assign(soul, { life: "coma", coma: { at: Date.now(), min: 0 }, hunger: 100, coins: 10 });
  const r = await I.feed(ctx, "cookie");
  assert.ok(r.ok && JN.alive(soul));
  const backup = I.backupNow("alive");
  Object.assign(soul, { life: "coma", coma: { at: Date.now() - 50 * HOUR, min: 500 } });
  set({ deathMode: "soft" });
  soul.at = Date.now();
  await I.soulTick(ctx);
  assert.equal(soul.life, "spirit");
  assert.equal((await I.feed(ctx, "cookie")).why, "spirit");
  const bond = soul.bond;
  I.restoreBackup(backup);
  assert.equal(soul.life, "spirit");
  soul.bond = bond;
  for (let step = 0; step < 3; step++) {
    soul.spirit.next = 0;
    let out;
    for (let n = 0; n < 4; n++) if ((out = await I.callBack(ctx, step, n)).r !== "cold") break;
    assert.ok(["step", "back"].includes(out.r), out.r);
  }
  assert.ok(JN.alive(soul) && soul.finds.some((f) => f.id === "ember"));
  // and she stays: the next load does not undo it
  I.loadSoul();
  assert.ok(JN.alive(soul));
});

test("she looks after herself: the pantry first, then a bite by friendship; a medicine when ill", () => {
  const s = { hunger: 90, pantry: { food: 1, med: 1 }, bond: 30 };
  assert.equal(JN.selfCare(s, 0, "d"), "food");
  s.hunger = 90;
  assert.equal(JN.selfCare(s, 0, "d"), "");
  assert.equal(JN.selfCare(s, 1, "d"), "bite");
  s.hunger = 90;
  assert.equal(JN.selfCare(s, 1, "d"), "", "once a day");
  Object.assign(s, { hunger: 10, ill: { kind: "cold", cure: 0 } });
  assert.equal(JN.selfCare(s, 1, "d"), "med");
  assert.equal(JN.buySupply({ coins: 1 }, "food"), "coins");
  const rich = { coins: 50, pantry: { food: 8, med: 0 } };
  assert.equal(JN.buySupply(rich, "food"), "");
  assert.equal(JN.buySupply(rich, "food"), "full");
});

test("attachment fades from neglect only on the third day in a row at the PC", () => {
  const s = { bond: 50, health: 100 }, empty = { work: 300, pats: 0, fed: 0, chats: 0, played: 0 };
  assert.deepEqual([JN.neglectDay(s, empty), JN.neglectDay(s, empty)], [0, 0]);
  assert.equal(JN.neglectDay(s, empty), 0.5);
  JN.neglectDay(s, { ...empty, pats: 1 });
  assert.equal(JN.neglectDay(s, empty), 0);
  assert.equal(JN.neglectDay(s, { ...empty, work: 10 }), 0, "a day away does not count");
});

test("content: every story, choice and find is whole in both languages, and nothing is for ever out of reach", () => {
  for (const c of [...JN.STORY, ...JN.CHOICES]) for (const l of ["ru", "en"]) {
    assert.ok(c[l].ask && c[l].options.length === 2 && c[l].replies.length === 2, JSON.stringify(c[l]).slice(0, 60));
    assert.equal(c.traits.length, 2);
    if (c.id) assert.equal(c[l].later.length, 2);
  }
  for (const f of JN.FINDS) assert.ok(f.ru.length === 2 && f.en.length === 2);
  assert.equal(new Set(JN.FINDS.map((f) => f.id)).size, JN.FINDS.length);
  assert.ok(JN.STORY.every((c, i) => !i || c.bond > JN.STORY[i - 1].bond) && JN.STORY.at(-1).bond < 100);
  // surprises do not repeat until all were told
  const s = {}, seen = new Set(JN.SURPRISES.map(() => JN.nextSurprise(s).id));
  assert.equal(seen.size, JN.SURPRISES.length);
  assert.ok(JN.nextSurprise(s).id);
});

test("her story: a chapter by attachment, not two in a day; a choice is remembered and comes up days later", () => {
  const s = { bond: 30, story: { done: 0, at: 0 } };
  assert.equal(JN.chapterReady(s, 1e12), 0);
  s.story = { done: 1, at: 1e12 };
  assert.equal(JN.chapterReady(s, 1e12 + HOUR), -1);
  assert.equal(JN.chapterReady(s, 1e12 + 40 * HOUR), 1);
  assert.equal(JN.chapterReady({ ...s, bond: 5 }, 1e13), -1);
  const c = { choice: { id: "kitten", at: 0 } };
  assert.equal(JN.choose(c, "song", 0, 5), null);
  JN.choose(c, "kitten", 0, 5, () => 0);
  assert.deepEqual([c.did.kitten, c.choice, c.later[0].at > 47 * HOUR], [0, null, true]);
  assert.ok(JN.FINDS.find((f) => f.id === "paw").when({ did: c.did }));
});

test("plans of yours: noticed in a message, wished luck on the day, asked about after", () => {
  const now = new Date(2026, 11, 10, 15); // a Thursday
  assert.deepEqual(JN.findEvent("привет! у меня завтра экзамен по физике. боюсь", now), { what: "у меня завтра экзамен по физике", day: "2026-12-11" });
  assert.equal(JN.findEvent("в понедельник собеседование", now).day, "2026-12-14");
  assert.equal(JN.findEvent("завтра пойду гулять", now), null);
  assert.equal(JN.findEvent("ненавижу экзамены", now), null);
  const s = {};
  JN.addEvent(s, { what: "экзамен", day: "2026-12-11" });
  assert.equal(JN.dueEvent(s, "2026-12-10", 12), null);
  assert.equal(JN.dueEvent(s, "2026-12-11", 9).key, "eventToday");
  assert.equal(JN.dueEvent(s, "2026-12-11", 10), null);
  assert.equal(JN.dueEvent(s, "2026-12-12", 10).key, "eventAfter");
  assert.equal(JN.dueEvent(s, "2026-12-13", 10), null);
  assert.equal(JN.addEvent(s, { what: "x", day: "завтра" }), false);
});

test("your own words: every condition narrows, an interval holds, a lost roll is a turn taken", () => {
  const base = { hour: 12, weekday: 4, date: "12-10", mood: "calm", app: "chrome", weather: "snow", level: 1, events: new Set(["pat"]) };
  const r = (o) => W.cleanRule({ id: "r", texts: ["a"], ...o });
  const holds = (o, c = {}) => W.ruleHolds(r(o), { ...base, ...c });
  assert.ok(holds({}));
  assert.ok(holds({ event: "pat" }) && !holds({ event: "feed" }));
  assert.ok(holds({ mood: "calm" }) && !holds({ mood: "bored" }));
  assert.ok(holds({ from: 10, to: 13 }) && !holds({ from: 13, to: 20 }));
  assert.ok(holds({ from: 22, to: 6 }, { hour: 2 }) && holds({ from: 22, to: 6 }, { hour: 23 }) && !holds({ from: 22, to: 6 }));
  assert.ok(holds({ from: 18, to: 24 }, { hour: 23 }) && !holds({ from: 18, to: 24 }), "until midnight");
  assert.ok(holds({ days: [4] }) && !holds({ days: [5] }));
  assert.ok(holds({ app: "Chrome.exe" }) && !holds({ app: "dota" }));
  assert.ok(holds({ weather: "snow" }) && !holds({ weather: "rain" }));
  assert.ok(holds({ level: 1 }) && !holds({ level: 2 }) && holds({ date: "12-10" }) && !holds({ date: "01-01" }));
  assert.ok(!holds({ on: false }));
  const last = {}, rules = [r({ every: 30, chance: 50 })], at = 1e12;
  assert.equal(W.pickRule(rules, base, last, at, {}, () => 0.9), null, "the roll lost");
  assert.equal(W.pickRule(rules, base, last, at + 1000, {}, () => 0), null, "and not rolled again at once");
  assert.ok(W.pickRule(rules, base, last, at + 31 * 60000, {}, () => 0));
  assert.equal(W.pickRule(rules, base, {}, at, { quiet: true }, () => 0), null);
  assert.ok(W.pickRule([r({ quiet: true })], base, {}, at, { quiet: true }, () => 0));
  assert.equal(W.cleanRule({ texts: "\n  \n" }), null);
  assert.equal(W.fillWords("{name}, уже {time}!", { name: "", time: "9:05" }), "уже 9:05!");
  assert.equal(W.fillWords("Привет, {name}! {x}", { name: "Даня" }), "Привет, Даня! {x}");
});

test("your own words in her life: said at the moment, instead of her greeting; the old words about programs become rules", async () => {
  set({ appRules: [{ match: "Blender", text: "Рисуем!" }], rules: null });
  fs.writeFileSync(path.join(DATA, "settings.json"), JSON.stringify({ appRules: [{ match: "Blender", text: "Рисуем!" }] }));
  assert.deepEqual(I.loadDb().soul.rules.map((r) => [r.app, r.texts[0], r.every]), [["blender", "Рисуем!", 120]]);
  Object.assign(I.activity(), { seen: true, idleSec: 1, proc: "chrome", mic: 0 });
  set({ rules: [{ id: "p", texts: ["мур"], event: "pat", every: 1, quiet: true }], deathMode: "soft", quiet: { on: false } });
  const db = I.loadDb(), now = Date.now();
  fired.length = 0;
  assert.equal(await I.rulesTick(ctx, db, { now, hour: 12, mood: "calm" }), false);
  I.happened().add("pat");
  assert.equal(await I.rulesTick(ctx, db, { now, hour: 12, mood: "calm" }), true);
  assert.deepEqual(fired, [["anim_say", { text: "мур" }]]);
  I.happened().add("pat");
  assert.equal(await I.rulesTick(ctx, db, { now: now + 1000, hour: 12, mood: "calm" }), false, "not twice in a minute");
  // in a call she keeps quiet whatever the rule says
  I.activity().mic = 1;
  I.happened().add("pat");
  assert.equal(await I.rulesTick(ctx, db, { now: now + 1e7, hour: 12, mood: "calm" }), false);
  I.activity().mic = 0;
});

test("a day with her: the surprise once, a question, the dream fills and comes true; vacation holds everything still", async () => {
  set({ quiet: { on: false }, rules: [], deathMode: "soft", feats: { dayMood: false, habits: false, opinions: false, scenes: false, advent: false, seasons: false, dreams: false, skill: false, yearCard: false, goals: false, cards: false, chains: false, aboutYou: false, firstWeek: false } });
  const now = Date.now(), day = "2026-12-10";
  Object.assign(soul, { life: "alive", ill: null, hunger: 20, surpriseDay: "", meetAt: 0, findAt: now, said: 0, queue: [], events: [], later: [], choice: null, choiceAt: 0, did: {}, dream: { id: "sea", got: JN.DREAM_NEED - 1, done: false }, dreams: [], coins: 0, sulk: false });
  const e = { now, hour: 14, day, here: true, free: true, have: new Set(), play: async () => {}, today: { work: 0, games: 0 }, min: 1, pats: 1, music: false };
  fired.length = 0;
  assert.equal(await I.journeyTick(ctx, I.loadDb(), e), true);
  assert.deepEqual([soul.dream, soul.dreams[0].id, soul.coins], [null, "sea", 20]);
  assert.equal(await I.journeyTick(ctx, I.loadDb(), e), true);
  assert.equal(soul.surpriseDay, day);
  assert.ok(JN.SURPRISES.some((x) => Object.values(x).includes(fired.at(-1)[1].text)));
  soul.said = 0;
  assert.equal(await I.journeyTick(ctx, I.loadDb(), e), true);
  assert.ok(soul.choice?.id);
  const st = I.journeyState(I.loadDb().soul, "ru");
  assert.ok(st.choice.options.length === 2 && st.finds.length === JN.FINDS.length && st.dreams.find((d) => d.id === "sea").text);
  set({ vacation: true });
  soul.hunger = 95;
  soul.pantry = { food: 3, med: 0 };
  await I.journeyTick(ctx, I.loadDb(), e);
  assert.deepEqual([soul.hunger, soul.pantry.food], [95, 3]);
  set({ vacation: false });
});

test("a new life: the old one is remembered, and its spirit note does not follow", async () => {
  Object.assign(soul, { life: "gone", lifeAt: Date.now() - 1000, bond: 66 });
  I.noteLife();
  assert.equal(await I.newLife(ctx), true);
  assert.deepEqual([soul.bond, soul.past[0].bond, soul.life], [10, 66, "alive"]);
  I.loadSoul();
  assert.equal(soul.life, "alive");
});

test("the page's calls: a rule saved, changed and removed; a chapter answered once", async () => {
  const calls = I.app.definition.ui.onCall;
  const r = await calls.saveRule({ rule: { texts: "раз\nдва", event: "pat" } }, ctx);
  assert.deepEqual(r.texts, ["раз", "два"]);
  await calls.saveRule({ rule: { ...r, texts: ["три"] } }, ctx);
  assert.deepEqual(I.loadDb().soul.rules.map((x) => x.texts), [["три"]]);
  await calls.deleteRule({ id: r.id }, ctx);
  assert.equal(I.loadDb().soul.rules.length, 0);
  await assert.rejects(calls.saveRule({ rule: { texts: " " } }, ctx));
  Object.assign(soul, { life: "alive", bond: 5, story: { done: 0, at: 0, answers: [] } });
  assert.ok(JN.STORY[0].ru.replies.includes(await calls.answerStory({ n: 1 }, ctx)));
  assert.deepEqual([soul.story.done, soul.story.answers], [1, [1]]);
  assert.equal(await calls.answerStory({ n: 0 }, ctx), null);
  assert.ok((await calls.setSoul({ patch: { deathMode: "hard", herBirthday: "07-21" } })).deathMode === "hard");
  assert.equal((await calls.buySupply({ id: "nope" })).why, "unknown");
});
