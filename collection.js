import { quotes, cards } from "./library.js";
import { esc, example, icon, shuffled, speakButton } from "./ui.js";
import { mountList } from "./browser-list.js";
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
function detail(q, read) {
  return `<article class="panel reader culture-reader"><a class="source" href="#culture">К открытым фрагментам</a><p class="eyeline">${esc(kinds[q.kind] || q.kind)} · ${esc(q.year)} · ${words(q)} сл.</p><blockquote lang="en">${esc(q.line)}</blockquote>${q.ru ? `<p class="lead">${esc(q.ru)}</p>` : ""}<p class="muted">${esc(q.by)} · ${esc(q.title)}${q.section ? " · " + esc(q.section) : ""}</p><div class="actions">${speakButton(q.line, "Слушать")}<a class="btn light" href="#speech/quote/${esc(q.id)}">${icon("mic", 16)}Произнести</a></div>${q.context ? `<details class="context"><summary>Контекст</summary><p>${esc(q.context)}</p></details>` : ""}<section><h3>${q.example ? "Разбор фразы" : esc(q.focus || "Практика чтения")}</h3><p>${esc(q.note || "Прочитайте отрывок вслух и перескажите основную мысль своими словами.")}</p>${q.example ? example(q.example, q.exampleRu) : ""}</section>${vocabNotes(q)}<a class="source" rel="noreferrer" target="_blank" href="${esc(q.url)}">Оригинал · ${esc(q.title)}</a>${q.credit || q.license ? `<p class="attribution">${esc(q.credit)} ${q.licenseUrl ? `<a href="${esc(q.licenseUrl)}" rel="noreferrer" target="_blank">${esc(q.license)}</a>` : esc(q.license)}</p>` : ""}<div class="actions">${read ? '<a class="btn primary" data-finished href="#culture">Разбор пройден · к архиву</a>' : '<button class="btn primary" data-culture-start>Закрепить фразу</button>'}</div></article>`;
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
  return `<details class="context"><summary>Словарь отрывка · ${found.length}</summary><p>Одно из словарных значений каждого слова. Учитывайте контекст фразы.</p>${found.map((c) => `<div class="audio-line"><div><strong lang="en">${esc(c.en)}</strong><small>${esc(c.ru)}</small></div>${speakButton(c.en, "Послушать слово", true)}</div>`).join("")}</details>`;
}
function exercise(q) {
  const words = [...new Set((q.line.match(englishWords) || []).map((w) => w.toLowerCase()))];
  const longer = words.filter((w) => w.length >= 4);
  const target = shuffled(longer.length ? longer : words)[0];
  const pool = shuffled(
    [...new Set([...words, "really", "always", "quite", "still"])].filter((w) => w !== target),
  );
  return {
    target,
    options: shuffled([target, ...pool.slice(0, 2)]),
    line: q.line.replace(englishWords, (w) => (w.toLowerCase() === target ? "_____" : w)),
  };
}
function mountQuote(root, q, read, onComplete) {
  let task;
  const show = () => {
    task = null;
    root.innerHTML = detail(q, read);
  };
  function click(e) {
    if (e.target.closest("[data-culture-start]")) {
      task = exercise(q);
      root.innerHTML = `<div class="panel reader culture-reader"><span class="tag">${esc(q.title)}</span><h2>Восстановите фразу</h2><blockquote lang="en">${esc(task.line)}</blockquote><p>Какое слово было в оригинале?</p><div class="actions">${task.options.map((o, i) => `<button class="btn light" data-choice="${i}" lang="en">${esc(o)}</button>`).join("")}</div><p data-response role="status"></p><div class="actions">${speakButton(q.line, "Послушать подсказку")}<button class="btn light" data-back>К тексту</button></div></div>`;
      root.querySelector("[data-choice]").focus();
      return;
    }
    const option = e.target.closest("[data-choice]");
    if (task && option) {
      if (task.options[Number(option.dataset.choice)] === task.target) {
        read = true;
        show();
        onComplete(q.id);
        root.querySelector("[data-finished]")?.focus();
      } else {
        option.disabled = true;
        root.querySelector("[data-response]").textContent =
          "В оригинале другое слово. Можно прослушать фразу и попробовать снова.";
      }
    }
    if (e.target.closest("[data-back]")) show();
  }
  show();
  root.addEventListener("click", click);
  return () => root.removeEventListener("click", click);
}
export { kinds, collection, mountCulture, mountQuote };
