// She begins talks, looks at the screen, cheers in games, sleeps and wakes, does not repeat herself.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-alive-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life"), path.join(PACK, "characters", "her"), path.join(PACK, "animpacks", "a")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
fs.writeFileSync(path.join(PACK, "companion.toml"), 'character = "her"\n');
fs.writeFileSync(path.join(PACK, "characters", "her", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), ["idle", "think", "shrug", "clap", "celebrate", "sad", "yawn", "as_sleep", "fold_arms", "shy"].map((s) => `[states.${s}]\nclip = "x"\n`).join(""));

const require = createRequire(import.meta.url);
const { internals: I } = require("./.build/plugin.cjs");
const T = require("./.build/talk.cjs"), E = require("./.build/eyes.cjs"), F = require("./.build/fan.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I;
const set = (p) => I.saveSettings({ ...I.loadDb().soul, ...p });
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fresh = (o = {}) => Object.assign(soul, { life: "alive", ill: null, sulk: false, game: null, holding: null, doingAt: 0, said: 0, at: Date.now(), packStates: null, health: 100, hunger: 20, energy: 80, queue: [], watching: null, talkAt: 0, talkDay: null, ...o });

test("a line is not said again while there are others, then the one said longest ago", () => {
  const list = ["a", "b", "c"];
  let recent = [];
  const said = [];
  for (let i = 0; i < 30; i++) {
    const t = T.freshLine(() => list[Math.floor(Math.random() * 3)], recent, 60);
    said.push(t);
    recent = T.rememberLine(recent, t);
  }
  for (let i = 2; i < said.length; i++) assert.equal(new Set(said.slice(i - 2, i + 1)).size, 3);
  assert.equal(T.freshLine(() => "", recent), "");
});

test("a movement for the words: by what is said, or by the situation", () => {
  assert.deepEqual(T.gestureFor("Понятия не имею, честно"), ["shrug"]);
  assert.equal(T.gestureFor("Ура, получилось!")[0], "as_lively_yay");
  assert.deepEqual(T.gestureFor("Что угодно", "sulk"), ["fold_arms"]);
  assert.equal(T.gestureFor("Сегодня вторник."), null);
});

test("patted again and again: shy, then enough, once each, until a minute alone", () => {
  const s = {};
  let t = 1e12;
  const out = [];
  for (let i = 0; i < 16; i++) out.push(T.patStage(s, 1, (t += 2000)));
  assert.deepEqual(out.filter(Boolean), ["patMany", "patEnough"]);
  assert.equal(T.patStage(s, 1, t + 90000), "");
  assert.equal(s.patSaid, 0);
});

test("topics come from facts only, and one is not taken twice; the note carries her character and her last openings", () => {
  const base = { lang: "ru", day: "2026-12-15", memories: [{ text: "любит пельмени" }], threads: [{ text: "чиню баг с загрузкой моделей", day: "2026-12-14" }], game: { name: "CS2", days: 3, last: "2026-12-14" } };
  const all = T.topicsOf(base), used = [];
  assert.ok(all.some((t) => t.text.includes("CS2")) && all.some((t) => t.text.includes("чиню баг")) && !all.some((t) => /undefined|NaN/.test(t.text)));
  for (let i = 0; i < all.length; i++) used.push(T.pickTopic(all, used).id);
  assert.equal(new Set(used).size, all.length);
  assert.equal(T.pickTopic(all, used), null);
  const p = T.talkPrompt({ lang: "ru", who: "Я Мика, люблю грозу", name: "Даня", mood: "calm", hour: 14, topic: all[0], recent: ["Привет, как дела?"] });
  assert.ok(p.includes("Мика") && p.includes("Даня") && p.includes(all[0].text) && p.includes("Привет, как дела?"));
});

test("what your messages left open: kept, brought up hours later, never a password", () => {
  const s = {}, now = 1e12;
  assert.equal(T.addThread(s, "ок", now, "d"), false);
  assert.equal(T.addThread(s, "мой пароль от почты вот такой qwerty12345", now, "d"), false);
  assert.equal(T.addThread(s, "я сегодня весь день собираю шкаф и ничего не выходит", now, "d"), true);
  assert.equal(T.openThreads(s, now + 3600000).length, 0);
  assert.equal(T.openThreads(s, now + 6 * 3600000).length, 1);
  assert.equal(T.openThreads(s, now + 9 * 86400000).length, 0);
});

test("she begins a talk: through the AI, said aloud, remembered; refused, she says so on the page", async () => {
  set({ talkFirst: "often", eyes: false, quiet: { on: false }, persona: { story: "Выросла на маяке" } });
  fresh();
  const sent = [];
  const ctx = { fireTrigger: async () => {}, activeTriggers: [], sendChatMessage: async function* (t, o) { sent.push([t, o]); yield { conversationId: "c" }; yield { text: "Понятия не имею, " }; yield { text: "а ты?" }; yield { done: true }; } };
  const r = await I.talkNow(ctx, I.loadDb());
  assert.deepEqual([r.ok, r.text], [true, "Понятия не имею, а ты?"]);
  assert.ok(sent[0][0].includes("маяке") && sent[0][1].conversationId === "" && sent[0][1].voiceEnabled);
  assert.equal(soul.openings.at(-1), r.text);
  assert.equal(soul.topics.length, 1);
  assert.equal(soul.doing, "shrug", "and a movement with it");
  const no = await I.talkNow({ ...ctx, sendChatMessage: async function* () { throw Object.assign(new Error("denied"), { code: 7 }); } }, I.loadDb());
  assert.deepEqual([no.ok, soul.aiBlocked], [false, "permission"]);
  assert.equal((await I.talkNow({ fireTrigger: async () => {} }, I.loadDb())).why, "no-chat");
});

test("when she begins: not while you type, in a call or in quiet hours, spaced out, and no more than the day allows", () => {
  fresh();
  const s = { ...I.loadDb().soul, talkFirst: "rare", quiet: { on: false } };
  Object.assign(I.activity(), { seen: true, idleSec: 5, proc: "chrome", mic: 0 });
  let now = Date.now();
  assert.equal(I.talkTime({ ...s, talkFirst: "off" }, now), false);
  I.activity().mic = 1;
  assert.equal(I.talkTime(s, now), false);
  I.activity().mic = 0;
  soul.typedAt = now;
  assert.equal(I.talkTime(s, now), false);
  soul.typedAt = 0;
  let n = 0;
  for (let i = 0; i < 24 * 30; i++) n += I.talkTime(s, (now += 120000)) ? 1 : 0;
  assert.equal(n, T.TALK_PACE.rare.day);
});

test("her eyes: a private window is never looked at; a key is needed; an answer is read whatever is around it", async () => {
  assert.ok(E.isPrivate("Telegram") && E.isPrivate("chrome", "Сбербанк Онлайн") && E.isPrivate("msedge", "New tab - InPrivate") && E.isPrivate("astraui"));
  assert.ok(!E.isPrivate("chrome", "Котики - YouTube") && !E.isPrivate("code", "index.ts"));
  assert.equal(E.eyesConfig(() => undefined).why, "key");
  assert.equal(E.eyesConfig((k) => ({ eyes_provider: "ollama" })[k]).why, "");
  assert.equal(E.eyesConfig((k) => ({ eyes_provider: "custom", eyes_key: "k" })[k]).why, "base");
  assert.deepEqual(E.parseAnswer('<think>{"a"}</think>Вот: ```json\n{"seen":"код","text":"Ого!"}\n```'), { skip: false, seen: "код", text: "Ого!" });
  const c = E.eyesConfig((k) => ({ eyes_key: "SECRET" })[k]), asked = [], real = globalThis.fetch;
  globalThis.fetch = async (url, o) => {
    asked.push([url, o]);
    return asked.length === 1 ? { ok: false, status: 503 } : { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: '{"seen":"видео"}' }] } }] }) };
  };
  try {
    assert.equal((await E.askEyes(c, "AAAA", "что там")).seen, "видео");
    assert.ok(asked.length === 2 && asked[0][0] !== asked[1][0], "another model after a busy one");
    assert.ok(!asked[0][0].includes("SECRET"), "the key is not in an address");
    globalThis.fetch = async () => ({ ok: false, status: 401 });
    await assert.rejects(E.askEyes(c, "AAAA", "x"), (e) => !e.message.includes("SECRET"));
  } finally {
    globalThis.fetch = real;
  }
});

test("CS2: rounds, kills, low health, the end of a match — only yours, not a teammate's you are watching", () => {
  const m = {}, me = "7";
  const post = (o) => F.csEvents(m, { provider: { steamid: me }, map: { phase: "live", team_ct: { score: 1 }, team_t: { score: 0 }, ...o.map }, round: { phase: "live", ...o.round }, player: { steamid: me, team: "CT", state: { health: 100, round_kills: 0, ...o.state }, ...o.player } }).map((e) => e.key + (e.n || ""));
  assert.deepEqual(post({}), []);
  assert.deepEqual(post({ state: { round_kills: 2 } }), []);
  assert.deepEqual(post({ state: { round_kills: 3 } }), ["fanKills3"]);
  assert.deepEqual(post({ state: { round_kills: 3, health: 15 } }), ["fanLow"]);
  assert.deepEqual(post({ state: { round_kills: 3, health: 12 } }), []);
  assert.deepEqual(post({ state: { round_kills: 5, health: 12 } }), ["fanAce"]);
  assert.deepEqual(post({ state: { round_kills: 5, health: 0 } }), ["fanDied"]);
  // dead, watching an enemy-side friend: their numbers are not yours
  assert.deepEqual(post({ player: { steamid: "8", team: "T" }, state: { health: 5, round_kills: 4 } }), []);
  assert.deepEqual(post({ round: { phase: "over", win_team: "CT" }, player: { steamid: "8", team: "T" } }), ["fanRound"]);
  assert.deepEqual(post({ round: { phase: "over", win_team: "CT" } }), []);
  assert.deepEqual(post({ map: { phase: "gameover", team_ct: { score: 13 }, team_t: { score: 4 } }, round: { phase: "over", win_team: "CT" } }), ["fanWin"]);
  assert.deepEqual(post({ map: { phase: "gameover", team_ct: { score: 13 }, team_t: { score: 4 } } }), []);
});

test("Dota 2: a streak, a death, the end; loud moments pass, small ones are spaced", () => {
  const m = {};
  const post = (o) => F.dotaEvents(m, { map: { game_state: "DOTA_GAMERULES_STATE_GAME_IN_PROGRESS", win_team: "none", ...o.map }, player: { activity: "playing", team_name: "radiant", kill_streak: 0, ...o.player }, hero: { alive: true, health_percent: 90, ...o.hero } }).map((e) => e.key);
  assert.deepEqual(post({}), []);
  assert.deepEqual(post({ player: { kill_streak: 3 } }), ["fanKills"]);
  assert.deepEqual(post({ player: { kill_streak: 3 }, hero: { health_percent: 9 } }), ["fanLow"]);
  assert.deepEqual(post({ hero: { alive: false, respawn_seconds: 20, health_percent: 0 } }), ["fanDied"]);
  assert.deepEqual(post({ map: { win_team: "dire" } }), ["fanLose"]);
  assert.deepEqual(post({ map: { win_team: "dire" } }), []);
  assert.equal(F.chooseCheer([{ key: "fanLow" }, { key: "fanWin" }], 999, 1000).key, "fanWin");
  assert.equal(F.chooseCheer([{ key: "fanRound" }], 0, 5000, () => 0), null);
  assert.equal(F.chooseCheer([{ key: "fanRound" }], 0, 80000, () => 0).key, "fanRound");
});

test("the games' files: put where Steam keeps the game, taken away again; a post without the token is ignored", async () => {
  const steam = path.join(appdata, "steam"), lib = path.join(appdata, "lib2");
  fs.mkdirSync(path.join(steam, "steamapps"), { recursive: true });
  fs.mkdirSync(path.join(lib, "steamapps", "common", "dota 2 beta", "game", "dota", "cfg"), { recursive: true });
  fs.writeFileSync(path.join(steam, "steamapps", "libraryfolders.vdf"), `"libraryfolders" { "0" { "path" "${lib.replace(/\\/g, "\\\\")}" } }`);
  const libs = F.steamLibraries(steam);
  assert.ok(libs.includes(lib));
  const on = F.setFan(true, "tok", libs), file = path.join(lib, "steamapps", "common", "dota 2 beta", "game", "dota", "cfg", "gamestate_integration", "gamestate_integration_companion_life.cfg");
  assert.deepEqual(on.map((g) => [g.id, g.found, g.on]), [["cs2", false, false], ["dota2", true, true]]);
  assert.match(fs.readFileSync(file, "utf8"), /127\.0\.0\.1:\d+\/dota2[\s\S]*"token" "tok"/);
  F.setFan(false, "tok", libs);
  assert.ok(!fs.existsSync(file));
  const got = [], server = F.listenFan("tok", (id, d) => got.push([id, d.n]));
  await new Promise((r) => server.once("listening", r).once("error", r));
  if (!server.listening) return; // the port is taken on this PC, by the plugin itself perhaps
  const post = (p, body) => new Promise((r) => http.request({ host: "127.0.0.1", port: F.FAN_PORT, path: p, method: "POST" }, (x) => x.resume().on("end", r)).end(body));
  await post("/cs2", JSON.stringify({ auth: { token: "tok" }, n: 1 }));
  await post("/cs2", JSON.stringify({ auth: { token: "no" }, n: 2 }));
  await post("/else", JSON.stringify({ auth: { token: "tok" }, n: 3 }));
  await post("/cs2", "not json");
  server.close();
  assert.deepEqual(got, [["cs2", 1]]);
});

test("in a game she cheers with a movement and a word, and only moves while the microphone is in use", async () => {
  set({ fan: true, calls: true, quiet: { on: false } });
  fresh();
  const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p.state || p.text]) };
  Object.assign(I.activity(), { proc: "cs2", idleSec: 1, mic: 0 });
  await I.cheer(ctx, { key: "fanWin" }, "cs2");
  assert.deepEqual([fired[0], fired[1][0]], [["anim_play", "celebrate"], "anim_say"]);
  fired.length = 0;
  I.activity().mic = 1;
  await I.cheer(ctx, { key: "fanKills", n: 4 }, "cs2");
  assert.deepEqual(fired, [["anim_play", "clap"]]);
  Object.assign(I.activity(), { proc: "chrome", mic: 0 });
});

test("gone for long, she falls asleep; you come back, she yawns and is slow to come to", async () => {
  set({ quiet: { on: false }, deathMode: "soft", talkFirst: "off", weather: false });
  const now = Date.now(), d = day();
  fresh({ firstDay: d, lastDay: d, morningDay: d, surpriseDay: d, choiceAt: now, findAt: now, storySaid: 1, hobby: { kind: "read", since: now }, wishAt: now, giftAt: now, planAskedDay: d, next: now + 1e7, lastHere: now, letterAt: now, level: 9, didAway: ["hum"] });
  const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p.state || p.text]), activeTriggers: [] };
  Object.assign(I.activity(), { proc: "chrome", idleSec: 1600, mic: 0, over: 0 });
  await I.soulTick(ctx);
  assert.ok(I.dozing.on && fired.some((f) => f[1] === "as_sleep"), JSON.stringify(fired));
  soul.sleepFrom = now - 2 * 3600000;
  soul.awayFrom = now - 2 * 3600000;
  fired.length = 0;
  I.activity().idleSec = 1;
  await I.wakeTick(ctx);
  assert.deepEqual(fired, [["anim_play", "yawn"]]);
  const was = soul.recent.length;
  await I.soulTick(ctx);
  assert.ok(soul.recent.length > was);
  assert.ok(soul.queue.some((q) => q.key === "didAway" && /напевала и спала/.test(q.vars.did)), JSON.stringify(soul.queue));
  assert.equal(soul.slept, 0);
});

test("watching together: you are here though nothing is touched, and what you watched is remembered", async () => {
  set({ eyes: false, quiet: { on: false } });
  const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p.text]), activeTriggers: [] };
  I.startWatching("Унесённые призраками");
  Object.assign(I.activity(), { idleSec: 3000 });
  await I.soulTick(ctx);
  assert.ok(!soul.wasAway && !I.dozing.on);
  await I.endWatching(ctx, I.loadDb());
  assert.equal(soul.watching, null);
  assert.equal(soul.memories[0].text, "смотрели вместе: Унесённые призраками");
  I.activity().idleSec = 1;
});
