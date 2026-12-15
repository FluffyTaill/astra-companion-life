// What she does on the PC with her own hands: the music keys, the screen, a note left for you, the
// wallpaper, your morning programs, little errands. Every deed of her own is off until you switch it on
// (s.deeds); errands happen only when you ask. Nothing here reads your files or your screen.
import * as import_node_child_process from "node:child_process";
import * as import_node_fs from "node:fs";
import * as import_node_path from "node:path";

// the ones she does by herself, each with a switch (all off at first)
export const DEEDS = ["musicCall", "musicNight", "screenOff", "notes", "noteDesk", "wallpaper", "morning"];
export const deedOn = (s, id) => s.deeds?.[id] === true;

// ── Windows, through PowerShell; `io` is swapped in the tests ──
function runPs(script, env = {}) {
  return new Promise((resolve) => {
    const child = import_node_child_process.execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(script, "utf16le").toString("base64")],
      { windowsHide: true, timeout: 25000, env: { ...process.env, ...env } }, (e, out) => resolve(e ? "" : String(out || "").trim()));
    child.on("error", () => resolve(""));
  });
}
function runExe(file, args) {
  return new Promise((resolve) => {
    try {
      const child = import_node_child_process.spawn(file, args, { detached: true, stdio: "ignore", windowsHide: false });
      child.on("error", () => resolve(false));
      child.unref();
      resolve(true);
    } catch {
      resolve(false);
    }
  });
}
export const io = { ps: runPs, exe: runExe };

// the keys of a keyboard with media buttons: what any player and browser listens to
export const MEDIA_KEYS = { pause: [0xb3, 1], next: [0xb0, 1], prev: [0xb1, 1], quieter: [0xae, 5], louder: [0xaf, 5], mute: [0xad, 1] };
export function keyScript(kind) {
  const k = MEDIA_KEYS[kind];
  if (!k) return "";
  return `Add-Type -Namespace CL -Name Keys -MemberDefinition '[DllImport("user32.dll")] public static extern void keybd_event(byte k, byte s, uint f, UIntPtr e);'
1..${k[1]} | ForEach-Object { [CL.Keys]::keybd_event(${k[0]}, 0, 0, [UIntPtr]::Zero); [CL.Keys]::keybd_event(${k[0]}, 0, 2, [UIntPtr]::Zero); Start-Sleep -Milliseconds 40 }`;
}
export const pressKey = async (kind) => (MEDIA_KEYS[kind] ? (await io.ps(keyScript(kind)), true) : false);

var SCREEN_OFF_PS = `Add-Type -Namespace CL -Name Scr -MemberDefinition '[DllImport("user32.dll")] public static extern int PostMessage(int h, int m, int w, int l);'
[CL.Scr]::PostMessage(0xffff, 0x0112, 0xF170, 2) | Out-Null`;
export const screenOff = async () => (await io.ps(SCREEN_OFF_PS), true);

// a notice in the corner of the screen, the way Windows shows them
var TOAST_PS = `Add-Type -AssemblyName System.Windows.Forms; Add-Type -AssemblyName System.Drawing
$n = New-Object System.Windows.Forms.NotifyIcon
$n.Icon = [System.Drawing.SystemIcons]::Information; $n.Visible = $true
$n.ShowBalloonTip(9000, $env:CL_TITLE, $env:CL_TEXT, 'None'); Start-Sleep -Seconds 10; $n.Dispose()`;
export const notify = async (title, text) => (await io.ps(TOAST_PS, { CL_TITLE: String(title || "Companion Life").slice(0, 60), CL_TEXT: String(text || "").slice(0, 240) }), true);

var WALL_GET_PS = `[Console]::OutputEncoding = [Text.Encoding]::UTF8; (Get-ItemProperty 'HKCU:\\Control Panel\\Desktop').WallPaper`;
var WALL_SET_PS = `Add-Type -Namespace CL -Name Wall -MemberDefinition '[DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int SystemParametersInfo(int a, int b, string p, int f);'
[CL.Wall]::SystemParametersInfo(20, 0, $env:CL_FILE, 3) | Out-Null`;
export const wallpaperNow = () => io.ps(WALL_GET_PS);
export const setWallpaper = async (file) => (await io.ps(WALL_SET_PS, { CL_FILE: file }), true);

// the PC off in a while, and never mind
export const shutdownIn = (min) => io.exe("shutdown.exe", ["/s", "/t", String(Math.max(1, Math.min(600, Math.round(min))) * 60)]);
export const shutdownCancel = () => io.exe("shutdown.exe", ["/a"]);

// ── your list for the morning: sites, folders, programs ──
// a web address, or a full path on this PC that is there; nothing else is ever opened
export function cleanTarget(t) {
  const x = String(t || "").trim().replace(/^"|"$/g, "").slice(0, 260);
  if (/^https?:\/\/[^\s"<>|]+$/i.test(x)) return x;
  if (/^[a-zA-Z]:\\[^"<>|*?]*$/.test(x)) return x;
  return "";
}
export const cleanList = (list) => [...new Set((Array.isArray(list) ? list : String(list || "").split(/\r?\n/)).map(cleanTarget).filter(Boolean))].slice(0, 8);
export async function openTarget(t, exists = import_node_fs.existsSync) {
  const x = cleanTarget(t);
  if (!x || (!/^https?:/i.test(x) && !exists(x))) return false;
  return io.exe("explorer.exe", [x]);
}

// ── the wallpaper for the part of the day, from her folder ──
export const dayPart = (hour) => (hour >= 5 && hour < 11 ? "morning" : hour >= 11 && hour < 17 ? "day" : hour >= 17 && hour < 22 ? "evening" : "night");
var PART_NAMES = { morning: /^(morning|утро)/i, day: /^(day|день)/i, evening: /^(evening|вечер)/i, night: /^(night|ночь)/i };
// a picture named for the part of the day (morning.jpg, вечер 2.png) comes first; else any, the same one all through this part of this day
export function pickWall(files, part, day) {
  const pics = files.filter((f) => /\.(jpe?g|png|bmp)$/i.test(f)).sort();
  if (!pics.length) return "";
  const own = pics.filter((f) => PART_NAMES[part].test(f)), other = pics.filter((f) => !Object.values(PART_NAMES).some((r) => r.test(f)));
  const list = own.length ? own : other;
  if (!list.length) return "";
  const n = [...`${day}${part}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return list[n % list.length];
}
export function wallFiles(dir) {
  try {
    return import_node_fs.readdirSync(dir);
  } catch {
    return [];
  }
}

// ── a note she leaves when you are long gone ──
var NOTES = {
  ru: { open: ["Заходила в {time}, тебя не было.", "{time}. Заглянула, а тут пусто.", "В {time} я тебя искала."],
    did: { nap: "Вздремнула немножко.", read: "Почитала, пока ждала.", tea: "Выпила чаю за двоих.", snack: "Перекусила, не волнуйся.", any: "Посидела тихонько и подождала." },
    end: ["Возвращайся скорее.", "Я никуда не ухожу.", "Расскажешь потом, где был?", "Свет не выключаю."], title: (n) => `Записка от ${n}`, her: "неё" },
  en: { open: ["I looked in at {time}, you weren't here.", "{time}. Peeked in, and nobody's home.", "At {time} I was looking for you."],
    did: { nap: "Had a little nap.", read: "Read a bit while waiting.", tea: "Had tea for two.", snack: "Had a bite, don't worry.", any: "Sat quietly and waited." },
    end: ["Come back soon.", "I'm not going anywhere.", "Tell me later where you've been?", "I'll leave the light on."], title: (n) => `A note from ${n}`, her: "her" }
};
export function noteText(lang, { time, her = "", did = [] } = {}, rnd = Math.random) {
  const B = NOTES[lang] || NOTES.en, pick = (l) => l[Math.floor(rnd() * l.length)];
  const d = did.map((x) => B.did[x]).filter(Boolean).pop() || B.did.any;
  return { title: B.title(her || B.her), text: `${pick(B.open).replace("{time}", time)} ${d} ${pick(B.end)}` };
}
// one file on the desktop, written over each time: a note, never a heap of them
export function writeDeskNote(desktop, title, text, stamp) {
  try {
    import_node_fs.writeFileSync(import_node_path.join(desktop, `${title.replace(/[\\/:*?"<>|]/g, "")}.txt`), `${text}\r\n\r\n${stamp}\r\n`, "utf8");
    return true;
  } catch {
    return false;
  }
}

// ── what she does by herself, this minute ──
// m: what she remembers of her deeds (kept in her state); c: { now, hour, day, idleSec, mic, playing,
// vol, game, watching, first (your first coming today), list (the morning list) }. → [{ do, ... }]
export function autoDeeds(s, m, c) {
  const out = [], night = c.hour >= 23 || c.hour < 6, nightKey = c.hour < 6 ? `${c.day}-early` : c.day;
  // a call: the music waits, and comes back after it
  if (deedOn(s, "musicCall")) {
    if (c.mic && c.playing && !m.paused) {
      m.paused = c.now;
      out.push({ do: "key", kind: "pause", say: "callPause" });
    } else if (m.paused && !c.mic && c.now - m.paused > 15000) {
      // you put it on again yourself, or two hours went by: it is not hers to bring back
      if (!c.playing && c.now - m.paused < 2 * 3600000) out.push({ do: "key", kind: "pause", say: "callBack" });
      m.paused = 0;
    }
  }
  // the night: a little quieter, once
  if (deedOn(s, "musicNight") && night && c.playing && c.vol > 35 && m.nightKey !== nightKey && !c.mic) {
    m.nightKey = nightKey;
    out.push({ do: "key", kind: "quieter", say: "nightQuiet" });
  }
  // you are away: the screen rests (not over a film, music or a game)
  if (c.idleSec < 60) m.offAway = m.noteAway = false;
  const offAfter = Math.max(5, Math.min(120, Number(s.deeds?.offMin) || 15)) * 60;
  if (deedOn(s, "screenOff") && c.idleSec > offAfter && !m.offAway && !c.playing && !c.watching && !c.game) {
    m.offAway = true;
    out.push({ do: "screenOff" });
  }
  // long away: a note, three a day at most
  if (deedOn(s, "notes") && c.idleSec > 40 * 60 && !m.noteAway && !c.watching && !c.game) {
    m.noteAway = true;
    if (m.noteDay?.day !== c.day) m.noteDay = { day: c.day, n: 0 };
    if (m.noteDay.n < 3) {
      m.noteDay.n++;
      out.push({ do: "note", desk: deedOn(s, "noteDesk") });
    }
  }
  // the wallpaper for this part of the day
  const part = dayPart(c.hour);
  if (deedOn(s, "wallpaper") && m.wallPart !== `${c.day}-${part}` && c.idleSec < 600) {
    m.wallPart = `${c.day}-${part}`;
    out.push({ do: "wall", part });
  }
  // your first coming today: your programs and sites
  if (deedOn(s, "morning") && c.first && m.morningDay !== c.day && (c.list || []).length) {
    m.morningDay = c.day;
    out.push({ do: "open", list: c.list, say: "morning" });
  }
  return out;
}

// what she says about her deeds
export const DEED_LINES = {
  ru: {
    callPause: ["Ты в звонке, музыку я придержала.", "Тсс, звонок. Музыка подождёт."], callBack: ["Звонок кончился, включаю обратно.", "Договорил? Возвращаю музыку."],
    nightQuiet: ["Ночь уже. Я сделала чуть тише, ладно?", "Убавила немножко: соседи спят, и уши береги."], morning: ["Открыла всё твоё утреннее. Садись.", "Доброе утро! Я всё приготовила, смотри."],
    pause: ["Пауза. Скажешь, когда продолжать.", "Остановила. Тишина тоже музыка."], next: ["Следующая! Эта мне тоже надоела.", "Листаю дальше."], prev: ["Вернула прошлую. Она была лучше.", "Назад так назад."],
    quieter: ["Сделала потише.", "Так лучше? Убавила."], louder: ["Прибавила! Теперь слышно.", "Погромче так погромче."], mute: ["Выключила звук. Чик.", "Тишина по твоей просьбе."],
    screenOff: ["Гашу экран. Глазам отдых.", "Выключаю свет, как просил."], shutdown: (m) => [`Выключу компьютер через ${m} мин. Успей сохраниться.`, `Хорошо, через ${m} мин гашу всё. Я прослежу.`],
    shutdownNo: ["Отменила. Остаёмся!", "Ура, никто никуда не выключается."], open: ["Открыла. Что-нибудь ещё?", "Готово, смотри."], openNo: ["Не нашла такого. Проверь адрес?", "Не открывается, такого файла нет."],
    timer: (m) => [`Засекла ${m} мин. Я скажу.`, `Таймер на ${m} мин пошёл.`], timerDone: ["Время вышло! Таймер прозвенел.", "Дзынь! Твой таймер."], remind: ["Напоминаю: {text}", "Ты просил напомнить: {text}", "Эй! Не забудь: {text}"],
    wall: ["Я сменила обои под это время дня. Нравится?", "Новый вид за окном! То есть на рабочем столе."], wallBack: ["Вернула твои прежние обои.", "Всё как было."], wallNone: ["В моей папке пока нет картинок.", "Положи картинки в папку, и я поменяю."],
    note: ["Оставила тебе записку.", "Записка готова."], photo: ["Щёлк! Сохранила в альбом.", "Сфотографировала на память."]
  },
  en: {
    callPause: ["You're on a call, I've held the music.", "Shh, a call. The music can wait."], callBack: ["The call's over, music back on.", "Done talking? Here's your music."],
    nightQuiet: ["It's night. I turned it down a little, all right?", "Turned it down a bit: the neighbours are asleep."], morning: ["I've opened your morning things. Sit down.", "Good morning! Everything's ready, look."],
    pause: ["Paused. Tell me when to go on.", "Stopped. Silence is music too."], next: ["Next one! I was tired of that too.", "Skipping on."], prev: ["Brought the last one back. It was better.", "Back it is."],
    quieter: ["Turned it down.", "Better? I lowered it."], louder: ["Turned it up! Now we can hear.", "Louder it is."], mute: ["Sound off. Click.", "Silence, as you asked."],
    screenOff: ["Screen off. A rest for your eyes.", "Lights out, as you asked."], shutdown: (m) => [`I'll turn the PC off in ${m} min. Save your work.`, `All right, everything goes off in ${m} min. I'll see to it.`],
    shutdownNo: ["Cancelled. We're staying!", "Hooray, nobody's turning off."], open: ["Opened. Anything else?", "Done, look."], openNo: ["I can't find that. Check the address?", "It won't open, there's no such file."],
    timer: (m) => [`${m} min, counting. I'll tell you.`, `A timer for ${m} min is running.`], timerDone: ["Time's up! Your timer rang.", "Ding! Your timer."], remind: ["A reminder: {text}", "You asked me to remind you: {text}", "Hey! Don't forget: {text}"],
    wall: ["I changed the wallpaper for this time of day. Like it?", "A new view on the desktop!"], wallBack: ["Your old wallpaper is back.", "All as it was."], wallNone: ["There are no pictures in my folder yet.", "Put pictures into the folder and I'll change it."],
    note: ["I left you a note.", "The note is ready."], photo: ["Click! Saved to the album.", "Took a picture to remember."]
  }
};
export function deedLine(lang, key, arg, rnd = Math.random) {
  const B = DEED_LINES[lang] || DEED_LINES.en, v = B[key], list = typeof v === "function" ? v(arg) : v;
  return list ? list[Math.floor(rnd() * list.length)] : "";
}
// the states that go with a deed (the first one her set has is played)
export const DEED_MOVES = { callPause: ["think", "shy"], callBack: ["as_lively_peace", "peace", "clap"], nightQuiet: ["yawn", "think"], morning: ["hello", "wave", "as_lively_yay"], pause: ["think"], next: ["spin", "as_lively_yay", "clap"],
  prev: ["shrug", "think"], quieter: ["relief", "think"], louder: ["as_lively_yay", "excited", "clap"], mute: ["shy", "think"], screenOff: ["yawn", "hello"], shutdown: ["hello", "wave"], shutdownNo: ["as_lively_yay", "clap"],
  open: ["as_lively_peace", "peace", "clap"], openNo: ["shrug", "think"], timer: ["think", "as_lively_peace"], timerDone: ["hello", "wave", "clap"], remind: ["hello", "wave", "clap"], wall: ["as_lively_peace", "spin", "clap"],
  wallBack: ["shrug"], wallNone: ["shrug", "think"], note: ["shy", "as_lively_heart"], photo: ["as_lively_peace", "peace", "model"] };

// ── reminders and timers ──
// r: { id, text, at (ms), every (minutes, 0: once), timer }. → those whose time has come; the list is
// left with the ones still ahead (a repeating one moves on past now).
export function cleanReminder(r, now) {
  const text = String(r?.text || "").replace(/\s+/g, " ").trim().slice(0, 120), at = Number(r?.at), every = [0, 30, 60, 120, 180, 1440, 10080].includes(Number(r?.every)) ? Number(r.every) : 0;
  if (!text || !Number.isFinite(at) || at < now - 60000 || at > now + 366 * 86400000) return null;
  return { id: Math.random().toString(36).slice(2, 10), text, at, every, timer: !!r.timer };
}
export function dueReminders(list, now) {
  const due = [], keep = [];
  for (const r of list || []) {
    if (r.at > now) {
      keep.push(r);
      continue;
    }
    // one that is more than three hours late was for a PC that was off: it passes quietly unless it repeats
    if (now - r.at < 3 * 3600000) due.push(r);
    if (r.every > 0) {
      let at = r.at;
      while (at <= now) at += r.every * 60000;
      keep.push({ ...r, at });
    }
  }
  return { due, keep: keep.sort((a, b) => a.at - b.at).slice(0, 40) };
}
// "18:30" → today's (or tomorrow's) moment; "90" → in ninety minutes
export function whenFrom(text, now) {
  const t = String(text ?? "").trim(), hm = t.match(/^(\d{1,2})[:.](\d{2})$/);
  if (hm && +hm[1] < 24 && +hm[2] < 60) {
    const d = new Date(now);
    d.setHours(+hm[1], +hm[2], 0, 0);
    return d.getTime() <= now ? d.getTime() + 86400000 : d.getTime();
  }
  const n = Number(t.replace(",", "."));
  return Number.isFinite(n) && n > 0 && n <= 1440 * 7 ? now + Math.round(n * 60000) : 0;
}
// for the tests: the scripts are parsed and their Windows calls compiled, never run
export const PS_SCRIPTS = { key: keyScript("next"), screenOff: SCREEN_OFF_PS, toast: TOAST_PS, wallGet: WALL_GET_PS, wallSet: WALL_SET_PS };
