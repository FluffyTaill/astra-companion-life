/* One board, mounted either in the desktop widget or in Companion Life's Games dialog. */
const HideGame = (() => {
  const copy = {
    ru: { title: "Прятки", how: "Ищи окно, в котором загорелся свет. Наведи курсор или нажми, пока он не погас.", start: "Начать", again: "Ещё раз", close: "Закрыть", room: "Игровое поле: четыре окна", target: "Окно со светом", hiding: "Она прячется…", peek: "Свет зажёгся!", count: (i) => `Появление ${i} из 3`, win: "Попалась!", miss: "Не успел. Она спряталась!", busy: "Уже идёт игра в другом окне.", work: "Astra выполняет задачу. Игра доступна после завершения.", off: "Сначала включи Companion Life.", lost: "Не удалось связаться с плагином. Попробуй ещё раз.", portrait: "Добавить PNG", remove: "Убрать PNG", portraitHelp: "Необязательно, только для выбранного персонажа.", badPng: "Нужен PNG до 1 МБ, не больше 1024 × 1024.", characterChanged: "Персонаж сменился. Открой игру заново." },
    en: { title: "Hide and Seek", how: "Find the window that lights up. Point or click before the light goes out.", start: "Start", again: "Play again", close: "Close", room: "Game board with four windows", target: "Lit window", hiding: "She's hiding…", peek: "A light is on!", count: (i) => `Peek ${i} of 3`, win: "You found her!", miss: "Too late. She got away!", busy: "A game is already running in another window.", work: "Astra is working. Try again after the task.", off: "Turn on Companion Life first.", lost: "Couldn't reach the plugin. Try again.", portrait: "Add PNG", remove: "Remove PNG", portraitHelp: "Optional, for the current character only.", badPng: "Use a PNG up to 1 MB and 1024 × 1024.", characterChanged: "The character changed. Reopen the game." },
  };
  function mount(root, options = {}) {
    const t = copy[options.language] || copy.en;
    const call = options.call || ((method, params) => window.astra.callBackend(method, params));
    const { preview = false, close } = options;
    root.setAttribute("lang", options.language === "ru" ? "ru" : "en");
    root.classList.add("hg");
    root.innerHTML = `<div class="hg-top"><strong>${t.title}</strong>${close ? `<button class="hg-close" aria-label="${t.close}">×</button>` : ""}</div>
      <p class="hg-how">${t.how}</p>
      <div class="hg-board" role="group" aria-label="${t.room}">${Array.from({ length: 4 }, (_, i) =>
        `<div class="hg-window"><div class="hg-glass"></div><button class="hg-target" data-spot="${i}" aria-label="${t.target}" hidden><img class="hg-portrait" alt="" hidden><span class="hg-curtain" aria-hidden="true"></span></button><div class="hg-sill"></div></div>`).join("")}</div>
      <div class="hg-foot"><span class="hg-status" role="status"></span><button class="hg-start" ${preview ? "disabled" : ""}>${t.start}</button></div>
      <div class="hg-options" hidden><label class="hg-import" title="${t.portraitHelp}">${t.portrait}<input class="hg-file" type="file" accept="image/png,.png"></label>
      <button class="hg-remove" type="button" hidden>${t.remove}</button></div>`;
    const targets = [...root.querySelectorAll(".hg-target")];
    const start = root.querySelector(".hg-start"), status = root.querySelector(".hg-status");
    const optionsRow = root.querySelector(".hg-options"), fileInput = root.querySelector(".hg-file");
    const remove = root.querySelector(".hg-remove"), portraits = targets.map((b) => b.querySelector("img"));
    let round, epoch, loop, hover, current, busy = false, disposed = false, keyboard = false, portraitInfo;
    const setPortrait = (png) => {
      for (const img of portraits) {
        img.hidden = !png;
        if (png) img.src = "data:image/png;base64," + png;
        else img.removeAttribute("src");
      }
    };
    for (const image of portraits) image.addEventListener("error", () => { image.hidden = true; });
    const tell = (s) => { if (status.textContent !== s) status.textContent = s; };
    const clearHover = () => { clearTimeout(hover); hover = undefined; };
    function reveal(spot) {
      if (current === spot) return;
      clearHover();
      current = spot;
      for (const [i, button] of targets.entries()) button.hidden = i !== spot;
      if (keyboard && spot !== undefined) targets[spot]?.focus({ preventScroll: true });
    }
    function end(line) {
      clearInterval(loop);
      reveal(undefined);
      round = null;
      setPortrait(null);
      tell(line);
      start.textContent = t.again;
      start.disabled = false;
      if (keyboard) start.focus({ preventScroll: true });
    }
    async function move(action, spot) {
      if (!round || disposed || busy) return;
      const id = round.id;
      busy = true;
      try {
        const r = await call("hideMove", { id, action, spot });
        if (disposed || round?.id !== id) return;
        if (!r.ok) end(t[r.note] || t.lost);
        else if (r.outcome === "win") end(t.win + (r.coins ? ` +${r.coins} 🪙` : ""));
        else if (r.outcome === "miss") end(t.miss);
      } catch {
        if (!disposed && round?.id === id) end(t.lost);
      } finally { busy = false; }
    }
    function tick() {
      if (!round || disposed) return;
      const now = performance.now() - epoch;
      if (now >= round.duration) {
        reveal(undefined);
        if (now >= round.duration + 450) move("finish");
        return;
      }
      const i = round.windows.findIndex((w) => now >= w.from && now < w.to);
      reveal(i < 0 ? undefined : round.windows[i].spot);
      tell(i < 0 ? t.hiding : `${t.peek} ${t.count(i + 1)}`);
    }
    for (const [spot, btn] of targets.entries()) {
      btn.addEventListener("click", () => { if (current === spot && round) move("hit", spot); });
      btn.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch" || current !== spot || !round || hover !== undefined) return;
        hover = setTimeout(() => {
          hover = undefined;
          if (current === spot && btn.matches(":hover")) move("hit", spot);
        }, 155);
      });
      btn.addEventListener("pointerleave", clearHover);
    }
    start.addEventListener("click", async (event) => {
      if (busy || round || preview || disposed) return;
      busy = true;
      keyboard = event.detail === 0;
      start.disabled = true;
      const sent = performance.now();
      try {
        const r = await call("hideStart", {});
        if (disposed) { if (r.ok) call("hideMove", { id: r.id, action: "cancel" }).catch(() => {}); return; }
        if (!r.ok) { end(t[r.note] || t.lost); return; }
        round = r;
        setPortrait(r.portrait);
        epoch = (sent + performance.now()) / 2;
        tick();
        loop = setInterval(tick, 45);
      } catch { if (!disposed) end(t.lost); }
      finally { busy = false; }
    });
    async function updatePortrait(action, file) {
      if (!portraitInfo?.character || busy || round || disposed) return;
      busy = true;
      start.disabled = true;
      fileInput.disabled = remove.disabled = true;
      try {
        let png;
        if (action === "set") {
          if (!file || file.size > 1024 * 1024) { tell(t.badPng); return; }
          png = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result).split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }
        if (disposed) return;
        const r = await call("hidePortraitSet", { character: portraitInfo.character, action, png });
        if (disposed) return;
        if (!r.ok) { tell(t[r.note] || t.lost); return; }
        remove.hidden = !r.hasPortrait;
        tell("");
      } catch { if (!disposed) tell(t.lost); }
      finally { busy = false; fileInput.disabled = remove.disabled = start.disabled = false; fileInput.value = ""; }
    }
    fileInput.addEventListener("change", () => updatePortrait("set", fileInput.files[0]));
    remove.addEventListener("click", () => updatePortrait("remove"));
    if (!preview) call("hidePortraitInfo", {}).then((r) => {
      if (disposed || !r?.character) return;
      portraitInfo = r;
      optionsRow.hidden = false;
      remove.hidden = !r.hasPortrait;
    }).catch(() => {});
    root.querySelector(".hg-close")?.addEventListener("click", close);
    if (preview) { reveal(1); targets[1].disabled = true; tell(t.peek); }
    return () => {
      disposed = true;
      clearInterval(loop);
      clearHover();
      const id = round?.id;
      round = null;
      if (id) call("hideMove", { id, action: "cancel" }).catch(() => {});
    };
  }
  return { mount };
})();
