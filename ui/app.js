// Companion Life — the page: first steps, her mood and needs, her character, quiet hours, the diary.
const I18N = {
  ru: {
    sub: "Персонаж живёт своей жизнью: потребности, настроение, характер, привязанность, дневник",
    setup: "Первые шаги", setupDone: "Готово, скрыть",
    stepCmds: "Команды Astra — чтобы она могла сама что-то делать и говорить",
    stepPack: "Свой набор анимаций у персонажа — в нём её занятия",
    stepChar: "Выбери ей характер (ниже)",
    stepName: "Как ей тебя называть (необязательно)",
    cmdsCreate: "Создать команды", cmdsCreated: (n) => `Создано команд: ${n}. Перезапусти Astra (трей → Выход, затем открой снова).`,
    cmdsRestart: "записаны — перезапусти Astra, чтобы она их подхватила", cmdsOk: "на месте",
    packOk: (n) => `есть — занятий в нём: ${n}`, packNo: "у персонажа встроенный набор: сделай ему свой (например, в Anim Studio: «Все анимации от другого персонажа»)",
    soul: "Жизнь", soulOn: "Живёт своей жизнью", soulTalk: "Говорит сама", soulPace: "Как часто чем-то занимается",
    moods: { happy: "радостная", calm: "спокойная", bored: "скучает", lonely: "одиноко", sleepy: "сонная" },
    needs: { energy: "бодрость", boredom: "скука", social: "общительность", joy: "радость", bond: "привязанность" },
    doing: "последнее занятие", next: "следующее через", work: "ты без перерыва", ago: "назад", min: "мин", sec: "с",
    together: (d) => `вместе ${d} дн.`, quietNow: "сейчас молчит: тихие часы или микрофон занят", micNow: "микрофон занят — молчит",
    nudge: "▶ Займись чем-нибудь",
    character: "Характер", characterHint: "Меняет, что она любит делать, как быстро скучает и устаёт, как часто и какими словами говорит.",
    chars: { cheerful: "Весёлая", shy: "Застенчивая", lazy: "Ленивая", energetic: "Энергичная", tsundere: "Цундэрэ" },
    charsHint: { cheerful: "напевает, радуется, шлёт сердечки", shy: "смущается, редко зовёт, говорит тихо и мало", lazy: "зевает, дремлет, сидит в телефоне",
      energetic: "кружится, выглядывает, быстро скучает", tsundere: "вздыхает, «не то чтобы я ждала»" },
    name: "Как ей тебя звать", namePh: "например, Даня", tryIt: "▶ Услышать",
    rules: "Когда говорить и что замечать",
    quiet: "Тихие часы", quietFrom: "с", quietTo: "до", calls: "Молчит, пока микрофон занят (созвон)",
    games: "В играх болеет за тебя и спрашивает, как прошло", questions: "Задаёт тебе вопросы", play: "Мини-игры с курсором",
    playTitle: "Мини-игры", playHint: "Прятки и сердечко — на рабочем столе. Две новые игры для спокойного перерыва — на игровом поле.",
    playHide: "▶ Прятки", playCatch: "▶ Поймай сердечко",
    pointerActive: "Нажми на розовое сердечко на рабочем столе за 8 секунд.",
    pointerWin: "Сердечко поймано!", pointerMiss: "Сердечко улетело.",
    pointerCancelled: "Раунд прерван.",
    hideActive: "Ищи следы", hideVisible: "Аватар не удалось скрыть безопасно", gameEnding: "Завершаю игру…", hideWin: "Нашёл её!", hideMiss: "Она спряталась!", desktopError: "Не удалось показать следы на рабочем столе. Проверь запуск PowerShell.", pointerCancel: "Отменить игру", pointerFail: { work:"Astra сейчас выполняет задачу. Игра доступна после завершения.", desktop: "Не удалось запустить прятки на рабочем столе.", pointer: "Астра пока не передаёт положение курсора. Проверь, что аватар виден.", cancelled: "Игра отменена.", busy: "Сейчас аватар занят.", off: "Сначала включи Companion Life.", animation: "Не удалось запустить анимацию. Проверь набор аватара.", commands: "Команды анимаций не подключены. Открой «Настройка» и проверь их." },
    diary: "Дневник", diaryEmpty: "Пока пусто — первые записи появятся сегодня.",
    diaryCols: { work: "за компьютером", pats: "погладили", naps: "дремала", music: "музыка", games: "игр", chats: "задач Astra", played: "мини-игр", late: "после полуночи" },
    pastimes: "Занятия", pastimesHint: "Что она умеет в наборе персонажа «{c}». Плагин ищет состояния по похожим именам (wave/hello, texting/phone…), так что подходит любой набор. Серые — не нашлось.",
    names: { hum: "напевает", phone: "в телефоне", phone2: "телефон", think: "задумалась", peek: "выглядывает", yay: "«ура»", heart: "сердечко тебе",
      peace: "«пис»", spin: "кружится", shy: "смущается", stretch: "потягивается", yawn: "зевает", nap: "дремлет, пока тебя нет", sigh: "вздыхает",
      sad: "грустит", call: "зовёт тебя", snack: "перекус (12–14, 16–17, 20–21)" }
  },
  en: {
    sub: "Your companion lives a life of her own: needs, a mood, a character, attachment, a diary",
    setup: "First steps", setupDone: "Done, hide",
    stepCmds: "Astra commands — so she can do things and talk on her own",
    stepPack: "The character's own animation pack — her pastimes live there",
    stepChar: "Pick her character (below)",
    stepName: "What she should call you (optional)",
    cmdsCreate: "Create commands", cmdsCreated: (n) => `Commands created: ${n}. Restart Astra (tray → Exit, then open it again).`,
    cmdsRestart: "written — restart Astra so it picks them up", cmdsOk: "in place",
    packOk: (n) => `yes — pastimes in it: ${n}`, packNo: "the character plays a built-in pack: give it one of its own (e.g. in Anim Studio: “All animations from another character”)",
    soul: "Life", soulOn: "Lives a life of her own", soulTalk: "Talks on her own", soulPace: "How often she does something",
    moods: { happy: "happy", calm: "calm", bored: "bored", lonely: "lonely", sleepy: "sleepy" },
    needs: { energy: "energy", boredom: "boredom", social: "sociability", joy: "joy", bond: "attachment" },
    doing: "last pastime", next: "next in", work: "you without a break", ago: "ago", min: "min", sec: "s",
    together: (d) => `together ${d} d`, quietNow: "quiet now: quiet hours or a microphone in use", micNow: "microphone in use — quiet",
    nudge: "▶ Do something",
    character: "Character", characterHint: "Changes what she likes to do, how fast she gets bored and tired, how often and with what words she talks.",
    chars: { cheerful: "Cheerful", shy: "Shy", lazy: "Lazy", energetic: "Energetic", tsundere: "Tsundere" },
    charsHint: { cheerful: "hums, rejoices, sends hearts", shy: "goes shy, rarely calls, talks little", lazy: "yawns, naps, sits in her phone",
      energetic: "spins, peeks, gets bored fast", tsundere: "sighs, “not that I was waiting”" },
    name: "What she calls you", namePh: "e.g. Dan", tryIt: "▶ Hear",
    rules: "When to talk and what to notice",
    quiet: "Quiet hours", quietFrom: "from", quietTo: "to", calls: "Quiet while a microphone is in use (a call)",
    games: "Cheers in games and asks how it went", questions: "Asks you things", play: "Little games with the pointer",
    playTitle: "Little games", playHint: "Hide and Seek and Catch the Heart are desktop games. Two more games are ready on the board.",
    playHide: "▶ Hide and Seek", playCatch: "▶ Catch the Heart",
    pointerActive: "Click the heart appearing on your desktop within 8 seconds.",
    pointerWin: "You caught the heart!", pointerMiss: "The heart flew away.",
    pointerCancelled: "Round interrupted.",
    hideActive: "Find the clues", hideVisible: "The avatar could not be hidden safely", gameEnding: "Finishing game…", hideWin: "You found her!", hideMiss: "She got away!", desktopError: "Could not show desktop clues. Check PowerShell.", pointerCancel: "Cancel game", pointerFail: { work:"Astra is working on a task. Try again when it finishes.", desktop: "Could not start desktop hide and seek.", pointer: "Astra is not reporting the cursor position. Check that the avatar is visible.", cancelled: "Game cancelled.", busy: "The avatar is busy right now.", off: "Turn on Companion Life first.", animation: "Couldn't play the animation. Check the avatar pack.", commands: "Animation commands are not connected. Check them in Setup." },
    diary: "Diary", diaryEmpty: "Empty so far — the first entries appear today.",
    diaryCols: { work: "at the computer", pats: "pats", naps: "naps", music: "music", games: "games", chats: "Astra tasks", played: "little games", late: "after midnight" },
    pastimes: "Pastimes", pastimesHint: "What she can do in the pack of “{c}”. The plugin finds states by similar names (wave/hello, texting/phone…), so any pack will do. Greyed out — not found.",
    names: { hum: "hums", phone: "on her phone", phone2: "phone", think: "lost in thought", peek: "peeks", yay: "“yay”", heart: "a heart for you",
      peace: "“peace”", spin: "spins", shy: "goes shy", stretch: "stretches", yawn: "yawns", nap: "naps while you are away", sigh: "sighs",
      sad: "gets sad", call: "calls you", snack: "a snack (12–14, 16–17, 20–21)" }
  }
};
// the rest of her life: friendship, the day, words, your programs, sharing
Object.assign(I18N.ru, {
  bond: "Отношения", bondNext: (n) => `до следующего уровня: ${n}`, bondTop: "самый близкий уровень",
  stateLine: { hunger: "голод", restless: "непоседливость", hobby: "увлечение", wish: "хочет", sulk: "обиделась — погладь её", weather: "погода" },
  skyKinds: { storm: "гроза", snow: "снег", rain: "дождь", clear: "ясно", cloud: "облачно" },
  wishes: { pat: "чтобы погладили", music: "музыку", play: "поиграть", talk: "поболтать", food: "покушать" },
  ach: "Достижения", gifts: "Шкатулка подарков", giftsEmpty: "Пока пусто — она иногда дарит стишки и рисунки на память.",
  totals: { pats: "погладили всего", found: "нашёл её в прятках", workMin: "вместе за работой" },
  chart: "Две недели", chartHint: "Столбик — время за компьютером, точка — сколько раз погладили.",
  day: "День", dayGoal: "Цель на день, часов работы", dayGoalOff: "0 — без цели", dayPlan: "План на сегодня", dayPlanPh: "например, доделать проект",
  birthday: "Твой день рождения (ММ-ДД)", dnd: "Не мешать", dndOff: "Снять", dndUntil: (t) => `тишина до ${t}`,
  pomo: "Помидор", pomoOn: "Таймер работа/отдых", pomoWork: "работа, мин", pomoRest: "отдых, мин",
  pomoNow: (ph, m) => `${ph === "work" ? "работаем" : "перерыв"} — ещё ${m} мин`,
  lang: "Язык её речи", langAuto: "как в Astra",
  more: "Что она замечает", weather: "Погода влияет на настроение", apps: "Говорит о твоих программах", voiceMood: "Голос по настроению (тише, когда сонная; бодрее, когда рада)",
  care: "Напоминает попить воды и дать отдых глазам", sky: "Небо по времени суток вокруг неё (искры утром, светлячки вечером, звёзды ночью)",
  chatTone: "Чувствует тон твоих сообщений Astra (читает историю чата только на этом ПК, никуда не отправляет)",
  applyPack: "Применить к персонажу", packPending: "изменение ждёт тихой минуты — или нажми «Применить»",
  rulesApps: "Свои правила для программ", rulesAppsHint: "Если в названии окна или программы есть это слово — она скажет твою фразу (не чаще раза в час).",
  ruleMatch: "слово, например, figma", ruleText: "что ей сказать", add: "Добавить", del: "✕",
  custom: "Свои фразы", customHint: "Выбери ситуацию и впиши фразы, по одной в строке: она будет говорить их вперемешку со своими. {name} — твоё имя.",
  save: "Сохранить", saved: "Сохранено",
  share: "Поделиться настройками", shareHint: "Характер, фразы, правила, помидор и язык — без её воспоминаний.", exportBtn: "Экспорт", importBtn: "Импорт",
  importPh: "вставь сюда JSON настроек", copied: "Скопировано"
});
Object.assign(I18N.en, {
  bond: "Relationship", bondNext: (n) => `to the next level: ${n}`, bondTop: "the closest level",
  stateLine: { hunger: "hunger", restless: "restlessness", hobby: "hobby", wish: "wants", sulk: "sulking — pat her", weather: "weather" },
  skyKinds: { storm: "storm", snow: "snow", rain: "rain", clear: "clear", cloud: "cloudy" },
  wishes: { pat: "pats", music: "music", play: "to play", talk: "to chat", food: "something to eat" },
  ach: "Achievements", gifts: "Gift box", giftsEmpty: "Empty so far — now and then she gives little poems and drawings to keep.",
  totals: { pats: "pats in all", found: "found her in hide and seek", workMin: "working together" },
  chart: "Two weeks", chartHint: "A bar — time at the computer, a dot — how many pats.",
  day: "The day", dayGoal: "A goal for the day, hours of work", dayGoalOff: "0 — no goal", dayPlan: "Today's plan", dayPlanPh: "e.g. finish the project",
  birthday: "Your birthday (MM-DD)", dnd: "Do not disturb", dndOff: "End", dndUntil: (t) => `quiet until ${t}`,
  pomo: "Tomato", pomoOn: "Work/rest timer", pomoWork: "work, min", pomoRest: "rest, min",
  pomoNow: (ph, m) => `${ph === "work" ? "working" : "break"} — ${m} min left`,
  lang: "Her language", langAuto: "as in Astra",
  more: "What she notices", weather: "The weather sways her mood", apps: "Talks about your programs", voiceMood: "Voice by mood (softer when sleepy, brighter when happy)",
  care: "Reminds you to drink water and rest your eyes", sky: "The sky of the hour around her (sparkles in the morning, fireflies in the evening, stars at night)",
  chatTone: "Feels the tone of your messages to Astra (reads the chat history on this PC only, sends nothing)",
  applyPack: "Apply to the character", packPending: "the change waits for a quiet minute — or press “Apply”",
  rulesApps: "Your rules for programs", rulesAppsHint: "When a window or program name has this word, she says your line (at most once an hour).",
  ruleMatch: "a word, e.g. figma", ruleText: "what she says", add: "Add", del: "✕",
  custom: "Your own phrases", customHint: "Pick a situation and type phrases, one per line: she mixes them with her own. {name} is your name.",
  save: "Save", saved: "Saved",
  share: "Share settings", shareHint: "Character, phrases, rules, tomato timer and language — not her memories.", exportBtn: "Export", importBtn: "Import",
  importPh: "paste the settings JSON here", copied: "Copied"
});
// her personality in detail
Object.assign(I18N.ru, {
  persona: "Её личность", personaHint: "Сначала возьми основу — из личности Astra («ИИ → Личность») или из характера выше, — потом подстрой точечно. Всё здесь влияет и на её поведение, и на её слова.",
  pull: "⤓ Взять из Astra", pullHint: "Прочитает системный промпт из «ИИ → Личность»: черты по его словам, сам текст — в её историю. Манера речи и любимое не трогаются.",
  pulled: "Взято из личности Astra", noPrompt: "В «ИИ → Личность» пока нет текста",
  herName: "Её имя", herNamePh: "например, Астра",
  traitsTitle: "Черты",
  traitNames: { talk: ["молчаливая", "разговорчивая"], energy: ["неторопливая", "энергичная"], shy: ["смелая", "застенчивая"], affection: ["сдержанная", "ласковая"],
    mischief: ["мягкая", "вредная"], curiosity: ["равнодушная", "любопытная"], patience: ["нетерпеливая", "терпеливая"] },
  dayTitle: "Её день", chrono: { normal: "обычный режим", lark: "жаворонок", owl: "сова" },
  favTime: "Любимое время", favWeather: "Любимая погода", none: "—",
  times: { morning: "утро", day: "день", evening: "вечер", night: "ночь" }, weathers: { clear: "ясно", cloud: "облачно", rain: "дождь", snow: "снег" },
  likesTitle: "Занятия: любит / не любит", likesHint: "Нажимай: обычное → 💖 любит → ✕ не любит.",
  speechTitle: "Манера речи", tics: "Словечки (через запятую)", ticsPh: "~, ня, хи-хи", ticRate: "Как часто", emoji: "Эмодзи", short: "Коротко, одной фразой",
  callsTitle: "Как зовёт тебя", callsMood: { happy: "когда рада", calm: "обычно", sad: "когда грустно или сонно" }, callsPh: "пусто — твоё имя",
  storyTitle: "Кто она", storyPh: "Её история, характер, что важно — своими словами. Этот текст уходит и в чат Astra.",
  loves: "Любит", dislikes: "Не любит",
  reactTitle: "Как сильно реагирует", react: { pat: "когда гладишь", back: "когда приходишь", game: "на игры", late: "когда сидишь поздно", music: "на музыку", work: "на работу и программы", ignore: "когда не замечаешь (обиды)" },
  reactLevels: ["нет", "обычно", "сильно"],
  card: "В чат Astra", cardHint: "Чтобы встроенный ИИ отвечал её характером: сохрани карточку и импортируй её в Astra — «ИИ → Личность → Импорт карточки персонажа». Карточка просит ИИ сверяться с её настроением сейчас (инструмент companion_mood). Изменил личность — сохрани и импортируй снова.",
  cardSave: "Сохранить карточку", cardSaved: (f) => `Сохранено: ${f}`, cardShow: "Показать файл"
});
Object.assign(I18N.en, {
  persona: "Her personality", personaHint: "Take a base first — from Astra's personality (AI → Personality) or the character above — then fine-tune. Everything here shapes both what she does and what she says.",
  pull: "⤓ Take from Astra", pullHint: "Reads the system prompt in AI → Personality: the traits from its words, the text itself becomes her story. Her speech and likes stay.",
  pulled: "Taken from Astra's personality", noPrompt: "AI → Personality has no text yet",
  herName: "Her name", herNamePh: "e.g. Astra",
  traitsTitle: "Traits",
  traitNames: { talk: ["quiet", "talkative"], energy: ["unhurried", "energetic"], shy: ["bold", "shy"], affection: ["reserved", "affectionate"],
    mischief: ["gentle", "mischievous"], curiosity: ["indifferent", "curious"], patience: ["impatient", "patient"] },
  dayTitle: "Her day", chrono: { normal: "usual hours", lark: "early bird", owl: "night owl" },
  favTime: "Favourite time", favWeather: "Favourite weather", none: "—",
  times: { morning: "morning", day: "day", evening: "evening", night: "night" }, weathers: { clear: "clear", cloud: "cloudy", rain: "rain", snow: "snow" },
  likesTitle: "Pastimes: loves / dislikes", likesHint: "Click: usual → 💖 loves → ✕ dislikes.",
  speechTitle: "Her speech", tics: "Little words (comma-separated)", ticsPh: "~, nya, hehe", ticRate: "How often", emoji: "Emoji", short: "Short, one sentence",
  callsTitle: "What she calls you", callsMood: { happy: "when happy", calm: "usually", sad: "when sad or sleepy" }, callsPh: "empty — your name",
  storyTitle: "Who she is", storyPh: "Her story, character, what matters — in your words. This text goes to Astra's chat too.",
  loves: "Loves", dislikes: "Dislikes",
  reactTitle: "How strongly she reacts", react: { pat: "to pats", back: "when you come back", game: "to games", late: "when you stay up late", music: "to music", work: "to work and programs", ignore: "when ignored (sulking)" },
  reactLevels: ["no", "usual", "strong"],
  card: "To Astra's chat", cardHint: "So that the built-in AI answers in her character: save the card and import it in Astra — AI → Personality → Import a character card. The card asks the AI to check her current mood (the companion_mood tool). Changed her personality — save and import again.",
  cardSave: "Save the card", cardSaved: (f) => `Saved: ${f}`, cardShow: "Show the file"
});
// feeding, the starter set, backups
Object.assign(I18N.ru, {
  feedTitle: "Покормить", feedHint: "Сама она ест, только когда совсем проголодается или тебя долго нет. Любимое (из «Любит» в её личности) радует сильнее, сытая откажется, сладкое на ночь её взбодрит.",
  hungerNow: (h) => `голод: ${h}`, fullNow: "сытая",
  achHidden: (n) => `ещё ${n} скрыто — откроются сами`, achNone: "Пока ни одного — они появятся здесь, когда откроются.",
  starterTitle: "Стартовый набор анимаций", starterHint: "Если в наборе персонажа мало занятий, плагин добавит бесплатные: ест, пьёт, телефон, «привет», «ура», скрещённые руки, потягивается, смущается. Только то, чего в наборе ещё нет. Свободные (CC0) уже в комплекте, а две — встроенные в Astra. Аватар один раз перезапустится.",
  starterOn: "Добавить стартовый набор", starterOff: "Убрать стартовый набор", starterBusy: "Добавляю…", starterDone: "Готово — аватар перезапускается",
  starterHas: (s) => `есть: ${s}`, starterAdd: "добавится", starterAdded: "добавлено",
  starterState: { cl_eat: "ест", cl_drink: "пьёт", cl_texting: "в телефоне", cl_phone_call: "говорит по телефону", cl_hello: "машет «привет»", cl_yay: "«ура»", cl_fold_arms: "скрестила руки (обиды)", cl_stretch: "потягивается", cl_shy: "смущается" },
  starterMore: "Где взять ещё (раздавать их нельзя — каждый скачивает сам):",
  backupTitle: "Копии и восстановление", backupHint: "Раз в день плагин сохраняет всё — настройки, личность и её память (привязанность, дневник, достижения, подарки) — в папку, которую не трогает переустановка. После переустановки Astra или плагина нажми «Восстановить».",
  backupNow: "Сделать копию сейчас", backupOpen: "Открыть папку", backupRestore: "Восстановить", backupNone: "Копий пока нет — первая появится сегодня.",
  backupConfirm: "Вернуть всё как было в этой копии? Нынешнее состояние сначала сохранится отдельной копией.", backupDone: "Восстановлено",
  restoreOffer: (d) => `Нашлась копия от ${d} — похоже, плагин переустановлен. Вернуть её настройки и память?`, restoreYes: "Восстановить", restoreNo: "Начать заново"
});
Object.assign(I18N.en, {
  feedTitle: "Feed her", feedHint: "She eats by herself only when very hungry or when you have been away long. What she loves (from “Loves” in her personality) pleases her more, she refuses when full, a sweet at night wakes her up.",
  hungerNow: (h) => `hunger: ${h}`, fullNow: "full",
  achHidden: (n) => `${n} more hidden — they reveal themselves`, achNone: "None yet — they appear here once unlocked.",
  starterTitle: "Starter animations", starterHint: "If the character's pack has few pastimes, the plugin adds free ones: eats, drinks, phone, waves hello, “yay”, folded arms, stretches, goes shy. Only what the pack does not have yet. Free (CC0) ones are included, two are built into Astra. The avatar restarts once.",
  starterOn: "Add the starter set", starterOff: "Remove the starter set", starterBusy: "Adding…", starterDone: "Done — the avatar restarts",
  starterHas: (s) => `has: ${s}`, starterAdd: "will be added", starterAdded: "added",
  starterState: { cl_eat: "eats", cl_drink: "drinks", cl_texting: "on her phone", cl_phone_call: "phone call", cl_hello: "waves hello", cl_yay: "“yay”", cl_fold_arms: "folded arms (sulking)", cl_stretch: "stretches", cl_shy: "goes shy" },
  starterMore: "Where to get more (these may not be shared — everyone downloads them):",
  backupTitle: "Backups and restore", backupHint: "Once a day the plugin saves everything — settings, personality and her memory (attachment, diary, achievements, gifts) — to a folder a reinstall does not touch. After reinstalling Astra or the plugin, press “Restore”.",
  backupNow: "Back up now", backupOpen: "Open the folder", backupRestore: "Restore", backupNone: "No backups yet — the first one appears today.",
  backupConfirm: "Bring everything back as it was in this backup? The current state is saved as a separate backup first.", backupDone: "Restored",
  restoreOffer: (d) => `Found a backup from ${d} — looks like the plugin was reinstalled. Bring back her settings and memory?`, restoreYes: "Restore", restoreNo: "Start fresh"
});
// her data changed by hand: a mark that stays
Object.assign(I18N.ru, { tampered: (d, why) => `🔧 Данные Companion Life меняли вручную (${d}, ${why}). Эта пометка остаётся навсегда: прогресс зарабатывается, а не выставляется.`,
  tamperWhy: { edited: "правка файла", "edited-running": "правка во время работы", "seal-removed": "снята подпись", "backup-edited": "правленая копия", "restored-unverified": "копия без проверки" } });
Object.assign(I18N.en, { tampered: (d, why) => `🔧 Companion Life's data was changed by hand (${d}, ${why}). This mark stays for good: progress is earned, not set.`,
  tamperWhy: { edited: "the file edited", "edited-running": "edited while running", "seal-removed": "the seal removed", "backup-edited": "an edited backup", "restored-unverified": "an unverified backup" } });
// the slower life: coins, the shop, presents, health, her memory of you, the album, the month and year
Object.assign(I18N.ru, {
  coins: (n) => `🪙 ${n}`, coinsHint: "Монетки копятся сами: 1 за 10 минут вместе, 5 за исполненное желание, ещё за выигранные игры.",
  locked: (l) => `🔒 откроется: ${l}`, cost: (c) => `${c} 🪙`, needCoins: "Не хватает монеток", needLevel: "Ещё не открыто — нужен уровень отношений повыше",
  presentsTitle: "Подарки для неё", presentsHint: "Купи ей что-нибудь на монетки — она обрадуется, станет чуточку ближе, и вещь останется у неё.",
  thingsTitle: "Её вещи", healthNow: (h) => `здоровье: ${h}`, illNow: "приболела — покорми, напои чаем, дай поспать",
  bondToday: (g) => `сегодня отношения выросли на ${g.toFixed(1)} — за день не больше 3, и чем ближе вы, тем медленнее`,
  memTitle: "Что она о тебе помнит", memHint: "Расскажи о себе в чате Astra — она запомнит важное (любимое, имена, даты, планы) и будет иногда вспоминать. Можно добавить и здесь.",
  memAdd: "Запомнить", memPh: "например: люблю клубничное мороженое", memEmpty: "Пока ничего.",
  albumTitle: "Фотоальбом", albumHint: "В особые моменты (новый уровень, достижение, подарок, письмо) плагин сохраняет снимок её окна в «Документы\\Companion Life\\album». В снимок попадает и то, что за ней на экране, поэтому по умолчанию выключено.",
  albumOn: "Снимать особые моменты", albumOpen: "Открыть альбом",
  statsTitle: "Итоги", statsMonth: "Этот месяц", statsPrev: "Прошлый месяц", statsYear: (y) => `${y} год`,
  statsCols: { days: "дней вместе", work: "за компьютером", pats: "поглаживаний", fed: "раз покормил", music: "музыки", played: "мини-игр", late: "после полуночи" },
  chatGames: "В чате Astra с ней можно поиграть в «камень-ножницы-бумага» и «угадай число», покормить её или попросить поймать сердечко. Прятки открываются игровым виджетом."
});
Object.assign(I18N.en, {
  coins: (n) => `🪙 ${n}`, coinsHint: "Coins add up by themselves: 1 per 10 minutes together, 5 for a granted wish, more for games won.",
  locked: (l) => `🔒 opens at: ${l}`, cost: (c) => `${c} 🪙`, needCoins: "Not enough coins", needLevel: "Not open yet — your friendship needs to grow",
  presentsTitle: "Presents for her", presentsHint: "Buy her something with coins — she is delighted, a little closer, and keeps it.",
  thingsTitle: "Her things", healthNow: (h) => `health: ${h}`, illNow: "a bit ill — feed her, give her tea, let her sleep",
  bondToday: (g) => `your friendship grew by ${g.toFixed(1)} today — no more than 3 a day, and slower the closer you are`,
  memTitle: "What she remembers about you", memHint: "Tell her about yourself in Astra's chat — she remembers what matters (favourites, names, dates, plans) and brings it up now and then. You can add here too.",
  memAdd: "Remember", memPh: "e.g. I love strawberry ice cream", memEmpty: "Nothing yet.",
  albumTitle: "Photo album", albumHint: "At special moments (a new level, an achievement, a present, a letter) the plugin saves a picture of her window to Documents\\Companion Life\\album. What is behind her on screen shows too, so it is off by default.",
  albumOn: "Take pictures of special moments", albumOpen: "Open the album",
  statsTitle: "Totals", statsMonth: "This month", statsPrev: "Last month", statsYear: (y) => `${y}`,
  statsCols: { days: "days together", work: "at the computer", pats: "pats", fed: "times fed", music: "music", played: "little games", late: "after midnight" },
  chatGames: "In Astra's chat you can play rock-paper-scissors and guess-the-number with her, feed her, or ask to catch the heart. Hide and Seek opens in its game widget."
});
let lang = (() => {
  try { return localStorage.getItem("cl-lang") || (navigator.language || "ru").slice(0, 2); } catch { return "ru"; }
})();
if (!I18N[lang]) lang = "en";
for (const l of ["ru", "en"]) Object.assign(I18N[l], JOURNEY_I18N[l], WINDOWS_I18N[l], SOULFUL_I18N[l], NEAR_I18N[l], SEASONS_I18N[l], DAYS_I18N[l], { tiles: { ...WINDOWS_I18N[l].tiles, ...SOULFUL_I18N[l].stiles, ...NEAR_I18N[l].ntiles, ...SEASONS_I18N[l].ytiles, ...DAYS_I18N[l].dtiles }, f: { ...SOULFUL_I18N[l].f, ...NEAR_I18N[l].nf, ...SEASONS_I18N[l].yf, ...DAYS_I18N[l].df },
  fgroups: { ...SOULFUL_I18N[l].fgroups, near: NEAR_I18N[l].nearGroup, year: SEASONS_I18N[l].yearGroup, days: DAYS_I18N[l].daysGroup } });
const T = (k) => I18N[lang][k];

let st = { soul: {}, commands: {}, pastimes: [], diary: [], characters: [] };
let banner = null;
const call = (m, p = {}) => window.astra.callBackend(m, p);
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function toast(t) {
  const el = document.getElementById("toast");
  el.textContent = t;
  el.style.display = "block";
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (el.style.display = "none"), 3200);
}
const min = (m) => (m < 60 ? `${m} ${T("min")}` : `${Math.floor(m / 60)} ч ${m % 60 ? `${m % 60} ${T("min")}` : ""}`.trim());

const capOK = keys => CLPlatform.available(st, keys);
const capReason = keys => CLPlatform.reason(st, keys, lang);
const capCopy = () => CLPlatform.words(lang);
const capDisabled = keys => capOK(keys) ? "" : ` disabled title="${esc(capReason(keys))}"`;
const capNote = keys => capOK(keys) ? "" : `<p class="muted cap-note" role="note">${esc(capReason(keys))}</p>`;
function capSwitch(keys,on,label,click) {
  if(capOK(keys)) return sw(on,label,click);
  return `<div class="opt sw" title="${esc(capReason(keys))}"><div class="switch ${on?"on":""}" role="switch" aria-checked="${!!on}" aria-disabled="true" style="opacity:.5;cursor:not-allowed"></div><span>${label}<small class="muted cap-note" style="display:block">${esc(capReason(keys))}</small></span></div>`;
}
function platformCard() {
  if(!CLPlatform.linux(st))return "";
  const c=st.platformCapabilities,labels=CLPlatform.labels(st,lang),t=capCopy();
  return `<div class="notice" style="margin-bottom:12px">${c.integrity===false?`<p class="err">${lang==="ru"?"Проверка целостности недоступна. Изменения могут быть отклонены; режим только чтения.":"Integrity verification unavailable. Changes may be rejected; read-only mode."}</p>`:""}<b>${t.unavailableSetup} · Linux${c.session&&c.session!=="unknown"?" · "+esc(c.session):""}</b><div class="muted" style="margin-top:5px">${labels.available.length?esc(t.available)+": "+esc(labels.available.join(", ")):""}</div><div class="muted" style="margin-top:5px">${labels.unavailable.length?esc(t.unavailableTitle)+": "+esc(labels.unavailable.join(", ")):""}</div>${!capOK("desktopOverlay")?`<p class="muted" style="margin:6px 0 0">${esc(t.fallback)}</p>`:""}</div>`;
}

async function refresh() {
  st = await call("getState");
  render();
}

function cmdState() {
  const c = st.commands || {};
  const all = ["anim_play", "anim_say"];
  if (all.every((t) => c[t]?.listening)) return "ok";
  if (all.every((t) => c[t]?.inFile)) return "restart";
  return "missing";
}

function setupCard() {
  const S = st.soul || {};
  const cmd = cmdState();
  const found = (st.pastimes || []).filter((p) => p.state).length;
  const step = (ok, text, extra) => `<div class="opt" style="gap:10px"><span style="font-size:18px">${ok ? "✅" : "⬜"}</span><span>${text}${extra ? ` — <span class="muted">${extra}</span>` : ""}</span></div>`;
  return `<div class="card">
    <h2>${T("setup")}</h2>
    ${platformCard()}
    <div style="display:grid;gap:8px">
      ${step(cmd === "ok", T("stepCmds"), cmd === "ok" ? T("cmdsOk") : cmd === "restart" ? T("cmdsRestart") : `<button class="btn primary"${capDisabled("engine")} onclick="createCommands()">${T("cmdsCreate")}</button>`)}
      ${step(st.ownPack && found > 3, T("stepPack"), st.ownPack ? T("packOk")(found) : T("packNo"))}
      ${step(!!S.character, T("stepChar"), T("chars")[S.character])}
      ${step(!!S.name, T("stepName"), S.name ? esc(S.name) : "")}
    </div>
    <div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn" onclick="setSoul({setup: true})">${T("setupDone")}</button></div>
  </div>`;
}


function characterCard() {
  const S = st.soul || {};
  return `<div class="card">
    <h2>${T("character")}</h2>
    <div class="muted" style="margin-bottom:10px">${T("characterHint")}</div>
    <div class="row" style="flex-wrap:wrap">${(st.characters || []).map((c) => `
      <span class="chip ${S.character === c ? "on" : ""}" title="${esc(T("charsHint")[c])}" onclick="setSoul({character: '${c}'})">${T("chars")[c]}</span>`).join("")}
      <span class="muted">${esc(T("charsHint")[S.character] || "")}</span></div>
    <div class="row" style="margin-top:12px">${T("name")}
      <input class="text" style="width:200px" value="${esc(S.name || "")}" placeholder="${esc(T("namePh"))}" onchange="setSoul({name: this.value})">
      <button class="btn" onclick="tryIt('call')">${T("tryIt")}</button></div>
  </div>`;
}

function rulesCard() {
  const S = st.soul || {}, Q = S.quiet || {};
  const sw = (k, label) => `<div class="opt"><div class="switch ${S[k] ? "on" : ""}" onclick="setSoul({${k}: ${!S[k]}})"></div>${label}</div>`;
  const hour = (k) => `<input class="text" style="width:56px" type="number" min="0" max="23" value="${Q[k] ?? 0}" onchange="setSoul({quiet: {${k}: this.value}})">`;
  return `<div class="card">
    <h2>${T("rules")}</h2>
    <div class="opts">
      <div class="opt"><div class="switch ${Q.on ? "on" : ""}" onclick="setSoul({quiet: {on: ${!Q.on}}})"></div>${T("quiet")}
        ${Q.on ? `${T("quietFrom")} ${hour("from")} ${T("quietTo")} ${hour("to")}` : ""}</div>
      ${capOK("mic")?sw("calls", T("calls")):capSwitch("mic",S.calls,T("calls"),"")}${capOK("foreground")?sw("games", T("games")):capSwitch("foreground",S.games,T("games"),"")}${sw("questions", T("questions"))}${sw("play", T("play"))}
    </div>
  </div>`;
}

let catchBusy = false;
function appearanceCard() {
  const a = st.soul?.appearance || {theme:"astra",accent:"",compact:false}, ru = lang === "ru";
  const names = ru ? {astra:"Как в Astra",gothic:"Готика",violet:"Фиолетовая ночь",light:"Светлая"} : {astra:"Follow Astra",gothic:"Gothic",violet:"Violet night",light:"Light"};
  return `<div class="card"><h2>${ru?"Оформление Companion Life":"Companion Life appearance"}</h2>
    <p class="muted">${ru?"Меняет только интерфейс плагина и его карточку. Настройки модели остаются прежними.":"Changes only the plugin interface and its card. Model settings are unchanged."}</p>
    <div class="row">${Object.entries(names).map(([id,label])=>`<button class="btn ${a.theme===id?"primary":""}" data-theme-choice="${id}" onclick="setAppearance({theme:'${id}'})">${label}</button>`).join("")}</div>
    <p>${ru?"Цвет акцента":"Accent colour"} <input type="color" id="appearanceAccent" value="${esc(a.accent || "#8b7cff")}" onchange="setAppearance({accent:this.value})">
    <button class="btn" onclick="setAppearance({accent:''})">${ru?"По умолчанию":"Default"}</button></p>
    <label class="row"><input type="checkbox" id="appearanceCompact" ${a.compact?"checked":""} onchange="setAppearance({compact:this.checked})">${ru?"Компактные плитки":"Compact tiles"}</label>
    <button class="btn" style="margin-top:12px" onclick="setAppearance({theme:'astra',accent:'',compact:false})">${ru?"Сбросить оформление":"Reset appearance"}</button></div>`;
}
async function setAppearance(patch) {
  try { const s = await call("setSoul",{patch:{appearance:patch}}); st.soul.appearance = s.appearance; render(); }
  catch { toast(T("notNow")); }
}
function playCard() {
  const { game, gameResult: r, gameProgress: progress } = st.soul?.now || {};
  const working=!!st.soul?.now?.director?.work?.active;
  const status = gameStatus(game, r, progress, working), desktop=capOK("desktopOverlay");
  const t=TableGames.copy[lang]||TableGames.copy.en;
  return `<div class="card">
    <h2>${T("playTitle")}</h2>
    <div class="muted" style="margin-bottom:10px">${desktop?T("playHint"):esc(capCopy().fallback)}</div>
    <div class="row"><button class="btn" id="hide-start" onclick="playGame('hide')"${game || catchBusy || working ? " disabled" : ""}>${desktop?T("playHide"):capCopy().hide}</button><button class="btn" id="catch-start" onclick="playGame('catch')"${game || catchBusy || working ? " disabled" : ""}>${desktop?T("playCatch"):capCopy().catch}</button><button class="btn" id="catch-cancel" onclick="cancelPointerGame()"${game && !catchBusy ? "" : " hidden"}>${T("pointerCancel")}</button></div>
    <div class="row" style="margin-top:10px">
      <button class="btn" id="pattern-start" onclick="openTableGame('pattern')" ${game||catchBusy||working?"disabled":""}>✦ ${t.pattern}</button>
      <button class="btn" id="pairs-start" onclick="openTableGame('pairs')" ${game||catchBusy||working?"disabled":""}>◆ ${t.pairs}</button>
      ${desktop?`<button class="btn" id="catch-board-start" onclick="openTableGame('catch-board')" ${game||catchBusy||working?"disabled":""}>${lang==="ru"?"♡ Сердечко на поле":"♡ Heart on board"}</button>`:""}
    </div>
    <div class="muted" id="catch-status" style="margin-top:8px" role="status">${esc(status)}</div>
  </div>`;
}

function diaryCard() {
  const D = st.diary || [];
  const cols = T("diaryCols");
  return `<div class="card">
    <h2>${T("diary")}</h2>
    ${D.length ? D.slice(0, 7).map((d) => `<div style="padding:8px 0;border-top:1px solid var(--line)">
      <b>${esc(d.day)}</b> <span class="muted">— ${esc(d.text)}</span>
      <div class="muted" style="margin-top:4px;font-size:12px">${cols.work}: ${min(d.work)} · ${cols.pats}: ${d.pats} · ${cols.naps}: ${d.naps} · ${cols.music}: ${min(d.music)}
        · ${cols.games}: ${d.games} · ${cols.chats}: ${d.chats} · ${cols.played}: ${d.played}${d.late ? ` · ${cols.late}: ${min(d.late)}` : ""}</div></div>`).join("")
      : `<div class="muted">${T("diaryEmpty")}</div>`}
  </div>`;
}

// an item of the shop: open, locked by level, or costing coins
function shopButton(it, onclick) {
  const L = st.level || {}, levels = L.levels || [];
  const locked = (L.index ?? 0) < (it.level || 0);
  const poor = !locked && (st.coins || 0) < (it.cost || 0);
  const tag = locked ? `<span class="muted">${T("locked")(esc(levels[it.level] || it.level))}</span>` : it.cost ? `<span class="muted">${T("cost")(it.cost)}</span>` : "";
  return `<button class="btn" ${locked || poor ? `style="opacity:.5" title="${locked ? T("needLevel") : T("needCoins")}"` : ""} ${locked ? "disabled" : ""} onclick="${onclick}">${it.icon} ${esc(it.name)} ${tag}</button>`;
}
function feedCard() {
  const F = st.foods || [], h = st.hunger ?? 0;
  return `<div class="card">
    <h2>${T("feedTitle")} <span class="muted">· ${h < 15 ? T("fullNow") : T("hungerNow")(h)} · ${st.ill ? `🤒 ${T("illNow")}` : T("healthNow")(st.health ?? 100)} · ${T("coins")(st.coins || 0)}</span></h2>
    <div class="muted" style="margin-bottom:10px">${T("feedHint")} ${T("coinsHint")}</div>
    <div class="row">${F.map((f) => shopButton(f, `feedHer('${f.id}')`)).join("")}</div>
    <div class="muted" style="margin-top:10px">💬 ${T("chatGames")}</div>
  </div>`;
}

function memoryCard() {
  const M = st.memories || [];
  return `<div class="card">
    <h2>${T("memTitle")}</h2>
    <div class="muted" style="margin-bottom:8px">${T("memHint")}</div>
    ${M.length ? M.slice(0, 30).map((m) => `<div class="row" style="justify-content:space-between;padding:4px 0;border-top:1px solid var(--line)">
      <span>${esc(m.text)} <span class="muted">· ${esc(m.day)}</span></span><button class="btn danger" onclick="forget(${JSON.stringify(m.text).replace(/"/g, "&quot;")})">✕</button></div>`).join("")
      : `<div class="muted">${T("memEmpty")}</div>`}
    <div class="row" style="margin-top:8px"><input id="memText" class="text" style="flex:1" placeholder="${esc(T("memPh"))}"><button class="btn" onclick="remember()">${T("memAdd")}</button></div>
  </div>`;
}

function statsCard() {
  const S = st.stats;
  if (!S) return "";
  const C = T("statsCols");
  const col = (t) => `<div style="display:grid;gap:4px">${["days", "work", "pats", "fed", "music", "played", "late"].map((k) =>
    `<div class="row" style="justify-content:space-between;gap:16px"><span class="muted">${C[k]}</span><b>${["work", "music", "late"].includes(k) ? min(Math.round(t[k] || 0)) : Math.round(t[k] || 0)}</b></div>`).join("")}</div>`;
  return `<div class="card">
    <h2>${T("statsTitle")}</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px">
      <div><div style="font-weight:700;margin-bottom:6px">${T("statsMonth")} <span class="muted">${esc(S.ym)}</span></div>${col(S.month)}</div>
      <div><div style="font-weight:700;margin-bottom:6px">${T("statsPrev")} <span class="muted">${esc(S.prevYm)}</span></div>${col(S.prev)}</div>
      <div><div style="font-weight:700;margin-bottom:6px">${T("statsYear")(S.year_)}</div>${col(S.year)}</div>
    </div>
  </div>`;
}

function albumCard() {
  const A = st.album || {};
  return `<div class="card">
    <h2>${T("albumTitle")} ${A.list?.length ? `<span class="muted">· ${A.list.length}</span>` : ""}</h2>
    <div class="muted" style="margin-bottom:8px">${CLPlatform.linux(st)?(lang==="ru"?"В особые моменты сохраняет снимок окна в локальную папку альбома, если захват доступен.":"Saves a picture of the avatar window into the local album when capture is available."):T("albumHint")}</div>
    ${!capOK("screenshots")?`<p class="muted">${esc(capCopy().captureOff)}</p>`:""}
    <div class="row">${capOK("screenshots")?`<div class="opt"><div class="switch ${A.on ? "on" : ""}" onclick="setSoul({album: ${!A.on}})"></div>${T("albumOn")}</div>`:capSwitch("screenshots",A.on,T("albumOn"),"")}
      <button class="btn"${capDisabled("desktopOpen")} onclick="call('openAlbum')">${T("albumOpen")}</button></div>
  </div>`;
}

let starterBusy = false;
function starterCard() {
  const S = st.starter || {}, names = T("starterState");
  const items = (S.items || []).map((i) => `<span class="chip ${i.has || S.on ? "on" : ""}" style="cursor:default">${esc(names[i.state] || i.state)}
    <span class="muted">· ${i.has ? esc(T("starterHas")(i.has)) : S.on ? T("starterAdded") : T("starterAdd")}</span></span>`).join("");
  return `<div class="card">
    <h2>${T("starterTitle")}</h2>
    <div class="muted" style="margin-bottom:10px">${T("starterHint")}</div>${capNote("packWrite")}
    <div class="row" style="margin-bottom:10px">${items}</div>
    <div class="row"><button class="btn ${S.on ? "" : "primary"}" ${starterBusy ? "disabled" : ""}${capDisabled("packWrite")} onclick="setStarter(${!S.on})">${starterBusy ? T("starterBusy") : S.on ? T("starterOff") : T("starterOn")}</button></div>
    <div class="muted" style="margin:12px 0 6px">${T("starterMore")}</div>
    ${(S.links || []).map((l) => `<div style="margin-bottom:6px"><a href="#" onclick="openLink(${JSON.stringify(l.url).replace(/"/g, "&quot;")}); return false">${esc(l.name)}</a> <span class="muted">— ${esc(l.text)}</span></div>`).join("")}
  </div>`;
}

let confirmFile = "";
function backupCard() {
  const B = st.backups || [];
  return `<div class="card">
    <h2>${T("backupTitle")}</h2>
    <div class="muted" style="margin-bottom:10px">${T("backupHint")}</div>
    ${B.length ? B.map((b) => `<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid var(--line)">
      <span>${esc(b.name.replace(/^companion-life-|\.json$/g, ""))} <span class="muted">· ${Math.max(1, Math.round(b.size / 1024))} KB</span></span>
      ${confirmFile === b.file ? `<span class="row"><span class="muted" style="max-width:360px">${T("backupConfirm")}</span>
        <button class="btn primary" onclick="restoreFrom(${JSON.stringify(b.file).replace(/"/g, "&quot;")}, true)">${T("backupRestore")}</button>
        <button class="btn" onclick="confirmFile = ''; render()">✕</button></span>`
      : `<button class="btn" onclick="confirmFile = ${JSON.stringify(b.file).replace(/"/g, "&quot;")}; render()">${T("backupRestore")}</button>`}</div>`).join("")
      : `<div class="muted">${T("backupNone")}</div>`}
    <div class="row" style="margin-top:10px;justify-content:flex-end"><button class="btn"${capDisabled("desktopOpen")} onclick="openBackups()">${T("backupOpen")}</button><button class="btn primary" onclick="backupHer()">${T("backupNow")}</button></div>
  </div>`;
}

function restoreBanner() {
  const R = st.restoreOffer;
  if (!R) return "";
  const date = R.name.replace(/^companion-life-|\.json$/g, "");
  return `<div class="notice"><div style="margin-bottom:8px">${esc(T("restoreOffer")(date))}</div>
    <div class="row"><button class="btn primary" onclick="restoreFrom(${JSON.stringify(R.file).replace(/"/g, "&quot;")}, true)">${T("restoreYes")}</button>
    <button class="btn" onclick="dismissRestore()">${T("restoreNo")}</button></div></div>`;
}

let cardFile = "";
function personaCard() {
  const P = st.persona || {}, Tr = P.traits || {}, names = T("traitNames"), R = P.reactions || {}, C = P.calls || {};
  const sel = (key, opts, val, labels) => `<select class="text" style="width:auto" onchange="setPersona({${key}: this.value})">${opts.map((o) =>
    `<option value="${o}" ${val === o ? "selected" : ""}>${o ? labels[o] : T("none")}</option>`).join("")}</select>`;
  const slider = (k) => `<div class="opt" style="width:100%;max-width:520px;justify-content:space-between">
    <span class="muted" style="width:110px;text-align:right">${names[k][0]}</span>
    <input type="range" min="0" max="100" value="${Tr[k] ?? 50}" style="flex:1" onchange="setPersona({traits: {${k}: +this.value}})">
    <span class="muted" style="width:110px">${names[k][1]}</span></div>`;
  const likes = (st.pastimes || []).filter((p) => !["read", "tea", "hug"].includes(p.id)).map((p) => {
    const v = P.likes?.[p.id] || 0;
    return `<span class="chip ${v > 0 ? "on" : ""}" style="${v < 0 ? "text-decoration:line-through;opacity:.6" : ""}" onclick="cycleLike('${p.id}')">${v > 0 ? "💖 " : v < 0 ? "✕ " : ""}${esc(T("names")[p.id] || p.id)}</span>`;
  }).join("");
  const react = (k) => `<div class="opt" style="width:100%;max-width:520px;justify-content:space-between"><span>${T("react")[k]}</span>
    <span class="row" style="gap:4px">${[0, 1, 2].map((n) => `<span class="chip ${(R[k] ?? 1) === n ? "on" : ""}" onclick="setPersona({reactions: {${k}: ${n}}})">${T("reactLevels")[n]}</span>`).join("")}</span></div>`;
  const astra = st.astraPrompt || "";
  return `<div class="card">
    <h2>${T("persona")}</h2>
    <div class="muted" style="margin-bottom:10px">${T("personaHint")}</div>
    <div class="row" style="margin-bottom:6px"><button class="btn primary" onclick="pullAstra()" ${astra ? "" : "disabled"}>${T("pull")}</button>
      <span class="muted">${astra ? T("pullHint") : T("noPrompt")}</span></div>
    ${astra ? `<details style="margin-bottom:10px"><summary class="muted" style="font-weight:600">«${esc(astra.slice(0, 70))}…»</summary><p style="white-space:pre-wrap">${esc(astra)}</p></details>` : ""}
    <div class="row" style="margin:10px 0">${T("herName")} <input class="text" style="width:200px" value="${esc(P.herName || "")}" placeholder="${esc(T("herNamePh"))}" onchange="setPersona({herName: this.value})"></div>

    <h2 style="margin-top:14px">${T("traitsTitle")}</h2>
    <div style="display:grid;gap:6px">${(st.traits || []).map(slider).join("")}</div>

    <h2 style="margin-top:14px">${T("dayTitle")}</h2>
    <div class="opts">
      ${sel("chrono", ["normal", "lark", "owl"], P.chrono || "normal", T("chrono"))}
      <div class="opt">${T("favTime")} ${sel("favTime", ["", "morning", "day", "evening", "night"], P.favTime || "", T("times"))}</div>
      <div class="opt">${T("favWeather")} ${sel("favWeather", ["", "clear", "cloud", "rain", "snow"], P.favWeather || "", T("weathers"))}</div>
    </div>

    <h2 style="margin-top:14px">${T("likesTitle")}</h2>
    <div class="muted" style="margin-bottom:6px">${T("likesHint")}</div>
    <div class="row">${likes}</div>

    <h2 style="margin-top:14px">${T("speechTitle")}</h2>
    <div class="opts">
      <div class="opt">${T("tics")} <input class="text" style="width:180px" value="${esc((P.tics || []).join(", "))}" placeholder="${esc(T("ticsPh"))}" onchange="setPersona({tics: this.value})"></div>
      <div class="opt">${T("ticRate")} <input type="range" min="0" max="100" value="${P.ticRate ?? 30}" onchange="setPersona({ticRate: +this.value})"> ${P.ticRate ?? 30}%</div>
      <div class="opt"><div class="switch ${P.emoji ? "on" : ""}" onclick="setPersona({emoji: ${!P.emoji}})"></div>${T("emoji")}</div>
      <div class="opt"><div class="switch ${P.short ? "on" : ""}" onclick="setPersona({short: ${!P.short}})"></div>${T("short")}</div>
      <button class="btn" onclick="tryIt('pat')">${T("tryIt")}</button>
    </div>
    <div class="opts" style="margin-top:8px">${T("callsTitle")}:
      ${["happy", "calm", "sad"].map((m) => `<div class="opt">${T("callsMood")[m]} <input class="text" style="width:130px" value="${esc(C[m] || "")}" placeholder="${esc(T("callsPh"))}" onchange="setPersona({calls: {${m}: this.value}})"></div>`).join("")}
    </div>

    <h2 style="margin-top:14px">${T("storyTitle")}</h2>
    <textarea id="storyText" class="text" rows="5" placeholder="${esc(T("storyPh"))}" onchange="setPersona({story: this.value})">${esc(P.story || "")}</textarea>
    <div class="opts" style="margin-top:8px">
      <div class="opt" style="flex:1">${T("loves")} <input class="text" style="flex:1" value="${esc(P.loves || "")}" onchange="setPersona({loves: this.value})"></div>
      <div class="opt" style="flex:1">${T("dislikes")} <input class="text" style="flex:1" value="${esc(P.dislikes || "")}" onchange="setPersona({dislikes: this.value})"></div>
    </div>

    <h2 style="margin-top:14px">${T("reactTitle")}</h2>
    <div style="display:grid;gap:6px">${(st.reactions || []).map(react).join("")}</div>

    <h2 style="margin-top:14px">${T("card")}</h2>
    <div class="muted" style="margin-bottom:8px">${T("cardHint")}</div>
    <div class="row"><button class="btn primary" onclick="saveCard()">${T("cardSave")}</button>
      ${cardFile ? `<button class="btn" onclick="showCard()">${T("cardShow")}</button><span class="muted">${esc(T("cardSaved")(cardFile))}</span>` : ""}</div>
  </div>`;
}

const RELATION_UI = {
  ru:{title:"Как меняются отношения",active:"Сейчас доступно",locked:"Откроется при",tradition:"Ваша традиция",choose:"Выбери одно занятие. Достаточно делать его, когда хочется; пропуски не штрафуются.",paused:"Появится на уровне «Близкие» (45).",off:"Без традиции",done:"Сегодня уже выполнили",total:"Общих моментов",progress:"Прогресс сегодня",bonus:"За каждые три выполненных традиции при доверии — памятная открытка, а на высшей стадии ещё и материал. Не нужно выполнять каждый день.",history:"Ваши моменты",material:"Материал",card:"Открытка",phrase:"Ваша фраза при встрече",phraseHint:"Можно записать свою короткую фразу или внутреннюю шутку. Она иногда будет звучать при встрече, а не постоянно.",phraseLocked:"Откроется на уровне 70.",save:"Сохранить",saved:"Сохранено",stale:"Данные обновились, попробуй снова.",fail:"Не удалось сохранить.",empty:"Пока нет общей традиции."},
  en:{title:"How your relationship changes",active:"Available",locked:"Unlocks at",tradition:"Your tradition",choose:"Choose one activity. Do it when you like; missing days has no penalty.",paused:"Available at close friendship (45).",off:"No tradition",done:"Completed today",total:"Shared moments",progress:"Today's progress",bonus:"Every third completed tradition earns a keepsake card at trust, and a material at the highest stage. No daily obligation.",history:"Your moments",material:"Material",card:"Card",phrase:"Your own greeting",phraseHint:"Save a short phrase or inside joke; she may say it sometimes on greeting you.",phraseLocked:"Unlocks at 70.",save:"Save",saved:"Saved",stale:"Data refreshed. Try again.",fail:"Could not save.",empty:"No shared tradition yet."}
};
let relationshipBusy=false;
function relationshipCard(){
  const R=st.journey?.relationship;
  if(!R)return "";
  const L=RELATION_UI[lang]||RELATION_UI.en,disabled=relationshipBusy?"disabled":"";
  const progress=R.need?Math.max(0,Math.min(100,R.progress/R.need*100)):0;
  const cur=R.traditions.find(x=>x.id===R.tradition);
  return `<div class="relationship-details">
    <h2>${esc(L.title)}</h2>
    <div class="relationship-stages">${R.stages.map((x,i)=>`<article class="${i===R.level?"current":i>R.level?"locked":""}"><div class="row"><b>${esc(x.name)}</b><span class="muted">${i<=R.level?"✓":esc(L.locked)+" "+x.min}</span></div><p>${esc(x.text)}</p></article>`).join("")}</div>
    <h2>${esc(L.tradition)}</h2>
    ${R.level<2?`<p class="muted">${esc(L.paused)}</p>`:`<p class="muted">${esc(L.choose)}</p><div class="relationship-options">${R.traditions.map(x=>`<button class="btn ${x.id===R.tradition?"primary":""}" ${disabled} onclick="setRelationship('tradition','${x.id}')"><b>${x.icon} ${esc(x.name)}</b><span>${esc(x.text)}</span></button>`).join("")}<button class="btn" ${disabled} onclick="setRelationship('tradition','')">${esc(L.off)}</button></div>`}
    ${cur?`<div class="relationship-progress"><b>${cur.icon} ${esc(cur.name)}</b><span class="muted">${R.done?esc(L.done):esc(L.progress)+": "+R.progress+"/"+R.need}</span><div class="relationship-track"><i style="width:${R.done?100:progress}%"></i></div></div>`:`<p class="muted">${esc(L.empty)}</p>`}
    <p class="muted">${esc(L.total)}: ${R.count} · ${esc(L.bonus)}</p>
    ${R.history.length?`<h2>${esc(L.history)}</h2><div class="relationship-history">${R.history.map(x=>`<div class="jc-line"><span class="muted">${esc(x.day)}</span> · ${esc(x.name)}${x.card?" · 💌 "+esc(L.card):""}${x.material?" · +1 "+esc(x.material):""}</div>`).join("")}</div>`:""}
    <h2>${esc(L.phrase)}</h2>${R.level>=3?`<p class="muted">${esc(L.phraseHint)}</p><div class="row"><input id="relationship-phrase" maxlength="120" type="text" value="${esc(R.phrase||"")}" style="flex:1;min-width:120px"><button class="btn primary" ${disabled} onclick="setRelationship('phrase')">${esc(L.save)}</button></div>`:`<p class="muted">${esc(L.phraseLocked)}</p>`}
  </div>`;
}
async function setRelationship(action,id){
  if(relationshipBusy)return;
  const R=st.journey?.relationship,L=RELATION_UI[lang]||RELATION_UI.en;
  if(!R)return;
  const text=action==="phrase"?document.getElementById("relationship-phrase")?.value||"":"";
  relationshipBusy=true;
  try{
    const r=await call("relationshipSet",{action,id,text,rev:R.rev,character:st.character});
    toast(r?.ok?L.saved:r?.why==="stale"?L.stale:L.fail);
  }catch{toast(L.fail)}finally{relationshipBusy=false;await refresh();}
}

function bondCard() {
  const L = st.level || {}, N = st.soul?.now || {}, TT = st.totals || {};
  const bond = N.bond ?? 0;
  const tot = T("totals");
  return `<div class="card">
    <h2>${T("bond")} <span class="muted">· ${esc(L.name || "")} · ${bond}/100${st.tampered ? " · 🔧" : ""}</span></h2>
    <div class="row" style="gap:4px;margin-bottom:6px">${(L.levels || []).map((n, k) => `<span class="chip ${k === L.index ? "on" : ""}" style="cursor:default">${esc(n)}</span>`).join("")}</div>
    <div class="muted" style="margin-bottom:4px">${T("bondToday")(st.bondToday || 0, st.journey?.bondDayMax ?? 1.5)}</div>
    <div class="muted">${L.next != null ? T("bondNext")(L.next - bond) : T("bondTop")}
      · ${tot.pats}: ${TT.pats ?? 0} · ${tot.found}: ${TT.found ?? 0} · ${tot.workMin}: ${min(Math.round(TT.workMin || 0))}</div>
    ${relationshipCard()}
    ${perksLine()}
  </div>`;
}

// a line under her needs: hunger, restlessness, hobby, wish, weather

function chartCard() {
  const D = (st.diary || []).slice(0, 14).reverse();
  if (D.length < 2) return "";
  const W = 560, H = 120, bw = W / 14, top = Math.max(60, ...D.map((d) => d.work));
  const topPats = Math.max(5, ...D.map((d) => d.pats));
  const bars = D.map((d, k) => {
    const h = Math.round((d.work / top) * (H - 24)), x = k * bw + 6, y = H - 16 - h;
    const py = H - 16 - Math.round((d.pats / topPats) * (H - 24));
    return `<rect x="${x}" y="${y}" width="${bw - 12}" height="${h}" rx="4" fill="var(--accent)" opacity=".75"><title>${esc(d.day)}: ${min(d.work)}, ♥ ${d.pats}</title></rect>
      <circle cx="${x + (bw - 12) / 2}" cy="${py}" r="3.5" fill="var(--accent2)"/>
      <text x="${x + (bw - 12) / 2}" y="${H - 3}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(d.day.slice(8))}</text>`;
  }).join("");
  return `<div class="card">
    <h2>${T("chart")}</h2>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto">${bars}</svg>
    <div class="muted">${T("chartHint")}</div>
  </div>`;
}

function dayCard() {
  const S = st.soul || {}, P = S.pomodoro || {}, now = Date.now();
  const left = st.pomo ? Math.max(0, Math.ceil((st.pomo.until - now) / 60000)) : 0;
  const dnd = S.dndUntil > now;
  return `<div class="card">
    <h2>${T("day")}</h2>
    <div class="opts">
      <div class="opt">${T("dayPlan")} <input class="text" style="width:240px" value="${esc(st.plan || "")}" placeholder="${esc(T("dayPlanPh"))}" onchange="setSoul({plan: this.value})"></div>
      <div class="opt">${T("dayGoal")} <input class="text" style="width:64px" type="number" min="0" max="16" value="${S.goalHours || 0}" onchange="setSoul({goalHours: this.value})"> <span class="muted">${T("dayGoalOff")}</span></div>
      <div class="opt">${T("birthday")} <input class="text" style="width:80px" value="${esc(S.birthday || "")}" placeholder="07-21" onchange="setSoul({birthday: this.value})"></div>
    </div>
    <div class="opts" style="margin-top:12px">
      <div class="opt"><div class="switch ${P.on ? "on" : ""}" onclick="setSoul({pomodoro: {on: ${!P.on}}})"></div>${T("pomo")}: ${T("pomoOn")}
        ${P.on ? `<input class="text" style="width:56px" type="number" min="5" max="120" value="${P.work}" onchange="setSoul({pomodoro: {work: this.value}})"> ${T("pomoWork")}
          <input class="text" style="width:56px" type="number" min="1" max="60" value="${P.rest}" onchange="setSoul({pomodoro: {rest: this.value}})"> ${T("pomoRest")}` : ""}</div>
      ${P.on && st.pomo ? `<span class="muted">🍅 ${T("pomoNow")(st.pomo.phase, left)}</span>` : ""}
    </div>
    <div class="row" style="margin-top:12px">${T("dnd")}:
      ${[30, 60, 120].map((m) => `<button class="btn" onclick="quiet(${m})">${m < 60 ? `${m} ${T("min")}` : `${m / 60} ч`}</button>`).join("")}
      ${dnd ? `<button class="btn" onclick="quiet(0)">${T("dndOff")}</button><span class="muted">🤫 ${T("dndUntil")(new Date(S.dndUntil).toLocaleTimeString().slice(0, 5))}</span>` : ""}</div>
  </div>`;
}

function moreCard() {
  const S = st.soul || {};
  const sw = (k, label, extra = "") => `<div class="opt" style="width:100%"><div class="switch ${S[k] ? "on" : ""}" onclick="setSoul({${k}: ${!S[k]}})"></div>${label}${extra}</div>`;
  const langs = ["auto", ...(st.langs || ["ru", "en", "ja"])];
  const names = { auto: T("langAuto"), ru: "Русский", en: "English", ja: "日本語" };
  return `<div class="card">
    <h2>${T("more")}</h2>
    <div class="row" style="margin-bottom:10px">${T("lang")}
      <select class="text" style="width:auto" onchange="setSoul({lang: this.value})">${langs.map((l) => `<option value="${l}" ${S.lang === l ? "selected" : ""}>${names[l] || l}</option>`).join("")}</select>
      <button class="btn" onclick="tryIt('pat')">${T("tryIt")}</button></div>
    <div class="opts" style="gap:10px">
      ${sw("weather", T("weather"))}${capOK("foreground")?sw("apps", T("apps")):capSwitch("foreground",S.apps,T("apps"),"")}${sw("voiceMood", T("voiceMood"))}${sw("care", T("care"))}
      ${sw("chatTone", T("chatTone"))}
      ${sw("sky", T("sky"))}
    </div>
    ${st.packPending ? `<div class="row" style="margin-top:10px"><span class="muted">${T("packPending")}</span><button class="btn apply dirty" ${capDisabled("packWrite")} onclick="applyPack()">${T("applyPack")}</button></div>` : ""}
  </div>`;
}

let customKey = "pat";
function customCard() {
  const keys = st.keys || [], C = st.soul?.custom || {};
  return `<div class="card">
    <h2>${T("cTitle")}</h2>
    <div class="muted" style="margin-bottom:10px">${esc(T("cHint"))}</div>
    <div class="row" style="margin-bottom:8px">
      <select class="text" style="width:auto" onchange="customKey = this.value; render()">${keys.map((k) => `<option value="${k}" ${k === customKey ? "selected" : ""}>${esc(T("keyNames")[k] || k)}${C[k] ? ` (${C[k].length})` : ""}</option>`).join("")}</select>
      <button class="btn" onclick="tryIt(customKey)">${T("tryIt")}</button></div>
    <textarea id="customText" class="text" rows="4">${esc((C[customKey] || []).join("\n"))}</textarea>
    <div class="row" style="margin-top:8px;justify-content:flex-end"><button class="btn primary" onclick="saveCustom()">${T("save")}</button></div>
  </div>`;
}

let shareValue = "";
function shareCard() {
  return `<div class="card">
    <h2>${T("share")}</h2>
    <div class="muted" style="margin-bottom:10px">${T("shareHint")}</div>
    <textarea id="shareText" class="text" rows="3" placeholder="${esc(T("importPh"))}" oninput="shareValue = this.value">${esc(shareValue)}</textarea>
    <div class="row" style="margin-top:8px;justify-content:flex-end">
      <button class="btn" onclick="exportSettings()">${T("exportBtn")}</button><button class="btn primary" onclick="importSettings()">${T("importBtn")}</button></div>
  </div>`;
}

// The existing Animations window doubles as a live, read-only diagnostic panel.
const DIAG_TEXT = {
  ru: { title: "Диагностика анимаций", refresh: "Обновить", loading: "Читаю наборы текущей модели…", failed: "Не удалось прочитать диагностику.", character: "Персонаж", packs: "Наборы", known: "Найденные состояния", partial: "Некоторые наборы (например, встроенные) недоступны для чтения. «Неизвестно» не означает, что анимации нет.", found: "Найдена", missing: "Не найдена", unknown: "Неизвестно", unreadable: "не удалось прочитать", ready: "Команда анимации готова", commands: "Команда анимации не активна. Создай команды в «Первые шаги» и перезапусти Astra, если нужно.", setup: "Первые шаги", try: "▶ Проверить", stop: "■ Вернуть в idle", states: "Все найденные состояния", gestures: "Жесты к репликам", pastimes: "Занятия и реакции", system: "Системное состояние", sent: "Команда отправлена в Astra. Проверь движение на аватаре.", stopped: "Команда возврата в idle отправлена.", stale: "Модель сменилась. Диагностика обновлена.", busy: "Аватар занят или выполняет другую проверку. Попробуй чуть позже.", error: "Astra не приняла команду.", work:"Astra работает. Дождись завершения задачи.", notFound: "Состояние не найдено в текущем наборе.", hint: "Проверка лишь запускает состояние через существующую команду и не меняет прогресс. У зацикленных анимаций нажми «Вернуть в idle».", aliases: "Имена для поиска", labels: {read: "читает", tea: "пьёт чай", hug: "обнимает игрушку", shrug: "пожимает плечами", laugh: "смеётся", clap: "аплодирует", thanks: "благодарит", yes: "соглашается", no: "отказывает", sulk: "дуется", pats: "хватит поглаживаний"} },
  en: { title: "Animation diagnostics", refresh: "Refresh", loading: "Reading the current character's packs…", failed: "Couldn't read diagnostics.", character: "Character", packs: "Packs", known: "States found", partial: "Some packs (such as built-in packs) cannot be read. Unknown does not mean missing.", found: "Found", missing: "Missing", unknown: "Unknown", unreadable: "cannot read", ready: "Animation command is ready", commands: "Animation command is inactive. Create it in First steps and restart Astra if needed.", setup: "First steps", try: "▶ Test", stop: "■ Return to idle", states: "All discovered states", gestures: "Speech gestures", pastimes: "Pastimes and reactions", system: "System state", sent: "Command sent to Astra. Check the movement on the avatar.", stopped: "Return-to-idle command sent.", stale: "Character changed. Diagnostics refreshed.", busy: "Avatar is busy or testing another movement. Try again shortly.", error: "Astra did not accept the command.", work:"Astra is working. Wait until the task ends.", notFound: "State not found in the current pack.", hint: "Testing sends a state through the existing command without changing progress. Return to idle after a looping animation.", aliases: "Names searched", labels: {read: "reads", tea: "drinks tea", hug: "hugs a plush", shrug: "shrugs", laugh: "laughs", clap: "claps", thanks: "thanks", yes: "agrees", no: "refuses", sulk: "sulks", pats: "enough pats"} }
};
let diag = null, diagBusy = false, diagRefreshing = false, diagFailed = false, diagSeq = 0, animHelpOpen = false, animStatesOpen = false;
const diagnosticText = () => DIAG_TEXT[lang] || DIAG_TEXT.en;
const bindingCopy = () => lang === "ru"
  ? { auto: "Авто", hint:"Вставь имя состояния или найди его в поле, затем «Назначить». «Авто» снимает назначение.", help:"Как подключить Anim Studio", detail:"В Anim Studio включи «В набор персонажа», нажми «Применить» и скопируй as_… Затем обнови список здесь. Привязки хранятся отдельно для каждой модели.", placeholder:"Имя состояния / поиск", assigned:"Назначено", pending:"Обновляю список…", retry:"Не удалось обновить список; показаны предыдущие данные.", noPreview:"Нет доступного состояния для проверки.", missing:"Сохранено, но сейчас недоступно",saved:"Привязка сохранена",paste:"Вставь имя состояния или начни поиск",apply:"Назначить",selected:"Сохранённое состояние",addon:"Только аддон",errors:{format:"Нужно точное имя состояния (буквы, цифры, _ или -), например as_read.",system:"Это системное состояние, его нельзя назначить.",unknown:"Состояние не найдено у активной модели. В Anim Studio проверь модель, включи «В набор персонажа», примени и обнови.",unreadable:"Нельзя подтвердить состояние: собственный набор модели недоступен или не прочитан. В Anim Studio создай/выбери собственный набор, примени и обнови.", "addon-only":"Состояние есть только в аддоне. В Anim Studio включи «В набор персонажа», затем «Применить» и обнови список."} }
  : { auto:"Auto",hint:"Paste or search for a state, then select Assign. Auto clears the assignment.",help:"How to connect Anim Studio",detail:"Enable In character pack in Anim Studio, Apply, then copy as_… Refresh the list here. Bindings are saved separately for each model.",placeholder:"State name / search",assigned:"Assigned",pending:"Refreshing list…",retry:"Refresh failed; showing previous data.",noPreview:"No available state to preview.",missing:"Saved, currently unavailable",saved:"Assignment saved",paste:"Paste state name or search",apply:"Assign",selected:"Saved state",addon:"Addon only",errors:{format:"Enter an exact state name (letters, digits, _ or -), e.g. as_read.",system:"This is a system state and cannot be assigned.",unknown:"State not found for this model. Check the current model in Anim Studio, enable In character pack, Apply, then refresh.",unreadable:"Cannot verify the state: the character's own pack is not readable. Create/select its own pack in Anim Studio, Apply, then refresh.", "addon-only":"State is only in an add-on. Enable In character pack in Anim Studio, Apply, then refresh."} };
const pastimeDrafts=new Map();
const bindingKey=(character,id)=>JSON.stringify([character,id]);
function bindingMessage(note){return bindingCopy().errors[note]||diagnosticText()[note]||diagnosticText().error;}
function bindingOptions(id, states=[]){
  return `<datalist id="${id}">${states.filter(x=>x.testable).map(x=>`<option value="${esc(x.state)}" label="${esc(x.state+" · "+(x.source||[]).join(", "))}"></option>`).join("")}</datalist>`;
}
function setPastimeDraft(index,value){
  const row=diag?.rows?.[index];
  if(row?.group==="pastime")pastimeDrafts.set(bindingKey(diag.character,row.id),value);
}
async function assignPastime(index, state) {
  if (!diag || diagBusy || diagRefreshing) return;
  const row = diag.rows[index], character = diag.character, t = diagnosticText();
  if (!row || row.group !== "pastime") return;
  const key=bindingKey(character,row.id);
  if(state===undefined){
    state=document.getElementById("paste-"+row.id)?.value?.trim()||"";
    if(!state){toast(bindingCopy().errors.format);return;}
  }
  diagBusy = true;
  let refreshList=false;
  try {
    const r = await call("bindPastime", { character, id: row.id, state });
    if(r?.ok){pastimeDrafts.delete(key);toast(bindingCopy().saved);refreshList=true;}
    else{toast(bindingMessage(r?.note));refreshList=r?.note==="stale";}
  } catch { toast(t.error); }
  finally { diagBusy = false; if (win === "moves") {if(refreshList)await refreshAnimationDiagnostic();else render();} }
}
async function refreshAnimationDiagnostic() {
  const seq = ++diagSeq;
  diagRefreshing = true; diagFailed = false; render();
  try {
    const result = await call("animationDiagnostic");
    if (seq === diagSeq) diag = result;
  } catch {
    if (seq === diagSeq) diagFailed = true;
  }
  if (seq === diagSeq) { diagRefreshing=false; render(); }
}
async function tryDiagnosticState(index, raw = false, stop = false) {
  if(!capOK("engine"))return toast(capReason("engine"));
  if (diagBusy || diagRefreshing || !diag) return;
  const row = (raw ? diag.states : diag.rows)[index];
  if (!stop && !row?.testable) return;
  const character = diag.character;
  diagBusy = true; render();
  const t = diagnosticText();
  try {
    const r = await call(stop ? "stopAnimationTest" : "testAnimation", { character, state: row?.state });
    toast(r?.ok ? stop ? t.stopped : t.sent : r?.note === "unknown" ? t.notFound : t[r?.note] || t.error);
  } catch { toast(t.error); }
  finally {
    diagBusy = false;
    if (win === "moves") await refreshAnimationDiagnostic();
  }
}
function directorCard(d) {
  const v=d?.director;if(!v)return "";
  const ru=lang==="ru";
  const names=ru?{"astra-work":"Astra работает", idle:"Ожидание", playing:"Движение выполняется", pending:"Ожидание подтверждения", sent:"Команда отправлена", finished:"Занятие завершено", released:"Движение завершено или сменилось", protected:"Astra управляет моделью", unavailable:"Нет подходящего состояния", unverified:"Нет подтверждения от движка", unconfirmed:"Движение не подтверждено", preview:"Ручная проверка/реакция", game:"Игра", focus:"Тихий режим / занятость", sleep:"Сон", holding:"Длительное занятие", sequence:"Цепочка движений", manual:"Ручное действие", repeat:"Пауза между повторами", animation:"Другое движение", character:"Смена модели", commands:"Команды Astra не подключены", error:"Ошибка команды", quiet:"Спокойный режим", off:"Выключено" }
    :{"astra-work":"Astra is working",idle:"Waiting",playing:"Playing",pending:"Waiting for confirmation",sent:"Command sent",finished:"Finished",released:"Motion changed",protected:"Astra controls the avatar",unavailable:"State unavailable",unverified:"No engine observation",unconfirmed:"Not confirmed",preview:"Manual preview/reaction",game:"Game",focus:"Focus",sleep:"Sleeping",holding:"Long activity",sequence:"Sequence",manual:"Manual action",repeat:"Repeat cooldown",animation:"Other movement",character:"Model changed",commands:"Astra commands missing",error:"Command failed",quiet:"Quiet mode",off:"Disabled"};
  const wk=v.work?.active?v.work:null;
  const labels=ru?{browser:"браузер",files:"файлы",app:"приложения",music:"музыка",video:"видео",code:"код"}:{browser:"browser",files:"files",app:"apps",music:"music",video:"video",code:"code"};
  const kind=wk?.state?.replace(/^as_work_?/,""),workText=wk?(wk.state?(ru?"Рабочая анимация подтверждена журналом Astra":"Work animation confirmed by Astra log")+(labels[kind]?" · "+labels[kind]:""):(ru?"Задача активна; Companion освободил управление и ждёт рабочее состояние.":"Task active; Companion has yielded, waiting for the work state.")):"";
  return `<section class="card" style="margin-bottom:10px"><h3>${ru?"Режиссёр поведения":"Behavior director"}</h3><div class="muted">${ru?"Один планировщик, без перебивания игры и чужих состояний. Движение подтверждается журналом Astra.":"One planner, protecting games and external motions. Movement is confirmed by Astra’s log."}</div><div class="row" style="margin:8px 0"><label>${ru?"Инициатива":"Initiative"} <select class="text" onchange="setDirectorMode(this.value)" aria-label="${ru?"Режим режиссёра":"Director mode"}"><option value="adaptive" ${v.mode!=="quiet"?"selected":""}>${ru?"Адаптивная":"Adaptive"}</option><option value="quiet" ${v.mode==="quiet"?"selected":""}>${ru?"Спокойная":"Quiet"}</option></select></label><span class="chip">${esc(names[v.status]||v.status)}</span>${v.speaking?`<span class="chip">${ru?"Говорит / речевой интервал":"Speech/cooldown"}</span>`:""}</div><div class="muted">${ru?"Спокойная: меньше инициативных движений, игр и сценок; уход и ручные действия остаются.":"Quiet: less initiative, movement and scenes; care and manual actions remain."}${v.state?` · ${esc(v.state)}`:""}</div>${workText?`<p class="notice">${esc(workText)}</p>`:""}</section>`;
}
async function setDirectorMode(mode) {
  try { await call("setSoul", {patch:{directorMode:mode}}); await refreshAnimationDiagnostic(); }
  catch {toast(lang==="ru"?"Не удалось сохранить режим":"Could not save mode");}
}
function pastimesCard() {
  const t=diagnosticText(),d=diag,b=bindingCopy(),busy=diagBusy||diagRefreshing;
  const label=row=>esc(t.labels[row.id]||T("names")[row.id]||row.id);
  const preview=(row,i,raw=false)=>{
    const disabled=!capOK("engine")||!row.testable||!d.command?.listening||busy||d.director?.work?.active;
    const reason=!capOK("engine")?capReason("engine"):busy?b.pending:d.director?.work?.active?t.work:!row.testable?(row.note==="addon-only"?b.errors["addon-only"]:row.note==="system"?t.system:b.noPreview):!d.command?.listening?t.commands:t.hint;
    return `<button class="btn anim-preview" data-state="${esc(row.state||"")}" onclick="tryDiagnosticState(${i}, ${raw})" title="${esc(reason)}" ${disabled?"disabled":""}>${t.try.replace("▶","▶︎")}</button>`;
  };
  const status=row=>{
    const note=row.state&&d.states.find(x=>x.state===row.state)?.note;
    const text=note==="addon-only"?b.addon:note==="system"?t.system:t[row.status];
    return `<span class="anim-status ${row.testable?"available":row.status==="unknown"?"unknown":"unavailable"}">${esc(text||t.unknown)}</span>`;
  };
  const info=(row,i)=>`<div class="anim-info"><div class="anim-name"><strong>${label(row)}</strong>${status(row)}</div>
      <div class="anim-meta" title="${esc(row.state?row.state+" · "+row.source.join(", "):t.aliases+": "+row.names.join(", "))}">${row.state?`<code>${esc(row.state)}</code>${row.source.length?` <span>· ${esc(row.source.join(", "))}</span>`:""}`:`<span>${esc(t.aliases)}:</span> ${esc(row.names.join(", "))}`}</div></div>`;
  const pastime=(row,i)=>{
    const value=pastimeDrafts.get(bindingKey(d.character,row.id))??row.bound??"",disabled=busy||!d.character?"disabled":"";
    return `<div class="anim-row" data-activity="${esc(row.id)}">
      ${info(row,i)}
      <div class="anim-edit"><div class="anim-controls">
        <input class="text" type="text" id="paste-${esc(row.id)}" data-pastime="${esc(row.id)}" aria-label="${label(row)} · ${b.paste}" title="${b.paste}" placeholder="${b.placeholder}" list="pastime-state-options" autocomplete="off" spellcheck="false" maxlength="120" value="${esc(value)}" oninput="setPastimeDraft(${i},this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();assignPastime(${i})}" ${disabled}>
        <button class="btn primary anim-assign" onclick="assignPastime(${i})" ${disabled}>${b.apply}</button>
        <button class="btn anim-auto" onclick="assignPastime(${i},'')" ${disabled}>${b.auto}</button>
        ${preview(row,i)}
      </div>
      ${row.bound?`<div class="anim-bound ${row.bindingMissing?"unavailable":""}" title="${esc(row.bindingMissing?b.errors[row.bindingNote]||b.missing:b.selected)}">${esc(b.assigned)}: <code>${esc(row.bound)}</code>${row.bindingMissing?` <span>· ${esc(b.missing)}</span>`:""}</div>`:""}</div>
    </div>`;
  };
  const gesture=(row,i)=>`<div class="anim-row anim-gesture">${info(row,i)}${preview(row,i)}</div>`;
  return `<div class="card anim-panel"><div class="anim-heading"><h2>${t.title}</h2><button class="btn" onclick="refreshAnimationDiagnostic()" ${busy?"disabled":""}>${t.refresh}</button></div>
  ${!d?`<p class="muted">${diagFailed?t.failed:t.loading}</p>`:`
  ${directorCard(d)}
  ${capNote("engine")}
  <div class="anim-overview"><span>${t.character}: <strong>${esc(d.character||"—")}</strong></span><span>${t.known}: <strong>${d.count}</strong></span>
  <span class="anim-packs">${t.packs}: ${d.packs.map(p=>esc(p.id||"—")+" ("+(p.status==="read"?p.count:t.unreadable)+")").join(" · ")}</span></div>
  ${!d.complete?`<p class="notice anim-notice">${t.partial}</p>`:""}
  ${bindingOptions("pastime-state-options",d.states)}
  <p class="muted anim-command">${d.command?.listening?"✓ "+t.ready:t.commands+` <button class="btn" onclick="openWindow('setup')">${t.setup}</button>`}</p>
  ${d.preview?`<button class="btn" ${capDisabled("engine")} onclick="tryDiagnosticState(0, false, true)" ${busy||!d.command?.listening||d.director?.work?.active?"disabled":""}>${t.stop}</button>`:""}
  <div class="anim-section-heading"><h3>${t.pastimes}</h3>${diagRefreshing?`<small class="muted" role="status">${b.pending}</small>`:diagFailed?`<small class="muted" role="status">${b.retry}</small>`:""}</div>
  <div class="anim-guide"><p>${b.hint}</p><details ${animHelpOpen?"open":""} ontoggle="if(this.isConnected)animHelpOpen=this.open"><summary>${b.help}</summary><p>${b.detail}</p><p>${t.hint}</p></details></div>
  <div class="anim-list">${d.rows.map((r,i)=>r.group==="pastime"?pastime(r,i):"").join("")}</div>
  <div class="anim-section-heading"><h3>${t.gestures}</h3></div><div class="anim-list">${d.rows.map((r,i)=>r.group==="gesture"?gesture(r,i):"").join("")}</div>
  <details class="anim-all" ${animStatesOpen?"open":""} ontoggle="if(this.isConnected)animStatesOpen=this.open"><summary>${t.states} (${d.count})</summary><div class="anim-list">${d.states.map((r,i)=>`<div class="anim-row anim-gesture"><div class="anim-info"><div class="anim-meta"><code>${esc(r.state)}</code></div><div class="anim-meta">${esc(r.source.join(", "))}${r.testable?"":" · "+(r.note==="addon-only"?b.addon:t.system)}</div></div>${preview(r,i,true)}</div>`).join("")}</div></details>`}</div>`;
}

async function feedHer(food) {
  const r = await call("feed", { food });
  if (r?.why) toast(whyNot(r.why));
  else if (r?.text) toast(r.text);
  await refresh();
}
const whyNot = (why) => (why === "locked" ? T("needLevel") : why === "spirit" ? T("notNow") : T("needCoins"));
async function giveHer(id) {
  const r = await call("present", { id });
  if (r?.why) toast(whyNot(r.why));
  else if (r?.text) toast(r.text);
  await refresh();
}
async function remember() {
  const el = document.getElementById("memText");
  if (!el.value.trim()) return;
  await call("remember", { text: el.value });
  await refresh();
}
async function forget(text) {
  await call("forget", { text });
  await refresh();
}
async function setStarter(on) {
  if(!capOK("packWrite"))return toast(capReason("packWrite"));
  starterBusy = true;
  render();
  try {
    const result = await call("starter", { on });
    toast(result?.ok === false ? (lang === "ru" ? "У модели встроенный набор. Используй Anim Studio для импорта." : "This model uses a built-in pack. Import through Anim Studio.") : T("starterDone"));
  } catch (e) {
    toast(e.message);
  }
  starterBusy = false;
  await refresh();
  if (win === "moves") await refreshAnimationDiagnostic();
}
async function backupHer() {
  await call("backupNow");
  await refresh();
}
async function openLink(url) {
  if(!capOK("desktopOpen"))return toast(capReason("desktopOpen"));
  await call("openUrl", { url });
}
async function openBackups() {
  if(!capOK("desktopOpen"))return toast(capReason("desktopOpen"));
  await call("openBackups");
}
async function restoreFrom(file) {
  confirmFile = "";
  await call("restoreBackup", { file });
  toast(T("backupDone"));
  await refresh();
}
async function dismissRestore() {
  await call("dismissRestore");
  await refresh();
}

async function setPersona(patch) {
  st.persona = await call("setPersona", { patch });
  render();
}
function cycleLike(id) {
  const v = st.persona?.likes?.[id] || 0;
  setPersona({ likes: { [id]: v === 0 ? 1 : v === 1 ? -1 : 0 } });
}
async function pullAstra() {
  try {
    st.persona = await call("pullAstra");
    toast(T("pulled"));
    render();
  } catch {
    toast(T("noPrompt"));
  }
}
async function saveCard() {
  cardFile = await call("saveCard");
  render();
}
async function showCard() {
  if(!capOK("desktopOpen"))return toast(capReason("desktopOpen"));
  await call("showCard", { file: cardFile });
}
async function quiet(minutes) {
  await call("quiet", { minutes });
  await refresh();
}
async function applyPack() {
  if(!capOK("packWrite"))return toast(capReason("packWrite"));
  await call("applyPack");
  await refresh();
}
async function saveCustom() {
  const custom = { ...(st.soul.custom || {}), [customKey]: document.getElementById("customText").value };
  await setSoul({ custom });
  toast(T("saved"));
}
async function exportSettings() {
  const json = await call("exportSettings");
  shareValue = json;
  document.getElementById("shareText").value = json;
  if(!capOK("clipboard")){toast(capCopy().copyManual);return;}
  try { await navigator.clipboard.writeText(json); toast(T("copied")); } catch {if(CLPlatform.linux(st))toast(capCopy().copyManual);}
}
async function importSettings() {
  try {
    await call("importSettings", { json: shareValue });
    toast(T("saved"));
    await refresh();
  } catch (e) {
    toast(e.message);
  }
}

async function setSoul(patch) {
  if(CLPlatform.linux(st)&&st.platformCapabilities.integrity===false)return toast(lang==="ru"?"Режим только чтения: проверка целостности недоступна.":"Read-only: integrity verification unavailable.");
  await call("setSoul", { patch });
  await refresh();
}
async function nudge() {
  await call("nudge");
  toast("…");
}
async function tryIt(key) {
  const text = await call("sayNow", { key });
  if (text) toast(text);
}
function openHideGame() {
  const dialog = document.getElementById("hide-dialog");
  if (dialog.open) return;
  dialog.setAttribute("aria-label", lang === "ru" ? "Прятки" : "Hide and Seek");
  const unmount = HideGame.mount(dialog, { language: lang, close: () => dialog.close() });
  dialog.addEventListener("close", ()=>{unmount();void refresh().catch(()=>{});}, { once: true });
  dialog.showModal();
}
function inviteCard(){
  const inv=st.soul?.now?st.soul.now.gameInvitation:st.gameInvitation;
  if(!inv||inv.until<=Date.now()||!["pattern","pairs","catch","hide"].includes(inv.kind))return "";
  const t=TableGames.copy[lang]||TableGames.copy.en;
  const k=CLPlatform.gameKind(st,inv.kind),label=k==="hide-board"?capCopy().hide:k==="catch-board"?capCopy().catch:t[inv.kind];
  return `<div class="tg-offer"><div><b>${t.offer}</b> ${esc(label)}</div><div class="tg-actions"><button class="btn primary" onclick="acceptGameInvite('${inv.kind}')">${t.start}</button><button class="btn" onclick="declineGameInvite('${inv.kind}',${Number(inv.until)})">${t.later}</button></div></div>`;
}
function acceptGameInvite(kind){openWindow("play");return ["pattern","pairs"].includes(kind)?openTableGame(kind):playGame(kind);}
async function declineGameInvite(kind,until){try{await call("declineGame",{kind,until});await refresh();}catch{toast(T("notNow"));}}
function openTableGame(kind){
  if(!["pattern","pairs","catch-board"].includes(kind)||catchBusy)return;
  const d=document.getElementById("table-dialog");if(d.open)return;
  const t=TableGames.copy[lang]||TableGames.copy.en;
  d.setAttribute("aria-label",t[kind]);
  const dispose=TableGames.mount(d,{language:lang,kind,call,close:()=>d.close()});
  d.addEventListener("close",()=>{dispose();void refresh().catch(()=>{});},{once:true});
  d.showModal();
}
async function playGame(kind) {
  if (catchBusy || st.soul?.now?.game || st.soul?.now?.director?.work?.active) return;
  const fallback=CLPlatform.gameKind(st,kind);if(fallback==="hide-board")return openHideGame();if(fallback==="catch-board")return openTableGame("catch-board");
  catchBusy = true;
  document.getElementById("catch-start")?.setAttribute("disabled", "");
  document.getElementById("hide-start")?.setAttribute("disabled", "");
  for(const id of ["pattern-start","pairs-start","catch-board-start"])document.getElementById(id)?.setAttribute("disabled","");
  try {
    const r = await call(kind === "hide" ? "desktopHideStart" : "playGame", { kind });
    if (!r?.ok) toast(kind==="catch"&&r?.note==="desktop"?(TableGames.copy[lang]||TableGames.copy.en).desktopFail:r?.note === "tired" ? T("tired") : T("pointerFail")[r?.note] || T("notNow"));
    else await refresh();
  } catch { toast(T("notNow")); }
  finally { catchBusy = false; updateCatchCard(); }
}
async function cancelPointerGame() {
  if (catchBusy) return;
  catchBusy = true;
  try { await call("cancelGame", {}); await refresh(); }
  catch { toast(T("notNow")); }
  finally { catchBusy = false; updateCatchCard(); }
}
function updateCatchCard() {
  const n = st.soul?.now || {}, start = document.getElementById("catch-start"), cancel = document.getElementById("catch-cancel"), status = document.getElementById("catch-status");
  if (!start || !cancel || !status) return;
  start.disabled = catchBusy || !!n.game || !!n.director?.work?.active;
  for(const id of ["hide-start","pattern-start","pairs-start","catch-board-start"]){
    const el=document.getElementById(id);if(el)el.disabled=start.disabled;
  }
  cancel.hidden = !n.game || catchBusy;
  status.textContent = gameStatus(n.game, n.gameResult, n.gameProgress, !!n.director?.work?.active);
  if (n.gameProgress?.cancelling) cancel.disabled = true; else cancel.disabled = false;
}
function gameStatus(game, r, progress, working=false) {
  if (progress?.cancelling) return T("gameEnding");
  const t=TableGames.copy[lang]||TableGames.copy.en;
  if(r?.note==="work"||working&&!game)return t.work;
  if(progress?.preparing)return lang==="ru"?"Открывается игровое окно…":"Opening game overlay…";
  if(["pattern","pairs","catch-board"].includes(game))return t[game];
  if(["pattern","pairs","catch-board"].includes(r?.kind))return (t[r.outcome]||"")+(r.coins?T("mCoins")(r.coins):"");
  if(!capOK("desktopOverlay")&&r?.note==="desktop")return capCopy().fallback;
  if(r?.kind==="catch"&&r.note==="desktop")return t.desktopFail;
  if (game === "hide") return T("hideActive") + ` ${progress?.found ?? 0}/${progress?.needed ?? 3}` + (progress?.hidden === false ? " · " + T("hideVisible") : "");
  if (game) return T("pointerActive");
  if (r?.outcome === "win") return T(r.kind === "hide" ? "hideWin" : "pointerWin") + (r.coins ? T("mCoins")(r.coins) : "");
  if (r?.outcome === "miss") return T(r.kind === "hide" ? "hideMiss" : "pointerMiss") + (r.kind === "hide" && r.needed ? ` ${r.found}/${r.needed}` : "");
  if (r?.outcome === "cancelled") return r.note==="desktop"&&CLPlatform.linux(st)?capCopy().fallback:T(r.note === "desktop" ? "desktopError" : "pointerCancelled");
  return "";
}
let pollingCatch = false;
setInterval(async () => {
  if (!document.getElementById("catch-start") || document.hidden || pollingCatch || catchBusy) return;
  pollingCatch = true;
  try {
    const n = await call("soulNow");
    if (!catchBusy && n) { st.soul.now = n; updateCatchCard(); }
  } catch {}
  finally { pollingCatch = false; }
}, 500);
async function createCommands() {
  if(!capOK("engine"))return toast(capReason("engine"));
  try {
    const r = await call("createCommands");
    banner = { cls: "ok", text: T("cmdsCreated")(r.added) };
  } catch (e) {
    banner = { cls: "err", text: e.message };
  }
  await refresh();
}
function toggleLang() {
  lang = lang === "ru" ? "en" : "ru";
  try { localStorage.setItem("cl-lang", lang); } catch {}
  render();
}
// her needs change by themselves: the card follows them while the page is open
setInterval(() => {
  if (!st.soul?.on || document.hidden || catchBusy || document.querySelector("dialog[open], input:focus, textarea:focus, select:focus")) return;
  call("soulNow").then((n) => { st.soul.now = n; if ("voiceOff" in n) st.voiceOff = n.voiceOff; render(); }).catch(() => {});
}, 10000);

refresh().catch((e) => {
  document.getElementById("root").innerHTML = `<div class="err">Companion Life: ${esc(e.message)}</div>`;
});
