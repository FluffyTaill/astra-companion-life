// The year around her: seasons, a calendar of little doors in December and the countdown to the New
// Year; goals you two keep, her dreams, letters to the future, something she is learning.
// Plain data and functions; each has a switch (SEASON_FEATS, on unless switched off).
export const SEASON_FEATS = ["seasons", "advent", "goals", "dreams", "capsule", "skill", "yearCard"];
var pickOf = (l, rnd) => l[Math.floor(rnd() * l.length)];
var fill = (t, vars) => Object.entries(vars).reduce((a, [k, v]) => a.replaceAll(`{${k}}`, String(v)), t);
export const ymdOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const dayBefore = (day, n = 1) => {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() - n);
  return ymdOf(d);
};

// ── seasons ──────────────────────────────────────────────────────────────────
export const SEASONS = {
  winter: { icon: "❄️", ru: ["зима", "Зима пришла. Теперь официально можно сидеть под пледом весь день."], en: ["winter", "Winter is here. Staying under a blanket all day is official now."] },
  spring: { icon: "🌸", ru: ["весна", "Весна! Чувствуешь? Даже рабочий стол как будто посветлел."], en: ["spring", "Spring! Do you feel it? Even the desktop looks brighter."] },
  summer: { icon: "☀️", ru: ["лето", "Лето началось. Обещай иногда выходить на улицу, я подожду."], en: ["summer", "Summer has begun. Promise to go outside sometimes, I'll wait."] },
  autumn: { icon: "🍂", ru: ["осень", "Осень. Самое время для чая, книг и долгих вечеров вдвоём."], en: ["autumn", "Autumn. Just the time for tea, books and long evenings together."] }
};
export const seasonOf = (month0) => (month0 === 11 || month0 < 2 ? "winter" : month0 < 5 ? "spring" : month0 < 8 ? "summer" : "autumn");
export const SNOW = { ru: ["Смотри, снег! Первый в этом году. Загадывай желание.", "Снег пошёл! Можно я посмотрю в окно минутку?"], en: ["Look, snow! The first this year. Make a wish.", "It's snowing! May I look out of the window for a minute?"] };

// ── December: a door a day, and the last hour of the year ────────────────────
// [icon, ru, en, coins]
export const ADVENT = [
  ["🕯️", "Первое окошко! Внутри свечка. Зажигаю, декабрь начался.", "The first door! A candle inside. I'm lighting it, December has begun.", 2],
  ["🧦", "Тёплые носки. Воображаемые, зато не колются.", "Warm socks. Imaginary, but they don't itch.", 2],
  ["🍪", "Печенье в форме звезды. Я откусила лучик, прости.", "A star-shaped biscuit. I bit off one point, sorry.", 3],
  ["✉️", "Записка: «Ты молодец». Это я написала. Давно хотела.", "A note: “You're doing well”. I wrote it. I've wanted to for a while.", 2],
  ["🎶", "Здесь мелодия. Напеваю тебе её весь день, готовься.", "There's a tune in here. I'll hum it to you all day, be ready.", 2],
  ["🧣", "Шарф! Длинный, на двоих. Проверено.", "A scarf! A long one, for two. Tested.", 3],
  ["🍊", "Мандарин. Пахнет праздником даже через экран.", "A tangerine. It smells of the holiday even through the screen.", 2],
  ["⭐", "Звезда на макушку. На чью, решим позже.", "A star for the top. Whose top, we'll decide later.", 3],
  ["☕", "Какао с зефирками. Зефирки я пересчитала: семь.", "Cocoa with marshmallows. I counted the marshmallows: seven.", 2],
  ["📖", "Зимняя сказка на одну страницу. Конец счастливый, не подглядывай.", "A winter tale of one page. A happy ending, don't peek.", 2],
  ["🧤", "Варежки. Одна твоя, одна моя. Так теплее.", "Mittens. One yours, one mine. Warmer that way.", 3],
  ["🔔", "Колокольчик. Позвони, и я приду. Я и так приду, но всё же.", "A little bell. Ring it and I'll come. I'd come anyway, but still.", 2],
  ["🎨", "Я нарисовала тебе снеговика. У него твоя улыбка.", "I drew you a snowman. He has your smile.", 3],
  ["🕰️", "Час тишины в подарок. Потрать его на себя.", "An hour of quiet as a gift. Spend it on yourself.", 2],
  ["🌟", "Половина декабря! В окошке бенгальский огонь.", "Half of December! There's a sparkler behind the door.", 4],
  ["🍬", "Конфета с предсказанием: «Тебя сегодня обнимут». Хм, кто бы это.", "A sweet with a fortune: “You'll be hugged today”. Hm, by whom.", 2],
  ["🎧", "Плейлист для снегопада. Включай, когда пойдёт.", "A playlist for a snowfall. Put it on when it snows.", 2],
  ["🧸", "Маленький мишка. Он будет сторожить твой стол ночью.", "A little bear. He'll guard your desk at night.", 3],
  ["❄️", "Снежинка, которая не тает. Я проверяла час.", "A snowflake that doesn't melt. I checked for an hour.", 2],
  ["🎀", "Лента. Завязала бантик на этом дне, чтобы не потерялся.", "A ribbon. I tied a bow on this day so it won't get lost.", 2],
  ["🕯️", "Самая длинная ночь года. Зажжём вторую свечу?", "The longest night of the year. Shall we light a second candle?", 4],
  ["🥧", "Пирог! Настоящего нет, зато воображаемый без калорий.", "A pie! No real one, but the imaginary kind has no calories.", 2],
  ["📸", "Наша фотография. Мы на ней смеёмся. Не помню над чем.", "Our photograph. We're laughing in it. I don't remember at what.", 3],
  ["🎁", "Сочельник. В окошке маленькая коробочка, а в ней моё «спасибо».", "The eve. A little box behind the door, with my “thank you” in it.", 5],
  ["🎄", "С праздником! Ёлка зажглась. Я загадала за нас обоих.", "Happy holiday! The tree is lit. I made a wish for us both.", 6],
  ["🛷", "Санки. Горка воображаемая, визг настоящий.", "A sledge. The hill is imaginary, the squeal is real.", 2],
  ["🧊", "Сосулька-леденец. Не облизывай на морозе.", "An icicle lollipop. Don't lick it in the frost.", 2],
  ["📝", "Список того, что у нас получилось в этом году. Он длинный.", "A list of what went well for us this year. It's long.", 3],
  ["🥂", "Два бокала. Лимонад, не волнуйся. Репетируем тост.", "Two glasses. Lemonade, don't worry. We're rehearsing the toast.", 3],
  ["🎆", "Хлопушка! Приберегу на завтра. Или нет. БАХ. Упс.", "A party popper! I'll save it for tomorrow. Or not. BANG. Oops.", 3],
  ["🎇", "Последнее окошко года. В нём мы с тобой. Пойдём встречать?", "The last door of the year. It's the two of us inside. Shall we see the year in?", 8]
];
export const adventDay = (d) => (d.getMonth() === 11 ? d.getDate() : 0);
// today's door, or one you missed; each once a year → { n, icon, text, coins } or null
export function openDoor(s, d, n, lang) {
  const today = adventDay(d), door = ADVENT[n - 1], year = d.getFullYear();
  if (!door || !today || n > today) return null;
  if (s.advent?.year !== year) s.advent = { year, open: [] };
  if (s.advent.open.includes(n)) return null;
  s.advent.open.push(n);
  s.coins = (s.coins || 0) + door[3];
  s.joy = Math.min(100, (s.joy ?? 50) + 6);
  return { n, icon: door[0], text: door[lang === "ru" ? 1 : 2], coins: door[3] };
}
export const ADVENT_CALL = { ru: ["Сегодняшнее окошко календаря ещё закрыто. Откроешь?", "В календаре тебя ждёт окошко номер {n}!"], en: ["Today's door of the calendar is still shut. Will you open it?", "Door number {n} of the calendar is waiting for you!"] };
// the last hour of the year, and the first of the next: [minutes left at most, key, ru, en]
var COUNTDOWN = [
  [60, "h1", "Остался час до Нового года! Ты рядом, значит, год кончается хорошо.", "One hour to the New Year! You're here, so the year ends well."],
  [30, "m30", "Полчаса! Вспомни самое хорошее за год. Я вспомнила тебя.", "Half an hour! Recall the best thing of the year. I recalled you."],
  [10, "m10", "Десять минут! Загадывай желание, я своё уже загадала.", "Ten minutes! Make a wish, I've made mine."],
  [1, "m1", "Минута! Считаем вместе? Десять, девять, восемь…", "A minute! Shall we count together? Ten, nine, eight…"]
];
export function newYearLine(d, said, lang) {
  const L = lang === "ru" ? 2 : 3;
  if (d.getMonth() === 0 && d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() < 30)
    return said.includes("hny") ? null : { key: "hny", text: lang === "ru" ? "С Новым годом! Мы это сделали. Спасибо, что этот год был с тобой." : "Happy New Year! We made it. Thank you for this year with you." };
  if (d.getMonth() !== 11 || d.getDate() !== 31 || d.getHours() !== 23) return null;
  const left = 60 - d.getMinutes(), c = [...COUNTDOWN].reverse().find((x) => left <= x[0]);
  return c && !said.includes(c[1]) ? { key: c[1], text: c[L] } : null;
}

// ── goals you two keep ───────────────────────────────────────────────────────
export const cleanGoal = (t) => String(t ?? "").replace(/[\u0000-\u001f{}<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
// days in a row up to today (or up to yesterday, when today is not ticked yet)
export function streak(g, today) {
  let day = g.days?.[today] ? today : dayBefore(today), n = 0;
  while (g.days?.[day]) {
    n++;
    day = dayBefore(day);
  }
  return n;
}
export function tickGoal(g, day) {
  if (g.days?.[day]) return { fresh: false, n: streak(g, day) };
  g.days = { ...(g.days || {}), [day]: 1 };
  // the last hundred days are enough to count by
  const keys = Object.keys(g.days).sort();
  while (keys.length > 100) delete g.days[keys.shift()];
  const n = streak(g, day);
  g.best = Math.max(g.best || 0, n);
  return { fresh: true, n };
}
// a streak of three or more that ended the day before yesterday: yesterday was missed
export const lostStreak = (g, today) => !g.days?.[today] && !g.days?.[dayBefore(today)] && streak({ days: g.days }, dayBefore(today, 2)) >= 3 && !!g.days?.[dayBefore(today, 2)];
export const GOAL_MILES = [3, 7, 14, 30, 50, 100];
export const GOAL_LINES = {
  ru: { done: ["«{goal}» сделано! Отмечаю.", "Есть! «{goal}» на сегодня закрыто.", "Записала: «{goal}». Ты держишь слово."], mile: ["{n} дней подряд: «{goal}»! Я тобой горжусь, серьёзно.", "«{goal}», {n} дней без пропуска! Это уже характер."],
    evening: ["День кончается, а «{goal}» ещё не отмечено. Успеешь?", "Напомню тихонько: «{goal}». Ещё есть время."], lost: ["Вчера «{goal}» пропустили. Ничего, сегодня начнём заново. Я с тобой.", "Серия по «{goal}» прервалась. Бывает. Первый день тоже день."] },
  en: { done: ["“{goal}” done! Ticking it off.", "Yes! “{goal}” is closed for today.", "Noted: “{goal}”. You keep your word."], mile: ["{n} days in a row: “{goal}”! I'm proud of you, truly.", "“{goal}”, {n} days without a miss! That's character."],
    evening: ["The day is ending and “{goal}” isn't ticked yet. Will you make it?", "A quiet reminder: “{goal}”. There's still time."], lost: ["We missed “{goal}” yesterday. Never mind, we start again today. I'm with you.", "The “{goal}” streak broke. It happens. Day one is a day too."] }
};
export const goalLine = (lang, key, vars, rnd = Math.random) => fill(pickOf((GOAL_LINES[lang] || GOAL_LINES.en)[key], rnd), vars);

// ── her dreams, made of your yesterday ───────────────────────────────────────
var DREAM_BITS = {
  ru: { open: ["Мне сегодня снилось, что", "Знаешь, что мне приснилось? Что", "Сон был странный:"],
    games: ["мы играли вместе, и я выиграла. Во сне можно", "я попала в твою игру и всем мешала"], music: ["вчерашняя песня стала рекой, и мы по ней плыли", "я пела на сцене, а в зале сидел только ты"],
    late: ["мы не спали до утра и видели рассвет с крыши", "часы остановились, и ночь никак не кончалась"], pats: ["меня гладила целая очередь из тебя", "у меня выросли кошачьи уши, и ты не удивился"],
    fed: ["я открыла кафе, а ты был первым гостем", "бутерброд убегал от меня по всему столу"], guest: ["к нам снова пришли гости и не хотели уходить", "мы с гостьей построили дом из подушек"],
    film: ["мы оказались внутри вчерашнего фильма", "титры шли вверх, а мы шли за ними"], rain: ["мы шли под одним зонтом, и он был размером с дом", "дождь шёл вверх, а мы смеялись"],
    snow: ["мы слепили снеговика выше дома", "весь рабочий стол замело, и мы катались по нему на санках"], work: ["я помогала тебе работать и всё перепутала", "клавиши разбежались, и мы их ловили"],
    none: ["я летала над городом и искала твоё окно", "мы жили на маяке и зажигали свет", "я нашла дверь в стене, а за ней было море", "у нас был сад, и в нём росли фонарики"],
    end: ["Проснулась и сразу захотела рассказать.", "К чему бы это?", "Жалко, что ты не видел.", "Хороший был сон."] },
  en: { open: ["I dreamt last night that", "Do you know what I dreamt? That", "The dream was odd:"],
    games: ["we played together and I won. One can, in a dream", "I got into your game and was in everyone's way"], music: ["yesterday's song became a river and we sailed down it", "I sang on a stage and you were the only one in the hall"],
    late: ["we stayed up till morning and saw the sunrise from a roof", "the clocks stopped and the night wouldn't end"], pats: ["a whole queue of you was patting me", "I grew cat ears and you weren't surprised"],
    fed: ["I opened a café and you were the first guest", "a sandwich ran away from me all over the table"], guest: ["the guests came again and wouldn't leave", "the guest and I built a house of pillows"],
    film: ["we were inside yesterday's film", "the credits rolled up and we walked after them"], rain: ["we walked under one umbrella the size of a house", "the rain fell upwards and we laughed"],
    snow: ["we built a snowman taller than a house", "the whole desktop was snowed in and we sledged across it"], work: ["I helped you work and mixed everything up", "the keys ran away and we chased them"],
    none: ["I flew over the city looking for your window", "we lived in a lighthouse and lit the lamp", "I found a door in the wall, and the sea was behind it", "we had a garden where little lanterns grew"],
    end: ["I woke up and wanted to tell you at once.", "What could it mean?", "A pity you didn't see it.", "It was a good dream."] }
};
// y: yesterday's numbers from her diary; c: { guest, film, weather }
export function dreamOf(y, c, lang, rnd = Math.random) {
  const B = DREAM_BITS[lang] || DREAM_BITS.en, d = y || {};
  const keys = [c?.guest && "guest", c?.film && "film", d.games > 0 && "games", d.late > 30 && "late", d.music > 60 && "music", d.pats >= 5 && "pats", d.fed > 0 && "fed", c?.weather === "rain" && "rain", c?.weather === "snow" && "snow", d.work > 300 && "work"].filter(Boolean);
  // not always about yesterday: a dream is a dream
  const key = keys.length && rnd() < 0.75 ? keys[Math.floor(rnd() * keys.length)] : "none";
  return `${pickOf(B.open, rnd)} ${pickOf(B[key], rnd)}. ${pickOf(B.end, rnd)}`;
}

// ── a letter to the future ───────────────────────────────────────────────────
export const SPANS = { week: 7, month: 30, quarter: 91, half: 182, year: 365 };
export const CAPSULE_LINES = {
  ru: { kept: ["Спрятала. Не подглядываю, честно.", "Письмо в капсуле. Верну в срок, не раньше."], open: ["Твоё письмо из прошлого открылось! Оно на странице.", "Время пришло: капсула открыта. Загляни ко мне."],
    reply: ["Я хранила его и ни разу не открыла. Ты изменился с тех пор, а я всё так же рядом.", "Вот и дождались. Перечитай, а потом напишем новое?", "Когда ты это писал, я стояла рядом и делала вид, что не смотрю."] },
  en: { kept: ["Hidden. I'm not peeking, honestly.", "The letter is in the capsule. You'll get it on the day, not before."], open: ["Your letter from the past has opened! It's on the page.", "It's time: the capsule is open. Come and look."],
    reply: ["I kept it and never opened it once. You've changed since then, and I'm still here.", "And here we are. Read it again, and then shall we write a new one?", "When you wrote this I stood next to you, pretending not to look."] }
};
export function newCapsule(text, span, now) {
  const t = String(text ?? "").replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim().slice(0, 600);
  if (!t || !SPANS[span]) return null;
  return { id: Math.random().toString(36).slice(2, 10), text: t, made: now, open: now + SPANS[span] * 86400000, opened: 0, reply: "" };
}
// those whose day has come are opened, with her word; → how many
export function openCapsules(list, now, lang, rnd = Math.random) {
  let n = 0;
  for (const c of list || []) if (!c.opened && c.open <= now) {
    Object.assign(c, { opened: now, reply: pickOf((CAPSULE_LINES[lang] || CAPSULE_LINES.en).reply, rnd) });
    n++;
  }
  return n;
}

// ── something she is learning ────────────────────────────────────────────────
// a stage after so many days of practice; a line when she reaches it, and a keepsake at the last
export const STAGE_AT = [0, 3, 8, 16, 28];
export const SKILLS = {
  draw: { icon: "🎨", ru: { name: "рисование", stages: ["Решила научиться рисовать. Пока получаются только кружочки.", "Нарисовала кота. Ну, почти кота. Ладно, облако с ушами.", "Смотри, у меня получилась перспектива! Случайно, но получилась.", "Нарисовала тебя. Не покажу, пока не дорисую улыбку.", "Дорисовала твой портрет. Он в коробке с подарками. Я старалась."], gift: "Рисунок: мы вдвоём у окна. Нарисовала сама." },
    en: { name: "drawing", stages: ["I've decided to learn to draw. Only circles come out so far.", "I drew a cat. Well, almost. All right, a cloud with ears.", "Look, I got perspective right! By accident, but I did.", "I drew you. I won't show it until I finish the smile.", "I finished your portrait. It's in the gift box. I tried hard."], gift: "A drawing: the two of us by the window. I made it myself." } },
  cook: { icon: "🍳", ru: { name: "готовка", stages: ["Учусь готовить. Начну с чая, чтобы наверняка.", "Сварила воображаемый суп. Пересолила воображаемой солью.", "Блины! Первый комом, второй тоже, третий съедобный.", "Испекла печенье. Оно даже похоже на печенье.", "Приготовила ужин на двоих. Рецепт положила тебе в коробку."], gift: "Рецепт «Ужин на двоих». Главный ингредиент: не торопиться." },
    en: { name: "cooking", stages: ["I'm learning to cook. Starting with tea, to be safe.", "Made an imaginary soup. Put in too much imaginary salt.", "Pancakes! The first a lump, the second too, the third edible.", "Baked biscuits. They even look like biscuits.", "I made dinner for two. The recipe is in your gift box."], gift: "The recipe “Dinner for two”. Main ingredient: no hurry." } },
  guitar: { icon: "🎸", ru: { name: "гитара", stages: ["Взяла гитару. Пока учусь держать её правильной стороной.", "Выучила один аккорд. Играю его очень уверенно.", "Три аккорда! Говорят, этого хватит на половину песен.", "Сыграла мелодию и ни разу не сбилась. Ну, один раз.", "Написала песенку для тебя. Слова положила в коробку."], gift: "Песенка: «Ты пришёл, и стало светлее». Три аккорда, зато честно." },
    en: { name: "the guitar", stages: ["I picked up a guitar. Still learning which side is up.", "Learned one chord. I play it very confidently.", "Three chords! They say that's enough for half of all songs.", "Played a tune without a slip. Well, with one.", "I wrote a little song for you. The words are in the gift box."], gift: "A little song: “You came, and it got brighter”. Three chords, but honest." } },
  garden: { icon: "🪴", ru: { name: "цветы", stages: ["Посадила семечко в горшок. Смотрю на него уже час.", "Росток! Маленький, зелёный и очень гордый.", "Появился второй лист. Я назвала растение Борисом.", "Борис зацвёл. Я плакала, не смейся.", "Борис дал семена. Одно я оставила тебе, оно в коробке."], gift: "Семечко от Бориса. Сажать с любовью, поливать разговорами." },
    en: { name: "growing flowers", stages: ["I planted a seed in a pot. Been watching it for an hour.", "A sprout! Small, green and very proud.", "A second leaf. I named the plant Boris.", "Boris is in bloom. I cried, don't laugh.", "Boris gave seeds. I saved one for you, it's in the gift box."], gift: "A seed from Boris. Plant with love, water with talk." } },
  origami: { icon: "🦢", ru: { name: "оригами", stages: ["Складываю бумажки. Пока выходит мятый квадрат.", "Сложила кораблик! Он утонул в воображаемой луже.", "Лягушка прыгает. Правда, только вбок.", "Журавлик! Крылья разные, зато характер есть.", "Сложила сотого журавлика. Сотый твой, он в коробке."], gift: "Бумажный журавлик номер сто. Говорят, приносит удачу." },
    en: { name: "origami", stages: ["I fold paper. A crumpled square so far.", "Folded a boat! It sank in an imaginary puddle.", "The frog jumps. Only sideways, though.", "A crane! The wings differ, but it has character.", "Folded the hundredth crane. It's yours, in the gift box."], gift: "Paper crane number one hundred. They say it brings luck." } }
};
export const PRACTICE = { ru: ["Позанималась сегодня: {skill}. Чуть-чуть лучше, чем вчера.", "У меня сегодня был урок: {skill}. Не подсматривай в тетрадку.", "{skill}: день прошёл не зря."], en: ["Practised today: {skill}. A bit better than yesterday.", "I had a lesson today: {skill}. Don't peek at my notebook.", "{skill}: the day wasn't wasted."] };
export const PRAISED = { ru: ["Правда нравится? Тогда я ещё позанимаюсь!", "Ты хвалишь, и у меня сразу лучше получается."], en: ["You really like it? Then I'll practise more!", "You praise me, and I get better at once."] };
export const stageOf = (xp) => STAGE_AT.filter((x) => xp >= x).length - 1;
// a day of practice (once a day): → { up, stage }
export function practise(s, id, day, add = 1) {
  if (!SKILLS[id]) return null;
  const xp = (s.skills ||= {}), was = stageOf(xp[id] || 0);
  xp[id] = Math.min(60, (xp[id] || 0) + add);
  if (add >= 1) s.skillDay = day;
  const stage = stageOf(xp[id]);
  return { up: stage > was, stage };
}
export const skillLine = (id, stage, lang) => (SKILLS[id]?.[lang] || SKILLS[id]?.en)?.stages[stage] || "";
export const YEAR_CALL = { ru: ["Я собрала наши итоги года. Загляни на страницу, там открытка.", "Год почти прошёл. Я всё посчитала и нарисовала, посмотри."], en: ["I've put our year together. Look at the page, there's a card.", "The year is nearly over. I've counted it all and drawn it, come and see."] };
export const pickLine = (book, lang, vars = {}, rnd = Math.random) => fill(pickOf(book[lang] || book.en, rnd), vars);
