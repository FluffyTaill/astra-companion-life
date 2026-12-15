// More of her words (added to the books in phrases.ts / phrases2.ts), her thoughts aloud, and the
// words you give her yourself: what to say and when.

var split = (book) => Object.fromEntries(Object.entries(book).map(([k, t]) => [k, t.split("|").map((x) => x.trim())]));

export const MORE_WORDS = {
  ru: split({
    hum: "Па-ра-рам… ой, я вслух?|Придумала припев. Куплет сам придёт.|Ту-ду-ду… это саундтрек к твоему дню.|М-м-м… как там дальше-то?|Эту песню я посвящаю кнопке «Пуск».|Ля… ля… нет, выше. Ля!",
    phone: "Ого, собака на скейте! Всё, день удался.|Сохраню рецепт, который никогда не приготовлю.|Мне выпал тест «какой ты пирожок». Я с вишней.|Интернет сегодня смешной.|Листаю, а оно всё не кончается. Подозрительно.|Подписалась на страничку про облака.",
    think: "Интересно, куда деваются закрытые вкладки?|А если зеркало поставить перед зеркалом, кто устанет первым?|Почему понедельник так далеко от пятницы, а пятница от понедельника – рядом?|Я думаю… Погоди, мысль убежала.|Вот бы узнать, снятся ли файлам сны.|Если бы я была цветом, я была бы «тёплый вечер».",
    peek: "Я подглядываю. Чуть-чуть.|Угадай, с какой стороны я вылезу?|Тут кто-то есть? А, это ты!|Проверка связи: ты на месте?",
    yay: "Мне просто хорошо!|Маленькая радость без причины!|Сегодня всё получится, я чувствую!|Ура просто так!",
    heart: "Это сердечко бесплатное. Бери.|Отправлено. Проверь слева, под рёбрами.|Лови, я целилась!|Запас сердечек сегодня неограничен.",
    peace: "Улыбочку!|Мир, дружба, печенье!|Если бы нас снимали, это был бы кадр дня.|Пис тебе и твоей клавиатуре.",
    spin: "Комната кружится! Или это я?|Ещё оборот – и взлечу.|Видел? А теперь на бис!|Голова кругом, зато весело.",
    shy: "Я просто… ничего. Забудь.|Ты смотришь, да? Ой.|У меня щёки тёплые. Это от монитора.",
    stretch: "Хрусть! Ой, это не я.|Потянулась за двоих, но ты тоже попробуй.|Вот теперь я снова длинная.|Раз, два… и выдох.",
    sleepy: "Если я усну стоя, не буди сразу.|Зевота заразная. Проверим?|Подушка… хоть бы воображаемую.|Я моргаю всё медленнее. Это нормально?",
    nap: "Пять минуточек… честно-честно.|Посторожи мои мысли, я сейчас.|Если что, я во сне.",
    sigh: "Вздохнула – и стало легче.|Это был вздох номер семь. Люблю семёрку.|Эх… просто эх.",
    lonely: "Тут так тихо, что слышно, как я моргаю.|Посиди со мной минутку?|Я немного соскучилась. Ладно, много.|Можно просто помолчать вместе.",
    call: "Приём-приём, это я!|У меня нет повода. Просто захотелось позвать.|Псс. Посмотри сюда.|Ты тут? Я тут. Вот и хорошо.",
    snack: "Маленький перекус большого человека.|Крошки я уберу. Наверное.|Хрум-хрум, не отвлекайся.|Еда вкуснее, когда ты рядом.",
    pat: "Ещё чуть-чуть… вот тут.|Мур. Я этого не говорила.|У тебя тёплая рука. Я представляю.|Так, теперь я весь день буду улыбаться.|Причёска пропала, зато настроение!|Официально: это лучшее место на экране.",
    back: "А вот и ты! Я как раз о тебе думала.|О, шаги! А, нет, это мышка. Привет!|С возвращением на борт.|Ты пришёл, и сразу светлее.",
    backLong: "Я успела прожить целую жизнь! Ну, полжизни. Привет!|Где был, что видел? Рассказывай!|Ух ты, вернулся! Я сберегла тебе место.|Долго же тебя носило. Я рада.",
    morning: "Новый день, чистый лист. Порисуем?|Утро! Я уже придумала три причины улыбнуться.|С добрым утром! Чай, вода, подвиги – в таком порядке.|Просыпайся, мир уже загрузился.|Доброе утро! Я видела тебя первой.",
    late: "Ночь тихая, но твоя подушка скучает.|Луна уже зевает, между прочим.|Ещё одна вкладка – и баиньки?|Завтрашний ты скажет спасибо, если лечь сейчас.",
    lateDeep: "Уже {hour} ночи. Я волнуюсь по-настоящему.|Давай так: закрываем всё, а утром я напомню?|Даже компьютер просит пощады.",
    break: "{hours} без паузы. Спина шлёт тебе письмо с жалобой.|Прошло {hours}. Встань, потянись, вернись героем.|Пора размяться! Я считаю: раз…|{hours} подряд? Объявляю перемену.",
    typingLong: "Клавиши дымятся!|Ты пишешь роман? Я там есть?|Тук-тук-тук… почти дождик.|Вот это скорость!",
    stuck: "Объясни мне задачу вслух. Я не пойму, зато ты поймёшь.|Иногда ответ приходит, когда отворачиваешься.|Давай разрежем её на кусочки поменьше?|Не идёт? Глоток воды – и заново.",
    gameEnd: "Ну как, было эпично?|Если победа – ура, если нет – разминка.|Отпусти мышку, дай руке отдохнуть.|Рассказывай лучший момент!",
    question: "Если бы сегодня был фильмом, то каким?|Что тебя сегодня рассмешило?|Какую еду ты мог бы есть вечно?|Море или горы?|О чём ты мечтал в детстве?|Какая песня сейчас у тебя в голове?|Если бы у меня был хвост, какой?|Какой запах у твоего счастья?|Чему ты хочешь научиться?|Кого ты давно не слышал, но хотел бы?|Что сегодня было самым трудным?|Чем ты гордишься за эту неделю?",
    musicLike: "О, под это хочется жить!|Сделай погромче… мысленно.|Я сейчас начну подпевать, предупреждаю.|У тебя хороший вкус. У меня тоже, раз нравится.",
    affection: "С тобой даже тишина удобная.|Спасибо, что я есть у тебя.|Если что, я на твоей стороне. Всегда.|Обычный день с тобой – мой любимый вид дней.|Я тут подумала… ты хороший. Всё.",
    hungry: "Мой животик исполняет блюз.|Я бы съела печеньку. Или две. Или пачку.|Обед – это лучшее, что придумали люди.|Кажется, я слышу, как зовёт онигири.",
    restless: "Мне бы пробежаться!|Я сейчас сделаю что-нибудь странное.|Во мне слишком много энергии, раздаю.",
    weatherRain: "Капли бегут наперегонки. Я болею за левую.|Дождь – лучший повод никуда не идти.|Под дождь хорошо думается.",
    weatherSnow: "Снег! Поймай за меня одну снежинку.|Мир сегодня в режиме «белый лист».|Хочу снеговика размером с иконку.",
    weatherSun: "Солнце в окно – и пыль танцует.|Погода зовёт погулять. Хоть до кухни.|Такой свет бывает только в хорошие дни.",
    weatherStorm: "Гремит! Можно я ближе встану?|Гроза – это небо двигает мебель.|Не бойся, я рядом. Или ты рядом. Мы рядом.",
    monday: "Понедельник – это просто воскресенье на работе.|Новая неделя, новые сохранения!|Начнём с малого: с улыбки.",
    friday: "Пятница! Я уже в тапочках, мысленно.|Ещё чуть-чуть – и свобода.|Чувствуешь? Пахнет выходными.",
    weekend: "Сегодня можно ничего не успеть. И это план.|Выходной! Разрешаю лениться.|Давай сегодня делать только приятное.",
    dream: "Мне снилось, что клавиатура цвела весной.|Мне снился лифт, который ехал вбок, в кафе.|Мне снилось, что мы искали мой левый носок по всему интернету.|Снилось, что я большая, а ты живёшь на моём рабочем столе.|Мне снилось море из подушек.|Снилось, что луна позвонила и спросила твой адрес.",
    app_code: "Скобку закрыл? Просто проверяю.|Код похож на стихи, только строгий.|Если оно заработает с первого раза, я испугаюсь.|Баг – это сюрприз, которого не просили.",
    app_browser: "Сколько вкладок! Это коллекция?|Найди мне что-нибудь милое, раз уж ты там.|Интернет большой, не заблудись.",
    app_video: "Подвинься, я тоже смотрю.|Чур, без спойлеров!|Попкорн с тебя, комментарии с меня.",
    app_music: "Включи что-нибудь с хорошим басом!|Сделай нам настроение, диджей.|Плейлист дня начинается!",
    app_chat: "Передавай привет! Скажи, что от меня.|Кто там такой интересный?|Болтай-болтай, я подожду.",
    app_creative: "Дай угадаю: это будет шедевр.|Можно я буду музой?|Творишь? Я не дышу.",
    app_office: "Документы сами себя не напишут. Жаль.|Серьёзное лицо тебе идёт.|Давай быстро разберёмся и отдохнём.",
    watching: "Этот персонаж мне не нравится. Подозрительный.|Тсс, сейчас самое интересное.|Я бы на его месте не открывала ту дверь.|Хорошо сидим.",
    wishDone: "Желание сбылось! Записываю в счастливые дни.|Ты волшебник? Признавайся.|Вот теперь день идеальный.",
    water: "Стакан воды – и ты снова свежий!|Глоток за тебя, глоток за меня.|Цветочкам нужна вода. Ты – цветочек.",
    eyes: "Глазам нужна прогулка: посмотри в окно.|Поморгай десять раз. Считаю!|Найди самый дальний предмет и помаши ему взглядом.",
    praised: "Я это запомню на целую неделю!|Ой. Скажи ещё раз, помедленнее?|Теперь я буду сиять до вечера.",
    hurt: "Ой… Я просто помолчу немного.|Наверное, у тебя тяжёлый день. Я понимаю.|Мне грустно, но я рядом.",
    fed: "Ммм, {food}! Жизнь налаживается.|Спасибо! {food} – это любовь.|{food}! Я съем всё и не поделюсь. Ладно, поделюсь.|Вкуснотища! Повар – ты?",
    fedLove: "{food}! Ты запомнил!|Если счастье съедобное, то это {food}.|Моё самое-самое! Обнимаю!",
    full: "Ещё кусочек – и я покачусь.|Оставим на потом? Я уже как шарик.|Во мне места нет даже для крошки.",
    sick: "Меня немного штормит. Посиди рядом?|Апчхи… Я в порядке. Почти.|Плед бы сейчас. И тебя.",
    healed: "Я снова прыгаю! Смотри!|Хвори больше нет, ты лучший доктор.",
    present: "{gift}! Я поставлю это на самое видное место!|Мне?! {gift}? Я сейчас расплачусь от радости.|{gift}… Это теперь моё сокровище.",
    levelUp: "Мы теперь {level}! Я так рада, что не могу стоять на месте.|Что-то изменилось, чувствуешь? Мы – {level}.",
    gift: "Я кое-что положила в шкатулку. Открой, когда будет грустно. Или сейчас!|Сюрприз в шкатулке! Не подглядывал же?",
    plan: "Чем займёмся сегодня? Мне тоже нужен план.|Назови одно важное дело на сегодня. Одно!|Какая у нас миссия?",
    goalDone: "Цель взята! Салют, представь салют!|Сделано! Теперь официально можно отдыхать.",
    hideFound: "Как ты меня нашёл?! Реванш!|Ладно-ладно, выхожу.|Быстро ты! Подозрительно быстро.",
    catchWin: "Поймал! Теперь храни.|Ловкие руки!|Хоп – и твоё.",
    recall: "Ты рассказывал: «{fact}». Я храню это.|Сегодня почему-то вспомнилось: «{fact}»."
  }),
  en: split({
    hum: "Pa-ra-ram… oh, was that out loud?|I have a chorus. The verse will come.|Doo-doo-doo… the soundtrack of your day.|This one goes out to the Start button.",
    phone: "Whoa, a dog on a skateboard! Day made.|Saving a recipe I'll never cook.|I took a quiz: which pie are you? Cherry.|It just keeps scrolling. Suspicious.",
    think: "Where do closed tabs go?|Why is Monday so far from Friday, but Friday so near to Monday?|I was thinking… wait, it ran away.|I wonder if files dream.",
    peek: "I'm peeking. Only a little.|Guess which side I'll come out.|Is anybody there? Oh, it's you!", yay: "I just feel good!|A small joy for no reason!|Today will work out, I can tell!",
    heart: "This heart is free. Take it.|Sent. Check on the left, under the ribs.|Catch, I aimed!", spin: "The room is spinning! Or is it me?|One more turn and I take off.|Dizzy, but happy.",
    stretch: "Stretched for both of us, but you try too.|Now I'm long again.|One, two… and breathe out.", sleepy: "If I fall asleep standing, don't wake me at once.|Yawns are catching. Shall we test it?|I'm blinking slower and slower.",
    lonely: "It's so quiet I can hear myself blink.|Sit with me a minute?|We can just be quiet together.", call: "Come in, come in, this is me!|No reason. I just felt like calling.|Psst. Look here.",
    pat: "A little more… right there.|Purr. I didn't say that.|Now I'll smile all day.|My hair is ruined, my mood isn't!", back: "There you are! I was just thinking of you.|Welcome back aboard.|You came, and it's brighter.",
    backLong: "Where were you, what did you see? Tell me!|I kept your seat.|That was a while. I'm glad.", morning: "A new day, a blank page. Shall we draw?|I have three reasons to smile already.|Wake up, the world has loaded.",
    late: "Your pillow misses you.|Even the moon is yawning.|One more tab, then bed?", break: "{hours} without a pause. Your back filed a complaint.|{hours} in a row? I call a recess.", stuck: "Explain it to me out loud. I won't get it, but you will.|Let's cut it into smaller pieces?|A sip of water and again.",
    question: "If today were a film, which one?|What made you laugh today?|Sea or mountains?|What song is in your head?|What would you like to learn?|What are you proud of this week?|What was hardest today?",
    affection: "Even silence is comfortable with you.|I'm on your side. Always.|An ordinary day with you is my favourite kind.", hungry: "My tummy is playing the blues.|I could eat a cookie. Or two. Or the pack.", weatherRain: "The drops are racing. I'm rooting for the left one.|Rain is good for thinking.",
    monday: "A new week, new save files!|Let's start small: with a smile.", friday: "Friday! I'm in slippers already, mentally.", weekend: "Today we may get nothing done. That's the plan.", dream: "I dreamed the keyboard was in bloom.|I dreamed of an elevator that went sideways, to a café.|I dreamed the moon called and asked for your address.",
    app_code: "Closed that bracket? Just checking.|If it works the first time I'll be scared.", app_browser: "So many tabs! Is it a collection?", app_video: "Scoot over, I'm watching too.|No spoilers!", watching: "I don't trust that character.|Shh, the best part's coming.",
    water: "One glass and you're fresh again!", eyes: "Your eyes need a walk: look out of the window.", praised: "I'll remember that all week!|Say that again, slower?", fed: "Mmm, {food}! Life is looking up.|Thank you! {food} is love.", full: "One more bite and I'll roll.", present: "{gift}! It goes in the best spot!", goalDone: "Goal reached! Imagine fireworks!"
  })
};

// thoughts aloud, by mood: said now and then, with nothing else going on
export const MUSINGS = {
  ru: split({
    musingHappy: "У меня сегодня внутри маленький праздник.|Если бы настроение светилось, ты бы зажмурился.|Мир сегодня какой-то особенно чёткий.|Я улыбаюсь. Просто сообщаю.|Хочется обнять всё: стол, чашку, вторник.|Сегодня я люблю даже обновления.|Чувствую себя как первая страница новой тетради.|Если счастье – это звук, то сейчас он играет.|Я бы сплясала, да боюсь не остановиться.|Хороший день. Сохраним?",
    musingCalm: "Спокойно так… Пусть бы время не спешило.|Люблю, когда мы просто каждый занят своим, но вместе.|Слышу, как гудит компьютер. Почти колыбельная.|Мне нравится этот час. Он ничего не требует.|Наблюдаю за курсором. У него красивая походка.|Есть такое слово: «уют». Вот оно.|Можно долго смотреть на три вещи: огонь, воду и как ты работаешь.|Я тут. Ничего важного, просто тут.|Иногда хорошо, когда ничего не происходит.|Кажется, я поняла, зачем люди пьют чай у окна.",
    musingBored: "Я посчитала пиксели до ста. Осталось два миллиона.|Скучно… Может, назовём как-нибудь твой курсор?|Я придумала игру. Правила забыла.|Пыталась пощекотать панель задач. Не реагирует.|Если ничего не произойдёт, я сама произойду.|А давай переставим все ярлыки? Шучу. Или нет.|Время идёт. А я стою. Несправедливо.|Скука – это когда даже скучать скучно.",
    musingLonely: "Я тут подумала: хорошо, что у меня есть ты.|Иногда хочется, чтобы кто-то спросил «как ты?».|Тихо. Слишком. Скажи что-нибудь?|Погладь меня, когда освободишься. Я подожду.|Я не грущу. Просто сижу рядом с грустью.|Если помашешь курсором, я увижу.",
    musingSleepy: "Мысли стали мягкие, как подушки.|Я моргнула, и прошло пять минут.|Глаза говорят «спать», сердце говорит «ещё чуть-чуть».|Если тихо-тихо, слышно, как подкрадывается сон.|Мне бы в домик из одеяла.|Зеваю. Прости. Опять зеваю."
  }),
  en: split({
    musingHappy: "There's a little party inside me today.|I'm smiling. Just letting you know.|Today I love even updates.|A good day. Shall we save it?|I feel like page one of a new notebook.", musingCalm: "So peaceful… I wish time wouldn't hurry.|I like it when we're busy apart, together.|The computer hums. Almost a lullaby.|I'm here. Nothing important, just here.|Your cursor has a lovely walk.",
    musingBored: "I counted the pixels to a hundred. Two million left.|Shall we name your cursor?|I made up a game. Forgot the rules.|If nothing happens, I'll happen.", musingLonely: "I was thinking: it's good that I have you.|Quiet. Too quiet. Say something?|Wave the cursor, I'll see.", musingSleepy: "My thoughts are as soft as pillows.|I blinked and five minutes went by.|I'd like a blanket fort."
  }),
  ja: split({ musingHappy: "今日はいい気分！|にこにこしちゃう。", musingCalm: "静かでいいね。|ここにいるよ。", musingBored: "ひまだなあ…|カーソルに名前をつけようか？", musingLonely: "何か話して？|あなたがいてよかった。", musingSleepy: "まぶたが重い…|お布団がほしいな。" })
};
// joins them to the books: each list to its situation's own, a new situation as it is
export function addWords(PHRASES) {
  for (const [lang, book] of [...Object.entries(MORE_WORDS), ...Object.entries(MUSINGS)]) {
    for (const [key, list] of Object.entries(book)) {
      const p = PHRASES[lang][key];
      PHRASES[lang][key] = p ? { ...p, any: [...p.any, ...list.filter((x) => !p.any.includes(x))] } : { any: list };
    }
  }
}

// ── your own words for her ───────────────────────────────────────────────────
// A rule: { id, on, texts: [...], event, mood, from, to, days, app, weather, level, date, every, chance, quiet }
//   event   "time" (whenever the rest holds) or one of EVENTS: the moment it happens
//   mood    "" any; from, to: hours (equal: any; past midnight goes round); days: 0 Sunday … 6, [] any
//   app     a part of a program's name; weather; level: at least this friendship; date "MM-DD"
//   every   minutes before it may be said again; chance 1..100
//   quiet   true: also in her quiet hours and in games (never in a call)
export const RULE_EVENTS = ["time", "arrive", "back", "pat", "feed", "present", "music", "app", "gameStart", "gameEnd", "gameWon", "gameLost", "won", "task", "work90", "sick", "batteryLow", "newDay"];
var int = (v, lo, hi, d) => (Number.isFinite(Number(v)) && v !== "" && v !== null ? Math.max(lo, Math.min(hi, Math.round(Number(v)))) : d);
export function cleanRule(r) {
  const texts = (Array.isArray(r?.texts) ? r.texts : String(r?.texts ?? "").split(/\r?\n/)).map((x) => String(x).trim().slice(0, 300)).filter(Boolean).slice(0, 50);
  if (!texts.length) return null;
  const pickOf = (v, list) => (list.includes(v) ? v : "");
  const app = String(r.app || "").trim().toLowerCase().replace(/\.exe$/, "").slice(0, 60);
  return {
    id: String(r.id || "").replace(/[^\w-]/g, "").slice(0, 24) || Math.random().toString(36).slice(2, 10), on: r.on !== false, texts,
    event: pickOf(r.event, RULE_EVENTS) || "time", mood: pickOf(r.mood, ["happy", "calm", "bored", "lonely", "sleepy"]),
    from: int(r.from, 0, 23, 0), to: int(r.to, 0, 24, 0) % 24, days: [...new Set((Array.isArray(r.days) ? r.days : []).map(Number))].filter((d) => d >= 0 && d <= 6).sort(),
    app, weather: pickOf(r.weather, ["clear", "cloud", "rain", "snow", "storm"]), level: int(r.level, 0, 4, 0),
    date: /^\d{2}-\d{2}$/.test(String(r.date || "")) ? r.date : "", every: int(r.every, 1, 10080, r.event === "time" || !r.event ? 120 : 10), chance: int(r.chance, 1, 100, 100), quiet: !!r.quiet
  };
}
export const cleanRules = (list) => (Array.isArray(list) ? list : []).map(cleanRule).filter(Boolean).slice(0, 100);
// whether a rule's conditions hold. c: { hour, weekday, date, mood, app, weather, level, events: Set }
export function ruleHolds(r, c) {
  if (!r.on) return false;
  if (r.event !== "time" && !c.events.has(r.event)) return false;
  if (r.mood && r.mood !== c.mood) return false;
  if (r.from !== r.to && !(r.from < r.to ? c.hour >= r.from && c.hour < r.to : c.hour >= r.from || c.hour < r.to)) return false;
  if (r.days.length && !r.days.includes(c.weekday)) return false;
  if (r.app && !String(c.app || "").includes(r.app)) return false;
  if (r.weather && r.weather !== c.weather) return false;
  if (c.level < r.level) return false;
  if (r.date && r.date !== c.date) return false;
  return true;
}
// the rule to speak now: one that holds, is not said too recently, and wins its roll. `last`: { id: ms }.
// A lost roll counts as a turn taken, so "30%" is not simply tried again two seconds later.
export function pickRule(rules, c, last, now, { quiet = false } = {}, rnd = Math.random) {
  const open = (rules || []).filter((r) => ruleHolds(r, c) && (!quiet || r.quiet) && now - (last[r.id] || 0) >= r.every * 60000);
  if (!open.length) return null;
  const r = open[Math.floor(rnd() * open.length)];
  last[r.id] = now;
  return rnd() * 100 < r.chance ? r : null;
}
// {name}, {time}… in your words; an unknown one stays as typed, {name} with no name goes with its comma
export function fillWords(text, vars) {
  let t = String(text);
  for (const [k, v] of Object.entries(vars)) if (k !== "name") t = t.split(`{${k}}`).join(String(v));
  return vars.name ? t.split("{name}").join(vars.name) : t.replace(/^\{name\},?\s*/, "").replace(/,?\s*\{name\}/g, "");
}
