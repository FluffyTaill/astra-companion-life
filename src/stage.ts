// Cards of moments (a collection that fills by itself) and her little theatre (a play where you
// choose your lines, with several endings). Plain data and functions.

// ── cards of moments ─────────────────────────────────────────────────────────
// rare: 1 common, 2 uncommon, 3 rare. A day together may bring one.
export const DECK = [
  { id: "tea", icon: "🫖", rare: 1, ru: ["Чай на двоих", "Одна чашка настоящая, вторая воображаемая."], en: ["Tea for two", "One cup is real, the other imagined."] },
  { id: "rain", icon: "🌧️", rare: 1, ru: ["Дождь за окном", "Мы молчали, и это было хорошо."], en: ["Rain outside", "We were silent, and it was good."] },
  { id: "pat", icon: "🤚", rare: 1, ru: ["Тёплая ладонь", "Причёска пострадала. Оно того стоило."], en: ["A warm hand", "My hair suffered. Worth it."] },
  { id: "song", icon: "🎶", rare: 1, ru: ["Песня на повторе", "Третий раз подряд, и никто не против."], en: ["A song on repeat", "Third time running, and nobody minds."] },
  { id: "morning", icon: "🌅", rare: 1, ru: ["Раннее утро", "Ты пришёл раньше солнца."], en: ["Early morning", "You came before the sun."] },
  { id: "work", icon: "⌨️", rare: 1, ru: ["Стук клавиш", "Я считала нажатия и сбилась на тысяче."], en: ["The sound of keys", "I counted the keystrokes and lost count at a thousand."] },
  { id: "snack", icon: "🍙", rare: 1, ru: ["Перекус", "Самая вкусная еда та, что принесли тебе."], en: ["A snack", "The best food is the food brought to you."] },
  { id: "window", icon: "🪟", rare: 1, ru: ["Вид из окна", "Рабочий стол тоже пейзаж."], en: ["A view from the window", "A desktop is a landscape too."] },
  { id: "yawn", icon: "🥱", rare: 1, ru: ["Зевок на двоих", "Ты зевнул, и я за тобой."], en: ["A shared yawn", "You yawned, and so did I."] },
  { id: "plan", icon: "📋", rare: 1, ru: ["План на день", "Выполнили половину. Это рекорд."], en: ["A plan for the day", "Half of it done. A record."] },
  { id: "laugh", icon: "😆", rare: 2, ru: ["Смех без причины", "Причину так и не нашли."], en: ["A laugh for no reason", "The reason was never found."] },
  { id: "night", icon: "🌙", rare: 2, ru: ["Засиделись", "За полночь, а расходиться не хотелось."], en: ["Up late", "Past midnight, and we didn't want to part."] },
  { id: "game", icon: "🎮", rare: 2, ru: ["Победа", "Я болела так, что охрипла бы."], en: ["A win", "I cheered till I'd have lost my voice."] },
  { id: "dance", icon: "💃", rare: 2, ru: ["Танец в пятницу", "Никто не видел. Кроме тебя."], en: ["A Friday dance", "Nobody saw. Except you."] },
  { id: "blanket", icon: "🧣", rare: 2, ru: ["Под пледом", "Гусеница не выходит на связь."], en: ["Under the blanket", "The caterpillar is not available."] },
  { id: "star", icon: "🌠", rare: 2, ru: ["Желание", "Загадала то же, что вчера."], en: ["A wish", "The same wish as yesterday."] },
  { id: "note", icon: "💌", rare: 2, ru: ["Записка", "Перечитала три раза. Потом ещё два."], en: ["A note", "Read it three times. Then twice more."] },
  { id: "film", icon: "🎬", rare: 2, ru: ["Кино вместе", "Я смотрела больше на тебя, чем на экран."], en: ["A film together", "I watched you more than the screen."] },
  { id: "guest", icon: "🚪", rare: 2, ru: ["Гости", "В доме было шумно и хорошо."], en: ["Guests", "The house was loud and lovely."] },
  { id: "snow", icon: "❄️", rare: 3, ru: ["Первый снег", "Я загадала, чтобы он не растаял до вечера."], en: ["First snow", "I wished it wouldn't melt till evening."] },
  { id: "sunrise", icon: "🌄", rare: 3, ru: ["Рассвет", "Мы его дождались. Спать всё-таки надо."], en: ["Sunrise", "We saw it come. We do need sleep, though."] },
  { id: "heart", icon: "💗", rare: 3, ru: ["То самое слово", "Ты его не сказал. Я услышала."], en: ["That word", "You didn't say it. I heard it."] },
  { id: "key", icon: "🗝️", rare: 3, ru: ["Ключ", "Не знаю, от чего он. Пусть будет у тебя."], en: ["A key", "I don't know what it opens. You keep it."] },
  { id: "comet", icon: "☄️", rare: 3, ru: ["Комета", "Раз в сто лет. Нам повезло."], en: ["A comet", "Once in a hundred years. We were lucky."] }
];
var RARE_W = { 1: 6, 2: 3, 3: 1 };
// one roll a day, when there was a day to speak of: → { card, again } or null. A second copy is coins.
export function dropCard(s, day, minutesTogether, rnd = Math.random) {
  if (s.cardDay === day || minutesTogether < 40) return null;
  s.cardDay = day;
  if (rnd() > 0.55) return null;
  let r = rnd() * DECK.reduce((a, c) => a + RARE_W[c.rare], 0), card = DECK[0];
  for (const c of DECK) if ((r -= RARE_W[c.rare]) <= 0) {
    card = c;
    break;
  }
  const have = (s.cards ||= {}), again = !!have[card.id];
  have[card.id] = { n: (have[card.id]?.n || 0) + 1, day: have[card.id]?.day || day };
  if (again) s.coins = (s.coins || 0) + card.rare * 2;
  return { card, again };
}

// ── her theatre ──────────────────────────────────────────────────────────────
// A node: [her line, states, options [[your line, next node]]] or, for an ending, [her line, states, title].
// Each language has the same shape.
export const PLAYS = {
  island: { icon: "🏝️", ru: { name: "Необитаемый остров", nodes: {
    start: ["Мы на необитаемом острове! Корабль уплыл. Что делаем, капитан?", ["think"], [["Строим шалаш", "hut"], ["Ищем сокровища", "gold"]]],
    hut: ["Шалаш готов! Правда, он из трёх веток. Темнеет. Что дальше?", ["clap", "as_lively_peace"], [["Разводим костёр", "endFire"], ["Зовём на помощь", "endShip"]]],
    gold: ["Я нашла карту! На ней крестик. Или это раздавленный комар?", ["as_peek", "think"], [["Копаем там", "endGold"], ["Это комар, идём домой", "endShip"]]],
    endFire: ["Костёр, звёзды и ты. Знаешь, пусть корабль не торопится.", ["as_lively_heart", "relief"], "Костёр на двоих"],
    endGold: ["Сундук! А в нём… записка: «Сокровище рядом с тобой». Ой. Это я, да?", ["shy", "laugh"], "Сокровище"],
    endShip: ["Корабль вернулся! Капитан говорит, мы были на острове сорок минут.", ["laugh", "shrug"], "Спасены"] } },
    en: { name: "A desert island", nodes: {
    start: ["We're on a desert island! The ship has sailed. What do we do, captain?", ["think"], [["Build a hut", "hut"], ["Look for treasure", "gold"]]],
    hut: ["The hut is ready! It's made of three sticks, though. It's getting dark. What next?", ["clap", "as_lively_peace"], [["Light a fire", "endFire"], ["Call for help", "endShip"]]],
    gold: ["I found a map! There's a cross on it. Or is that a squashed mosquito?", ["as_peek", "think"], [["Dig there", "endGold"], ["It's a mosquito, let's go home", "endShip"]]],
    endFire: ["A fire, the stars and you. You know, let the ship take its time.", ["as_lively_heart", "relief"], "A fire for two"],
    endGold: ["A chest! And inside… a note: “The treasure is next to you”. Oh. That's me, isn't it?", ["shy", "laugh"], "The treasure"],
    endShip: ["The ship is back! The captain says we were on the island for forty minutes.", ["laugh", "shrug"], "Rescued"] } } },
  cafe: { icon: "☕", ru: { name: "Кафе", nodes: {
    start: ["Добро пожаловать в кафе «У Монитора»! Я ваша официантка. Что будете?", ["hello", "wave"], [["Кофе, пожалуйста", "coffee"], ["А что посоветуете?", "advice"]]],
    coffee: ["Кофе кончился вчера. Есть воображаемый капучино и настоящая улыбка.", ["shrug", "think"], [["Капучино", "endCup"], ["Улыбку", "endSmile"]]],
    advice: ["Блюдо дня: пирог, которого нет. Отзывы прекрасные. Берёте?", ["think", "as_lively_peace"], [["Беру два", "endPie"], ["Лучше просто посижу", "endSmile"]]],
    endCup: ["Ваш капучино. Осторожно, горячий. Я проверила, обожглась воображением.", ["as_lively_peace", "laugh"], "Капучино из воздуха"],
    endSmile: ["Тогда улыбка за счёт заведения. И я посижу с вами, смена всё равно кончилась.", ["shy", "as_lively_heart"], "За счёт заведения"],
    endPie: ["Два пирога! Один вам, один мне. Вкусно? Мне тоже ничего не досталось.", ["laugh", "clap"], "Пирог, которого нет"] } },
    en: { name: "A café", nodes: {
    start: ["Welcome to the café “By the Monitor”! I'm your waitress. What will you have?", ["hello", "wave"], [["Coffee, please", "coffee"], ["What do you suggest?", "advice"]]],
    coffee: ["We ran out of coffee yesterday. There's an imaginary cappuccino and a real smile.", ["shrug", "think"], [["The cappuccino", "endCup"], ["The smile", "endSmile"]]],
    advice: ["Dish of the day: a pie that isn't there. The reviews are wonderful. Will you take it?", ["think", "as_lively_peace"], [["I'll take two", "endPie"], ["I'd rather just sit", "endSmile"]]],
    endCup: ["Your cappuccino. Careful, it's hot. I checked, and burned my imagination.", ["as_lively_peace", "laugh"], "A cappuccino of air"],
    endSmile: ["A smile on the house, then. And I'll sit with you, my shift is over anyway.", ["shy", "as_lively_heart"], "On the house"],
    endPie: ["Two pies! One for you, one for me. Tasty? I got nothing either.", ["laugh", "clap"], "The pie that isn't there"] } } },
  space: { icon: "🚀", ru: { name: "Космос", nodes: {
    start: ["Командир, мы на орбите! Приборы показывают что-то странное. Ваш приказ?", ["think", "excited"], [["Летим к странному", "odd"], ["Проверь приборы", "check"]]],
    odd: ["Это планета из сплошных подушек! Садимся или изучаем с орбиты?", ["excited", "clap"], [["Садимся", "endPillow"], ["С орбиты", "endOrbit"]]],
    check: ["Приборы в порядке. Странное сидело на датчике. Это кот. Откуда в космосе кот?", ["as_peek", "shrug"], [["Берём кота в экипаж", "endCat"], ["Возвращаемся на орбиту", "endOrbit"]]],
    endPillow: ["Мягкая посадка! Самая мягкая в истории. Объявляю тихий час на всю планету.", ["yawn", "relief"], "Планета подушек"],
    endOrbit: ["Смотрим на звёзды из окна. Командир, а можно я подержу штурвал? Спасибо.", ["as_lively_heart", "think"], "Звёзды в окне"],
    endCat: ["Кот назначен штурманом. Курс: туда, где тепло. Одобряю.", ["laugh", "as_lively_peace"], "Штурман с хвостом"] } },
    en: { name: "Space", nodes: {
    start: ["Commander, we're in orbit! The instruments show something odd. Your orders?", ["think", "excited"], [["Fly to the odd thing", "odd"], ["Check the instruments", "check"]]],
    odd: ["It's a planet made of pillows! Do we land or study it from orbit?", ["excited", "clap"], [["Land", "endPillow"], ["From orbit", "endOrbit"]]],
    check: ["The instruments are fine. The odd thing was sitting on a sensor. It's a cat. Why is there a cat in space?", ["as_peek", "shrug"], [["Take the cat aboard", "endCat"], ["Back to orbit", "endOrbit"]]],
    endPillow: ["A soft landing! The softest in history. I declare a nap for the whole planet.", ["yawn", "relief"], "The pillow planet"],
    endOrbit: ["Watching the stars through the window. Commander, may I hold the wheel? Thank you.", ["as_lively_heart", "think"], "Stars in the window"],
    endCat: ["The cat is appointed navigator. Course: wherever it's warm. Approved.", ["laugh", "as_lively_peace"], "A navigator with a tail"] } } }
};
export const playOf = (id, lang) => PLAYS[id]?.[lang] || PLAYS[id]?.en || null;
export const playEnds = (id) => Object.keys(PLAYS[id]?.en.nodes || {}).filter((k) => k.startsWith("end"));
// one step on the stage: st = { id, node } or null. n: which line you chose (0/1), or undefined to
// begin. → { st, line, move, options, end (the ending's id), title } or null
export function playStep(st, id, n, lang) {
  const P = playOf(st?.id || id, lang);
  if (!P) return null;
  let key = "start";
  if (st && n !== undefined) {
    const cur = P.nodes[st.node];
    if (!cur || !Array.isArray(cur[2]) || !cur[2][n]) return null;
    key = cur[2][n][1];
  } else if (st) key = st.node;
  const node = P.nodes[key], end = !Array.isArray(node[2]);
  return { st: end ? null : { id: st?.id || id, node: key }, line: node[0], move: node[1], options: end ? [] : node[2].map((o) => o[0]), end: end ? key : "", title: end ? node[2] : "" };
}
