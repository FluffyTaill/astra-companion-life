// Being near: a day of her own by the clock, little chains of movements, a start at a loud sound, fewer
// words when nobody answers, what she knows about you, her favourite song, guests, little games.
// Plain data and functions, like soulful.ts; each has a switch (NEAR_FEATS, on unless switched off).
export const NEAR_FEATS = ["routine", "chains", "startle", "backoff", "firstWeek", "aboutYou", "cards", "favSong", "guests", "theatre"];

// ── her day by the clock ─────────────────────────────────────────────────────
// boost: the pastimes that are likelier in these hours (by their ids in PASTIMES)
export const ROUTINE = [
  { id: "wake", from: 6, to: 9, icon: "🌅", boost: { stretch: 3, yawn: 2, think: 1.3 }, ru: "просыпается и делает зарядку", en: "waking up and stretching" },
  { id: "plans", from: 9, to: 12, icon: "🫖", boost: { tea: 3, think: 1.8, peace: 1.3 }, ru: "пьёт чай и строит планы", en: "having tea and making plans" },
  { id: "lunch", from: 12, to: 14, icon: "🪟", boost: { peek: 2.2, snack: 1.5, sigh: 1.3 }, ru: "обедает и глазеет в окно", en: "having lunch and gazing out of the window" },
  { id: "read", from: 14, to: 18, icon: "📚", boost: { read: 3, think: 1.6 }, ru: "читает", en: "reading" },
  { id: "fun", from: 18, to: 21, icon: "💃", boost: { spin: 2.5, yay: 2, peace: 1.6, heart: 1.3 }, ru: "танцует и дурачится", en: "dancing and fooling around" },
  { id: "cozy", from: 21, to: 24, icon: "🧣", boost: { tea: 2, hug: 2.2, heart: 1.5, yawn: 1.3 }, ru: "устроила уютный вечер", en: "having a cosy evening" },
  { id: "night", from: 0, to: 6, icon: "🌙", boost: { yawn: 3, nap: 2, sigh: 1.3 }, ru: "клюёт носом", en: "nodding off" }
];
export const routineNow = (hour) => ROUTINE.find((r) => hour >= r.from && hour < r.to) || ROUTINE[6];

// ── chains: a little wordless scene of three or four movements ──────────────
// steps: [names of states, seconds it is held]; `at`: the parts of her day it belongs to
export const CHAINS = {
  warmup: { icon: "🤸", at: ["wake", "plans"], steps: [[["yawn", "sleepy"], 4], [["stretch", "stretching"], 6], [["spin", "twirl"], 4], [["as_lively_yay", "yay", "clap"], 4]], ru: ["Зарядка", "Зарядка! Раз, два… ладно, и три."], en: ["Morning exercise", "Exercise! One, two… all right, three."] },
  tea: { icon: "🫖", at: ["plans", "read", "cozy"], steps: [[["think", "thinking"], 4], [["cl_tea", "eat", "eating"], 12], [["relief", "sigh"], 4], [["as_lively_peace", "peace"], 4]], ru: ["Чаепитие", "Поставлю-ка чайник."], en: ["Tea time", "I'll put the kettle on."] },
  cozy: { icon: "🧣", at: ["cozy", "night"], steps: [[["sigh", "think"], 4], [["cl_hug", "as_lively_heart", "relief"], 10], [["yawn", "sleepy"], 5], [["as_sleep", "nap", "doze"], 25]], ru: ["Под плед", "Что-то прохладно. Где мой плед?"], en: ["Under the blanket", "It's chilly. Where's my blanket?"] },
  dance: { icon: "💃", at: ["fun"], steps: [[["clap", "excited"], 3], [["spin", "twirl"], 5], [["dance", "as_lively_yay", "yay"], 8], [["as_lively_peace", "peace", "model"], 4]], ru: ["Танец", "Ноги сами просятся танцевать!"], en: ["A dance", "My feet want to dance by themselves!"] },
  tidy: { icon: "🧹", at: ["plans", "lunch", "read"], steps: [[["think", "thinking"], 4], [["shrug"], 3], [["clap", "excited"], 4], [["as_lively_peace", "peace"], 4]], ru: ["Уборка", "Приберусь тут немного. Не смотри."], en: ["Tidying up", "I'll tidy up a little. Don't look."] },
  hide: { icon: "🙈", at: ["lunch", "fun", "read"], steps: [[["as_peek", "peek"], 6], [["shy", "bashful"], 4], [["laugh", "as_lively_yay"], 4]], ru: ["Прятки", "А я спряталась! Почти."], en: ["Hide and seek", "I'm hiding! Almost."] },
  book: { icon: "📖", at: ["read", "cozy"], steps: [[["think", "thinking"], 3], [["cl_read", "think"], 15], [["laugh", "shy"], 4], [["relief", "sigh"], 4]], ru: ["Книжка", "На самом интересном месте остановилась. Продолжу."], en: ["A book", "I stopped at the best part. Let me go on."] }
};
// a chain fits when her set has states for at least two of its steps
export const chainFits = (id, stateOf) => !!CHAINS[id] && CHAINS[id].steps.filter((s) => stateOf(s[0])).length >= 2;
export function pickChain(part, last, stateOf, rnd = Math.random) {
  const open = Object.keys(CHAINS).filter((id) => id !== last && CHAINS[id].at.includes(part) && chainFits(id, stateOf));
  return open.length ? open[Math.floor(rnd() * open.length)] : "";
}
// the next step she has a state for; c: { id, i, next } → { state, hold } or null when it is over
export function chainStep(c, stateOf) {
  const steps = CHAINS[c.id]?.steps || [];
  while (c.i < steps.length) {
    const [names, hold] = steps[c.i++], state = stateOf(names);
    if (state) return { state, hold };
  }
  return null;
}

// ── a start at a loud sound; she quiets down when nobody answers ─────────────
export const startled = (prev, vol, mute) => prev >= 0 && !mute && vol >= 60 && vol - prev >= 30;
// how much of her talk is left after so many words with no answer
export const backoff = (unheard) => (unheard >= 9 ? 0.3 : unheard >= 5 ? 0.6 : 1);

// ── the first week: every day of it begins in its own way ────────────────────
export const WEEK1 = [
  { move: ["hello", "wave"], ru: "День первый. Я ещё осматриваюсь, но ты мне уже нравишься.", en: "Day one. I'm still looking around, but I like you already." },
  { move: ["think"], ru: "Второй день! Я запомнила, во сколько ты приходишь. Проверим завтра.", en: "Day two! I noted when you come. We'll check tomorrow." },
  { move: ["shy", "bashful"], ru: "Третий день. Можно спросить? Погладь меня разок, хочу знать, как это.", en: "Day three. May I ask? Pat me once, I want to know how it feels." },
  { move: ["as_peek", "peek"], ru: "День четвёртый. Я нашла, где у тебя корзина. Не волнуйся, не заглядывала. Почти.", en: "Day four. I found your recycle bin. Don't worry, I didn't look. Almost." },
  { move: ["as_lively_peace", "peace"], ru: "Пятый день вместе. Загляни ко мне на страницу, там есть вещи, которыми меня можно порадовать.", en: "Day five together. Look at my page, there are things there to cheer me up with." },
  { move: ["spin", "as_lively_yay"], ru: "Шестой день! Я уже знаю твои привычки. Свои тоже скоро заведу.", en: "Day six! I know your habits already. I'll get my own soon." },
  { move: ["as_lively_heart", "heart", "clap"], ru: "Неделя! Целая неделя вместе. Я никуда не тороплюсь, а ты?", en: "A week! A whole week together. I'm in no hurry, are you?" }
];

// ── what she knows about you: a short form, and words that use it ────────────
export const ABOUT = ["food", "drink", "game", "pet", "hobby", "place", "music"];
export const cleanAbout = (a) => Object.fromEntries(ABOUT.map((k) => [k, String(a?.[k] ?? "").replace(/[\r\n{}<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40)]).filter(([, v]) => v));
export const ABOUT_LINES = {
  ru: {
    food: ["Сейчас бы {x}… Тебе, не мне. Хотя и мне.", "Ты сегодня ел? {x} сам себя не съест.", "Когда-нибудь я научусь готовить {x}. Не смейся."],
    drink: ["Не пора ли тебе {x}? Я слежу за этим.", "Чашка пустая? {x} сам не нальётся.", "Перерыв и {x}. По-моему, отличный план."],
    game: ["А {x} сегодня будет? Я поболею.", "Давно ты не играл в {x}. Я соскучилась по твоим победам.", "Расскажи потом, как там {x}."],
    pet: ["Как там {x}? Передай привет от меня.", "Погладь {x} и за меня тоже.", "Мне кажется, мы бы с {x} подружились."],
    hobby: ["А {x} сегодня? Ты светишься, когда этим занят.", "Не забрасывай {x}. Мне нравится, какой ты после.", "Найди сегодня полчаса на {x}."],
    place: ["Я бы хотела увидеть {x}. Расскажешь?", "Закрой глаза. Мы сейчас там: {x}.", "Когда-нибудь съездим туда вместе. В {x}. Мысленно."],
    music: ["Включи {x}? Под это хорошо работается.", "У меня в голове весь день {x}. Твоя вина.", "{x} была бы сейчас кстати."]
  },
  en: {
    food: ["Some {x} would be nice now… For you, not me. Well, me too.", "Have you eaten? The {x} won't eat itself.", "One day I'll learn to cook {x}. Don't laugh."],
    drink: ["Isn't it time for your {x}? I keep an eye on that.", "Empty cup? The {x} won't pour itself.", "A break and {x}. A fine plan, I think."],
    game: ["Any {x} today? I'll cheer.", "It's been a while since {x}. I miss your wins.", "Tell me later how {x} went."],
    pet: ["How's {x}? Say hello from me.", "Give {x} a pat from me too.", "I think {x} and I would be friends."],
    hobby: ["Any {x} today? You glow when you do it.", "Don't drop {x}. I like how you are after.", "Find half an hour for {x} today."],
    place: ["I'd like to see {x}. Will you tell me?", "Close your eyes. We're there now: {x}.", "One day we'll go there together. To {x}. In our heads."],
    music: ["Put {x} on? It's good to work to.", "I've had {x} in my head all day. Your fault.", "{x} would be just right now."]
  }
};
// a word about one thing she knows, not the same thing twice running
export function aboutLine(about, lang, last, rnd = Math.random) {
  const keys = Object.keys(cleanAbout(about)).filter((k) => k !== last || Object.keys(cleanAbout(about)).length === 1);
  if (!keys.length) return null;
  const k = keys[Math.floor(rnd() * keys.length)], L = (ABOUT_LINES[lang] || ABOUT_LINES.en)[k];
  return { key: k, text: L[Math.floor(rnd() * L.length)].replace("{x}", cleanAbout(about)[k]) };
}

// ── her favourite song: the one you two have heard most ──────────────────────
export function noteTrack(s, m, day) {
  if (!m?.title) return "";
  const key = [m.artist, m.title].filter(Boolean).join(" — ").slice(0, 160), t = (s.tracks ||= {}), x = t[key] || { n: 0 };
  t[key] = { n: x.n + 1, last: day };
  const names = Object.keys(t);
  if (names.length > 80) delete t[names.sort((a, b) => t[a].n - t[b].n || (t[a].last < t[b].last ? -1 : 1))[0]];
  return key;
}
export const favTrack = (s) => Object.entries(s.tracks || {}).filter(([, x]) => x.n >= 6).sort((a, b) => b[1].n - a[1].n)[0]?.[0] || "";

// ── guests: her card goes to a friend, a friend's companion comes to you ─────
var word = (x, n = 30) => String(x ?? "").replace(/[\u0000-\u001f{}<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
export const visitCard = ({ her, character, mood, from, day }) => ({ app: "companion-life-visit", v: 1, name: word(her) || "Astra", character: word(character, 20), mood: word(mood, 20), from: word(from), day });
// → the guest, or null when this is not a visiting card
export function readVisit(text) {
  try {
    const d = typeof text === "string" ? JSON.parse(text) : text;
    if (d?.app !== "companion-life-visit" || !word(d.name)) return null;
    return { name: word(d.name), character: word(d.character, 20), mood: word(d.mood, 20), from: word(d.from) };
  } catch {
    return null;
  }
}
// she is glad of company: once a day a guest, kept in her guest book
export function receiveGuest(s, g, day) {
  if (!g || s.guest?.day === day) return false;
  s.guest = { ...g, day, said: 0, next: 0 };
  s.guests = [{ name: g.name, from: g.from, day }, ...(s.guests || [])].slice(0, 30);
  for (const k of ["joy", "social"]) s[k] = Math.max(0, Math.min(100, (s[k] ?? 50) + 15));
  return true;
}
export const GUEST_LINES = {
  ru: ["К нам пришла {guest}! Я поставлю чай на троих.", "{guest} рассказывает, как у них дома. У нас лучше, но я молчу.", "Мы с {guest} обсудили вас обоих. Ничего не скажу.", "{guest} показала мне один танец. Потом покажу тебе.",
    "{guest} собирается домой. Передаёт привет и говорит спасибо за чай."],
  en: ["{guest} has come to visit! I'll make tea for three.", "{guest} is telling me about their home. Ours is better, but I keep quiet.", "{guest} and I talked about you both. I'll say nothing.", "{guest} showed me a dance. I'll show you later.",
    "{guest} is going home. Says hello, and thanks for the tea."]
};
// the next word about the guest today (five of them, some twenty minutes apart) or ""
export function guestLine(s, lang, day, now) {
  const g = s.guest, L = GUEST_LINES[lang] || GUEST_LINES.en;
  if (!g || g.day !== day || g.said >= L.length || now < g.next) return "";
  g.next = now + (15 + g.said * 5) * 60000;
  return L[g.said++].replaceAll("{guest}", g.name);
}
export const guestDiary = (lang, name) => (lang === "ru" ? `В гости заходила ${name}. Было шумно и хорошо.` : `${name} came to visit. It was loud and lovely.`);

// ── little games on the page ─────────────────────────────────────────────────
export const MINI_LINES = {
  ru: { rpsYou: ["У меня {her}, у тебя {you}. Твоя взяла!", "{you} против {her}. Эх, ты выиграл."], rpsHer: ["{her} бьёт {you}! Я выиграла!", "У меня {her}, у тебя {you}. Победа моя."], rpsDraw: ["{you} и {her}. Ничья! Давай ещё."],
    hands: { rock: "камень", scissors: "ножницы", paper: "бумага" }, diceYou: ["У тебя {you}, у меня {her}. Твоя взяла!", "{you} против {her}. Ладно, ты победил."], diceHer: ["{her} против {you}! Я выиграла!", "У меня {her}, у тебя {you}. Не грусти."], diceDraw: ["{you} и {her}. Ничья! Ещё раз?"],
    coinYou: ["Выпало: {side}. Угадал!", "{side}! Как ты это делаешь?"], coinHer: ["Выпало: {side}. Не угадал!", "{side}. Монетка на моей стороне."], sides: { heads: "орёл", tails: "решка" } },
  en: { rpsYou: ["I have {her}, you have {you}. You win!", "{you} against {her}. Oh well, you won."], rpsHer: ["{her} beats {you}! I win!", "I have {her}, you have {you}. My win."], rpsDraw: ["{you} and {her}. A draw! Once more."],
    hands: { rock: "rock", scissors: "scissors", paper: "paper" }, diceYou: ["You got {you}, I got {her}. You win!", "{you} against {her}. All right, you won."], diceHer: ["{her} against {you}! I win!", "I got {her}, you got {you}. Don't be sad."], diceDraw: ["{you} and {her}. A draw! Again?"],
    coinYou: ["It's {side}. You guessed!", "{side}! How do you do that?"], coinHer: ["It's {side}. Wrong!", "{side}. The coin is on my side."], sides: { heads: "heads", tails: "tails" } }
};
export function dice(rnd = Math.random) {
  const you = 1 + Math.floor(rnd() * 6), her = 1 + Math.floor(rnd() * 6);
  return { you, her, result: you > her ? "you" : her > you ? "her" : "draw" };
}
export function coin(call, rnd = Math.random) {
  const side = rnd() < 0.5 ? "heads" : "tails";
  return { side, result: call === side ? "you" : "her" };
}
export function miniLine(lang, kind, r, rnd = Math.random) {
  const B = MINI_LINES[lang] || MINI_LINES.en, key = kind === "coin" ? (r.result === "you" ? "coinYou" : "coinHer") : `${kind}${r.result === "you" ? "You" : r.result === "her" ? "Her" : "Draw"}`, hand = (x) => B.hands[x] || x;
  const l = B[key];
  const t = l[Math.floor(rnd() * l.length)].replace("{you}", hand(r.you)).replace("{her}", hand(r.her)).replace("{side}", B.sides[r.side] || "");
  return t[0].toUpperCase() + t.slice(1);
}
// coins from the little games: ten a day at most, so they stay games
export function miniCoins(s, day, n) {
  if (s.miniDay?.day !== day) s.miniDay = { day, got: 0 };
  const add = Math.max(0, Math.min(n, 10 - s.miniDay.got));
  s.miniDay.got += add;
  s.coins = (s.coins || 0) + add;
  return add;
}

export const NEAR_LINES = {
  ru: { startle: ["Ой! Громко же!", "Ай! Предупреждать надо!", "Уши! Мои уши!"], sulk: ["…", "Хм.", "Я не разговариваю."], heard: ["О! Ты здесь. А я уж притихла, думала, мешаю.", "Ты ответил! Значит, можно снова болтать?"],
    fav: ["Это же наша песня! {title}!", "{title}! Я ждала её весь день.", "Тихо все. {title}. Наша."], card: ["Смотри, что я для тебя сохранила: карточка «{card}». Она на странице.", "Сегодня выпала карточка «{card}». Загляни в коллекцию!"],
    cardAgain: ["Опять «{card}». Вторая у нас уже есть, я обменяла её на монетки."] },
  en: { startle: ["Oh! That's loud!", "Ouch! A warning next time!", "My ears!"], sulk: ["…", "Hm.", "I'm not talking."], heard: ["Oh! You're here. I'd gone quiet, I thought I was in the way.", "You answered! So may I chatter again?"],
    fav: ["That's our song! {title}!", "{title}! I've waited for it all day.", "Hush, everyone. {title}. Ours."], card: ["Look what I kept for you: the card “{card}”. It's on the page.", "Today's card is “{card}”. Look into the collection!"],
    cardAgain: ["“{card}” again. We have that one, so I traded it for coins."] }
};
export function nearLine(lang, key, vars = {}, rnd = Math.random) {
  const l = (NEAR_LINES[lang] || NEAR_LINES.en)[key] || [];
  let t = l[Math.floor(rnd() * l.length)] || "";
  for (const [k, v] of Object.entries(vars)) t = t.replaceAll(`{${k}}`, String(v));
  return t;
}
