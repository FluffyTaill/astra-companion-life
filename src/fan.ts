// She cheers in CS2 and Dota 2. Both games can tell other programs what is going on (Valve's Game State
// Integration): a small file in the game's cfg folder names an address on this PC, and the game posts
// to it. Nothing is read from the game or sent to it.
import * as import_node_fs from "node:fs";
import * as import_node_path from "node:path";
import * as import_node_http from "node:http";

export const FAN_PORT = 39217;
export const FAN_GAMES = {
  cs2: { name: "CS2", app: "730", dir: "Counter-Strike Global Offensive", cfg: ["game", "csgo", "cfg"] },
  dota2: { name: "Dota 2", app: "570", dir: "dota 2 beta", cfg: ["game", "dota", "cfg", "gamestate_integration"] }
};
var CFG_NAME = "gamestate_integration_companion_life.cfg";

// Steam's library folders, from its own list
export function steamLibraries(steam) {
  try {
    const t = import_node_fs.readFileSync(import_node_path.join(steam, "steamapps", "libraryfolders.vdf"), "utf8");
    return [...new Set([steam, ...[...t.matchAll(/"path"\s+"([^"]+)"/g)].map((m) => m[1].replace(/\\\\/g, "\\"))])];
  } catch {
    return [steam];
  }
}
export function gameCfgDir(id, libraries) {
  const g = FAN_GAMES[id];
  for (const lib of libraries) {
    const root = import_node_path.join(lib, "steamapps", "common", g.dir);
    // the game's own cfg folder; Dota's inner one is made by us
    if (import_node_fs.existsSync(import_node_path.join(root, ...g.cfg.slice(0, 3)))) return import_node_path.join(root, ...g.cfg);
  }
  return "";
}
export function cfgText(id, token) {
  const data = id === "cs2" ? ["provider", "map", "round", "player_id", "player_state", "player_match_stats"] : ["provider", "map", "player", "hero"];
  return `"Companion Life"\n{\n  "uri" "http://127.0.0.1:${FAN_PORT}/${id}"\n  "timeout" "5.0"\n  "buffer" "0.5"\n  "throttle" "0.5"\n  "heartbeat" "60.0"\n  "auth" { "token" "${token}" }\n  "data"\n  {\n${data.map((d) => `    "${d}" "1"`).join("\n")}\n  }\n}\n`;
}
// the file put into each game found, or taken away; → [{ id, name, found, on }]
export function setFan(on, token, libraries) {
  return Object.entries(FAN_GAMES).map(([id, g]) => {
    const dir = gameCfgDir(id, libraries);
    if (!dir) return { id, name: g.name, found: false, on: false };
    const f = import_node_path.join(dir, CFG_NAME);
    try {
      if (on) {
        import_node_fs.mkdirSync(dir, { recursive: true });
        import_node_fs.writeFileSync(f, cfgText(id, token));
      } else import_node_fs.rmSync(f, { force: true });
    } catch {}
    return { id, name: g.name, found: true, on: import_node_fs.existsSync(f) };
  });
}

// ── what happened between two posts ──────────────────────────────────────────
// `m`: memory of the match so far. → [{ key, n }], the keys of her phrases, the loudest first.
export function csEvents(m, d) {
  const out = [], p = d.player, map = d.map, me = !!p && p.steamid === d.provider?.steamid;
  if (!map) {
    Object.assign(m, { live: false, over: false, round: "", low: false, dead: false, kills: 0 });
    return out;
  }
  if (!m.live) Object.assign(m, { live: true, over: false, round: map.phase === "gameover" ? "over" : d.round?.phase || "" });
  // her own side is known only while you are the one being watched
  if (me && p.team) m.team = p.team;
  const won = (t) => t && m.team && t === m.team;
  if (map.phase === "gameover" && !m.over) {
    m.over = true;
    const ct = map.team_ct?.score ?? 0, t = map.team_t?.score ?? 0;
    if (ct !== t && m.team) out.push({ key: won(ct > t ? "CT" : "T") ? "fanWin" : "fanLose" });
  } else if (map.phase !== "gameover") m.over = false;
  const phase = d.round?.phase || "";
  if (phase === "over" && m.round !== "over" && !m.over && won(d.round.win_team)) out.push({ key: "fanRound" });
  if (phase === "freezetime" && m.round !== "freezetime") Object.assign(m, { kills: 0, low: false, dead: false });
  m.round = phase;
  if (me && p.state) {
    const k = p.state.round_kills || 0, hp = p.state.health ?? 100;
    if (k > (m.kills || 0) && k >= 3) out.push(k >= 5 ? { key: "fanAce" } : { key: "fanKills", n: k });
    m.kills = k;
    if (hp > 0 && hp <= 20 && !m.low && phase === "live") {
      m.low = true;
      out.push({ key: "fanLow" });
    }
    if (hp === 0 && !m.dead && phase === "live") {
      m.dead = true;
      out.push({ key: "fanDied" });
    }
  }
  return out;
}
export function dotaEvents(m, d) {
  const out = [], map = d.map, p = d.player, h = d.hero;
  if (!map || map.game_state === undefined || !p?.team_name || p.activity !== "playing") {
    Object.assign(m, { live: false, dead: false, low: false, streak: 0, over: false });
    return out;
  }
  m.live = true;
  if (map.win_team && map.win_team !== "none" && !m.over) {
    m.over = true;
    out.push({ key: map.win_team === p.team_name ? "fanWin" : "fanLose" });
    return out;
  }
  if (m.over) return out;
  const st = p.kill_streak || 0;
  if (st > (m.streak || 0) && st >= 3) out.push({ key: "fanKills", n: st });
  m.streak = st;
  if (h && h.alive !== undefined) {
    if (!h.alive && !m.dead && (h.respawn_seconds || 0) > 0) out.push({ key: "fanDied" });
    m.dead = !h.alive;
    const pc = h.health_percent ?? 100;
    if (h.alive && pc > 0 && pc <= 15 && !m.low) out.push({ key: "fanLow" });
    m.low = h.alive && pc <= (m.low ? 35 : 15);
  }
  return out;
}
// which of them she answers now: the end of a match always, the rest not more often than `gap`
var WEIGHT = { fanWin: 9, fanLose: 9, fanAce: 8, fanKills: 5, fanRound: 3, fanLow: 2, fanDied: 1 };
export function chooseCheer(events, last, now, rnd = Math.random) {
  const e = [...events].sort((a, b) => WEIGHT[b.key] - WEIGHT[a.key])[0];
  if (!e) return null;
  const w = WEIGHT[e.key];
  if (w >= 8) return e;
  if (now - last < (w >= 5 ? 20000 : 75000)) return null;
  return w >= 5 || rnd() < (w === 1 ? 0.35 : 0.5) ? e : null;
}
export const CHEER_MOVES = { fanWin: ["celebrate", "as_lively_yay", "excited", "clap"], fanAce: ["as_lively_yay", "excited", "celebrate"], fanKills: ["clap", "as_lively_cheer", "excited"], fanRound: ["as_lively_cheer", "clap", "yes"],
  fanLose: ["sad", "sigh"], fanDied: ["shrug", "sad"], fanLow: ["shy", "think"], fanStart: ["as_lively_cheer", "hello"] };

// ── the address the games post to: this PC only, with the token from the file ─
export function listenFan(token, onPost) {
  const server = import_node_http.createServer((req, res) => {
    const id = String(req.url || "").slice(1);
    let body = "";
    req.on("data", (d) => {
      body += d;
      if (body.length > 1 << 20) req.destroy();
    });
    req.on("end", () => {
      res.end();
      try {
        const d = JSON.parse(body);
        if (req.method === "POST" && FAN_GAMES[id] && d.auth?.token === token) onPost(id, d);
      } catch {}
    });
  });
  server.on("error", () => {});
  server.listen(FAN_PORT, "127.0.0.1");
  server.unref();
  return server;
}
