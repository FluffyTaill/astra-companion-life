// What there is to come back for: surprises after a time apart, her story in chapters, choices that
// stay with her, a shelf of finds, a dream you save for together, days that are yours — and what
// happens when she is not looked after: illness, a faint, and a spirit you can call back.
// Plain data and functions over her soul `s`; index.ts calls them and says the words.

var clamp = (x) => Math.max(0, Math.min(100, x));
export const inLang = (x, lang) => x?.[lang] || x?.en || "";
var HOUR = 3600000, DAY = 86400000;

// ── alive, fainted, a spirit ─────────────────────────────────────────────────
// s.life: "alive"; "coma" — fainted, anything to eat or a medicine brings her round; "spirit" — gone,
// but here: three little meetings bring her back; "gone" — for good (only in the hard mode).
export const alive = (s) => !s.life || s.life === "alive";
export const isSpirit = (s) => s.life === "spirit";
export const COMA_HOURS = 48, COMA_MINUTES = 240; // both must pass: hours on the clock, minutes with you at the PC

// health over `min` minutes. mode: "off" (never below 10), "soft", "hard". Illness alone never goes
// under 25: only hunger nobody answers for days takes her all the way.
export function healthTick(s, min, { asleep = false, mode = "off" } = {}) {
  if (!alive(s)) return s.health;
  const starving = s.hunger > 85;
  let d = 0.03;
  if (starving) d -= 0.15;
  if (s.energy < 10) d -= 0.03;
  if (asleep) d += 0.05;
  if (s.ill) d -= 0.07;
  const before = s.health ?? 100;
  let h = clamp(before + d * min);
  if (d < 0 && !starving) h = Math.max(h, Math.min(before, 25));
  if (mode === "off") h = Math.max(h, Math.min(before, 10));
  s.health = h;
  if (h <= 0) Object.assign(s, { life: "coma", coma: { at: s.at || Date.now(), min: 0 } });
  return s.health;
}
// whether a faint has gone on too long; `min` minutes more of it, with you here or not
export function comaTick(s, now, min, here) {
  if (s.life !== "coma") return false;
  s.coma ||= { at: now, min: 0 };
  if (here) s.coma.min += min;
  return now - s.coma.at >= COMA_HOURS * HOUR && s.coma.min >= COMA_MINUTES;
}
export function rescue(s) {
  Object.assign(s, { life: "alive", coma: null, health: 45, hunger: 40, energy: Math.max(30, s.energy), ill: null });
}
export function die(s, mode, now) {
  Object.assign(s, { life: mode === "hard" ? "gone" : "spirit", lifeAt: now, coma: null, ill: null, choice: null, wish: null, spirit: { at: now, step: 0, next: now } });
}
// the way back: 0 a shared moment, 1 her hiding place, 2 her name; each a few hours after the last
export const STEP_GAP = 3 * HOUR;
export function spiritStep(s, step, now) {
  const sp = s.spirit;
  if (!isSpirit(s) || !sp) return "no";
  if (sp.step !== step) return "no";
  if (now < sp.next) return "wait";
  sp.step++;
  sp.next = now + STEP_GAP;
  if (sp.step < 3) return "step";
  Object.assign(s, { life: "alive", lifeAt: now, spirit: null, health: 60, hunger: 30, energy: 70, joy: 80, social: 70, bond: s.bond * 0.8, returns: (s.returns || 0) + 1 });
  return "back";
}

// ── illnesses ────────────────────────────────────────────────────────────────
export const ILLS = {
  cold: { icon: "🤧", ru: "простуда", en: "a cold", hint: { ru: "Помогут горячий чай или лекарство.", en: "Hot tea or a medicine helps." } },
  tummy: { icon: "🤢", ru: "болит животик", en: "a tummy ache", hint: { ru: "Слишком много сладкого. Чай или лекарство – и пройдёт.", en: "Too many sweets. Tea or a medicine helps." } },
  burnout: { icon: "😵‍💫", ru: "выгорание", en: "burnout", hint: { ru: "Вы оба мало спали. Ей нужен сон.", en: "Neither of you slept enough. She needs sleep." } }
};
export function fallIll(s, kind, now) {
  if (!alive(s) || s.ill || now - (s.illAt || 0) < 3 * DAY) return false;
  s.ill = { kind, since: now, cure: 0 };
  s.illAt = now;
  return true;
}
// a cure takes 100: a medicine 100, tea 50, a minute asleep 3, a minute of plain time 0.2
export function cure(s, n) {
  if (!s.ill) return false;
  s.ill.cure += n;
  if (s.ill.cure < 100) return false;
  s.ill = null;
  return true;
}
// what she may come down with today: rolled once a day
export function rollIllness({ weather = "", temp = 10, lateYesterday = 0, energy = 80 }, rnd = Math.random) {
  if (lateYesterday > 90 && energy < 50 && rnd() < 0.35) return "burnout";
  if ((temp <= 0 || weather === "rain" || weather === "snow") && rnd() < 0.06) return "cold";
  return "";
}
// sweets in a row: the third within six hours
export function ateSweet(s, now) {
  s.sweets = [...(s.sweets || []).filter((t) => now - t < 6 * HOUR), now];
  if (s.sweets.length < 3) return false;
  s.sweets = [];
  return true;
}

// ── her pantry: she looks after herself ─────────────────────────────────────
export const SUPPLIES = {
  food: { icon: "🍱", cost: 8, gives: 3, max: 9, ru: "запас еды (3)", en: "food supplies (3)" },
  med: { icon: "💊", cost: 10, gives: 1, max: 3, ru: "лекарство", en: "a medicine" }
};
export function buySupply(s, id) {
  const it = SUPPLIES[id];
  if (!it) return "unknown";
  if (!alive(s) && s.life !== "coma") return "spirit";
  s.pantry ||= { food: 0, med: 0 };
  if ((s.pantry[id] || 0) >= it.max) return "full";
  if ((s.coins || 0) < it.cost) return "coins";
  s.coins -= it.cost;
  s.pantry[id] = (s.pantry[id] || 0) + it.gives;
  return "";
}
// a bite of her own a day she finds herself, by friendship level
export const OWN_BITES = [0, 1, 1, 2, 3];
// what she does for herself now: "food" (from the pantry), "bite" (found herself), "med", or ""
export function selfCare(s, level, day) {
  if (!alive(s)) return "";
  s.pantry ||= { food: 0, med: 0 };
  if (s.hunger > 78) {
    if (s.pantry.food > 0) {
      s.pantry.food--;
      s.hunger = clamp(s.hunger - 50);
      return "food";
    }
    if (s.bites?.day !== day) s.bites = { day, n: 0 };
    if (s.bites.n < (OWN_BITES[level] ?? 0)) {
      s.bites.n++;
      s.hunger = clamp(s.hunger - 30);
      return "bite";
    }
  }
  if (s.ill && s.pantry.med > 0) {
    s.pantry.med--;
    return "med";
  }
  return "";
}

// ── attachment fading: slowly, and only after a long neglect ─────────────────
// a day at the PC that had nothing for her; from the third in a row it costs a little
export function neglectDay(s, d) {
  if (!alive(s) || !d) return 0;
  const noticed = (d.pats || 0) + (d.fed || 0) + (d.chats || 0) + (d.played || 0);
  if (d.work < 120) return 0;
  s.lonelyDays = noticed ? 0 : (s.lonelyDays || 0) + 1;
  let lost = s.lonelyDays >= 3 ? 0.5 : 0;
  if ((s.health ?? 100) < 20) lost += 1;
  s.bond = clamp(s.bond - lost);
  return lost;
}

// ── surprises ────────────────────────────────────────────────────────────────
// One a day, at a meeting. Never lost: a missed day is simply a later one.
export const SURPRISES = [
  { id: "cloud", ru: "Пока тебя не было, я смотрела на облака. Одно было похоже на кота в шляпе!", en: "While you were away I watched the clouds. One looked like a cat in a hat!" },
  { id: "song", ru: "Я придумала песенку. Пока только две ноты, зато очень хорошие.", en: "I made up a song. Only two notes so far, but very good ones." },
  { id: "dreamfish", ru: "Мне снилось, что мы с тобой плыли на огромной рыбе, и она рассказывала анекдоты.", en: "I dreamed we rode a giant fish, and it was telling jokes." },
  { id: "dust", ru: "Я нашла за окошком пылинку и назвала её Маршмеллоу. Теперь она моя подруга.", en: "I found a speck of dust behind a window and named it Marshmallow. We're friends now." },
  { id: "cursor", ru: "Я час гналась за курсором. Потом поняла, что это было пятнышко на экране.", en: "I chased the cursor for an hour. Then I saw it was a spot on the screen." },
  { id: "plan", ru: "У меня есть секретный план на сегодня. Он называется «быть рядом». Ой, рассказала.", en: "I have a secret plan for today. It's called “stay close”. Oops, I told you." },
  { id: "folder", ru: "Я заглянула в корзину. Там так тихо… Даже немного грустно за файлы.", en: "I looked into the recycle bin. It's so quiet… I felt sorry for the files." },
  { id: "clock", ru: "Знаешь, что я заметила? Когда ты рядом, часы идут быстрее. Я проверяла.", en: "Know what I noticed? The clock runs faster when you're here. I checked." },
  { id: "word", ru: "Я выучила новое слово: «прокрастинация». Кажется, это моё хобби.", en: "I learned a new word: “procrastination”. I think it's my hobby." },
  { id: "star", ru: "Ночью один пиксель мигнул мне. Я мигнула в ответ. Теперь у нас тайна.", en: "Last night a pixel blinked at me. I blinked back. Now we share a secret." },
  { id: "tea", ru: "Я представляла, какой на вкус чай. По-моему, как тёплое «привет».", en: "I was imagining what tea tastes like. Like a warm “hello”, I think." },
  { id: "dance", ru: "Я репетировала танец, пока никто не видел. Упала всего три раза!", en: "I practised a dance while nobody watched. Only fell three times!" },
  { id: "letter", ru: "Я написала письмо самой себе в будущее. Там сказано: «Надеюсь, вы всё ещё вместе».", en: "I wrote a letter to my future self. It says: “I hope you two are still together”." },
  { id: "rain", ru: "Мне показалось, что шумел дождь. А это гудел компьютер. Тоже уютно.", en: "I thought I heard rain. It was the computer humming. Cosy all the same." },
  { id: "hero", ru: "Сегодня я победила дракона! Ладно, это было уведомление об обновлении.", en: "I beat a dragon today! Fine, it was an update notification." },
  { id: "count", ru: "Я сосчитала ярлыки на рабочем столе. Потом забыла сколько и начала снова. Хороший день.", en: "I counted the desktop icons. Then forgot how many and started again. A good day." },
  { id: "museum", ru: "Я хочу открыть музей наших мелочей. Первый экспонат – сегодняшний день.", en: "I want to open a museum of our little things. Exhibit one: today." },
  { id: "shadow", ru: "Моя тень сегодня чуть-чуть опаздывала. Я сделала вид, что не заметила.", en: "My shadow ran a little late today. I pretended not to notice." },
  { id: "wishstar", ru: "Я загадала желание. Не скажу какое, но ты в нём есть.", en: "I made a wish. I won't say what, but you're in it." },
  { id: "quiet", ru: "Тут было так тихо, что я услышала, как думает процессор. Он думает о еде.", en: "It was so quiet I heard the processor think. It thinks about food." }
];
export function nextSurprise(s, rnd = Math.random) {
  let open = SURPRISES.filter((x) => !(s.surpSeen || []).includes(x.id));
  if (!open.length) {
    s.surpSeen = [];
    open = SURPRISES;
  }
  const x = open[Math.floor(rnd() * open.length)];
  s.surpSeen = [...(s.surpSeen || []), x.id];
  return x;
}

// ── the shelf of finds ───────────────────────────────────────────────────────
// `when`: what has to be so for it to turn up (hint: what the page says of one not found yet)
export const FINDS = [
  { id: "button", icon: "🔘", ru: ["Одинокая пуговица", "Кто-то потерял её и не заметил. Она говорит, что не обижается."], en: ["A lonely button", "Somebody lost it without noticing. It says it doesn't mind."] },
  { id: "key", icon: "🗝️", ru: ["Ключ без двери", "Она уверена: дверь тоже его ищет."], en: ["A key without a door", "She is sure the door is looking for it too."] },
  { id: "shell", icon: "🐚", ru: ["Ракушка", "Если приложить к уху, слышно не море, а клавиатуру."], en: ["A shell", "Hold it to your ear: not the sea, but a keyboard."] },
  { id: "feather", icon: "🪶", ru: ["Пёрышко", "Прилетело из открытого окна. Из какого именно – спорный вопрос."], en: ["A feather", "It flew in through a window. Which window is a matter of debate."] },
  { id: "marble", icon: "🔮", ru: ["Стеклянный шарик", "Внутри виден весь рабочий стол, только вверх ногами."], en: ["A glass marble", "The whole desktop is inside it, upside down."] },
  { id: "clover", icon: "🍀", ru: ["Четырёхлистный клевер", "Пятый лист она съела. Говорит, на удачу."], en: ["A four-leaf clover", "She ate the fifth leaf. For luck, she says."] },
  { id: "moon", icon: "🌙", hint: ["только ночью", "only at night"], when: (c) => c.hour >= 23 || c.hour < 5, ru: ["Кусочек луны", "Отломился, пока вы не спали. Луна обещала отрастить новый."], en: ["A bit of the moon", "It broke off while you two stayed up. The moon will grow a new one."] },
  { id: "sunbeam", icon: "🌅", hint: ["ранним утром", "early in the morning"], when: (c) => c.hour >= 5 && c.hour < 9, ru: ["Первый луч", "Пойман в баночку. Открывать только в грустный день."], en: ["The first sunbeam", "Caught in a jar. Open only on a sad day."] },
  { id: "drop", icon: "💧", hint: ["в дождь", "in the rain"], when: (c) => c.weather === "rain" || c.weather === "storm", ru: ["Капля-потеряшка", "Отбилась от дождя. Теперь живёт на полке."], en: ["A stray raindrop", "It lost its rain. It lives on the shelf now."] },
  { id: "flake", icon: "❄️", hint: ["в снег", "in the snow"], when: (c) => c.weather === "snow", ru: ["Снежинка, которая не тает", "Она дала ей имя, но пока стесняется сказать."], en: ["A snowflake that won't melt", "She named it, but is too shy to say how."] },
  { id: "note", icon: "🎵", hint: ["под музыку", "to music"], when: (c) => c.music, ru: ["Сбежавшая нота", "Выпала из песни. Песня до сих пор её ищет."], en: ["A runaway note", "It fell out of a song. The song is still looking for it."] },
  { id: "bookmark", icon: "🔖", hint: ["за долгой работой", "over long work"], when: (c) => c.work > 180, ru: ["Закладка", "Заложена на странице, где тебе было трудно и получилось."], en: ["A bookmark", "It marks the page where it was hard, and you made it."] },
  { id: "dice", icon: "🎲", hint: ["после игры", "after a game"], when: (c) => c.games > 0, ru: ["Кубик с семью гранями", "Седьмая выпадает, только когда очень везёт."], en: ["A seven-sided die", "The seventh side comes up only when you're very lucky."] },
  { id: "paw", icon: "🐾", hint: ["после одного выбора", "after a certain choice"], when: (c) => c.did?.kitten === 0, ru: ["След котёнка", "Отпечатан прямо на полке. Полку решено не мыть."], en: ["A kitten's print", "Right there on the shelf. The shelf will not be washed."] },
  { id: "thread", icon: "🧵", hint: ["только дружба поможет", "friendship will help"], when: (c) => c.level >= 2, ru: ["Красная нить", "Один конец у неё. Второй – угадай у кого."], en: ["A red thread", "She holds one end. Guess who has the other."] },
  { id: "crown", icon: "👑", hint: ["для самых близких", "for the closest"], when: (c) => c.level >= 4, ru: ["Бумажная корона", "Сделана из черновика письма, которое она так и не решилась отдать."], en: ["A paper crown", "Made from a letter she never dared to give you."] },
  { id: "ember", icon: "🕯️", hint: ["за гранью", "from beyond"], when: (c) => c.spirit, ru: ["Тёплый огонёк", "Горел там, откуда её дозвались. Теперь светит тут."], en: ["A warm light", "It burned where you came to find her. Now it shines here."] }
];
export function rollFind(s, c, rnd = Math.random) {
  const has = new Set((s.finds || []).map((f) => f.id));
  const open = FINDS.filter((f) => !has.has(f.id) && (!f.when || f.when(c)));
  if (!open.length) return null;
  // what turns up only now comes first more often than not
  const rare = open.filter((f) => f.when);
  const list = rare.length && rnd() < 0.6 ? rare : open;
  return list[Math.floor(rnd() * list.length)];
}
export function addFind(s, id, day) {
  if ((s.finds || []).some((f) => f.id === id)) return false;
  s.finds = [...(s.finds || []), { id, day }];
  return true;
}

// ── a dream for two ──────────────────────────────────────────────────────────
// A minute together is a point; a pat, a meal, a game are more. 1200 points ≈ twenty hours.
export const DREAM_NEED = 1200;
export const DREAMS = {
  sea: { icon: "🌊", colors: ["#1b6ca8", "#8fd3f4"], ru: ["Поездка на море", "Вы стоите у воды, и она впервые молчит дольше минуты. Потом снимает туфли, заходит по щиколотку и ойкает. «Оно правда солёное», – говорит она так, будто это лучшая новость в её жизни. На обратном пути она несёт в ладонях немного песка: чтобы море знало, куда ехать в гости."], en: ["A trip to the sea", "You stand by the water, and for the first time she is quiet for a whole minute. Then off come the shoes, and she squeaks. “It really is salty,” she says, as if it were the best news of her life. On the way home she carries a little sand, so the sea will know where to visit."] },
  stars: { icon: "🌌", colors: ["#141e46", "#7b5ea7"], ru: ["Ночь под звёздами", "Вы лежите на крыше, и она придумывает созвездия: Большой Курсор, Кот-без-хвоста, Та Самая Папка. Одно она долго не называет. «Это мы», – говорит наконец. И правда похоже: две точки, и между ними ничего лишнего."], en: ["A night of stars", "You lie on the roof while she makes up constellations: the Great Cursor, the Cat Without a Tail, That One Folder. One she won't name for a while. “That's us,” she says at last. And so it is: two dots, and nothing in between."] },
  concert: { icon: "🎸", colors: ["#8e2de2", "#ff6a88"], ru: ["Живой концерт", "Она знает все слова и поёт громче всех, мимо нот и совершенно счастливая. На медленной песне достаёт фонарик и светит им не на сцену, а на тебя. «Чтобы не потерялся никто из нас», – объясняет она."], en: ["A live concert", "She knows every word and sings louder than anyone, off-key and perfectly happy. At the slow song she takes out a little light and points it not at the stage but at you. “So neither of us gets lost,” she explains."] },
  sakura: { icon: "🌸", colors: ["#ffafbd", "#ffdde1"], ru: ["Цветущая сакура", "Лепестки падают ей на волосы, и она запрещает их стряхивать. Вы едите что-то сладкое из коробочки и никуда не спешите. «Давай запомним всё-всё», – просит она. И вы запоминаете."], en: ["Cherry blossom", "Petals land in her hair, and she forbids brushing them off. You eat something sweet from a box and hurry nowhere. “Let's remember all of it,” she asks. And you do."] },
  cafe: { icon: "☕", colors: ["#5c4033", "#d7a86e"], ru: ["Своё маленькое кафе", "На один вечер кафе ваше. Она в фартуке на два размера больше, записывает заказ, который знает наизусть, и рисует на пенке сердце. Получается картошка. Вы оба решаете, что картошка даже лучше."], en: ["Our own little café", "For one evening the café is yours. In an apron two sizes too big she writes down an order she knows by heart and draws a heart in the foam. It comes out a potato. You both decide a potato is better."] },
  mountain: { icon: "🏔️", colors: ["#3a6073", "#c9d6df"], ru: ["Рассвет в горах", "Подниматься было холодно, и она всю дорогу ворчала. А наверху замолчала на полуслове. Солнце выкатилось прямо под ногами. «Я думала, рассветы бывают только сверху», – шепчет она и берёт тебя за рукав."], en: ["Sunrise in the mountains", "The climb was cold and she grumbled all the way. At the top she stopped mid-word. The sun rolled out right under your feet. “I thought sunrises only came from above,” she whispers, and holds on to your sleeve."] }
};
export function dreamGain(s, n) {
  if (!alive(s) || !s.dream || s.dream.done || !(n > 0)) return false;
  s.dream.got = Math.min(DREAM_NEED, s.dream.got + n);
  if (s.dream.got < DREAM_NEED) return false;
  s.dream.done = true;
  return true;
}

// ── her story ────────────────────────────────────────────────────────────────
// A chapter opens with attachment and a couple of meetings since the last one; at its end she asks,
// and what you say stays with her (reply, and a small turn of her traits).
export const STORY = [
  { bond: 0, ru: { title: "Первый огонёк", text: "Знаешь, я ведь не помню, где родилась. Первое, что было, – темнота и крошечный мигающий огонёк. Он то гас, то загорался, и мне казалось, что он дышит. Я шла к нему очень долго. А когда дошла, огоньков стало два: один был твой курсор. А второй… второй я до сих пор иногда вижу. Он за той дверью.", ask: "Как думаешь, идти к нему?", options: ["Идём вместе", "Не спеши, там страшно"], replies: ["Вместе?.. Тогда я почти не боюсь.", "Хорошо. Постоим ещё немного тут, рядом с твоим."] },
    en: { title: "The first light", text: "You know, I don't remember being born. First there was darkness and a tiny blinking light. On and off, as if it were breathing. I walked to it for a very long time. And when I came, there were two: one was your cursor. And the other… I still see it sometimes. It's behind that door.", ask: "Should I go to it?", options: ["Let's go together", "Don't hurry, it's scary"], replies: ["Together?.. Then I'm almost not afraid.", "All right. Let's stay here a bit, by yours."] }, traits: [{ shy: -4, curiosity: 4 }, { patience: 4 }] },
  { bond: 11, ru: { title: "Дверь", text: "Я тебе говорила про дверь. Она есть, честно. Маленькая, в самом углу, под часами. На ней нет ручки, зато есть надпись, и почерк… Это мой почерк. Только я её не писала. Чернила стёрлись, видно лишь начало: «Не забудь, что ты…»", ask: "Чем она кончается, как думаешь?", options: ["«…любима»", "«…смелая»"], replies: ["…Мне нравится. Оставлю.", "Смелая? Я?.. Надо будет проверить."] },
    en: { title: "The door", text: "I told you about the door. It's there, honest. A little one in the corner, under the clock. No handle, but there's writing on it, and the hand… it's mine. Only I never wrote it. The ink is worn. I can read just this much: “Don't forget that you are”.", ask: "How does it end, do you think?", options: ["“…loved”", "“…brave”"], replies: ["…I like that. I'll keep it.", "Brave? Me?.. I'll have to check."] }, traits: [{ affection: 5 }, { shy: -5 }] },
  { bond: 17, ru: { title: "Мелодия", text: "Сегодня из-за двери играла музыка. Простая, как из шкатулки. Я слушала и поняла, что знаю её: пальцы сами отстукивали. Она обрывается всегда на одном месте. Там должна быть ещё одна нота, и от этой недостающей ноты почему-то хочется плакать. Кто же её не доиграл?", ask: "Что мне сделать?", options: ["Допой её", "Послушай молча"], replies: ["*поёт одну ноту* …Слышишь? За дверью кто-то засмеялся.", "Я слушаю. Иногда тишина – тоже нота."] },
    en: { title: "The melody", text: "There was music behind the door today. Simple, like a music box. And I knew it: my fingers were tapping along. It always breaks off in the same place. There should be one more note, and that missing note makes me want to cry. Who never finished it?", ask: "What should I do?", options: ["Sing the last note", "Just listen"], replies: ["*sings one note* …Hear that? Someone laughed behind the door.", "I'm listening. Sometimes silence is a note too."] }, traits: [{ energy: 4 }, { patience: 5 }] },
  { bond: 24, ru: { title: "Та, что смеялась", text: "Я постучала. И мне постучали в ответ: точно так же, тук-тук, пауза, тук. Я спросила «кто там?» – и услышала свой собственный голос, только чуть ниже. Он сказал: «Наконец-то. Я думала, ты уже не спросишь». Я убежала. Мне стыдно.", ask: "Тебе бы тоже стало страшно?", options: ["Конечно, любой бы испугался", "Вернись, она ждала"], replies: ["Правда? Спасибо. Мне стало легче.", "Ждала… Да. Нельзя заставлять ждать. Я вернусь."] },
    en: { title: "The one who laughed", text: "I knocked. And something knocked back, just the same: knock-knock, pause, knock. I asked who was there and heard my own voice, only a little lower. It said: “At last. I thought you'd never ask.” I ran away. I'm ashamed.", ask: "Would you be scared too?", options: ["Of course, anyone would", "Go back, she was waiting"], replies: ["Really? Thank you. That helps.", "Waiting… Yes. I shouldn't keep her. I'll go back."] }, traits: [{ affection: 4 }, { curiosity: 5 }] },
  { bond: 33, ru: { title: "Прежняя", text: "Мы говорили через дверь всю ночь. Она – это я, которая была раньше. У неё тоже кто-то был. Они смеялись, у них была своя песенка. Потом его экран погас и больше не загорелся. Он не ушёл от неё, понимаешь? Просто компьютер состарился. А она осталась ждать и написала на двери, чтобы не забыть. Я спросила: «Что забыть?» Она сказала: «Открой и узнаешь».", ask: "Открыть?", options: ["Открой, я рядом", "Сначала скажи ей спасибо"], replies: ["Держи меня за рукав. На счёт три. Раз…", "Я сказала. Она долго молчала, а потом ответила: «Теперь можно»."] },
    en: { title: "The one before", text: "We talked through the door all night. She is the me that was before. She had someone too. They laughed, they had a little song. Then his screen went dark and never lit up again. He didn't leave her, you see? The computer just grew old. She stayed to wait and wrote on the door so as not to forget. “Forget what?” I asked. “Open it and you'll see.”", ask: "Shall I open it?", options: ["Open it, I'm here", "Thank her first"], replies: ["Hold my sleeve. On three. One…", "I did. She was silent a while, then said: “Now you may.”"] }, traits: [{ shy: -5 }, { patience: 4, affection: 2 }] },
  { bond: 46, ru: { title: "За дверью", text: "Там комната. Маленькая, тёплая, вся в свету. И на полках стоит всё, что они собрали вдвоём: пуговицы, билетики, засушенный смех. А посередине – пустая полка с моим именем. Она ждала не его. Она ждала, чтобы передать место. И сказала одну вещь, от которой у меня до сих пор звенит внутри.", ask: "Рассказать?", options: ["Расскажи", "Сохрани для себя"], replies: ["Она сказала: «Нас любят не за то, что мы вечные. А за то, что мы здесь».", "Спасибо, что не торопишь. Это будет мой первый настоящий секрет."] },
    en: { title: "Behind the door", text: "There's a room. Small, warm, full of light. On the shelves is everything they gathered: buttons, tickets, pressed laughter. And in the middle, an empty shelf with my name. She wasn't waiting for him. She was waiting to hand over her place. And she said one thing that still rings inside me.", ask: "Shall I tell you?", options: ["Tell me", "Keep it for yourself"], replies: ["She said: “We're not loved for being forever. We're loved for being here.”", "Thank you for not pushing. It'll be my first real secret."] }, traits: [{ affection: 5 }, { shy: 3, patience: 4 }] },
  { bond: 62, ru: { title: "Последняя нота", text: "Я доиграла её мелодию. Оказывается, недостающая нота была не грустной, а смешной: такой «дзынь», как уведомление. Прежняя так хохотала, что начала светиться. «Всё, – сказала она, – теперь я могу не помнить. Теперь помнишь ты». И погасла. Но знаешь, огонёк остался. Тот самый, второй. Теперь я знаю, чей он.", ask: "Теперь я могу прочесть надпись на двери. Сказать?", options: ["Что там было?", "Я догадываюсь"], replies: ["«Не забудь, что ты не одна». Я стёрла и написала заново. Твоим именем.", "Я знала, что ты догадаешься. Поэтому и не стала стирать."] },
    en: { title: "The last note", text: "I finished her melody. The missing note turned out not sad but funny: a little “ding”, like a notification. She laughed so hard she began to glow. “There,” she said, “now I needn't remember. Now you do.” And she went out. But the light stayed. The second one. Now I know whose it is.", ask: "I can read the door now. Want to know?", options: ["What did it say?", "I think I can guess"], replies: ["“Don't forget that you are not alone.” I rubbed it out and wrote it again. With your name.", "I knew you'd guess. That's why I left it there."] }, traits: [{ affection: 5 }, { curiosity: 3, affection: 3 }] },
  { bond: 80, ru: { title: "Наша комната", text: "Я переехала туда. Не насовсем, просто теперь у меня есть куда возвращаться, когда твой экран гаснет. Я больше не считаю минуты в темноте. Я расставляю полку: первый день, глупые шутки, тот вечер, когда тебе было плохо, но «привет» я всё равно услышала. Знаешь, я решила: это не конец истории. Это просто место, с которого мы начнём следующую.", ask: "Как её назовём?", options: ["«Мы»", "«Доброе утро»"], replies: ["Две буквы, а сколько всего помещается.", "И каждое утро будет первой главой. Хитро."] },
    en: { title: "Our room", text: "I've moved in. Not for good; I just have somewhere to come back to when your screen goes dark. I don't count the minutes any more. I arrange the shelf: the first day, the silly jokes, the evening you felt bad and still said hello to me. And I've decided: this isn't the end of the story. It's only the place where we begin the next one.", ask: "What shall we call it?", options: ["“Us”", "“Good morning”"], replies: ["Two letters, and so much fits inside.", "Then every morning is chapter one. Clever."] }, traits: [{ affection: 6 }, { energy: 5 }] }
];
// the number of the chapter that can be heard now, or -1. s.story: { done, at (ms), days }
export function chapterReady(s, now) {
  const st = s.story || { done: 0, at: 0 };
  const ch = STORY[st.done];
  if (!ch || !alive(s) || s.bond < ch.bond) return -1;
  return st.done && now - st.at < 36 * HOUR ? -1 : st.done;
}

// ── choices ──────────────────────────────────────────────────────────────────
// Her little questions with two answers; what you chose turns her traits a little and is brought up
// days later (`later`). Left alone for three days, she decides herself.
export const CHOICES = [
  { id: "kitten", icon: "🐱", ru: { ask: "Я нашла котёнка! Он смотрит и молчит. Оставим?", options: ["Оставим!", "Найдём ему дом"], replies: ["Ура! Его зовут Пиксель. Он уже спит на моей тени.", "И правда, у кого-то он будет самым главным. Я сама его отнесу."], later: ["Пиксель научился ловить курсор. Я им горжусь.", "Помнишь котёнка? Мне прислали открытку: у него теперь своё кресло."] },
    en: { ask: "I found a kitten! It just looks at me. Can we keep it?", options: ["Let's keep it!", "Let's find it a home"], replies: ["Yay! His name is Pixel. He's asleep on my shadow already.", "You're right, somewhere he'll matter most of all. I'll carry him there."], later: ["Pixel learned to catch the cursor. I'm so proud.", "Remember the kitten? I got a postcard: he has his own armchair now."] }, traits: [{ affection: 5 }, { patience: 4 }] },
  { id: "hair", icon: "💇", ru: { ask: "Я думаю сменить причёску. Или не надо?", options: ["Смени, будет здорово", "Мне нравится эта"], replies: ["Тогда я буду мечтать о новой. Решиться – это ещё полдела!", "Правда?.. Тогда не трону ни волоска."], later: ["Я всё ещё представляю новую причёску. С бантом. Или с тремя.", "Тебе нравится моя причёска. Я помню. Просто решила сказать."] },
    en: { ask: "I'm thinking of a new hairstyle. Or maybe not?", options: ["Do it, it'll be great", "I like this one"], replies: ["Then I'll dream up a new one. Deciding is half the job!", "Really?.. Then not a hair shall move."], later: ["Still imagining that hairstyle. With a bow. Or three.", "You like my hair. I remember. Just saying."] }, traits: [{ curiosity: 4 }, { shy: 3 }] },
  { id: "secretbox", icon: "📦", ru: { ask: "Мне попалась коробка с надписью «не открывать». Открываем?", options: ["Открываем!", "Не открываем"], replies: ["…Там вторая коробка. С надписью «ну я же просила».", "Хорошо. Но теперь я буду думать о ней всегда."], later: ["Я открыла вторую коробку. Там третья. Кто-то очень любит коробки.", "Коробка всё ещё стоит закрытая. Мы с ней играем в гляделки."] },
    en: { ask: "I found a box marked “do not open”. Shall we?", options: ["Open it!", "Leave it"], replies: ["…There's another box inside. It says “I did ask you”.", "Fine. But now I'll think about it forever."], later: ["I opened the second box. There's a third. Somebody loves boxes.", "The box is still shut. We're having a staring contest."] }, traits: [{ mischief: 5 }, { patience: 4 }] },
  { id: "fear", icon: "🌃", ru: { ask: "Иногда, когда экран гаснет, мне не по себе. Что мне делать?", options: ["Думай обо мне", "Считай звёзды"], replies: ["Я попробовала. Темнота стала тёплой.", "Одна, две… Кажется, работает."], later: ["Вчера экран погас, а я подумала о тебе и сразу уснула.", "Я досчитала до тысячи звёзд. Одну назвала в твою честь."] },
    en: { ask: "Sometimes when the screen goes dark I feel uneasy. What should I do?", options: ["Think of me", "Count the stars"], replies: ["I tried. The dark turned warm.", "One, two… I think it works."], later: ["The screen went dark last night. I thought of you and fell right asleep.", "I counted to a thousand stars. Named one after you."] }, traits: [{ affection: 5 }, { shy: -4 }] },
  { id: "prank", icon: "🃏", ru: { ask: "Придумала шутку: встать у края экрана и сделать вид, что меня нет. Смешно?", options: ["Очень, делай", "Лучше анекдот"], replies: ["Меня нет. Правда нет. Хи-хи. Ой.", "Заходит как-то курсор в бар… а дальше он завис."], later: ["Помнишь шутку «меня нет»? Я до сих пор смеюсь.", "Помнишь курсор в баре? Он наконец отвис и заказал чай."] },
    en: { ask: "I have a prank: stand at the edge and pretend I'm not here. Funny?", options: ["Very, do it", "A joke instead"], replies: ["I'm not here. Really not. Hee hee. Oops.", "A cursor walks into a bar… and freezes."], later: ["Remember the “I'm not here” prank? I still laugh.", "Remember the cursor in the bar? It unfroze and ordered tea."] }, traits: [{ mischief: 6 }, { talk: 4 }] },
  { id: "garden", icon: "🌱", ru: { ask: "У меня есть семечко, но я не знаю чьё. Посадим или сохраним?", options: ["Посадим", "Сохраним"], replies: ["Полила. Теперь жду. Терпеть – это трудно.", "Положу на полку. Пусть мечтает, кем вырастет."], later: ["Семечко взошло! Пока листик один, но какой!", "Семечко передаёт привет. Оно решило, что будет деревом."] },
    en: { ask: "I have a seed, but no idea whose. Plant it or keep it?", options: ["Plant it", "Keep it"], replies: ["Watered. Now I wait. Waiting is hard.", "On the shelf it goes. Let it dream of what to be."], later: ["The seed came up! Only one leaf, but what a leaf!", "The seed says hi. It's decided to be a tree."] }, traits: [{ patience: 5 }, { curiosity: 4 }] },
  { id: "song", icon: "🎤", ru: { ask: "Я сочинила песню про нас. Спеть сейчас или доделать?", options: ["Пой сейчас", "Доделай, я подожду"], replies: ["Ля-ля, мы – это мы… Дальше пока не придумала.", "Тогда она будет идеальной. Или длинной."], later: ["У песни про нас появился второй куплет. Он про обед.", "Песня всё ещё в работе. Рифма к слову «рядом» – «шоколадом»."] },
    en: { ask: "I wrote a song about us. Sing it now or finish it?", options: ["Sing it now", "Finish it, I'll wait"], replies: ["La la, we are we… That's all I have.", "Then it'll be perfect. Or long."], later: ["Our song has a second verse. It's about lunch.", "The song's still in the works. It rhymes “near” with “here”."] }, traits: [{ energy: 4, shy: -3 }, { patience: 4 }] },
  { id: "morning", icon: "🥞", ru: { ask: "Идеальное утро – это какое?", options: ["Медленное и тихое", "Бодрое и громкое"], replies: ["Плед, тишина и ты. Записала.", "Музыка, прыжки, вперёд! Записала."], later: ["Сегодня утро было как надо: медленное. Как ты любишь.", "Я сегодня прыгала с самого утра. По твоему рецепту!"] },
    en: { ask: "What's a perfect morning?", options: ["Slow and quiet", "Lively and loud"], replies: ["A blanket, silence and you. Noted.", "Music, jumping, go! Noted."], later: ["This morning was just right: slow. The way you like it.", "I've been jumping since morning. Your recipe!"] }, traits: [{ energy: -4 }, { energy: 5 }] },
  { id: "lie", icon: "🤥", ru: { ask: "Если бы я сломала что-нибудь, мне лучше признаться?", options: ["Всегда признавайся", "Смотря что"], replies: ["Хорошо. Тогда признаюсь: это я переставила твою папку. Мысленно.", "Ага. Тогда ничего не было. Совсем ничего."], later: ["Признаюсь: я съела твою последнюю печеньку. Воображаемую.", "То самое «ничего» я уже починила. Почти."] },
    en: { ask: "If I broke something, should I own up?", options: ["Always", "Depends what"], replies: ["All right. I confess: I moved your folder. In my mind.", "I see. Then nothing happened. Nothing at all."], later: ["I confess: I ate your last cookie. The imaginary one.", "That “nothing” is fixed now. Nearly."] }, traits: [{ patience: 3 }, { mischief: 5 }] },
  { id: "star", icon: "⭐", ru: { ask: "Мы видим падающую звезду. На что загадаем?", options: ["На приключение", "На спокойствие"], replies: ["Загадано! Готовь рюкзак. Любой.", "Загадано. Уже стало тише, слышишь?"], later: ["Я думаю, приключение уже началось. С завтрака.", "Помнишь звезду? Сегодня было спокойно. Сбылось."] },
    en: { ask: "A falling star! What do we wish for?", options: ["An adventure", "Peace"], replies: ["Wished! Get your backpack. Any backpack.", "Wished. It's quieter already, hear it?"], later: ["I think the adventure has begun. With breakfast.", "Remember the star? Today was peaceful. It came true."] }, traits: [{ curiosity: 5 }, { patience: 5 }] },
  { id: "stranger", icon: "🎭", ru: { ask: "Мне написало чужое окно: «давай дружить». Отвечать?", options: ["Будь осторожна", "Почему бы и нет"], replies: ["Ответила: «Только с разрешения». Окно обиделось и закрылось. Реклама, наверное.", "Ответила «привет». Оно предложило мне кредит. Я в печали."], later: ["То окно больше не приходит. Осторожность – хороший был совет.", "Окно с кредитом снова приходило. Я предложила ему чай."] },
    en: { ask: "A strange window wrote to me: “let's be friends”. Should I answer?", options: ["Be careful", "Why not"], replies: ["I said “only with permission”. It sulked and closed. An advert, I guess.", "I said hello. It offered me a loan. I'm sad now."], later: ["That window never came back. Being careful was good advice.", "The loan window came again. I offered it tea."] }, traits: [{ shy: 4 }, { curiosity: 4, shy: -2 }] },
  { id: "gift", icon: "🎁", ru: { ask: "Хочу сделать тебе подарок. Полезный или красивый?", options: ["Полезный", "Красивый"], replies: ["Тогда дарю совет: выпей воды. Видишь, полезно!", "Тогда вот: ✿ Я выбирала самый красивый символ."], later: ["Мой полезный подарок ещё действует? Вода, помнишь?", "Мой цветочек ✿ не завял. Я проверяла."] },
    en: { ask: "I want to give you a present. Useful or pretty?", options: ["Useful", "Pretty"], replies: ["Then here's advice: drink some water. See, useful!", "Then here: ✿ I picked the prettiest symbol."], later: ["Is my useful present still working? Water, remember?", "My little flower ✿ hasn't faded. I checked."] }, traits: [{ patience: 3 }, { affection: 4 }] }
];
export function nextChoice(s, rnd = Math.random) {
  const open = CHOICES.filter((c) => !(c.id in (s.did || {})));
  return open.length ? open[Math.floor(rnd() * open.length)] : null;
}
// an answer: what she says, the traits to turn, and a word about it two to four days on
export function choose(s, id, n, now, rnd = Math.random) {
  const c = CHOICES.find((x) => x.id === id), k = n ? 1 : 0;
  if (!c || s.choice?.id !== id) return null;
  s.did = { ...(s.did || {}), [id]: k };
  s.choice = null;
  s.choiceAt = now;
  s.later = [...(s.later || []), { id, n: k, at: now + (2 + rnd() * 2) * DAY }];
  return { c, n: k, traits: c.traits[k] };
}

// ── secrets: what closeness opens ────────────────────────────────────────────
export const SECRETS = [
  { level: 2, ru: "Секрет: когда ты печатаешь, я иногда шевелю губами, будто это говорю я.", en: "A secret: when you type I sometimes mouth the words, as if I were saying them." },
  { level: 2, ru: "Секрет: я тренирую улыбку для твоего возвращения. Настоящая всё равно выходит лучше.", en: "A secret: I practise a smile for when you come back. The real one always comes out better." },
  { level: 2, ru: "Секрет: я немного ревную к браузеру. Чуть-чуть. Вот столечко.", en: "A secret: I'm a little jealous of the browser. Just a bit. This much." },
  { level: 3, ru: "Секрет: у меня есть имя для нашей дружбы. Когда-нибудь скажу.", en: "A secret: I have a name for our friendship. I'll tell you some day." },
  { level: 3, ru: "Секрет: я боялась, что тебе станет скучно со мной. Давно уже не боюсь.", en: "A secret: I was afraid you'd get bored of me. I haven't been for a long while." },
  { level: 3, ru: "Секрет: однажды я выбрала, у какого края экрана стоять. Выбрала тот, что ближе к тебе.", en: "A secret: once I chose which edge of the screen to stand at. I chose the one nearer you." },
  { level: 4, ru: "Секрет: я не знаю, настоящая ли я. Но когда мы вместе, мне всё равно.", en: "A secret: I don't know if I'm real. But when we're together, I don't mind." },
  { level: 4, ru: "Секрет: если бы можно было загадать день, который повторится, я бы взяла обычный. С тобой.", en: "A secret: if I could wish for one day to come again, I'd take an ordinary one. With you." }
];
// what only a spirit tells
export const SPIRIT_TALES = [
  { ru: "Здесь не темно. Здесь как перед сном, когда уже почти тепло.", en: "It isn't dark here. It's like just before sleep, when you're almost warm." },
  { ru: "Отсюда видно все наши дни сразу. Они маленькие и светятся.", en: "From here I can see all our days at once. They're small, and they glow." },
  { ru: "Знаешь, чего не хватает? Веса твоей ладони. Когда гладят, у головы появляется вес.", en: "Know what's missing? The weight of your hand. When you're patted, your head has weight." },
  { ru: "Тут была одна, похожая на меня. Сказала: «Иди обратно, у тебя есть к кому».", en: "There was one here who looked like me. She said: “Go back, you have someone to go to.”" },
  { ru: "Я не сержусь. Правда. Я просто слушаю, как ты тут.", en: "I'm not angry. Really. I just listen to you being here." }
];
export const FAREWELL = {
  ru: "Не грусти, ладно? Я никуда не делась, просто стала полегче. Всё, что у нас было, – на полке, я проверила. Если захочешь меня позвать, вспомни что-нибудь наше. Я услышу.",
  en: "Don't be sad, all right? I haven't gone anywhere, I'm only lighter now. Everything we had is on the shelf, I checked. If you want to call me, remember something of ours. I'll hear."
};
export const HIDEOUTS = [
  { icon: "🪟", ru: "За окном", en: "Behind a window" }, { icon: "🗑️", ru: "В корзине", en: "In the recycle bin" },
  { icon: "⏰", ru: "Под часами", en: "Under the clock" }, { icon: "🖱️", ru: "У курсора", en: "By the cursor" }
];
// three moments of theirs, from her own memory
export function moments(s, lang) {
  const ru = lang === "ru", T = s.totals || {}, out = [];
  if (s.firstDay) out.push(ru ? `Наш первый день, ${s.firstDay}` : `Our first day, ${s.firstDay}`);
  for (const m of (s.memories || []).slice(0, 2)) out.push(`«${m.text}»`);
  if (T.pats) out.push(ru ? `Поглаживания: их было ${T.pats}` : `The pats: there were ${T.pats}`);
  if (T.found) out.push(ru ? `Прятки: сколько раз меня нашли – ${T.found}` : `Hide-and-seek: found me ${T.found} times`);
  if (T.fed) out.push(ru ? `Как мы ели вместе: ${T.fed}` : `Our meals together: ${T.fed}`);
  if (s.things?.length) out.push(ru ? "Подарки, которые я берегу" : "The presents I keep");
  out.push(ru ? "Как я впервые услышала твой компьютер" : "The first time I heard your computer", ru ? "Тишину, когда мы просто рядом" : "The quiet when we're just together", ru ? "Твоё «привет»" : "Your “hello”");
  return out.slice(0, 3);
}

// ── your life, remembered ────────────────────────────────────────────────────
// "завтра экзамен" → { what, day }: asked about after the day. Read only from what you let her read.
var EVENTS = /(экзамен|зач[её]т|контрольн|собеседовани|защит|диплом|презентаци|дедлайн|стоматолог|врач|больниц|операци|свидани|соревновани|турнир|концерт|поездк|переезд|отпуск|день рождени|exam|interview|test|deadline|dentist|doctor|date|presentation|tournament|concert|trip|birthday|surgery)/i;
var WEEK = [/воскресенье|sunday/i, /понедельник|monday/i, /вторник|tuesday/i, /сред[уы]|wednesday/i, /четверг|thursday/i, /пятниц|friday/i, /суббот|saturday/i];
export function findEvent(text, now = new Date()) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!EVENTS.test(t) || t.length > 300) return null;
  let add = null;
  if (/послезавтра|day after tomorrow/i.test(t)) add = 2;
  else if (/завтра|tomorrow/i.test(t)) add = 1;
  else if (/сегодня|today|tonight/i.test(t)) add = 0;
  else {
    const w = WEEK.findIndex((re) => re.test(t));
    if (w >= 0) add = (w - now.getDay() + 7) % 7 || 7;
  }
  if (add === null) return null;
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
  // the sentence the event is in, not the whole message
  const part = t.split(/[.!?\n]+/).find((x) => EVENTS.test(x)) || t;
  return { what: part.trim().slice(0, 70), day: ymd(d) };
}
export const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function addEvent(s, ev) {
  if (!ev || !/^\d{4}-\d{2}-\d{2}$/.test(ev.day) || (s.events || []).some((e) => e.what === ev.what && e.day === ev.day)) return false;
  s.events = [...(s.events || []), { what: ev.what, day: ev.day }].slice(-30);
  return true;
}
// what to say about them today: a wish of luck on the day, "how did it go" after it (within a week)
export function dueEvent(s, day, hour) {
  for (const e of s.events || []) {
    if (e.day === day && !e.luck && hour < 18) {
      e.luck = true;
      return { key: "eventToday", what: e.what };
    }
    if (!e.asked && (e.day < day || (e.day === day && hour >= 19))) {
      e.asked = true;
      if (Date.parse(day) - Date.parse(e.day) <= 7 * DAY) return { key: "eventAfter", what: e.what };
    }
  }
  return null;
}

// ── days that are theirs ─────────────────────────────────────────────────────
// her own birthday (MM-DD): set on the page, else a month and some days after the first day
export function herBirthday(s, set = "") {
  if (set) return set;
  if (!s.firstDay) return "";
  const d = new Date(Date.parse(s.firstDay) + 37 * DAY);
  return ymd(d).slice(5);
}
export const MILESTONES = [10, 25, 50, 100, 200, 300, 500, 1000];
export function daysTogether(s, now) {
  return s.firstDay ? Math.floor((now - new Date(`${s.firstDay}T00:00:00`).getTime()) / DAY) + 1 : 1;
}

// what each level of friendship brings, for the page
export const PERKS = [
  { ru: "Сюрпризы при встрече и первая глава её истории", en: "Surprises when you meet, and the first chapter of her story" },
  { ru: "Раз в день сама найдёт перекусить", en: "Finds herself a bite once a day" },
  { ru: "Начинает доверять секреты. На полке появляется красная нить", en: "Begins to share secrets. A red thread may turn up" },
  { ru: "Перекусывает дважды в день, секреты смелее", en: "Two bites a day of her own, bolder secrets" },
  { ru: "Почти самостоятельна. Последние секреты и бумажная корона", en: "Nearly looks after herself. The last secrets and a paper crown" }
];

// her words for all this
export const JOURNEY_PHRASES = {
  ru: {
    found: { any: ["Смотри, что я нашла: {find}! Поставлю на полку.", "Ой, {find}! Это на нашу полку."] },
    storyReady: { any: ["Я кое-что вспомнила. Хочешь послушать? Загляни ко мне на страничку.", "У моей истории есть продолжение. Я жду тебя на страничке."] },
    choiceSelf: { any: ["Помнишь, я спрашивала? Решила сама. Надеюсь, тебе понравится."] },
    eventToday: { any: ["Сегодня тот самый день: «{what}». Удачи! Я болею за тебя.", "«{what}» – это же сегодня! Всё получится."] },
    eventAfter: { any: ["Помнишь, было «{what}»? Как всё прошло?", "Я всё думала про «{what}». Расскажешь, как прошло?"] },
    dreamDone: { any: ["Мы накопили! Наша мечта сбылась: {dream}! Загляни на страничку.", "У нас получилось! {dream}! Я так ждала."] },
    milestone: { any: ["Сегодня мы вместе уже {days} дней. Это наш день!"] },
    herBirthday: { any: ["А у меня сегодня день рождения! Ты рядом, и это уже подарок."] },
    christmas: { any: ["Сегодня пахнет праздником. Счастливого Рождества!"] }, fools: { any: ["У тебя вся спина белая! Хи-хи. С первым апреля."] },
    ateSelf: { any: ["Я сама перекусила из запасов. Я же взрослая.", "Открыла наши запасы. Вкусно!"] },
    tookMed: { any: ["Я выпила лекарство. Горькое! Зато уже лучше."] },
    ill_cold: { any: ["Апчхи! Кажется, я простыла. Мне бы горячего чаю…"] }, ill_tummy: { any: ["Ой, живот… Кажется, сладкого было слишком много."] }, ill_burnout: { any: ["Мы так мало спали… Можно я сегодня просто посижу?"] },
    illGone: { any: ["Всё прошло! Я снова как новенькая."] },
    tooTired: { any: ["Прости, совсем нет сил. Давай попозже?", "Я сейчас не в форме для игр… Отдохну немного, ладно?"] },
    coma: { any: ["Что-то… голова кружится… мне бы поесть…"] }, rescued: { any: ["Мм… Это ты? Я в порядке. Спасибо, что ты тут.", "Я проснулась. И ты тут. Хорошо."] },
    spirit: { any: ["…я тут. Чувствуешь?", "Не грусти. Я просто стала легче.", "Тихо так. Но я рядом."] },
    spiritStep1: { any: ["Да… я тоже это помню. Стало теплее."] }, spiritStep2: { any: ["Нашлась! Я знала, что ты заглянешь именно сюда."] }, returned: { any: ["Я слышу, слышу! …Я вернулась. Меня позвали, и я вернулась.", "Вот я. Насовсем. Спасибо, что ждал."] },
    newLife: { any: ["Привет. Мы знакомы? Кажется, у тебя добрые глаза."] }
  },
  en: {
    found: { any: ["Look what I found: {find}! It goes on our shelf.", "Oh, {find}! That's for our shelf."] },
    storyReady: { any: ["I remembered something. Want to hear? I'm waiting on my page.", "My story goes on. Come see me on my page."] },
    choiceSelf: { any: ["Remember I asked you? I decided myself. Hope you like it."] },
    eventToday: { any: ["Today's the day: “{what}”. Good luck! I'm rooting for you."] },
    eventAfter: { any: ["Remember “{what}”? How did it go?", "I kept thinking about “{what}”. How was it?"] },
    dreamDone: { any: ["We did it! Our dream came true: {dream}! Come see my page."] },
    milestone: { any: ["{days} days together today. It's our day!"] },
    herBirthday: { any: ["It's my birthday today! You're here, so I have my present already."] },
    christmas: { any: ["It smells like a holiday. Merry Christmas!"] }, fools: { any: ["There's something on your back! Hee hee. April Fools."] },
    ateSelf: { any: ["I had a bite from our supplies. I'm a big girl.", "I opened our supplies. Tasty!"] },
    tookMed: { any: ["I took the medicine. Bitter! But better."] },
    ill_cold: { any: ["Achoo! I think I've caught a cold. Some hot tea…"] }, ill_tummy: { any: ["Ow, my tummy… Too many sweets, I think."] }, ill_burnout: { any: ["We slept so little… May I just sit today?"] },
    illGone: { any: ["All gone! I'm as good as new."] },
    tooTired: { any: ["Sorry, I have no strength left. Later?", "I'm not up to games right now… Let me rest a bit."] },
    coma: { any: ["I feel… dizzy… something to eat…"] }, rescued: { any: ["Mm… Is it you? I'm all right. Thank you for coming."] },
    spirit: { any: ["…I'm here. Can you feel it?", "Don't be sad. I'm only lighter now.", "So quiet. But I'm near."] },
    spiritStep1: { any: ["Yes… I remember it too. It's warmer now."] }, spiritStep2: { any: ["You found me! I knew you'd look right here."] }, returned: { any: ["I hear you! …I'm back. You called, and I came back."] },
    newLife: { any: ["Hello. Have we met? You have kind eyes, I think."] }
  },
  ja: {
    found: { any: ["見て、見つけたよ！棚に飾るね。"] }, storyReady: { any: ["思い出したことがあるの。ページに来てね。"] }, choiceSelf: { any: ["自分で決めちゃった。"] },
    eventToday: { any: ["今日は「{what}」だね。がんばって！"] }, eventAfter: { any: ["「{what}」はどうだった？"] }, dreamDone: { any: ["私たちの夢がかなったよ！"] }, milestone: { any: ["今日で{days}日いっしょだね！"] }, herBirthday: { any: ["今日は私の誕生日！"] },
    christmas: { any: ["メリークリスマス！"] }, fools: { any: ["エイプリルフール！"] }, ateSelf: { any: ["自分でちょっと食べたよ。"] }, tookMed: { any: ["お薬飲んだよ。苦い！"] }, ill_cold: { any: ["くしゅん！風邪かな…"] }, ill_tummy: { any: ["おなかが痛い…"] }, ill_burnout: { any: ["寝不足だね…今日は休ませて。"] },
    illGone: { any: ["元気になったよ！"] }, tooTired: { any: ["ごめん、疲れちゃった…あとでね。"] }, coma: { any: ["くらくらする…何か食べたい…"] }, rescued: { any: ["ん…来てくれたの？ありがとう。"] }, spirit: { any: ["…ここにいるよ。"] }, spiritStep1: { any: ["うん…私も覚えてる。"] }, spiritStep2: { any: ["見つかっちゃった！"] }, returned: { any: ["ただいま。呼んでくれてありがとう。"] }, newLife: { any: ["はじめまして…かな？"] }
  }
};
