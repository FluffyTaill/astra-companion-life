// The widget on Astra's home screen, and Astra's own voice switch.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { test } from "node:test";

const appdata = fs.mkdtempSync(path.join(os.tmpdir(), "companion-widget-"));
process.env.APPDATA = appdata;
process.env.COMPANION_LIFE_DOCS = path.join(appdata, "docs");
const CFG = path.join(appdata, "astra", "astra", "config");
for (const d of [path.join(CFG, "logs"), path.join(CFG, "companion-life")]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(CFG, "logs", "daemon.log.test"), "");
const { internals: I, app } = createRequire(import.meta.url)("./.build/plugin.cjs");
Object.assign(I.guard, { ready: true, test: true });
const { soul } = I, ui = app.definition.ui, call = ui.onCall, fired = [], ctx = { fireTrigger: async (t, p) => fired.push([t, p]) };
const voice = (v) => fs.writeFileSync(path.join(CFG, "settings.json"), JSON.stringify(v === undefined ? {} : { voice: { tts_enabled: v } }));
I.saveSettings({ ...I.loadDb().soul, lang: "ru", talk: true, quiet: { on: false } });

test("Astra's voice switch: told when it is off, not when it is on, unknown or her phrases are off", async () => {
  for (const [v, want] of [[false, true], [true, false], [undefined, false]]) {
    voice(v);
    assert.equal((await call.widgetState({}, ctx)).voiceOff, want);
    assert.equal((await call.getState({}, ctx)).voiceOff, want);
    assert.equal((await call.soulNow({}, ctx)).voiceOff, want);
  }
  voice(false);
  I.saveSettings({ ...I.loadDb().soul, talk: false });
  assert.equal((await call.widgetState({}, ctx)).voiceOff, false);
  I.saveSettings({ ...I.loadDb().soul, talk: true });
  fs.rmSync(path.join(CFG, "settings.json"));
  assert.equal(I.astraVoiceOff(), false);
});

test("the widget's state is whole; its buttons feed her and cheer her up; her last words are shown", async () => {
  Object.assign(soul, { at: Date.now(), life: "alive", hunger: 80, joy: 50, sulk: false, ill: null, itemAt: {}, coins: 0 });
  let s = await call.widgetState({}, ctx);
  assert.ok(!/undefined|NaN/.test(JSON.stringify(s)));
  assert.ok(s.foods.length && s.items.length === 8 && Object.values(s.bars).every((x) => x >= 0 && x <= 100));
  const f = await call.widgetFeed({ food: "" }, ctx);
  assert.ok(f.ok && f.text);
  assert.ok((await call.widgetState({}, ctx)).bars.full > s.bars.full);
  for (let i = 0; i < 8; i++) assert.equal((await call.widgetGive({ id: "" }, ctx)).ok, true);
  assert.equal((await call.widgetGive({ id: "" }, ctx)).ok, false);
  s = await call.widgetState({}, ctx);
  assert.ok(s.words.length > 2 && s.items.every((i) => i.wait));
  soul.sulk = true;
  assert.equal((await call.widgetState({}, ctx)).mood, "sulk");
  Object.assign(soul, { sulk: false, life: "coma" });
  assert.equal((await call.widgetState({}, ctx)).mood, "coma");
  soul.life = "alive";
});

test("the widget's description is sound, and its files are there", () => {
  const w = ui.contributions.find((c) => c.slot === "desktop.widget"), d = w.desktopWidget;
  assert.equal(new Set(ui.contributions.map((c) => c.id)).size, ui.contributions.length);
  for (const f of d.formats) assert.ok(f.minW <= f.defaultW && f.defaultW <= f.maxW && f.minH <= f.defaultH && f.defaultH <= f.maxH && f.maxW <= 12);
  for (const x of [...d.formats, ...d.surfaces]) for (const u of [x.url, x.previewUrl].filter(Boolean)) assert.ok(fs.existsSync(new URL(`../ui/${u.split("?")[0]}`, import.meta.url)), u);
});
