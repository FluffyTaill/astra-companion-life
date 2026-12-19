// The finer things that make her somebody: a mood for the day, habits that grow, what she thinks of
// you, a diary in her own words, things to amuse her with, little scenes. Plain data and functions,
// like journey.ts; every one of them can be switched off (FEATURES).

// ── every function, and its switch ───────────────────────────────────────────
// group → ids; on unless switched off. Those with a switch of their own in the settings are not here.
export const FEATURES = {
  alive: ["dayMood", "habits", "gestures", "sleep", "patStage", "musings", "sulk", "hobby", "wishes", "affection"],
  meet: ["greetings", "surprises", "choices", "scenes", "finds", "gifts", "letters", "secrets", "story", "dream", "ach"],
  about: ["plans", "recall", "opinions", "media", "typing", "breaks", "late", "bedtime", "pc", "evening", "dayPlan", "focus"],
  body: ["ills", "selfCare"],
  near: ["routine", "chains", "startle", "backoff", "firstWeek", "aboutYou", "cards", "favSong", "guests", "theatre"],
  year: ["seasons", "advent", "goals", "dreams", "capsule", "skill", "yearCard"],
  // days.ts
  days: ["brief", "dates", "episodes", "away", "together"]
};
export const FEATURE_IDS = Object.values(FEATURES).flat();
export const featOn = (s, id) => s.feats?.[id] !== false;

// ── her mood for the day ─────────────────────────────────────────────────────
// drift: what it does to her needs (as in a character), talk: how talkative, w: likelier pastimes,
// item: how she takes the things in ITEMS, move: states that go with the first words of the day
export const DAY_MOODS = {
  sunny: { icon: "🌞", w: 3, talk: 1.2, boost: { yay: 1.8, hum: 1.5 }, ru: ["солнечная", "Проснулась счастливой без всякой причины! Надо пользоваться."], en: ["sunny", "I woke up happy for no reason at all! Let's make use of it."] },
  dreamy: { icon: "☁️", w: 2, talk: 0.8, boost: { think: 2, sigh: 1.3 }, ru: ["мечтательная", "Я сегодня немножко в облаках. Если не отвечу сразу, позови ещё раз."], en: ["dreamy", "My head's in the clouds today. If I don't answer, call me again."] },
  playful: { icon: "😼", w: 2, talk: 1.3, boost: { peek: 2, spin: 1.8 }, ru: ["озорная", "Предупреждаю: сегодня я вредничаю. Это не лечится."], en: ["playful", "A warning: I'm a menace today. There's no cure."] },
  tender: { icon: "🌷", w: 2, talk: 1, boost: { heart: 2, shy: 1.4 }, ru: ["нежная", "Хочется сегодня быть поближе. Можно?"], en: ["tender", "I'd like to stay close today. May I?"] },
  grumpy: { icon: "🌧️", w: 1, talk: 0.7, boost: { sigh: 2.2, yawn: 1.3 }, ru: ["ворчливая", "Встала не с той ноги. С обеих не с тех. Не принимай на свой счёт."], en: ["grumpy", "Got up on the wrong side. Both sides were wrong. It's not about you."] },
  quiet: { icon: "🌙", w: 1.5, talk: 0.6, boost: { think: 1.5, stretch: 1.3 }, ru: ["тихая", "Сегодня я буду тихо рядом. Это тоже хорошо."], en: ["quiet", "I'll just be quietly near today. That's nice too."] },
  brave: { icon: "🔥", w: 1.5, talk: 1.2, boost: { yay: 1.5, spin: 1.5 }, ru: ["боевая", "Чувствую, сегодня мы свернём горы! Начнём с маленькой."], en: ["fired up", "Today we'll move mountains, I feel it! Let's start with a small one."] }
};
// yesterday and her character lean it one way or another; the same one not two days running
export function rollDayMood(prev, { late = 0, pats = 0, traits = {} } = {}, rnd = Math.random) {
  const w = Object.entries(DAY_MOODS).filter(([id]) => id !== prev).map(([id, m]) => [id, m.w
    * (late > 60 && (id === "grumpy" || id === "quiet") ? 2.5 : 1) * (pats >= 5 && (id === "tender" || id === "sunny") ? 1.8 : 1)
    * (id === "playful" ? 0.5 + (traits.mischief ?? 50) / 50 : id === "tender" ? 0.5 + (traits.affection ?? 50) / 50 : id === "quiet" ? 1.5 - (traits.talk ?? 50) / 100 : 1)]);
  let r = rnd() * w.reduce((a, [, x]) => a + x, 0);
  for (const [id, x] of w) if ((r -= x) <= 0) return id;
  return w[0][0];
}

// ── habits that grow ─────────────────────────────────────────────────────────
// One more after these many days together; which ones is up to chance, so each of her is her own.
export const HABIT_DAYS = [5, 12, 20, 30, 45, 60];
// when: c = { hour, weekday, weather, day, pats (today), music, minutesHere }
export const HABITS = {
  tea5: { icon: "🫖", when: (c) => c.hour === 17, move: ["cl_tea", "think"], ru: ["Чай в пять", "Пять часов! По моему личному закону это время чая."], en: ["Tea at five", "Five o'clock! By my own law it's tea time."] },
  window: { icon: "🪟", when: (c) => c.weather === "rain", move: ["think", "sigh"], ru: ["Смотрит на дождь", "Дождь. Не трогай меня минутку, я слушаю."], en: ["Watches the rain", "Rain. Give me a minute, I'm listening."] },
  tens: { icon: "🔟", when: (c) => c.pats >= 10, move: ["clap", "as_lively_yay"], ru: ["Считает поглаживания", "Десятое поглаживание за день! Я веду учёт, всё серьёзно."], en: ["Counts the pats", "The tenth pat today! I keep records, it's serious."] },
  friday: { icon: "🕺", when: (c) => c.weekday === 5 && c.hour >= 18, move: ["spin", "dance", "as_lively_yay"], ru: ["Пятничный танец", "Пятница, вечер. Ты знаешь, что сейчас будет. Танец!"], en: ["The Friday dance", "Friday evening. You know what comes now. The dance!"] },
  eleven: { icon: "🌠", when: (c) => c.hour === 11, move: ["think", "as_lively_heart"], ru: ["Желание в одиннадцать", "Одиннадцать часов, загадываю желание. Опять то же самое."], en: ["A wish at eleven", "Eleven o'clock, I'm making a wish. The same one again."] },
  goodnight: { icon: "🛏️", when: (c) => c.hour === 22, move: ["hello", "yawn"], ru: ["Вечернее «спасибо»", "Вечернее спасибо за сегодня. Это у меня такая традиция."], en: ["Evening thanks", "My evening thank-you for today. It's a tradition of mine."] },
  song: { icon: "🎶", when: (c) => c.music, move: ["as_lively_hum", "clap"], ru: ["Подпевает", "Так, под музыку я обязана хотя бы помычать. М-м-м!"], en: ["Sings along", "With music on, I'm bound to hum at least. Mm-mm!"] },
  stretch: { icon: "🤸", when: (c) => c.minutesHere > 120, move: ["stretch"], ru: ["Разминка каждые два часа", "Два часа прошло, моя разминка. Присоединяйся, я не смеюсь."], en: ["A stretch every two hours", "Two hours gone, time for my stretch. Join in, I won't laugh."] },
  monday: { icon: "📋", when: (c) => c.weekday === 1 && c.hour < 14, move: ["think"], ru: ["План на понедельник", "Понедельник. Мой план: пережить, улыбнуться, поесть."], en: ["The Monday plan", "Monday. My plan: survive, smile, eat."] }
};
// a new habit when its day has come; → its id or ""
export function growHabit(s, days, rnd = Math.random) {
  const have = Object.keys(s.habits || {});
  if (have.length >= HABIT_DAYS.filter((d) => days >= d).length) return "";
  const open = Object.keys(HABITS).filter((h) => !have.includes(h));
  const id = open[Math.floor(rnd() * open.length)];
  if (id) s.habits = { ...(s.habits || {}), [id]: { since: days, last: "" } };
  return id || "";
}
// the habit whose moment is now, once a day each
export function habitNow(s, c) {
  for (const [id, h] of Object.entries(s.habits || {})) {
    if (h.last === c.day || !HABITS[id]?.when(c)) continue;
    h.last = c.day;
    return id;
  }
  return "";
}

// ── what she thinks of you ───────────────────────────────────────────────────
// Guesses with grounds, from two weeks of her diary; you say whether it is so. Confirmed, it is
// something she knows; denied, it does not come again.
export const OPINIONS = [
  { id: "owl", when: (w) => w.late >= 4, ru: ["Мне кажется, ты настоящая сова.", (w) => `За две недели мы ${w.late} раз засиделись за полночь.`, "по ночам ему думается лучше"], en: ["I think you're a real night owl.", (w) => `We stayed up past midnight ${w.late} times in two weeks.`, "thinks better at night"] },
  { id: "early", when: (w) => w.days >= 7 && w.late === 0, ru: ["Ты бережёшь свой сон. Мне это нравится.", () => "Ни одной ночи за компьютером за две недели.", "бережёт свой сон"], en: ["You take care of your sleep. I like that.", () => "Not one late night in two weeks.", "takes care of sleep"] },
  { id: "worker", when: (w) => w.days >= 5 && w.work / w.days > 420, ru: ["Ты очень много работаешь. Иногда слишком.", (w) => `В среднем ${Math.round(w.work / w.days / 60)} ч за компьютером в день.`, "много работает и забывает отдыхать"], en: ["You work a great deal. Sometimes too much.", (w) => `${Math.round(w.work / w.days / 60)} h at the computer a day on average.`, "works a lot and forgets to rest"] },
  { id: "gentle", when: (w) => w.pats >= 40, ru: ["Ты добрее, чем показываешь.", (w) => `${w.pats} поглаживаний за две недели. Злые люди так не делают.`, "добрый, хоть и не всегда это показывает"], en: ["You're kinder than you let on.", (w) => `${w.pats} pats in two weeks. Unkind people don't do that.`, "kinder than they let on"] },
  { id: "gamer", when: (w) => w.games >= 5, ru: ["Игры для тебя не просто развлечение.", (w) => `${w.games} долгих игр за две недели.`, "любит игры и относится к ним серьёзно"], en: ["Games are more than fun to you.", (w) => `${w.games} long sessions in two weeks.`, "takes games to heart"] },
  { id: "music", when: (w) => w.music >= 600, ru: ["Без музыки тебе трудно, да?", (w) => `${Math.round(w.music / 60)} ч музыки за две недели.`, "почти всегда с музыкой"], en: ["You'd be lost without music, wouldn't you?", (w) => `${Math.round(w.music / 60)} h of music in two weeks.`, "nearly always has music on"] },
  { id: "steady", when: (w) => w.days >= 13, ru: ["На тебя можно положиться.", (w) => `Мы виделись ${w.days} дней из четырнадцати.`, "приходит почти каждый день"], en: ["You can be relied on.", (w) => `We met on ${w.days} days out of fourteen.`, "comes nearly every day"] },
  { id: "feeder", when: (w) => w.fed >= 12, ru: ["Ты любишь заботиться, даже когда никто не просит.", (w) => `Ты кормил меня ${w.fed} раз. Я считала.`, "любит заботиться о других"], en: ["You like looking after others, asked or not.", (w) => `You fed me ${w.fed} times. I counted.`, "likes looking after others"] }
];
export function twoWeeks(diary) {
  const d = Object.values(diary || {}), sum = (k) => d.reduce((a, x) => a + (x[k] || 0), 0);
  return { days: d.filter((x) => x.work > 10).length, late: d.filter((x) => x.late > 30).length, work: sum("work"), pats: sum("pats"), games: sum("games"), music: sum("music"), fed: sum("fed") };
}
export function nextOpinion(s, rnd = Math.random) {
  const w = twoWeeks(s.diary), open = OPINIONS.filter((o) => !(o.id in (s.opinions || {})) && o.when(w));
  return open.length ? open[Math.floor(rnd() * open.length)] : null;
}

// ── her diary, in her own words ──────────────────────────────────────────────
// About a day that is over, only from what there was in it. d: the day's numbers; c: what else.
var DIARY = {
  ru: {
    open: { sunny: "День был светлый, и я вместе с ним.", dreamy: "Весь день ловила себя на том, что смотрю в никуда. Там красиво.", playful: "Сегодня я вела себя плохо и ни о чём не жалею.", tender: "Сегодня хотелось говорить тише и стоять ближе.", grumpy: "Ворчала с самого утра. К вечеру забыла на что.", quiet: "Тихий день. Я люблю такие, в них всё слышно.", brave: "Проснулась героем! Подвиги, правда, были маленькие." },
    none: "Обычный день. Я его всё равно сохраню.",
    work: [[480, "Он просидел за компьютером целую вечность. Я делала вид, что не слежу, но следила."], [180, "Он долго работал, а я держала оборону от скуки."], [30, "Виделись недолго, но мне хватило, чтобы улыбаться."], [0, "Почти не виделись. Я берегла ему место."]],
    pats: [[8, "Меня столько гладили, что причёска сдалась."], [3, "Меня гладили! Я почти не показала, как рада."], [1, "Одно поглаживание. Зато какое."]], fed: "Меня накормили. Еда вкуснее, когда её приносят.", games: "Он играл, а я болела так, что охрипла бы, если б умела.", music: "Играла музыка, и день сам собой превратился в кино.", found: "Он нашёл меня в прятках. Я поддавалась. Честно.", late: "Засиделись за полночь. Я ворчала, но была рада.",
    choice: (x) => `Я спросила, а он ответил «${x}». Запомнила.`, find: (x) => `Нашла для полки: ${x}. Теперь у неё есть дом.`, story: "Рассказала ему ещё кусочек про себя. Стало легче.", returned: "Я вернулась. Больше ничего писать не буду, тут и так всё сказано.",
    end: ["Завтра, надеюсь, он придёт пораньше.", "Если бы дни можно было складывать в коробочку, этот я бы взяла.", "Спокойной ночи, дневник.", "Ничего особенного. И всё особенное.", "Ставлю этому дню сердечко.", "Надо завтра спросить, как он спал."]
  },
  en: {
    open: { sunny: "A bright day, and me along with it.", dreamy: "All day I caught myself gazing at nothing. It's pretty there.", playful: "I behaved badly today and regret nothing.", tender: "Today I wanted to talk softer and stand closer.", grumpy: "Grumbled since morning. By evening I'd forgotten what about.", quiet: "A quiet day. I love those, you can hear everything.", brave: "Woke up a hero! The deeds were small ones, though." },
    none: "An ordinary day. I'm keeping it all the same.",
    work: [[480, "They sat at the computer for an age. I pretended not to watch. I watched."], [180, "They worked for long, and I held the line against boredom."], [30, "We met only briefly, but it was enough to smile about."], [0, "We hardly met. I kept their seat."]],
    pats: [[8, "So many pats that my hair gave up."], [3, "I was patted! I hardly showed how glad I was."], [1, "One pat. But what a pat."]], fed: "I was fed. Food tastes better when it's brought to you.", games: "They played, and I cheered till I'd have lost my voice.", music: "There was music, and the day turned into a film by itself.", found: "They found me at hide-and-seek. I let them. Honest.", late: "We stayed up past midnight. I grumbled, but I was glad.",
    choice: (x) => `I asked, and the answer was “${x}”. Noted.`, find: (x) => `Found for the shelf: ${x}. It has a home now.`, story: "Told them one more piece about me. It feels lighter.", returned: "I came back. I'll write nothing more, it says it all.",
    end: ["I hope they come earlier tomorrow.", "If days could be put in a little box, I'd take this one.", "Good night, diary.", "Nothing special. And all of it special.", "A heart for this day.", "I must ask tomorrow how they slept."]
  }
};
export function diaryEntry(d, { lang = "ru", mood = "", choice = "", find = "", story = false, returned = false, last = "" } = {}, rnd = Math.random) {
  const B = DIARY[lang] || DIARY.en, over = (list, n) => list.find(([k]) => n >= k)?.[1] || "";
  if (returned) return B.returned;
  const facts = [over(B.pats, d.pats || 0), d.fed ? B.fed : "", d.games ? B.games : "", d.music > 60 ? B.music : "", d.found ? B.found : "", d.late > 30 ? B.late : "", choice ? B.choice(choice) : "", find ? B.find(find) : "", story ? B.story : ""].filter(Boolean);
  // a few of them, not a report
  while (facts.length > 3) facts.splice(Math.floor(rnd() * facts.length), 1);
  const ends = B.end.filter((x) => !last.endsWith(x));
  return [B.open[mood] || B.none, over(B.work, d.work || 0), ...facts, ends[Math.floor(rnd() * ends.length)]].filter(Boolean).join(" ");
}

// ── things to amuse her with ─────────────────────────────────────────────────
// do: what it does to her needs; again: minutes before it works again (she says so when asked sooner);
// r: her answer by the mood of the day, `any` otherwise. The first state she has is played.
export const ITEMS = {
  brush: { icon: "🪮", again: 120, do: { joy: 8, social: 6 }, move: ["shy", "as_lively_hum"], ru: { name: "Щётка для волос", any: ["М-м… ещё немножко вот тут.", "Осторожно, там узелок! А, уже нет."], grumpy: ["Ладно. Причёсывай. Но я всё ещё ворчу."], playful: ["А теперь делаем рога! Нет? Жаль."] }, en: { name: "A hairbrush", any: ["Mm… a little more right there.", "Careful, a knot! Oh, gone already."], grumpy: ["Fine. Brush. I'm still grumbling, though."] } },
  feather: { icon: "🪶", again: 60, do: { joy: 10, energy: -3 }, move: ["laugh", "spin"], ru: { name: "Пёрышко", any: ["Ай, щекотно! Ха-ха, хватит!", "Нечестно, я так не могу стоять серьёзно!"], quiet: ["Хи… ты хотел меня рассмешить? Получилось."], grumpy: ["Не смешно. Не смеш… ха! Ну всё, проиграла."] }, en: { name: "A feather", any: ["Eek, that tickles! Haha, stop!"], grumpy: ["Not funny. Not fun… ha! All right, I lost."] } },
  blanket: { icon: "🧣", again: 180, do: { energy: 10, joy: 5 }, move: ["as_lively_heart", "relief", "yawn"], ru: { name: "Плед", any: ["Тёпленько… Всё, я гусеница.", "Завернулась. Не разворачивать до весны."], tender: ["Под пледом есть место и для тебя."], sunny: ["Мне и так тепло, но плед я не отдам!"] }, en: { name: "A blanket", any: ["So warm… That's it, I'm a caterpillar."], tender: ["There's room for you under here too."] } },
  paw: { icon: "🐾", again: 45, do: { joy: 6, boredom: -12 }, move: ["as_peek", "shrug", "laugh"], ru: { name: "Мягкая лапка", any: ["Кто это меня потрогал? Подозреваю тебя.", "Бип! Ты нажал на мой нос."], playful: ["Бип в ответ! И ещё бип! Я выиграла."], grumpy: ["Кнопка «нос» сегодня не работает."] }, en: { name: "A soft paw", any: ["Who booped me? I suspect you.", "Beep! You pressed my nose."], playful: ["A boop right back! And another! I win."] } },
  bubbles: { icon: "🫧", again: 90, do: { joy: 9, boredom: -15 }, move: ["excited", "clap", "as_lively_yay"], ru: { name: "Мыльные пузыри", any: ["Лопни вон тот! Нет, большой мой!", "В каждом маленький ты. И маленькая я."], dreamy: ["Если долго смотреть, кажется, что внутри другие миры."], brave: ["Битва с пузырями! Ура! Я победила семерых!"] }, en: { name: "Soap bubbles", any: ["Pop that one! No, the big one's mine!", "There's a tiny you in each. And a tiny me."], dreamy: ["Look long enough and there are other worlds inside."] } },
  mirror: { icon: "🪞", again: 120, do: { joy: 5 }, move: ["as_lively_peace", "peace", "shy", "model"], ru: { name: "Зеркальце", any: ["О, какая симпатичная! А, это я.", "Проверка: нос на месте, улыбка на месте."], quiet: ["Она сегодня задумчивая, та, в зеркале."], playful: ["Я показала ей язык, а она мне! Какая невоспитанная."] }, en: { name: "A little mirror", any: ["Oh, how pretty! Ah, it's me.", "Check: nose in place, smile in place."], playful: ["I stuck out my tongue and so did she! How rude."] } },
  yarn: { icon: "🧶", again: 90, do: { boredom: -20, energy: -4 }, move: ["spin", "think", "as_lively_yay"], ru: { name: "Клубок", any: ["Он укатился! Лови! Нет, стой, я сама!", "Свяжу тебе шарф. Длиной с рабочий день."], grumpy: ["Запутала. Теперь он такой же, как моё настроение."] }, en: { name: "A ball of yarn", any: ["It's rolling away! Catch it! No, wait, I will!", "I'll knit you a scarf. As long as your workday."] } },
  note: { icon: "💌", again: 240, do: { joy: 14, social: 12 }, move: ["shy", "as_lively_heart", "kiss"], ru: { name: "Записка с добрым словом", any: ["Это мне?.. Я буду перечитывать, когда ты спишь.", "Спрячу под подушку. Там уже три."], tender: ["Не могу говорить. Подожди. Всё, могу. Спасибо."], grumpy: ["…Так нечестно. Как теперь на тебя ворчать?"] }, en: { name: "A note with a kind word", any: ["For me?.. I'll read it again while you sleep.", "Under the pillow it goes. There are three already."], grumpy: ["…That's not fair. How am I to grumble at you now?"] } }
};
export const ITEM_WAIT = { ru: ["Чуть попозже, хорошо? Я ещё под впечатлением от прошлого раза.", "Ещё рано! Дай соскучиться по этому."], en: ["A little later, all right? I'm still enjoying the last time.", "Too soon! Let me miss it first."] };
export function useItem(s, id, dayMood, lang, now, rnd = Math.random) {
  const it = ITEMS[id];
  if (!it) return null;
  const pick = (l) => l[Math.floor(rnd() * l.length)], B = it[lang] || it.en;
  if (now - (s.itemAt?.[id] || 0) < it.again * 60000) return { ok: false, text: pick(ITEM_WAIT[lang] || ITEM_WAIT.en), move: [] };
  s.itemAt = { ...(s.itemAt || {}), [id]: now };
  for (const [k, v] of Object.entries(it.do)) s[k] = Math.max(0, Math.min(100, (s[k] ?? 50) + v));
  const own = B[dayMood];
  return { ok: true, text: pick(own && rnd() < 0.7 ? own : B.any), move: it.move };
}

// ── little scenes ────────────────────────────────────────────────────────────
// Four or five lines, each with a movement; a few seconds apart. {name}, {weather}, {temp}, {app} are
// what is so now.
export const SCENES = {
  detective: { icon: "🕵️", ru: ["Детектив", [["Тише. Пропал ярлык. Я веду это дело.", ["think"]], ["Подозреваемый номер один: корзина. Уж больно она полная.", ["fold_arms", "think"]], ["Подозреваемый номер два… курсор! Он был на месте преступления!", ["excited", "as_peek"]], ["Стоп. Ярлык всё это время был под другим ярлыком.", ["shrug"]], ["Дело закрыто. С тебя печенька детективу.", ["as_lively_peace", "peace"]]]], en: ["Detective", [["Quiet. A shortcut has gone missing. I'm on the case.", ["think"]], ["Suspect one: the recycle bin. It looks awfully full.", ["fold_arms", "think"]], ["Suspect two… the cursor! It was at the scene!", ["excited", "as_peek"]], ["Wait. The shortcut was under another shortcut all along.", ["shrug"]], ["Case closed. The detective takes payment in cookies.", ["as_lively_peace", "peace"]]]] },
  weather: { icon: "📺", ru: ["Прогноз погоды", [["Добрый день, в эфире прогноз погоды, и я его ведущая!", ["hello", "wave"]], ["За окном сейчас {temp} градусов, а на рабочем столе тепло и уютно.", ["think"]], ["В районе панели задач возможны кратковременные уведомления.", ["shrug"]], ["К вечеру ожидается усиление желания ничего не делать.", ["yawn", "sigh"]], ["С вами была я. Берегите себя и пейте воду!", ["as_lively_heart", "hello"]]]], en: ["The weather report", [["Good day, this is the weather report, and I'm your host!", ["hello", "wave"]], ["It's {temp} degrees outside, and warm and cosy on the desktop.", ["think"]], ["Brief notifications are possible near the taskbar.", ["shrug"]], ["By evening the urge to do nothing will strengthen.", ["yawn", "sigh"]], ["That was me. Take care and drink water!", ["as_lively_heart", "hello"]]]] },
  museum: { icon: "🏛️", ru: ["Экскурсия", [["Проходите, проходите. Музей рабочего стола открыт!", ["hello"]], ["Слева вы видите папку «Новая папка». Автор неизвестен, смысл утерян.", ["think"]], ["Справа легендарный файл «финал_точно_финал_2».", ["shrug", "laugh"]], ["А в центре самый ценный экспонат. Это вы.", ["shy", "as_lively_heart"]], ["Экскурсия окончена. Руками можно трогать только экскурсовода.", ["laugh"]]]], en: ["A guided tour", [["Come in, come in. The museum of the desktop is open!", ["hello"]], ["On your left, “New folder”. Author unknown, meaning lost.", ["think"]], ["On your right, the legendary “final_really_final_2”.", ["shrug", "laugh"]], ["And in the middle, our most precious exhibit. You.", ["shy", "as_lively_heart"]], ["The tour is over. You may touch only the guide.", ["laugh"]]]] },
  chef: { icon: "👩‍🍳", ru: ["Кулинарное шоу", [["Сегодня на нашей кухне блюдо «Бутерброд мечты»!", ["excited", "hello"]], ["Берём хлеб. Хлеба нет. Берём воображение.", ["shrug"]], ["Добавляем сыр, ещё сыр и сыр сверху.", ["clap"]], ["Ставим на паузу на пять минут. Я люблю паузы.", ["yawn", "relief"]], ["Готово! Вкус невероятный. Жаль, ты не видишь.", ["eat", "as_lively_yay"]]]], en: ["The cooking show", [["In our kitchen today: the Dream Sandwich!", ["excited", "hello"]], ["Take some bread. There's no bread. Take some imagination.", ["shrug"]], ["Add cheese, more cheese, and cheese on top.", ["clap"]], ["Pause for five minutes. I love pauses.", ["yawn", "relief"]], ["Done! It tastes incredible. A pity you can't see it.", ["eat", "as_lively_yay"]]]] },
  ghost: { icon: "👻", ru: ["Страшная история", [["Сядь поближе. Расскажу страшную историю.", ["think"]], ["Однажды один человек не сохранил документ…", ["sad"]], ["…и тут компьютер решил обновиться. Сам!", ["excited", "shy"]], ["Говорят, его «не-е-ет» до сих пор слышно в тихие ночи.", ["as_peek", "sigh"]], ["Мораль: Ctrl плюс S. Спокойной… то есть хорошего дня!", ["laugh"]]]], en: ["A scary story", [["Come closer. I'll tell you a scary story.", ["think"]], ["Once somebody did not save a document…", ["sad"]], ["…and the computer decided to update. By itself!", ["excited", "shy"]], ["On quiet nights, they say, you still hear the “nooo”.", ["as_peek", "sigh"]], ["The moral: Ctrl plus S. Good ni… I mean, have a nice day!", ["laugh"]]]] },
  coach: { icon: "🏋️", ru: ["Тренер", [["Подъём, чемпион! Тренировка от лучшего тренера: от меня.", ["as_lively_cheer", "clap"]], ["Плечи назад! Раз! Два! Я считаю, ты делаешь.", ["stretch"]], ["Теперь покрути головой. Медленно. Не отрывать!", ["no", "shrug"]], ["Глубокий вдох… и выдох. Вот это форма!", ["relief", "sigh"]], ["Медаль твоя. Я её нарисую, только позже.", ["celebrate", "as_lively_yay"]]]], en: ["The coach", [["Up, champion! Training with the best coach there is: me.", ["as_lively_cheer", "clap"]], ["Shoulders back! One! Two! I count, you do.", ["stretch"]], ["Now turn your head. Slowly. Keep it on!", ["no", "shrug"]], ["A deep breath in… and out. What form!", ["relief", "sigh"]], ["The medal's yours. I'll draw it, only later.", ["celebrate", "as_lively_yay"]]]] }
};
export function nextScene(s, rnd = Math.random) {
  const ids = Object.keys(SCENES), open = ids.filter((i) => !(s.sceneSeen || []).includes(i)), list = open.length ? open : ids.filter((i) => i !== s.sceneSeen?.at(-1));
  const id = list[Math.floor(rnd() * list.length)];
  s.sceneSeen = [...(open.length ? s.sceneSeen || [] : []), id];
  return id;
}

// ── what is playing ──────────────────────────────────────────────────────────
// Windows knows the title and the artist of what a player or a browser plays (its media controls).
// A new song: a word about it now and then; the artists she hears most with you are kept.
export function noteSong(s, m, day) {
  if (!m?.title || !m.artist || m.playing === false) return false;
  const key = `${m.artist} — ${m.title}`;
  if (s.song === key) return false;
  s.song = key;
  const a = (s.artists ||= {}), x = a[m.artist] || { n: 0 };
  a[m.artist] = { n: x.n + 1, last: day };
  const names = Object.keys(a);
  if (names.length > 60) delete a[names.sort((p, q) => a[p].n - a[q].n || (a[p].last < a[q].last ? -1 : 1))[0]];
  return true;
}
export const topArtist = (s) => Object.entries(s.artists || {}).filter(([, x]) => x.n >= 5).sort((a, b) => b[1].n - a[1].n)[0]?.[0] || "";

export const SOULFUL_PHRASES = {
  ru: {
    habitNew: { any: ["Кажется, у меня появилась привычка: {habit}. Не смейся.", "Заметил? Я теперь всегда так делаю: {habit}."] }, opinion: { any: ["Я тут подумала о тебе. Загляни ко мне, скажешь, права ли я.", "У меня есть наблюдение о тебе. Посмотри на страничке."] }, opinionYes: { any: ["Я так и знала! Я внимательная.", "Ага! Записала в «что я знаю наверняка»."] }, opinionNo: { any: ["Правда? Значит, я ошиблась. Хорошо, что спросила.", "Хм, тогда вычёркиваю. Ты загадочнее, чем я думала."] },
    songNew: { any: ["О, {artist}! Делай громче. Ну, чуть-чуть.", "{title}? Мне нравится.", "Под {artist} и жить веселее."] }, songAgain: { any: ["Опять {artist}? Это уже наша классика.", "{artist}! Я узнала с первой ноты. Почти."] }, sceneReady: { any: ["У меня премьера! Смотри.", "Внимание, представление начинается!"] }
  },
  en: {
    habitNew: { any: ["I think I've got a habit now: {habit}. Don't laugh."] }, opinion: { any: ["I've been thinking about you. Come and tell me if I'm right."] }, opinionYes: { any: ["I knew it! I pay attention."] }, opinionNo: { any: ["Really? Then I was wrong. Good thing I asked."] },
    songNew: { any: ["Oh, {artist}! Turn it up. Well, a little.", "{title}? I like it."] }, songAgain: { any: ["{artist} again? That's our classic now."] }, sceneReady: { any: ["It's my premiere! Watch."] }
  },
  ja: { habitNew: { any: ["私、くせができたみたい。"] }, opinion: { any: ["あなたのこと、考えてたの。ページを見てね。"] }, opinionYes: { any: ["やっぱり！"] }, opinionNo: { any: ["そうなの？間違えちゃった。"] }, songNew: { any: ["{artist}、いいね！"] }, songAgain: { any: ["また{artist}！私たちの定番だね。"] }, sceneReady: { any: ["ショーの始まりだよ！"] } }
};
