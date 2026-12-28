// Existing desktop widget becomes a launcher; the actual game happens on the desktop.
(async () => {
  const root = document.getElementById("hide-widget"), demo = new URLSearchParams(location.search).has("sample");
  const call = (m, p = {}) => window.astra.callBackend(m, p);
  let lang = (navigator.language || "").startsWith("ru") ? "ru" : "en", widgetState;
  if (!demo) try { widgetState=await call("widgetState");lang = widgetState.lang || lang; } catch {}
  if(!demo && !CLPlatform.available(widgetState,"desktopOverlay")){const dispose=HideGame.mount(root,{language:lang,call});const hint=document.createElement("p");hint.className="hg-how";hint.textContent=CLPlatform.words(lang).fallback;root.prepend(hint);addEventListener("pagehide",dispose,{once:true});return;}
  const ru = lang === "ru";
  root.classList.add("hg");
  root.innerHTML = `<div class="hg-top"><strong>${ru ? "Прятки" : "Hide and Seek"}</strong></div>
    <p class="hg-how">${ru ? "Поймай три розовых следа из пяти!" : "Catch three of five pink clues!"}</p>
    <div class="hg-foot"><span class="hg-status" role="status"></span><button class="hg-start">${ru ? "Начать" : "Start"}</button></div>`;
  const button = root.querySelector("button"), status = root.querySelector("[role=status]");
  let busy = false, state, timer;
  function show(n) {
    state = n;
    const ongoing = n?.game, r = n?.gameResult, hide = r?.kind === "hide";
    button.disabled = !!n?.gameProgress?.cancelling || (!!ongoing && ongoing !== "hide");
    button.textContent = ongoing === "hide" ? (ru ? "Отмена" : "Cancel") : (ru ? "Начать" : "Start");
    status.textContent = ongoing === "hide" ? (n.gameProgress?.cancelling ? (ru ? "Завершаю…" : "Finishing…") : (ru ? "Следы: " : "Clues: ") + (n.gameProgress?.found ?? 0) + "/" + (n.gameProgress?.needed ?? 3) + (n.gameProgress?.hidden === false ? (ru ? " · аватар виден" : " · avatar visible") : ""))
      : hide && r.outcome === "win" ? (ru ? "Нашёл!" : "Found!") + (r.coins ? ` +${r.coins} 🪙` : "")
      : hide && r.outcome === "miss" ? (ru ? "Не успел!" : "Too late!")
      : hide && r.outcome === "cancelled" ? (r.note === "desktop" ? (ru ? "Ошибка запуска" : "Launch error") : (ru ? "Отменено" : "Cancelled")) : "";
  }
  if (demo) { button.disabled = true; return; }
  let polling = false;
  async function poll() {
    if (busy || polling) return;
    polling = true;
    try { show(await call("soulNow")); } catch {}
    finally { polling = false; }
  }
  button.addEventListener("click", async () => {
    if (busy) return;
    busy = true; button.disabled = true;
    try {
      const r = await call(state?.game === "hide" ? "cancelGame" : "desktopHideStart");
      if (!r.ok) status.textContent = ru ? "Сейчас нельзя начать игру" : "Cannot start right now";
      else show(await call("soulNow"));
    } catch { status.textContent = ru ? "Ошибка запуска" : "Launch error"; }
    finally { busy = false; button.disabled = !!state?.gameProgress?.cancelling || (!!state?.game && state.game !== "hide"); }
  });
  await poll();
  timer = setInterval(poll, 500);
  addEventListener("pagehide", () => clearInterval(timer), { once: true });
})();
