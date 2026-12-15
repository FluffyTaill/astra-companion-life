// Her mood for the day, habits, opinions, diary, things, scenes, off switches; the AIs on this PC.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-soulful-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life"), path.join(PACK, "characters", "her"), path.join(PACK, "animpacks", "a")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
fs.writeFileSync(path.join(PACK, "companion.toml"), 'character = "her"\n');
fs.writeFileSync(path.join(PACK, "characters", "her", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), ["idle", "think", "shrug", "laugh", "spin"].map((s) => `[states.${s}]\nclip = "x"\n`).join(""));

const require = createRequire(import.meta.url);
const { internals: I } = require("./.build/plugin.cjs");
const S = require("./.build/soulful.cjs"), E = require("./.build/eyes.cjs"), M = require("./.build/media.cjs"), { toShe } = require("./.build/gender.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I;
const set = (p) => I.saveSettings({ ...I.loadDb().soul, ...p });

test("content is whole in both languages", () => {
  for (const l of ["ru", "en"]) {
    for (const x of Object.values(S.DAY_MOODS)) assert.equal(x[l].length, 2);
    for (const x of Object.values(S.HABITS)) assert.equal(x[l].length, 2);
    for (const x of S.OPINIONS) assert.ok(x[l].length === 3 && typeof x[l][1] === "function");
    for (const x of Object.values(S.ITEMS)) assert.ok(x[l].name && x[l].any.length);
    for (const x of Object.values(S.SCENES)) assert.ok(x[l][1].length >= 4 && x[l][1].every((y) => y[0] && y[1].length));
    for (const x of Object.values(S.ITEMS)) for (const k of Object.keys(x[l])) assert.ok(k === "name" || k === "any" || S.DAY_MOODS[k], k);
  }
});

test("a mood for the day: never the same two days running, a late night makes a grumpy morning likelier", () => {
  for (let i = 0; i < 200; i++) assert.notEqual(S.rollDayMood("sunny"), "sunny");
  const n = (late) => [...Array(3000)].filter(() => S.rollDayMood("", { late }) === "grumpy").length;
  assert.ok(n(120) > n(0) * 1.5);
});

test("habits come with days together, each speaks once a day at its own moment", () => {
  const s = {};
  assert.equal(S.growHabit(s, 4), "");
  for (let i = 0; i < 20; i++) S.growHabit(s, 20);
  assert.equal(Object.keys(s.habits).length, 3);
  const t = { habits: { tea5: { since: 5, last: "" } } };
  assert.equal(S.habitNow(t, { hour: 16, day: "d" }), "");
  assert.equal(S.habitNow(t, { hour: 17, day: "d" }), "tea5");
  assert.equal(S.habitNow(t, { hour: 17, day: "d" }), "");
  assert.equal(S.habitNow(t, { hour: 17, day: "e" }), "tea5");
});

test("what she thinks of you has grounds, and what you denied does not come again", () => {
  const diary = Object.fromEntries([...Array(6)].map((_, i) => [`2026-12-0${i + 1}`, { work: 500, pats: 10, late: 50 }]));
  const ids = new Set([...Array(60)].map(() => S.nextOpinion({ diary }).id));
  assert.deepEqual([...ids].sort(), ["gentle", "owl", "worker"]);
  assert.equal(S.nextOpinion({ diary, opinions: { gentle: false, owl: true, worker: true } }), null);
  assert.equal(S.nextOpinion({ diary: {} }), null);
});

test("her diary tells only what there was", () => {
  const empty = S.diaryEntry({ work: 0 }, { lang: "ru" });
  assert.ok(!/гладили|накормили|играл|музыка/.test(empty));
  const full = S.diaryEntry({ work: 200, pats: 4 }, { lang: "ru", mood: "grumpy", choice: "Оставим!" });
  assert.ok(/Ворчала/.test(full) && /гладили/.test(full) && /Оставим!/.test(full));
  assert.ok(!/undefined|NaN/.test(empty + full));
});

test("things: an answer by the mood of the day, and not the same thing at once again", () => {
  const s = { joy: 50, social: 50 };
  const a = S.useItem(s, "brush", "grumpy", "ru", 1e12, () => 0);
  assert.ok(a.ok && /ворчу/.test(a.text) && s.joy === 58);
  assert.equal(S.useItem(s, "brush", "grumpy", "ru", 1e12 + 60000).ok, false);
  assert.equal(s.joy, 58);
  assert.equal(S.useItem(s, "nothing", "", "ru", 0), null);
});

test("scenes: all of them before any again; played line by line with movements", async () => {
  const s = {}, n = Object.keys(S.SCENES).length;
  assert.equal(new Set([...Array(n)].map(() => S.nextScene(s))).size, n);
  set({ quiet: { on: false }, talk: true });
  Object.assign(soul, { life: "alive", ill: null, health: 100, energy: 80, scene: null, game: null, at: Date.now(), doingAt: 0 });
  Object.assign(I.activity(), { seen: true, idleSec: 1, proc: "", mic: 0 });
  const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p.state || p.text]) };
  assert.equal(await I.startScene(ctx, I.loadDb(), "detective"), true);
  assert.deepEqual([fired[0], fired[1][0]], [["anim_play", "think"], "anim_say"]);
  assert.equal(await I.startScene(ctx, I.loadDb(), "chef"), false, "one at a time");
  for (let i = 0; i < 10 && soul.scene; i++) await I.sceneTick(ctx, I.loadDb(), soul.scene.next + 1);
  assert.equal(soul.scene, null);
  assert.equal(fired.filter((f) => f[0] === "anim_say").length, S.SCENES.detective.ru[1].length);
});

test("every function has a switch that the page can turn, and it holds", async () => {
  assert.equal(new Set(S.FEATURE_IDS).size, S.FEATURE_IDS.length);
  const calls = I.app.definition.ui.onCall;
  await calls.setSoul({ patch: { feats: { surprises: false, nonsense: false } } });
  const s = I.loadDb().soul;
  assert.deepEqual(s.feats, { surprises: false });
  assert.ok(!S.featOn(s, "surprises") && S.featOn(s, "choices"));
  // with everything off she starts nothing of her own
  await calls.setSoul({ patch: { feats: Object.fromEntries(S.FEATURE_IDS.map((f) => [f, false])) } });
  Object.assign(soul, { surpriseDay: "", choice: null, choiceAt: 0, findAt: 0, later: [], events: [{ what: "x", day: "2026-12-10" }], dayMood: null, dream: null, queue: [], said: 0, storySaid: 9, bond: 50, secretAt: 0, firstDay: "2026-10-01", typing: 0 });
  const fired = [], now = Date.now();
  const e = { now, hour: 14, day: "2026-12-15", here: true, free: true, have: new Set(["think"]), play: async (x) => fired.push(x), today: { work: 0, pats: 20, games: 0 }, min: 1, pats: 0, music: true, mood: "happy" };
  for (let i = 0; i < 50; i++) assert.equal(await I.journeyTick({ fireTrigger: async (t) => fired.push(t) }, I.loadDb(), { ...e, now: now + i * 1e7 }), false);
  assert.deepEqual(fired, []);
  await calls.setSoul({ patch: { feats: Object.fromEntries(S.FEATURE_IDS.map((f) => [f, true])) } });
});

test("deep in typing, she keeps what can wait to herself", () => {
  const s = I.loadDb().soul;
  soul.typing = 1200;
  assert.equal(I.focused(s), true);
  assert.equal(I.focused({ ...s, feats: { focus: false } }), false);
  soul.typing = 0;
});

test("a song: counted once while it plays, the artist heard most is known", () => {
  const s = {};
  assert.equal(S.noteSong(s, { title: "A", artist: "X", playing: true }, "d"), true);
  assert.equal(S.noteSong(s, { title: "A", artist: "X", playing: true }, "d"), false);
  assert.equal(S.noteSong(s, { title: "B", artist: "X", playing: false }, "d"), false);
  for (const t of "BCDE") S.noteSong(s, { title: t, artist: "X", playing: true }, "d");
  assert.equal(S.topArtist(s), "X");
  assert.deepEqual(M.parseMedia('{"title":"Song","artist":"Band - Topic","playing":true,"app":"Spotify.exe"}'), { title: "Song", artist: "Band", playing: true, app: "spotify.exe" });
  assert.equal(M.parseMedia("oops"), null);
});

test("to a she, words about you are turned; words about her and about things are not", () => {
  const t = {
    "О, ты вернулся!": "О, ты вернулась!", "Ты вчера поздно лёг… выспался?": null, "Ты сегодня долго сидел.": "Ты сегодня долго сидела.", "Ты лучший!": "Ты лучшая!", "Ты такой милый.": "Ты такая милая.",
    "Поймал! Оно твоё~": "Поймала! Оно твоё~", "Я устала, а день был длинный.": "Я устала, а день был длинный.", "Мне снилось, что я летала!": "Мне снилось, что я летала!", "Курсор застрял у края.": "Курсор застрял у края.",
    "Он сегодня играл.": "Она сегодня играла.", "Ты добрее, чем показываешь.": "Ты добрее, чем показываешь.", "Мы выиграли! Ну ладно, ты выиграл.": "Мы выиграли! Ну ладно, ты выиграла."
  };
  for (const [a, b] of Object.entries(t)) if (b !== null) assert.equal(toShe(a), b);
  set({ userIs: "she" });
  assert.equal(I.forYou(I.loadDb().soul, "О, ты вернулся!"), "О, ты вернулась!");
  set({ userIs: "" });
  assert.equal(I.forYou(I.loadDb().soul, "О, ты вернулся!"), "О, ты вернулся!");
});

test("an AI on this PC needs no key; the page's choice goes before Astra's settings; a local server of any kind will do", () => {
  const none = () => undefined;
  for (const id of ["ollama", "text"]) assert.equal(E.eyesConfig(none, { provider: id }).why, "");
  assert.equal(E.eyesConfig(none, { provider: "lmstudio" }).why, "model");
  assert.deepEqual([E.eyesConfig(none, { provider: "lmstudio", model: "m" }).why, E.eyesConfig(none, { provider: "lmstudio", model: "m" }).local], ["", true]);
  const own = E.eyesConfig(none, { provider: "custom", url: "http://192.168.1.5:9000/v1/", model: "m" });
  assert.deepEqual([own.why, own.base, own.local], ["", "http://192.168.1.5:9000/v1", true]);
  assert.equal(E.eyesConfig(none, { provider: "groq" }).why, "key");
  // a key for the cloud is never handed to a program on this PC
  assert.equal(E.eyesConfig((k) => (k === "eyes_key" ? "SECRET" : undefined), { provider: "ollama" }).key, "");
});

test("the AIs found on this PC: those that see come first; Ollama is asked in its own way; a model is fetched with its progress", async () => {
  const json = (x) => ({ ok: true, status: 200, json: async () => x });
  const found = await E.findLocal(async (url, o) => {
    if (url.endsWith("/api/tags")) return json({ models: [{ name: "llama3.2:3b" }, { name: "my-eyes" }] });
    if (url.endsWith("/api/show")) return json({ capabilities: JSON.parse(o.body).model === "my-eyes" ? ["completion", "vision"] : ["completion"] });
    if (url.includes(":1234/")) return json({ data: [{ id: "text-embedding-nomic" }, { id: "phi-4" }, { id: "qwen2.5-vl-3b" }] });
    throw new Error("refused");
  });
  assert.deepEqual(found.map((f) => [f.id, f.models.map((m) => [m.name, m.sees])]), [["ollama", [["my-eyes", true], ["llama3.2:3b", false]]], ["lmstudio", [["qwen2.5-vl-3b", true], ["phi-4", false]]]]);
  const c = E.eyesConfig(() => undefined, { provider: "ollama" }), real = globalThis.fetch, asked = [];
  globalThis.fetch = async (url, o) => {
    asked.push([url, JSON.parse(o.body)]);
    return asked.length === 1 ? { ok: false, status: 400 } : json({ message: { content: '{"seen":"код на экране","text":"Ого"}' } });
  };
  try {
    assert.equal((await E.askEyes(c, "QUJD", "что там")).seen, "код на экране");
  } finally {
    globalThis.fetch = real;
  }
  assert.equal(asked[0][0], "http://localhost:11434/api/chat");
  assert.deepEqual([asked[0][1].messages[0].images, asked[0][1].think, "think" in asked[1][1]], [["QUJD"], false, false]);
  const parts = [], enc = new TextEncoder();
  await E.pullModel("m", (n) => parts.push(n), async () => ({ ok: true, body: (async function* () { yield enc.encode('{"status":"x"}\n{"total":100,"comp'); yield enc.encode('leted":40}\n{"total":100,"completed":100}\n'); })() }));
  assert.deepEqual(parts, [40, 100, 100]);
  await assert.rejects(E.pullModel("m", () => {}, async () => ({ ok: true, body: (async function* () { yield enc.encode('{"error":"no such model"}\n'); })() })), /no such model/);
});

test("without a picture AI: the text on the window, for Astra's AI", async () => {
  const c = E.eyesConfig(() => undefined, { provider: "text" });
  const b = (t) => Buffer.from(t, "utf8").toString("base64");
  assert.deepEqual(await E.askEyes(c, b("Глава первая\r\n  Утро в лесу"), ""), { skip: false, seen: "Глава первая Утро в лесу", text: "" });
  assert.equal((await E.askEyes(c, b("ok"), "")).skip, true);
});

test("the scripts for Windows are sound, and text on a picture made here is read", { skip: process.platform !== "win32" }, () => {
  const run = (ps) => execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(ps, "utf16le").toString("base64")], { encoding: "utf8", windowsHide: true, timeout: 60000 }).trim();
  // only parsed, not run: they look at the screen and at the player
  for (const s of [E.capturePs(false, 1280), E.capturePs(true, 2400), M.MEDIA_PS]) {
    const f = path.join(appdata, "s.ps1");
    fs.writeFileSync(f, "﻿" + s);
    assert.equal(run(`$e = $null; [Management.Automation.Language.Parser]::ParseFile('${f}', [ref]$null, [ref]$e) | Out-Null; $e.Count`), "0");
  }
  const read = run(`$ProgressPreference = 'SilentlyContinue'; Add-Type -AssemblyName System.Drawing
${E.READ_PS}
$b = New-Object Drawing.Bitmap 700, 120; $g = [Drawing.Graphics]::FromImage($b); $g.Clear([Drawing.Color]::White)
$g.DrawString('HELLO 2026', (New-Object Drawing.Font 'Arial', 48), [Drawing.Brushes]::Black, 10, 10)
Read-Bitmap $b`);
  assert.match(read.replace(/\s/g, ""), /HELL[O0]2[O0]26/i);
});

test("her character for Astra: the page says when the two differ", () => {
  const settings = path.join(CFG, "settings.json");
  set({ persona: { story: "Выросла на маяке" } });
  const a = I.astraSync(I.loadDb().soul);
  assert.ok(!a.same && a.empty && a.text.includes("маяке"));
  fs.writeFileSync(settings, JSON.stringify({ ai: { system_prompt: `${a.text}\n` } }));
  assert.ok(I.astraSync(I.loadDb().soul).same);
  set({ persona: { story: "Выросла в лесу" } });
  assert.ok(!I.astraSync(I.loadDb().soul).same);
  assert.equal(JSON.parse(fs.readFileSync(settings, "utf8")).ai.system_prompt, `${a.text}\n`, "Astra's own settings are never written");
});

test("a card of a day is a picture and nothing else, and lands in her folder", () => {
  const f = I.saveCardImage(`data:image/jpeg;base64,${Buffer.from("x").toString("base64")}`, "2026-12-15");
  assert.equal(f, path.join(appdata, "docs", "cards", "2026-12-15.jpg"));
  assert.ok(!I.saveCardImage(`data:image/png;base64,QQ==`, "../../evil").includes("evil"));
  assert.throws(() => I.saveCardImage("data:text/html;base64,QQ==", "x"));
});
