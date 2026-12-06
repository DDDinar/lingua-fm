import { exercise } from "./culture-gaps.js";
import { quotes, cards } from "./library.js";
import { esc, studyText, icon, shuffled } from "./ui.js";
import { mountList } from "./browser-list.js";
import { workshop } from "./culture-workshop.js";
const kinds = {
  film: "Кино",
  music: "Песни",
  speech: "Выступления",
  literature: "Литература",
  poetry: "Поэзия",
};
let corpusPromise;
function collection() {
  corpusPromise ??= import("./corpus.js")
    .then(({ passages }) => {
      // Interleave sources so even the first selection contains different speakers and works.
      const groups = new Map();
      for (const p of passages) {
        const key = p.by + " " + p.title;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(p);
      }
      const archive = [];
      for (let i = 0, active = [...groups.values()]; active.length; i++) {
        active = active.filter((g) => i < g.length);
        for (const g of active) archive.push(g[i]);
      }
      return [...quotes, ...archive];
    })
    .catch((error) => {
      corpusPromise = undefined;
      throw error;
    });
  return corpusPromise;
}
function words(x) {
  return x.words || x.line.trim().split(/\s+/).length;
}
function lengthBand(x) {
  const n = words(x);
  return n <= 8 ? "short" : n <= 22 ? "medium" : "long";
}
function mountCulture(root, items, kind) {
  return mountList(root, {
    items,
    placeholder: "Фраза, автор или произведение",
    filters: [
      {
        label: "Жанр",
        selected: kind,
        options: [...new Set(items.map((x) => x.kind))].map((k) => [k, kinds[k] || k]),
        value: (x) => x.kind,
      },
      {
        label: "Длина",
        options: [
          ["short", "До 8 слов"],
          ["medium", "9–22 слова"],
          ["long", "От 23 слов"],
        ],
        value: lengthBand,
      },
    ],
    renderRow: (q) =>
      `<a class="collection-row" href="#culture/${esc(q.id)}"><div><span class="eyeline">${esc(kinds[q.kind] || q.kind)} · ${words(q)} сл.</span><h3 lang="en">${esc(q.line)}</h3><span class="muted">${esc(q.title)} · ${esc(q.by)}</span></div>${icon("chevron", 17)}</a>`,
  });
}
function detail(q, read, saved) {
  const objective = workshop(q);
  const label = kinds[q.kind] || q.kind;
  return `<article class="culture-detail">
    <a class="source" href="#culture/archive">К открытым фрагментам</a>
    <div class="transcript"><aside class="transcript-credit"><p>${esc(label)} / ${esc(q.year)}</p><h2>${esc(q.title)}</h2><p>${esc(q.by)}</p>${q.section ? `<small>${esc(q.section)}</small>` : ""}</aside>
      <section class="transcript-body"><blockquote lang="en">${esc(q.line)}</blockquote>
      ${q.ru ? `<p class="quote-translation">${esc(q.ru)}</p>` : ""}</section></div>
    <div class="reading-desk"><section class="panel reader"><h2>${q.example ? "Как работает фраза" : studyText(q.focus || "Читаем оригинал")}</h2>
      <p>${studyText(q.note)}</p>${q.example ? `<div class="audio-line"><div><strong lang="en">${esc(q.example)}</strong><small>${esc(q.exampleRu)}</small></div></div>` : ""}
      ${q.context ? `<details><summary>Контекст произведения</summary><p>${studyText(q.context)}</p></details>` : ""}${vocabNotes(q)}
      <details><summary>Источник</summary><a class="source" rel="noreferrer" target="_blank" href="${esc(q.url)}">${esc(q.title)}</a>
      ${q.credit || q.license ? `<p class="attribution">${esc(q.credit)} ${q.licenseUrl ? `<a href="${esc(q.licenseUrl)}" rel="noreferrer" target="_blank">${esc(q.license)}</a>` : esc(q.license)}</p>` : ""}</details>
    </section><section class="panel reader booth"><h2>Ваша реплика</h2><p>${studyText(objective.prompt)}</p>
      <button class="btn primary" data-culture-start>${read ? "Повторить практику" : "Начать практику"}</button>
      ${saved ? `<h3>Мой ответ</h3><p lang="en">${esc(saved)}</p>` : ""}
      ${read ? '<a class="source" data-finished href="#culture/archive">К архиву</a>' : ""}
    </section></div></article>`;

}
const dictionary = new Map(cards.map((c) => [c.en.toLowerCase(), c]));
const englishWords = /[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;
function vocabNotes(q) {
  const words = [...new Set((q.line.match(englishWords) || []).map((w) => w.toLowerCase()))];
  const found = words
    .filter((w) => w.length > 2 && dictionary.has(w))
    .slice(0, 8)
    .map((w) => dictionary.get(w));
  if (!found.length) return "";
  return `<details class="context"><summary>Словарь отрывка · ${found.length}</summary><p>Одно из словарных значений каждого слова. Учитывайте контекст фразы.</p>${found.map((c) => `<div class="audio-line"><div><strong lang="en">${esc(c.en)}</strong><small>${esc(c.ru)}</small></div></div>`).join("")}</details>`;
}
function mountQuote(root, q, read, onComplete, saved = "") {
  const guide = workshop(q);
  let task;
  const show = () => {
    task = null;
    root.innerHTML = detail(q, read, saved);
  };
  function choose(step) {
    task = step === "meaning"
      ? { step, target: guide.key, options: shuffled([guide.key, ...guide.alternatives]), line: q.line }
      : { step, ...exercise(q) };
    const meaning = step === "meaning";
    root.innerHTML = `<article class="panel reader culture-reader"><span class="eyeline">${esc(kinds[q.kind] || q.kind)}</span><h2>${meaning ? "Поймите замысел" : "Восстановите оригинал"}</h2><blockquote lang="en">${esc(task.line)}</blockquote><p>${meaning ? studyText(guide.question) : esc(task.hint)}</p>${task.options.length ? `<div class="stack">${task.options.map((o, i) => `<button class="btn light" data-choice="${i}">${esc(o)}</button>`).join("")}</div>` : '<form data-recall><label>Пропущенное слово<input name="word" class="field" lang="en" required autocomplete="off"></label><button class="btn primary">Проверить</button></form>'}<p data-response role="status"></p><div class="actions"><button class="btn light" data-back>К тексту</button></div></article>`;
    root.querySelector("[data-choice], [name=word]").focus();
  }
  function write() {
    task = null;
    root.innerHTML = `<article class="panel reader culture-reader"><span class="eyeline">${esc(kinds[q.kind] || q.kind)}</span><h2>Скажите по-своему</h2><blockquote lang="en">${esc(q.line)}</blockquote><form data-production><label for="own-line">${studyText(guide.prompt)}</label><textarea id="own-line" name="line" lang="en" required maxlength="1600" rows="3">${esc(saved)}</textarea><details><summary>${guide.model ? "Сравнить с примером" : "Опора для ответа"}</summary><p lang="en">${esc(guide.model || guide.frame)}</p></details><p>Самопроверка: прочитайте ответ вслух. Передали ли вы смысл своими словами?</p><button class="btn primary">Сохранить ответ и завершить</button></form></article>`;
    root.querySelector("textarea").focus();
  }
  function click(e) {
    if (e.target.closest("[data-culture-start]")) return choose(guide.key ? "meaning" : "recall");
    if (e.target.closest("[data-back]")) return show();
    if (e.target.closest("[data-next]")) return write();
    const option = e.target.closest("[data-choice]");
    if (!option || !task) return;
    const response = root.querySelector("[data-response]");
    if (task.options[Number(option.dataset.choice)] !== task.target) {
      option.disabled = true;
      response.textContent = task.step === "meaning" ? "Прочитайте фразу ещё раз. Какую мысль поддерживают её слова?" : "Сверьте значение слова с подсказкой и попробуйте ещё раз.";
      return;
    }
    accept();
  }
  function accept() {
    const response = root.querySelector("[data-response]");
    root.querySelectorAll("[data-choice]").forEach(b => b.disabled = true);
    response.innerHTML = studyText(task.step === "meaning" ? guide.explanation : q.line);
    response.insertAdjacentHTML("afterend", '<button class="btn primary" data-next>Составить свой ответ</button>');
    root.querySelector("[data-next]").focus();
  }
  function submit(e) {
    if (e.target.matches("[data-recall]")) {
      e.preventDefault();
      const word = e.target.elements.word;
      if (word.value.trim().toLowerCase().replaceAll("’", "'") === task.target.replaceAll("’", "'")) {
        e.target.hidden = true;
        accept();
      } else {
        root.querySelector("[data-response]").textContent = "Попробуйте ещё раз или вернитесь к тексту.";
        word.select();
      }
      return;
    }
    if (!e.target.matches("[data-production]")) return;
    e.preventDefault();
    const field = e.target.elements.line;
    if (!/[a-z]/i.test(field.value)) {
      field.setCustomValidity("Добавьте ответ на английском.");
      field.reportValidity();
      field.setCustomValidity("");
      return;
    }
    saved = field.value.trim();
    read = true;
    onComplete(q.id, saved);
    show();
    root.querySelector("[data-finished]").focus();
  }
  show();
  root.addEventListener("click", click);
  root.addEventListener("submit", submit);
  return () => {
    root.removeEventListener("click", click);
    root.removeEventListener("submit", submit);
  };
}
export { kinds, collection, mountCulture, mountQuote };
