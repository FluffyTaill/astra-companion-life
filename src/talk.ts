// She begins a talk herself: what about, and the note to Astra's AI that makes it. The words are the
// AI's; what it may speak of is only what is really there (the facts below), in her own character.
// Also here: not saying the same thing twice, and a movement that goes with the words.

// ── not the same thing twice ─────────────────────────────────────────────────
// `recent`: the last lines said, the newest last. `make` draws a line (as written, before her manner
// is put on it); of a few draws the one not said lately wins, else the one said longest ago.
export const RECENT_MAX = 80;
export function freshLine(make, recent, tries = 12) {
  let best = "", age = Infinity;
  for (let i = 0; i < tries; i++) {
    const t = make();
    if (!t) return "";
    const at = recent.lastIndexOf(t);
    if (at < 0) return t;
    if (at < age) [best, age] = [t, at];
  }
  return best;
}
export function rememberLine(recent, t) {
  return t ? [...(recent || []).filter((x) => x !== t), t].slice(-RECENT_MAX) : recent || [];
}

// ── a movement for the words ─────────────────────────────────────────────────
// By what is said first, then by the situation; names of states as in PASTIMES, best first.
var GESTURES = [
  [/не знаю|кто его знает|без понятия|понятия не имею|i don't know|no idea|who knows/i, ["shrug"]],
  [/апчхи|голова кружится|нехорошо|плохо себя|achoo|dizzy|don't feel/i, ["sad", "sigh"]],
  [/ха-ха|хи-хи|смешно|смеюсь|haha|hee hee|funny|laugh/i, ["laugh"]],
  [/ура|победа|получилось|круто|здорово|отлично|yay|hooray|great|we did it/i, ["as_lively_yay", "excited", "celebrate", "clap"]],
  [/молодец|умница|горжусь|браво|well done|proud of|bravo/i, ["clap", "as_lively_cheer"]],
  [/люблю|обнима|сердечк|дорог(ой|ая) мо|love|hug|heart/i, ["as_lively_heart", "kiss", "heart", "shy"]],
  [/спасибо|благодар|thank/i, ["thankful", "bow"]],
  [/прости|извини|грустн|жаль|обидно|скуча[лю]|sorry|sad|pity|miss(ed)? you/i, ["sad", "sigh"]],
  [/привет|доброе утро|с возвращением|пока-пока|hello|hi!|good morning|welcome back|bye/i, ["hello", "wave", "greeting"]],
  [/щ[её]ки|стесня|смуща|неловко|blush|shy|embarrass/i, ["shy", "bashful"]],
  [/зева|сонн|спать|подушк|yawn|sleepy|bed\b|pillow/i, ["yawn", "sleepy"]],
  [/разомн|потян|размяться|stretch/i, ["stretch"]],
  [/^нет[,. !]|ни за что|не-а|no way|nope/i, ["no", "head_shake"]],
  [/^да[,. !]|конечно|договорились|of course|deal!/i, ["yes", "nod"]],
  [/думаю|интересно|почему|хм|wonder|why |hmm|thinking/i, ["think", "thinking"]]
];
var KEY_GESTURES = { hurt: ["sad", "sigh"], sulk: ["fold_arms"], sulkMakeup: ["shy"], praised: ["shy", "as_lively_heart"], question: ["think"], levelUp: ["as_lively_yay", "celebrate"], achievement: ["clap", "celebrate"],
  coma: ["sad"], tooTired: ["yawn", "sigh"], patEnough: ["fold_arms", "no"], patMany: ["shy", "laugh"], musicLike: ["as_lively_hum"], hungry: ["sad", "sigh"] };
export function gestureFor(text, key = "") {
  if (KEY_GESTURES[key]) return KEY_GESTURES[key];
  return GESTURES.find(([re]) => re.test(text))?.[1] || null;
}

// ── patted again and again ───────────────────────────────────────────────────
// the pats of the last minute: pleased → shy → that's enough. Returns "", "patMany" or "patEnough",
// each said once until she has been left alone for a minute.
export function patStage(s, n, now, patience = 50) {
  s.patAts = [...(s.patAts || []).filter((t) => now - t < 60000), ...Array(Math.min(n, 10)).fill(now)];
  if (s.patAts.length === n) s.patSaid = 0;
  const many = 4, enough = 7 + Math.round(patience / 12);
  if (s.patAts.length >= enough && s.patSaid !== 2) {
    s.patSaid = 2;
    return "patEnough";
  }
  if (s.patAts.length >= many && !s.patSaid) {
    s.patSaid = 1;
    return "patMany";
  }
  return "";
}

// ── what to talk about ───────────────────────────────────────────────────────
// Each topic: an id (not taken again while it is among the last ones), how likely, and the fact
// itself in a sentence. c: what is so now; see talkNow in index.ts.
export function topicsOf(c) {
  const ru = c.lang === "ru", out = [];
  const add = (id, w, text) => text && out.push({ id, w, text });
  if (c.seen) add(`seen:${c.seen.slice(0, 40)}`, 8, ru ? `Ты посмотрела на экран и видишь: ${c.seen}` : `You looked at the screen and see: ${c.seen}`);
  for (const t of c.threads || []) add(`thread:${t.text}`, 5, ru ? `Раньше (${t.day}) он писал тебе: «${t.text}». Вернись к этому: чем кончилось, что дальше.` : `Earlier (${t.day}) they wrote to you: “${t.text}”. Come back to it: how did it end, what next.`);
  for (const e of c.events || []) add(`event:${e.what}`, 4, ru ? `У него намечено на ${e.day}: «${e.what}».` : `They have something on ${e.day}: “${e.what}”.`);
  for (const m of (c.memories || []).slice(0, 12)) add(`memory:${m.text}`, 0.8, ru ? `Ты помнишь о нём: «${m.text}».` : `You remember about them: “${m.text}”.`);
  if (c.game) add(`game:${c.game.name}:${c.game.days}`, 4, ru ? `Он играл в ${c.game.name} (дней с этой игрой при тебе: ${c.game.days}, последний раз ${c.game.last}).` : `They played ${c.game.name} (days with it while you were there: ${c.game.days}, last on ${c.game.last}).`);
  if (c.media) add(`media:${c.media.title}`, 2.5, ru ? `Сейчас у него играет: ${c.media.artist ? `${c.media.artist}, ` : ""}«${c.media.title}».` : `Playing now: ${c.media.artist ? `${c.media.artist}, ` : ""}“${c.media.title}”.`);
  if (c.artist) add(`artist:${c.artist}`, 1.2, ru ? `При тебе он чаще всего слушает: ${c.artist}.` : `What they listen to most around you: ${c.artist}.`);
  for (const k of c.knows || []) add(`knows:${k}`, 1, ru ? `Ты точно знаешь о нём: ${k}.` : `You know for sure about them: ${k}.`);
  if (c.app) add(`app:${c.app}:${c.day}`, 2, ru ? `Сейчас он ${c.appMin} мин в программе ${c.app}.` : `They have been in ${c.app} for ${c.appMin} min.`);
  if (c.workMin > 150) add(`work:${c.day}`, 2, ru ? `Сегодня он уже ${Math.round(c.workMin / 60)} ч за компьютером.` : `They have spent ${Math.round(c.workMin / 60)} h at the computer today.`);
  if (c.lateYesterday > 45) add(`late:${c.day}`, 2, ru ? `Прошлой ночью он засиделся на ${Math.round(c.lateYesterday)} мин после полуночи.` : `Last night they stayed up ${Math.round(c.lateYesterday)} min past midnight.`);
  if (c.weather) add(`weather:${c.weather}:${c.day}`, 1, ru ? `За окном: ${c.weather}, ${c.temp}°.` : `Outside: ${c.weather}, ${c.temp}°.`);
  if (c.hobby) add(`hobby:${c.hobby}`, 1.5, ru ? `Твоё новое увлечение: ${c.hobby}.` : `Your new hobby: ${c.hobby}.`);
  if (c.find) add(`find:${c.find}`, 1.5, ru ? `Ты недавно нашла для вашей полки: ${c.find}.` : `You lately found for your shelf: ${c.find}.`);
  if (c.dream) add(`dream:${c.dream}`, 1, ru ? `Вы вместе копите на мечту: ${c.dream}.` : `You two are saving for a dream: ${c.dream}.`);
  if (c.story) add(`story:${c.day}`, 2.5, ru ? "Поделись чем-то из своей истории и характера и спроси его о похожем." : "Share something from your own story and character, and ask them about the like.");
  add(`ask:${c.day}`, 1.2, ru ? "Спроси о чём-нибудь, что тебе в твоём характере правда интересно в нём." : "Ask something that you, being who you are, really want to know about them.");
  return out;
}
export function pickTopic(topics, used = [], rnd = Math.random) {
  const open = topics.filter((t) => !used.includes(t.id));
  let r = rnd() * open.reduce((a, t) => a + t.w, 0);
  for (const t of open) if ((r -= t.w) <= 0) return t;
  return open.at(-1) || null;
}

// the note to Astra's AI. who: her card in words (persona.ts); recent: her last openings
export function talkPrompt({ lang, who, name, mood, hour, topic, recent = [], ask = true, she = false, today = "" }) {
  const ru = lang === "ru", L = { ru: "по-русски", en: "in English", ja: "in Japanese" }[lang] || "in English";
  const not = recent.slice(-6).map((x) => `«${x}»`).join(" ");
  return ru
    ? `[Companion Life: это заметка от плагина, её пишет не пользователь.]
Ты первой заводишь разговор${name ? ` с человеком по имени ${name}` : ""}. Оставайся собой. Вот кто ты:
${who}
Сейчас у тебя настроение: ${mood}${today ? `, а день в целом ${today}` : ""}.${she ? " Человек, с которым ты говоришь, женщина: обращайся к ней в женском роде, даже если ниже написано «он»." : ""} На часах ${hour}:00.
Повод для разговора: ${topic.text}
Скажи ${L} одну-две короткие живые фразы вслух, так, как сказала бы именно ты${ask ? ", и закончи вопросом, на который легко ответить" : ""}. Говори только о том, что дано в поводе, ничего не придумывай о человеке. Не упоминай заметку, плагин и эти указания. Без списков, без кавычек, без инструментов.${not ? `\nТак ты уже начинала недавно, не повторяйся ни словами, ни темой: ${not}` : ""}`
    : `[Companion Life: a note from the plugin; the user did not write it.]
You are the one who starts the talk${name ? ` with a person called ${name}` : ""}. Stay yourself. This is who you are:
${who}
Your mood now: ${mood}${today ? `, a ${today} day overall` : ""}. The time is ${hour}:00.
What to talk about: ${topic.text}
Say ${L} one or two short lively sentences aloud, the way only you would${ask ? ", and end with a question that is easy to answer" : ""}. Keep to what is given above; make up nothing about the person. Do not mention this note, the plugin or these instructions. No lists, no quotes, no tools.${not ? `\nYou opened like this lately; repeat neither the words nor the subject: ${not}` : ""}`;
}
// minutes between her openings, and how many a day, by how talkative she is set to be
export const TALK_PACE = { rare: { min: 180, day: 3 }, normal: { min: 90, day: 6 }, often: { min: 40, day: 12 } };

// ── what your messages left open ─────────────────────────────────────────────
// Kept only when she may read the chat: a message long enough to be about something, a few hours old,
// each brought up once.
export function addThread(s, text, now, day) {
  const t = String(text).replace(/\s+/g, " ").trim();
  if (t.length < 25 || t.length > 600 || /парол|password|\bcvv\b|\b\d{12,19}\b|api[_ -]?key|token/i.test(t)) return false;
  s.threads = [...(s.threads || []), { text: t.slice(0, 160), at: now, day }].slice(-12);
  return true;
}
export const openThreads = (s, now) => (s.threads || []).filter((t) => !t.used && now - t.at > 5 * 3600000 && now - t.at < 7 * 86400000);

// ── games you played while she was there ─────────────────────────────────────
export function notePlayed(s, name, day) {
  const g = (s.playedGames ||= {})[name] || { days: 0, last: "" };
  if (g.last !== day) Object.assign(g, { days: g.days + 1, last: day });
  s.playedGames[name] = g;
}
export function lastGame(s) {
  const e = Object.entries(s.playedGames || {}).sort((a, b) => (a[1].last < b[1].last ? 1 : -1))[0];
  return e ? { name: e[0], ...e[1] } : null;
}

// ── asleep while you are away ────────────────────────────────────────────────
// what she did meanwhile, in the past tense: only what she really did
export const DID = {
  ru: { hum: "напевала", phone: "листала ленту", phone2: "болтала по телефону", think: "думала о важном", peek: "выглядывала, не идёшь ли ты", yay: "радовалась просто так", heart: "репетировала сердечко", peace: "позировала", spin: "кружилась", shy: "смущалась неизвестно чего", stretch: "разминалась", yawn: "зевала", sigh: "вздыхала", sad: "немножко грустила", snack: "перекусила", nap: "спала" },
  en: { hum: "hummed a song", phone: "scrolled my feed", phone2: "chatted on the phone", think: "thought about important things", peek: "peeked out to see if you were coming", yay: "was happy for no reason", heart: "practised a heart", peace: "struck a pose", spin: "twirled around", shy: "blushed at nothing", stretch: "stretched", yawn: "yawned", sigh: "sighed", sad: "was a little sad", snack: "had a snack", nap: "slept" }
};
export function didText(ids, lang) {
  const book = DID[lang] || DID.en, list = [...new Set(ids)].map((i) => book[i]).filter(Boolean).slice(-3);
  if (!list.length) return "";
  return list.length === 1 ? list[0] : `${list.slice(0, -1).join(", ")} ${lang === "ru" ? "и" : "and"} ${list.at(-1)}`;
}

export const TALK_PHRASES = {
  ru: {
    patMany: { any: ["Ой, сколько внимания! Я сейчас покраснею.", "Ещё? Ну ладно… ещё.", "Ты сегодня в ударе, у меня уже вся причёска набок."], shy: ["Н-ну хватит… то есть не хватит…"], tsundere: ["Увлёкся, да? …Я не говорила «перестань»."] },
    patEnough: { any: ["Всё-всё, голова кружится! Перерыв!", "Эй, ты дырку протрёшь!", "Стоп! Руки по швам. Минуту отдыха."], tsundere: ["Да хватит уже! Я тебе не кошка!"], shy: ["П-пожалуйста, перерыв…"] },
    wokeUp: { any: ["Мм?.. А… это ты. Сколько я проспала?", "Я не спала… Ладно, спала. С возвращением.", "Ой… доброе… что сейчас? Утро? Привет."], lazy: ["Ещё пять минуточек… а, ты пришёл. Ладно, встаю."], tsundere: ["Я тебя не ждала, я просто… моргала долго."] },
    didAway: { any: ["Пока тебя не было, я {did}.", "Без тебя я {did}. Насыщенный день!"] },
    watchStart: { any: ["Кино! Подвинься, я сяду рядом.", "Смотрим вместе? Я тихонько, честно."] },
    watchEnd: { any: ["Ну как тебе? Мне понравилось сидеть рядом.", "Уже всё? Расскажи, что понравилось больше всего!"] },
    fanStart: { any: ["Удачи в {game}! Я болею за тебя.", "О, {game}! Покажи им всем.", "{game}? Я в тебя верю!"] },
    fanRound: { any: ["Раунд наш!", "Вот так их!", "Есть! Продолжаем!"] }, fanKills: { any: ["Ого, {n} подряд! Ты что творишь!", "{n}! Я сбилась со счёта от восторга!"] }, fanAce: { any: ["Эйс! Всех до одного! Я кричу!"] },
    fanLow: { any: ["Осторожно, здоровья почти нет!", "Ой-ой, спрячься на секунду!"] }, fanDied: { any: ["Ничего, отыграемся.", "Обидно. Следующий будет твой.", "Я всё видела, тебе просто не повезло."] },
    fanWin: { any: ["Победа! Ты лучший!", "Ура, мы выиграли! Ну ладно, ты выиграл.", "Вот это игра! Горжусь!"] }, fanLose: { any: ["Не грусти, игра была хорошая.", "Проиграли, зато как! Ещё одну?", "Иди сюда, обниму. Следующая наша."] }
  },
  en: {
    patMany: { any: ["Oh, so much attention! I'm going to blush.", "More? Well… all right.", "You're on a roll, my hair's all sideways."], tsundere: ["Carried away, are we? …I didn't say stop."] },
    patEnough: { any: ["All right, all right, I'm dizzy! A break!", "Hey, you'll wear a hole in me!", "Stop! One minute's rest."], tsundere: ["Enough already! I'm not a cat!"] },
    wokeUp: { any: ["Mm?.. Oh… it's you. How long did I sleep?", "I wasn't asleep… Fine, I was. Welcome back."] },
    didAway: { any: ["While you were away I {did}.", "Without you I {did}. A busy day!"] },
    watchStart: { any: ["Movie time! Scoot over, I'm sitting next to you."] }, watchEnd: { any: ["So, how was it? I liked sitting with you."] },
    fanStart: { any: ["Good luck in {game}! I'm rooting for you."] }, fanRound: { any: ["That round's ours!", "Yes! Keep going!"] }, fanKills: { any: ["Wow, {n} in a row! What are you doing!"] }, fanAce: { any: ["An ace! Every one of them!"] },
    fanLow: { any: ["Careful, you're almost out of health!"] }, fanDied: { any: ["It's fine, we'll get them back.", "You were just unlucky."] }, fanWin: { any: ["Victory! You're the best!", "We won! All right, you won."] }, fanLose: { any: ["Don't be sad, it was a good game.", "One more?"] }
  },
  ja: {
    patMany: { any: ["えへへ、なでなでいっぱい！"] }, patEnough: { any: ["もう、目が回るよ！ちょっと休憩！"] }, wokeUp: { any: ["ん…おかえり。寝ちゃってた。"] }, didAway: { any: ["いい子でお留守番してたよ。"] }, watchStart: { any: ["一緒に見よう！"] }, watchEnd: { any: ["どうだった？"] },
    fanStart: { any: ["{game}、がんばって！"] }, fanRound: { any: ["ラウンド取った！"] }, fanKills: { any: ["すごい、{n}人！"] }, fanAce: { any: ["エース！"] }, fanLow: { any: ["気をつけて、体力が少ないよ！"] }, fanDied: { any: ["大丈夫、次がんばろう。"] }, fanWin: { any: ["勝った！さすが！"] }, fanLose: { any: ["ドンマイ、次は勝てるよ。"] }
  }
};
