import { esc } from "./ui.js";
function searchText(s) {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/ё/g, "е");
}
function mountList(
  root,
  { items, filters = [], placeholder = "Название или текст", renderRow, pageSize = 12 },
) {
  let current = 0,
    results = [];
  const normalized = items.map((x) =>
    searchText(x.search ?? [x.title, x.by, x.line, x.ru, x.en, x.tag].filter(Boolean).join(" ")),
  );
  root.innerHTML = `<div class="list-controls"><label>Поиск<input data-find type="search" autocomplete="off" placeholder="${esc(placeholder)}"></label>${filters.map((f, i) => `<label>${esc(f.label)}<select data-f="${i}"><option value="">${esc(f.any || "Все")}</option>${f.options.map(([k, v]) => `<option value="${esc(k)}" ${f.selected === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`).join("")}</div><p class="list-total muted" role="status"></p><div class="list-results"></div><div class="list-pages"><button class="btn light" data-page="-1">Назад</button><span class="mono" aria-live="polite"></span><button class="btn light" data-page="1">Дальше</button></div>`;
  const rows = root.querySelector(".list-results"),
    pageBar = root.querySelector(".list-pages");
  function draw() {
    const pages = Math.max(1, Math.ceil(results.length / pageSize));
    current = Math.max(0, Math.min(current, pages - 1));
    rows.innerHTML = results.length
      ? results
          .slice(current * pageSize, (current + 1) * pageSize)
          .map(renderRow)
          .join("")
      : '<p class="panel">Совпадений нет. Измените запрос или фильтр.</p>';
    root.querySelector(".list-total").textContent = `Найдено: ${results.length.toLocaleString("ru")}`;
    pageBar.hidden = pages <= 1;
    pageBar.querySelector("span").textContent = `${current + 1} / ${pages}`;
    pageBar.querySelector('[data-page="-1"]').disabled = current === 0;
    pageBar.querySelector('[data-page="1"]').disabled = current === pages - 1;
  }
  function filter() {
    const text = searchText(root.querySelector("[data-find]").value.trim());
    const selected = [...root.querySelectorAll("select")].map((s) => s.value);
    results = items.filter(
      (x, i) =>
        normalized[i].includes(text) && filters.every((f, k) => !selected[k] || f.value(x) === selected[k]),
    );
    current = 0;
    draw();
  }
  function click(e) {
    const btn = e.target.closest("button[data-page]");
    if (btn) {
      current += Number(btn.dataset.page);
      draw();
      rows.scrollIntoView({ block: "start" });
    }
  }
  root.addEventListener("input", filter);
  root.addEventListener("click", click);
  filter();
  return () => {
    root.removeEventListener("input", filter);
    root.removeEventListener("click", click);
  };
}
export { mountList };
