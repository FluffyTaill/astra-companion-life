// Capability presentation only. The backend owns detection and enforcement.
// Existing (especially Windows) clients keep their behaviour if no Linux contract is supplied.
const CLPlatform = (() => {
  const names = {
    ru: { desktopOverlay:"игры на рабочем столе", screenshots:"снимки экрана", clipboard:"системный буфер обмена", desktopOpen:"открытие файлов и ссылок", media:"музыка и медиаклавиши", foreground:"активное окно", idle:"простой/активность", mic:"состояние микрофона", volume:"громкость", battery:"батарея", windows:"список окон", engine:"команды движка Astra", packWrite:"изменение набора анимаций", shutdown:"выключение ПК", notifications:"уведомления", wallpaper:"смена обоев", screenOff:"выключение экрана", pointer:"системный курсор", presence:"присутствие пользователя" },
    en: { desktopOverlay:"desktop games", screenshots:"screen capture", clipboard:"system clipboard", desktopOpen:"opening files and links", media:"music and media keys", foreground:"active window", idle:"idle/activity detection", mic:"microphone status", volume:"volume", battery:"battery", windows:"window list", engine:"Astra engine commands", packWrite:"animation pack changes", shutdown:"system shutdown", notifications:"notifications", wallpaper:"wallpaper changes", screenOff:"display power", pointer:"system pointer", presence:"user presence" }
  };
  const text = {
    ru: { partial: "Linux: некоторые системные функции недоступны.", fallback: "Игры на рабочем столе недоступны в этой сессии Linux. Прятки и сердечко открываются на игровом поле; монетки и прогресс сохраняются.", hide:"Прятки на поле", catch:"Сердечко на поле", unavailable:"Недоступно в текущей сессии Linux", copyManual:"Текст готов — скопируй его вручную.", guestManual:"Карточка готова — скопируй текст вручную.", reminder:"Напоминания сохраняются. Системные уведомления недоступны; голос Astra и список напоминаний остаются.", watching:"Просмотр вместе работает без снимков экрана; она не видит изображение.", pathHint:"По одному в строке: адрес сайта (https://…) или полный путь (/home/…). Не больше восьми. Ничего другого она не откроет.", available:"Доступно", unavailableTitle:"Недоступно", unavailableSetup:"Системные возможности", captureOff:"Автоматические снимки экрана в этой сессии Linux отключены. Сохранённая настройка не изменена.", present:"Настройка сохранена, но не действует в этой сессии.", boardStatus:"Игровое поле" },
    en: { partial:"Linux: some system features are unavailable.", fallback:"Desktop games are unavailable in this Linux session. Hide and Seek and Catch the Heart run on their boards; coins and progress are preserved.", hide:"Hide and Seek on board", catch:"Heart on board", unavailable:"Unavailable in this Linux session", copyManual:"Text is ready — copy it manually.", guestManual:"Card is ready — copy the text manually.", reminder:"Reminders are saved. System notifications are unavailable; Astra's voice and the reminder list remain.", watching:"Watching together works without screenshots; she cannot see the screen.", pathHint:"One per line: a URL (https://…) or absolute path (/home/…). Eight at most. She opens nothing else.", available:"Available", unavailableTitle:"Unavailable", unavailableSetup:"System capabilities", captureOff:"Automatic screen capture is disabled in this Linux session. Your saved setting is unchanged.", present:"The setting is saved but does not apply in this session.", boardStatus:"Game board" }
  };
  const caps = state => state?.platformCapabilities;
  const linux = state => caps(state)?.platform === "linux";
  const words = language => text[language === "ru" ? "ru" : "en"];
  const list = language => names[language === "ru" ? "ru" : "en"];
  const available = (state, keys) => !linux(state) || [].concat(keys || []).every(k => caps(state)[k] === true);
  const missing = (state, keys) => linux(state) ? [].concat(keys || []).filter(k => caps(state)[k] !== true) : [];
  const reason = (state, keys, language) => {
    const absent = missing(state, keys);
    return absent.length ? words(language).unavailable + ": " + absent.map(k => list(language)[k] || k).join(", ") + "." : "";
  };
  function gameKind(state, kind) {
    if (available(state,"desktopOverlay")) return kind;
    return kind === "hide" ? "hide-board" : kind === "catch" ? "catch-board" : kind;
  }
  const labels = (state, language) => {
    const known = Object.keys(list(language));
    return {available: known.filter(k => available(state,k)).map(k => list(language)[k]), unavailable:known.filter(k => !available(state,k)).map(k => list(language)[k])};
  };
  return {linux,available,missing,reason,words,list,labels,gameKind};
})();
