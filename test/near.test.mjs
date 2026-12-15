// Her deeds on the PC, her day by the clock, chains, reminders, what she knows of you, cards, the theatre, guests, little games.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-near-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config"), PACK = path.join(CFG, "companion", "pack");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life"), path.join(PACK, "characters", "her"), path.join(PACK, "animpacks", "a")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
fs.writeFileSync(path.join(PACK, "companion.toml"), 'character = "her"\n');
fs.writeFileSync(path.join(PACK, "characters", "her", "character.toml"), '[character]\nkind = "vrm"\nanimpack = "a"\n');
fs.writeFileSync(path.join(PACK, "animpacks", "a", "animpack.toml"), ["idle", "think", "shrug", "laugh", "spin", "yawn", "stretch", "clap", "hello", "shy"].map((s) => `[states.${s}]\nclip = "x"\n`).join(""));

const require = createRequire(import.meta.url);
const { internals: I, app } = require("./.build/plugin.cjs");
const D = require("./.build/deeds.cjs"), C = require("./.build/company.cjs"), G = require("./.build/stage.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I, call = app.definition.ui.onCall;
const fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p]) };
const set = (p) => I.saveSettings({ ...I.loadDb().soul, ...p });
const said = () => fired.filter((f) => f[0] === "anim_say").map((f) => f[1].text);
const reset = () => { fired.length = 0; I.deedLog.length = 0; Object.assign(soul, { said: 0, life: "alive", ill: null, sulk: false, scene: null, game: null, chain: null, energy: 80, at: Date.now() }); Object.assign(I.activity(), { idleSec: 0, mic: 0, proc: "" }); };
set({ quiet: { on: false }, talk: true, lang: "ru", dndUntil: 0 });

test("content is whole in both languages", () => {
  for (const l of ["ru", "en"]) {
    for (const r of C.ROUTINE) assert.ok(r[l] && r.icon);
    for (const c of Object.values(C.CHAINS)) assert.ok(c[l].length === 2 && c.steps.length >= 3 && c.at.every((a) => C.ROUTINE.some((r) => r.id === a)));
    for (const w of C.WEEK1) assert.ok(w[l] && w.move.length);
    for (const k of C.ABOUT) assert.ok(C.ABOUT_LINES[l][k].every((x) => x.includes("{x}")));
    for (const c of G.DECK) assert.ok(c[l].length === 2);
    for (const k of Object.keys(D.DEED_LINES.ru)) assert.ok(D.deedLine(l, k, 5) && D.DEED_MOVES[k] !== undefined || ["callPause", "callBack", "nightQuiet", "morning"].includes(k), k);
    assert.deepEqual(Object.keys(D.DEED_LINES.en), Object.keys(D.DEED_LINES.ru));
    assert.equal(C.GUEST_LINES[l].length, 5);
  }
  assert.equal(C.WEEK1.length, 7);
  assert.equal(new Set(G.DECK.map((c) => c.id)).size, G.DECK.length);
  // every hour of the day belongs to a part of her day
  for (let h = 0; h < 24; h++) assert.ok(C.routineNow(h));
});

test("a play: every path ends, both languages have the same shape", () => {
  for (const id of Object.keys(G.PLAYS)) {
    assert.deepEqual(Object.keys(G.PLAYS[id].ru.nodes), Object.keys(G.PLAYS[id].en.nodes));
    const ends = new Set();
    for (const a of [0, 1]) for (const b of [0, 1]) {
      let r = G.playStep(null, id, undefined, "ru");
      assert.equal(r.options.length, 2);
      r = G.playStep(r.st, id, a, "ru");
      r = G.playStep(r.st, id, b, "ru");
      assert.ok(r.end && r.title && !r.st && !r.options.length);
      ends.add(r.end);
    }
    assert.deepEqual([...ends].sort(), G.playEnds(id).sort());
  }
  assert.equal(G.playStep({ id: "island", node: "start" }, "island", 5, "ru"), null);
  assert.equal(G.playStep(null, "nope", undefined, "ru"), null);
});

test("what she does by herself: nothing until switched on; a call holds the music and brings it back", () => {
  const c = { now: 1e6, hour: 14, day: "d", idleSec: 0, mic: true, playing: true, vol: 80, list: [] };
  assert.deepEqual(D.autoDeeds({}, {}, { ...c, hour: 23, idleSec: 9999, first: true, list: ["https://a.b"] }), []);
  const s = { deeds: { musicCall: true } }, m = {};
  assert.deepEqual(D.autoDeeds(s, m, c).map((a) => a.say), ["callPause"]);
  assert.deepEqual(D.autoDeeds(s, m, c), []);
  assert.deepEqual(D.autoDeeds(s, m, { ...c, now: 1e6 + 60000, mic: false, playing: false }).map((a) => a.say), ["callBack"]);
  // you put the music on yourself: she does not press anything
  D.autoDeeds(s, m, c);
  assert.deepEqual(D.autoDeeds(s, m, { ...c, now: 1e6 + 60000, mic: false, playing: true }), []);
});

test("the night, the screen, a note, the wallpaper, the morning: each once", () => {
  const s = { deeds: { musicNight: true, screenOff: true, notes: true, wallpaper: true, morning: true, offMin: 10 } }, m = {};
  const c = { now: 1e6, hour: 23, day: "d", idleSec: 0, mic: false, playing: true, vol: 70, list: ["https://a.b"], first: true };
  assert.deepEqual(D.autoDeeds(s, m, c).map((a) => a.do), ["key", "wall", "open"]);
  assert.deepEqual(D.autoDeeds(s, m, c), []);
  // gone for an hour, nothing playing: the screen and a note, once for this absence
  const away = { ...c, playing: false, idleSec: 3600, first: false };
  assert.deepEqual(D.autoDeeds(s, m, away).map((a) => a.do), ["screenOff", "note"]);
  assert.deepEqual(D.autoDeeds(s, m, away), []);
  // a film or a game: the screen stays
  D.autoDeeds(s, m, { ...away, idleSec: 0 });
  assert.deepEqual(D.autoDeeds(s, m, { ...away, watching: true }), []);
  // three notes a day at most
  for (let i = 0; i < 5; i++) { D.autoDeeds(s, m, { ...away, idleSec: 0 }); D.autoDeeds(s, m, away); }
  assert.equal(m.noteDay.n, 3);
});

test("only a web address or a full path is ever opened", () => {
  assert.deepEqual(D.cleanList("https://example.com\nC:\\Games\\a.exe\ncalc.exe\ncmd /c del x\n\\\\server\\share\nhttps://a.b \"x\""), ["https://example.com", "C:\\Games\\a.exe"]);
  assert.equal(D.cleanTarget("javascript:alert(1)"), "");
  assert.equal(D.cleanList([...Array(20)].map((_, i) => `https://a.b/${i}`)).length, 8);
});

test("the wallpaper: a picture named for the part of the day first, the same one all through it", () => {
  assert.equal(D.dayPart(7), "morning");
  assert.equal(D.dayPart(2), "night");
  const f = ["a.png", "b.jpg", "утро.png", "night sky.jpg", "notes.txt"];
  assert.equal(D.pickWall(f, "morning", "d"), "утро.png");
  assert.equal(D.pickWall(f, "night", "d"), "night sky.jpg");
  assert.ok(["a.png", "b.jpg"].includes(D.pickWall(f, "day", "d")));
  assert.equal(D.pickWall(f, "day", "d"), D.pickWall(f, "day", "d"));
  assert.equal(D.pickWall(["x.txt"], "day", "d"), "");
});

test("reminders: said when due, a repeating one moves on, one for a PC that was off passes quietly", () => {
  const now = Date.UTC(2027, 0, 5, 12, 0), min = 60000;
  assert.equal(D.cleanReminder({ text: "", at: now + min }, now), null);
  assert.equal(D.cleanReminder({ text: "x", at: now - 10 * min }, now), null);
  const list = [{ id: "a", text: "звонок", at: now - min, every: 0 }, { id: "b", text: "вода", at: now - min, every: 120 }, { id: "c", text: "позже", at: now + 5 * min, every: 0 }, { id: "d", text: "вчера", at: now - 300 * min, every: 0 }];
  const r = D.dueReminders(list, now);
  assert.deepEqual(r.due.map((x) => x.id), ["a", "b"]);
  assert.deepEqual(r.keep.map((x) => x.id), ["c", "b"]);
  assert.equal(r.keep[1].at, now + 119 * min);
  assert.equal(D.whenFrom("25", now), now + 25 * min);
  assert.equal(D.whenFrom("abc", now), 0);
  const t = new Date(D.whenFrom("07:30", new Date(2027, 0, 5, 12, 0).getTime()));
  assert.deepEqual([t.getDate(), t.getHours(), t.getMinutes()], [6, 7, 30]);
});

test("a reminder is spoken and shown; a timer rings", async () => {
  reset();
  assert.ok(await call.addReminder({ text: "созвон", when: "1" }));
  assert.equal(soul.reminders.length, 1);
  soul.reminders[0].at = Date.now() - 1000;
  await I.deedsTick(ctx, I.loadDb(), { now: Date.now(), hour: 14, day: "d", music: false });
  assert.ok(said()[0].includes("созвон"));
  assert.equal(I.deedLog.filter((x) => x[0] === "notify").length, 1);
  assert.equal(soul.reminders.length, 0);
  assert.equal((await call.addReminder({ text: "x", when: "nonsense" })), null);
  reset();
  const r = await call.errand({ kind: "timer", arg: 5 }, ctx);
  assert.ok(r.ok && r.text.includes("5") && soul.reminders[0].timer);
  await call.delReminder({ id: soul.reminders[0].id });
  assert.equal(soul.reminders.length, 0);
});

test("errands: she presses the key, says a word and moves; an unknown one is refused", async () => {
  for (const k of ["pause", "next", "prev", "quieter", "louder", "mute"]) {
    reset();
    const r = await call.errand({ kind: k }, ctx);
    assert.ok(r.ok && r.text, k);
    assert.deepEqual(I.deedLog[0], ["key", k]);
    assert.equal(said()[0], r.text);
  }
  reset();
  assert.equal((await call.errand({ kind: "format-c" }, ctx)).ok, false);
  assert.equal(I.deedLog.length, 0);
  assert.ok((await call.errand({ kind: "shutdown", arg: 30 }, ctx)).text.includes("30"));
  assert.ok(I.nearState(I.loadDb().soul, "ru").deeds.shutdownAt > Date.now());
  await call.errand({ kind: "shutdownNo" }, ctx);
  assert.equal(I.nearState(I.loadDb().soul, "ru").deeds.shutdownAt, 0);
  assert.deepEqual(I.deedLog.map((x) => x[0]), ["shutdown", "shutdownCancel"]);
  // her list: only what is on it, by its number
  await call.setDeeds({ patch: { list: "https://example.com\nrm -rf", morning: true, offMin: 500 } });
  const st = I.nearState(I.loadDb().soul, "ru").deeds;
  assert.deepEqual([st.list, st.on.morning, st.on.notes, st.offMin], [["https://example.com"], true, false, 120]);
  assert.equal((await call.errand({ kind: "open", arg: 0 }, ctx)).ok, true);
  assert.equal((await call.errand({ kind: "open", arg: 3 }, ctx)).ok, false);
  // no pictures in her folder: she says so and touches nothing
  reset();
  await call.errand({ kind: "wall" }, ctx);
  assert.equal(I.deedLog.length, 0);
  assert.equal(said().length, 1);
});

test("a note for you: what the hour was and what she did meanwhile", async () => {
  const n = D.noteText("ru", { time: "15:40", her: "Мия", did: ["nap"] }, () => 0);
  assert.ok(n.title.includes("Мия") && n.text.includes("15:40") && n.text.includes("Вздремнула"));
  assert.ok(!/undefined|\{/.test(n.text + D.noteText("en", { time: "1:00" }).text));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "desk-"));
  assert.ok(D.writeDeskNote(dir, 'Записка: от "Мии"?', "текст", "сегодня"));
  assert.deepEqual(fs.readdirSync(dir), ["Записка от Мии.txt"]);
  reset();
  await call.errand({ kind: "note" }, ctx);
  assert.equal(I.deedLog[0][0], "notify");
  assert.equal(I.nearState(I.loadDb().soul, "ru").deeds.notes.length, 1);
});

test("her day by the clock makes its pastimes likelier; a chain plays step by step and skips what her set lacks", async () => {
  assert.equal(C.routineNow(7).id, "wake");
  assert.equal(C.routineNow(15).boost.read, 3);
  const have = new Set(["yawn", "stretch", "spin", "clap", "think", "shrug"]), stateOf = (names) => names.find((n) => have.has(n)) || "";
  assert.ok(C.chainFits("warmup", stateOf));
  assert.equal(C.chainFits("cozy", (n) => (n.includes("yawn") ? "yawn" : "")), false);
  const c = { id: "tea", i: 0 }, got = [];
  for (let x; (x = C.chainStep(c, stateOf)); ) got.push(x.state);
  assert.deepEqual(got, ["think"]);
  for (let i = 0; i < 30; i++) assert.notEqual(C.pickChain("plans", "warmup", stateOf), "warmup");
  reset();
  assert.equal(await I.startChain(ctx, I.loadDb(), "warmup"), true);
  assert.equal(await I.startChain(ctx, I.loadDb(), "tidy"), false);
  for (let i = 1; i < 8 && soul.chain; i++) await I.chainTick(ctx, I.loadDb(), Date.now() + i * 30000);
  assert.equal(soul.chain, null);
  assert.deepEqual(fired.filter((f) => f[0] === "anim_play").map((f) => f[1].state), ["yawn", "stretch", "spin", "clap", "idle"]);
});

test("unanswered, she talks less; a start at a sudden loud sound", () => {
  assert.deepEqual([0, 4, 5, 8, 9, 50].map(C.backoff), [1, 1, 0.6, 0.6, 0.3, 0.3]);
  assert.equal(C.startled(20, 80, 0), true);
  assert.equal(C.startled(60, 80, 0), false);
  assert.equal(C.startled(20, 80, 1), false);
  assert.equal(C.startled(-1, 80, 0), false);
});

test("being near, tick by tick: the first week, a guest, a card of the day", async () => {
  reset();
  const now = Date.now(), d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const e = { now, hour: 14, day, here: true, free: true, have: new Set(["hello", "clap", "shy"]), play: async (s) => fired.push(["anim_play", { state: s }]), today: { work: 100 } };
  Object.assign(soul, { firstDay: day, week1: 0, meetAt: 0, cardDay: day, guest: null, aboutDay: day, chainAt: now });
  assert.equal(await I.nearTick(ctx, I.loadDb(), e), true);
  assert.equal(said()[0], C.WEEK1[0].ru);
  soul.said = 0;
  assert.equal(await I.nearTick(ctx, I.loadDb(), e), false);
  // a guest
  reset();
  const out = await call.visitOut();
  assert.equal(JSON.parse(out.text).app, "companion-life-visit");
  assert.ok(fs.existsSync(out.file));
  assert.deepEqual(await call.visitIn({ text: "{}" }, ctx), { ok: false, why: "bad" });
  const r = await call.visitIn({ text: JSON.stringify({ app: "companion-life-visit", name: "Луна<b>{x}", from: "Друг" }) }, ctx);
  assert.ok(r.ok && r.name === "Луна b x" && said()[0].includes("Луна"));
  assert.equal((await call.visitIn({ text: out.text }, ctx)).why, "today");
  soul.said = 0;
  soul.guest.next = 0;
  assert.equal(await I.nearTick(ctx, I.loadDb(), e), true);
  assert.equal(I.nearState(I.loadDb().soul, "ru").guests.length, 1);
  // a card: one roll a day, a second copy turns into coins
  const s = { coins: 0 };
  assert.equal(G.dropCard(s, "a", 10), null);
  assert.equal(G.dropCard(s, "a", 60, () => 0.99), null);
  assert.equal(G.dropCard(s, "a", 60, () => 0), null);
  const one = G.dropCard(s, "b", 60, () => 0);
  assert.ok(one.card.id === "tea" && !one.again);
  assert.ok(G.dropCard(s, "c", 60, () => 0).again && s.coins === 2 && s.cards.tea.n === 2);
});

test("what she knows of you is cleaned and used in her words; her favourite song is the one heard most", () => {
  const a = C.cleanAbout({ food: "  пицца {x}\n", pet: "", hack: "x", game: "a".repeat(90) });
  assert.deepEqual(Object.keys(a), ["food", "game"]);
  assert.equal(a.food, "пицца x");
  assert.equal(a.game.length, 40);
  const l = C.aboutLine({ food: "пицца" }, "ru", "food");
  assert.ok(l.key === "food" && l.text.includes("пицца") && !l.text.includes("{x}"));
  assert.equal(C.aboutLine({}, "ru", ""), null);
  for (let i = 0; i < 30; i++) assert.equal(C.aboutLine({ food: "a", pet: "b" }, "en", "food").key, "pet");
  const s = {};
  for (let i = 0; i < 6; i++) C.noteTrack(s, { artist: "A", title: "T" }, "d");
  C.noteTrack(s, { artist: "B", title: "U" }, "d");
  assert.equal(C.favTrack(s), "A — T");
  assert.equal(C.favTrack({ tracks: { x: { n: 3 } } }), "");
});

test("the theatre and the little games from the page", async () => {
  reset();
  let r = await call.stage({ id: "cafe" }, ctx);
  assert.ok(r.options.length === 2 && said()[0] === r.line);
  r = await call.stage({ n: 1 }, ctx);
  r = await call.stage({ n: 0 }, ctx);
  assert.ok(r.end === "endPie" && r.title);
  assert.equal(await call.stage({ n: 0 }, ctx), null);
  assert.equal(I.nearState(I.loadDb().soul, "ru").plays.find((p) => p.id === "cafe").ends.filter((x) => x.got).length, 1);
  reset();
  soul.miniDay = null;
  soul.coins = 0;
  for (let i = 0; i < 80; i++) {
    for (const [kind, move] of [["rps", "rock"], ["dice"], ["coin", "tails"]]) {
      const g = await call.mini({ kind, move }, ctx);
      assert.ok(g.ok && g.line && !/undefined|\{|NaN/.test(g.line), `${kind}: ${g.line}`);
    }
  }
  assert.equal(soul.coins, 10);
  assert.equal((await call.mini({ kind: "rps", move: "lizard" }, ctx)).ok, false);
  const g = await call.mini({ kind: "guess" }, ctx);
  assert.ok(g.ok && g.answer === "start");
  assert.ok((await call.mini({ kind: "guess", move: 5 }, ctx)).line);
});

test("the page gets everything it shows, with nothing undefined", async () => {
  await call.setAbout({ about: { food: "пицца", pet: "кот Барсик" } });
  for (const lang of ["ru", "en"]) {
    const n = I.nearState(I.loadDb().soul, lang), t = JSON.stringify(n);
    assert.ok(!/undefined|NaN|\[object/.test(t));
    assert.ok(n.routine.name && n.chains.length === 7 && n.cards.length === G.DECK.length && n.plays.length === 3 && n.aboutKeys.length === 7);
    assert.deepEqual(n.about, { food: "пицца", pet: "кот Барсик" });
  }
  const st = await call.getState({}, ctx);
  assert.ok(st.near && st.soulful.features.near.length === 10 && st.soulful.feats.routine === true);
});

test("the scripts for Windows are sound: parsed, and their Windows calls compile (nothing is pressed or changed)", { skip: process.platform !== "win32" }, async () => {
  const { execFileSync } = await import("node:child_process");
  const run = (ps) => execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(ps, "utf16le").toString("base64")], { encoding: "utf8", windowsHide: true, timeout: 60000 }).trim();
  for (const [name, s] of Object.entries(D.PS_SCRIPTS)) {
    const f = path.join(appdata, "s.ps1");
    fs.writeFileSync(f, "\ufeff" + s);
    assert.equal(run(`$e = $null; [Management.Automation.Language.Parser]::ParseFile('${f}', [ref]$null, [ref]$e) | Out-Null; $e.Count`), "0", name);
  }
  // the first line of these three declares the Windows call: compiled here, not called
  const types = run(["key", "screenOff", "wallSet"].map((k) => D.PS_SCRIPTS[k].split("\n")[0]).join("\n") + "\n[CL.Keys].Name + [CL.Scr].Name + [CL.Wall].Name");
  assert.equal(types, "KeysScrWall");
  assert.equal(D.keyScript("format"), "");
});
