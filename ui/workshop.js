// Workshop uses the main page's current theme and its ordinary bridge, with no external assets.
const WORKSHOP_I18N = {
  ru: {
    title: "Мастерская", hint: "Каждая новая находка один раз приносит материалы. Найденные вещи остаются на полке. Монеты можно потратить на нужные материалы, чертежи и сборку подарков.",
    material: "Материалы", buy: "Купить 1", recipe: "Чертежи и рецепты", unlock: "Открыть рецепт", craft: "Собрать и подарить", owned: "Уже собрано", today: "Сегодня подарено", daily: "Раз в день", done: "Готово", gift: "Подарок собран",
    shelf: "Подарки ручной работы", shelfHint: "Подарки остаются у неё и дают полезные эффекты. Это предметы коллекции, а не аксессуары 3D-модели.", empty: "Здесь появятся ваши подарки, сделанные в мастерской.", earned: (n) => `Находок принесли материалы: ${n}`,
    joy: (n) => `+${n} к радости`, count: (n) => `Подарено: ${n}`, locked: "Доступен после покупки рецепта", short: "Не хватает", open: "Открыть мастерскую",
    faults: { stale: "Данные обновились. Проверь баланс и попробуй снова.", unknown: "Такого предложения нет.", coins: "Не хватает монет.", full: "Склад заполнен.", locked: "Сначала открой рецепт.", materials: "Не хватает материалов.", crafted: "Этот подарок уже есть.", opened: "Рецепт уже открыт.", spirit: "Сейчас подарить не получится.", today: "Сегодня уже использовано.", night: "Доступно с 20:00 до 06:00." },
    autonomous: "Использует подарки сама", autonomousHint: "После получения подарка ждёт 45–120 минут, потом выбирает подходящий момент. Между действиями — пауза 45–90 минут. В твоё отсутствие действует тихо. Не мешает работе, играм и тихому режиму.", enabled: "Включено", disabled: "Выключено", self: "Она использовала сама", manual: "Ручное использование", passive: "Постоянный эффект активен", used: "На сегодня использовано", night: "Доступно с 20:00 до 06:00", full: "Склад заполнен", next: "Следующий материал", useDone: "Использовано", fail: "Не удалось выполнить действие."
  },
  en: {
    title: "Workshop", hint: "Every new discovery supplies materials once. Your keepsakes stay on the shelf. Spend coins on specific materials, blueprints and crafting gifts.",
    material: "Materials", buy: "Buy 1", recipe: "Blueprints and recipes", unlock: "Unlock recipe", craft: "Craft & gift", owned: "Already crafted", today: "Gifted today", daily: "Once a day", done: "Done", gift: "Gift crafted",
    shelf: "Handmade gifts", shelfHint: "Gifts stay with her and grant useful effects. They are collection items, not 3D avatar accessories.", empty: "Gifts you craft in the workshop will appear here.", earned: (n) => `${n} finds have provided materials`,
    joy: (n) => `+${n} joy`, count: (n) => `Gifted: ${n}`, locked: "Unlock this recipe first", short: "Missing", open: "Open workshop",
    faults: { stale: "The data has updated. Check your balance and try again.", unknown: "Unknown offer.", coins: "Not enough coins.", full: "Material storage is full.", locked: "Unlock this recipe first.", materials: "Not enough materials.", crafted: "You already have this gift.", opened: "Recipe already unlocked.", spirit: "Cannot give a gift right now.", today: "Already used today.", night: "Available 20:00–06:00." },
    autonomous: "Uses gifts herself", autonomousHint: "Waits 45–120 minutes after crafting, then chooses a suitable moment. At least 45–90 minutes between actions. Uses gifts silently while you are away. Respects work, games and quiet time.", enabled: "On", disabled: "Off", self: "She used it herself", manual: "Used manually", passive: "Permanent effect active", used: "Used today", night: "Available 20:00–06:00", full: "Storage full", next: "Next material", useDone: "Used", fail: "Could not complete the action."
  }
};
const workshopText = () => WORKSHOP_I18N[lang] || WORKSHOP_I18N.en;
const workshopData = () => J().workshop || { materials: [], recipes: [], rev: 0, coins: st.coins || 0 };
let workshopBusy = false;
function workshopUse(r, L) {
  if (!r.use) return r.passive ? `<div class="workshop-done">✓ ${esc(L.passive)}</div>` : "";
  const u = r.use, state = u.used ? L.used : u.night ? L.night : u.full ? L.full : "";
  return `<div class="workshop-use">${u.next && !u.used ? `<span class="muted">${esc(L.next)}: ${esc(u.next)}</span>` : ""}
    ${u.detail ? `<div class="workshop-detail"><span class="muted">${esc(u.source === "auto" ? L.self : L.manual)} · ${esc(u.lastDay || "")}</span><br>${esc(u.detail)}</div>` : ""}
    ${state ? `<div class="workshop-done">${esc(state)}</div>` : `<button class="btn primary" data-workshop-use="${esc(r.id)}" ${workshopBusy || !u.ready ? "disabled" : ""} onclick="runWorkshop('use','${r.id}')">${esc(u.label)}</button>`}</div>`;
}
function workshopShelf() {
  const L = workshopText(), gifts = workshopData().recipes.filter((r) => r.latest);
  return `<div class="card workshop-shelf"><h2>${esc(L.shelf)}</h2><p class="muted">${esc(L.shelfHint)}</p>
    ${gifts.length ? `<div class="workshop-decor">${gifts.map((r) => `<article><span class="workshop-icon" aria-hidden="true">${r.icon}</span><b>${esc(r.name)}</b><span class="muted">${esc(r.latest.day)}${r.repeat ? ` · ${esc(L.count(r.latest.count))}` : ""}</span><div class="workshop-effect">${esc(r.effect || "")}</div>${workshopUse(r,L)}</article>`).join("")}</div>` : `<div class="muted">${esc(L.empty)}</div>`}
    <button class="btn" style="margin-top:12px" onclick="openWindow('workshop')">${esc(L.open)}</button></div>`;
}
function workshopCard() {
  const L = workshopText(), W = workshopData(), C = W.coins || 0;
  const disabled = (v) => workshopBusy || v ? "disabled" : "";
  return `<div class="card workshop">
    <div class="workshop-head"><div><h2>${esc(L.title)}</h2><div class="muted">${esc(L.earned(W.credited || 0))}</div></div><b class="workshop-balance">${T("coins")(C)}</b></div>
    <p class="muted">${esc(L.hint)}</p>
    <div class="workshop-auto"><div><b>${esc(L.autonomous)}</b><p class="muted">${esc(L.autonomousHint)}</p></div><button class="btn" aria-pressed="${W.automatic !== false}" data-workshop-auto="true" ${disabled(false)} onclick="runWorkshop('auto','auto',${W.automatic === false})">${esc(W.automatic === false ? L.disabled : L.enabled)}</button></div>
    <h2>${esc(L.material)}</h2>
    <div class="workshop-grid materials">${W.materials.map((m) => `<article><div class="workshop-item-title"><span class="workshop-icon" aria-hidden="true">${m.icon}</span><b>${esc(m.name)}</b><strong>${m.have}</strong></div><button class="btn" data-workshop-buy="${esc(m.id)}" ${disabled(C < m.cost || m.full)} onclick="runWorkshop('buy','${m.id}')">${esc(L.buy)} · ${T("cost")(m.cost)}</button></article>`).join("")}</div>
    <h2>${esc(L.recipe)}</h2>
    <div class="workshop-grid recipes">${W.recipes.map((r) => {
      const owned = !!r.latest && !r.repeat, today = r.repeat && r.latest?.day === W.day;
      const noMaterials = r.needs.some((x) => x.have < x.count);
      return `<article class="workshop-recipe${owned ? " complete" : ""}"><div class="workshop-item-title"><span class="workshop-icon" aria-hidden="true">${r.icon}</span><b>${esc(r.name)}</b></div>
      <p class="muted">${esc(r.text)}</p><div class="workshop-ingredients">${r.needs.map((x) => `<span class="${x.have < x.count ? "missing" : ""}" title="${esc(x.name)}">${x.icon} ${x.have}/${x.count} <span>${esc(x.name)}</span></span>`).join("")}</div>
      <div class="workshop-effect">${esc(r.effect || "")}</div>
      <div class="workshop-reward">${esc(L.joy(r.joy))}${r.repeat ? ` · ${esc(L.daily)}` : ""}</div>
      ${owned ? `<div class="workshop-done">✓ ${esc(L.owned)}</div>${workshopUse(r,L)}`
        : today ? `<div class="workshop-done">✓ ${esc(L.today)}</div>`
        : !r.opened ? `<div class="muted">${esc(L.locked)} · ${esc(L.craft)} ${T("cost")(r.cost)}</div><button class="btn" data-workshop-unlock="${esc(r.id)}" ${disabled(C < r.unlock)} onclick="runWorkshop('unlock','${r.id}')">${esc(L.unlock)} · ${T("cost")(r.unlock)}</button>`
        : `<button class="btn primary" data-workshop-craft="${esc(r.id)}" ${disabled(!r.ready)} onclick="runWorkshop('craft','${r.id}')">${esc(L.craft)} · ${T("cost")(r.cost)}</button>${noMaterials ? `<span class="muted">${esc(L.short)}: ${r.needs.filter((x) => x.have < x.count).map((x) => esc(x.name)).join(", ")}</span>` : ""}`}
      </article>`;
    }).join("")}</div></div>${workshopShelf()}`;
}
async function runWorkshop(action, id, enabled) {
  if (workshopBusy) return;
  const L = workshopText(), W = workshopData();
  workshopBusy = true;
  render();
  try {
    const r = await call("workshopAction", { action, id, rev: W.rev, character: st.character, ...(action === "auto" ? { enabled } : {}) });
    toast(r?.ok ? (r.used ? (r.detail || L.useDone) : r.gift ? L.gift : L.done) : L.faults[r?.why] || L.fail);
  } catch {
    toast(L.fail);
  } finally {
    workshopBusy = false;
    await refresh();
  }
}
