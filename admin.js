import { lessons, questions } from "./curriculum.js";
import { cards } from "./library.js";
import { games } from "./games.js";
import { exams } from "./exams.js";
import { collection, kinds } from "./collection.js";
import { trophies, metals } from "./route.js";
import { mountList } from "./browser-list.js";
import { esc, studyText } from "./ui.js";
const table = (headers, rows) =>
  `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c) => `<td>${studyText(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const link = (url, title) =>
  url
    ? `<a class="source" href="${esc(url)}" target="_blank" rel="noreferrer">${esc(title || "Источник")}</a>`
    : "";
const categories = [
  {
    id: "lessons",
    label: "Уроки",
    items: lessons,
    title: (x) => x.title,
    tag: (x) => x.level,
    description: (x) =>
      `${studyText(x.summary)}<h4>Почему так говорят</h4><p>${studyText(x.reason)}</p>${x.sections.map((s) => `<h4>${studyText(s.title)}</h4><p>${studyText(s.body)}</p>${s.examples.map((e) => `<p><span class="english-phrase" lang="en">${esc(e.en)}</span> · ${esc(e.ru)}</p>`).join("")}`).join("")}${table(x.table.headers, x.table.rows)}${x.assignment ? `<h4>Практика</h4><p>${studyText(x.assignment.prompt)}</p><ul>${x.assignment.criteria.map(c => `<li>${studyText(c)}</li>`).join("")}</ul><p lang="en">${esc(x.assignment.model)}</p>` : ""}${x.sources.map((s) => link(s.url, s.title)).join(" · ")}`,
  },
  {
    id: "questions",
    label: "Тестовые задания",
    items: questions,
    title: (x) => x.prompt,
    tag: (x) => lessons.find((l) => l.id === x.lesson)?.level,
    description: (x) =>
      `<p>${x.options.map((o, i) => studyText(o) + (i === x.answer ? " ✓" : "")).join(" / ")}</p><p>${studyText(x.explanation)}</p>`,
  },
  {
    id: "cards",
    label: "Карточки",
    items: cards,
    title: (x) => x.en,
    tag: (x) => x.theme,
    search: (x) => x.ru,
    description: (x) =>
      `<p>${esc(x.ru)}</p><p>${esc(x.ipa || x.gloss || "")}</p>${x.example ? `<p>${esc(x.example)} · ${esc(x.exampleRu)}</p>` : ""}${link(x.url, "Словарная статья")}`,
  },
  {
    id: "culture",
    label: "Культура",
    items: await collection(),
    title: (x) => x.line,
    tag: (x) => kinds[x.kind] || x.kind,
    search: (x) => [x.title, x.by, x.ru].join(" "),
    description: (x) =>
      `<p>${studyText(x.title)} · ${esc(x.by)} · ${esc(x.year)}</p>${x.ru ? `<p>${esc(x.ru)}</p>` : ""}<p>${studyText(x.note || x.context || "")}</p>${link(x.url)} <span>${esc(x.credit)} ${link(x.licenseUrl, x.license)}</span>`,
  },
  {
    id: "games",
    label: "Игры",
    items: games,
    title: (x) => x.title,
    tag: () => "",
    description: (x) => `<p>${esc(x.subtitle)}</p>`,
  },
  {
    id: "exams",
    label: "Экзамены",
    items: exams,
    title: (x) => x.title,
    tag: () => "",
    description: (x) =>
      `<p>${studyText(x.summary)}</p>${x.sections.map((section) => `<details class="admin-entry"><summary>${esc(section.title)} · ${section.minutes} мин</summary><div><p>${esc(section.detail)}</p>${section.groups.map((group) => `<h4>${esc(group.title)}</h4><p>${esc(group.lead || "")}</p><p>${esc(group.passage || "")}</p>${(group.qs || []).map((q) => `<p><b>${esc(q.q)}</b> · ${esc(q.keys.join(" / "))}</p>`).join("")}`).join("")}</div></details>`).join("")}${link("./index.html#exams/" + x.id, "Открыть экзамен")}`,
  },
  {
    id: "trophies",
    label: "Трофеи",
    items: trophies.filter(t => !t.retired),
    title: (x) => x.title,
    tag: (x) => metals[x.tier],
    description: (x) => `<p>${esc(x.hint)}</p>`,
  },
];
const nav = document.querySelector("#admin nav"),
  root = document.querySelector("#inventory");
let dispose = () => {};
function render() {
  dispose();
  const cat = categories.find((c) => c.id === location.hash.slice(1)) || categories[0];
  nav.innerHTML = categories
    .map(
      (c) =>
        `<a href="#${c.id}" class="${c === cat ? "on" : ""}" ${c === cat ? 'aria-current="page"' : ""}>${c.label} · ${c.items.length.toLocaleString("ru")}</a>`,
    )
    .join("");
  const records = cat.items.map((source) => ({
    source,
    title: cat.title(source),
    tag: cat.tag(source),
    search: [cat.title(source), cat.tag(source), cat.search?.(source)].join(" "),
  }));
  const tags = [...new Set(records.map((x) => x.tag).filter(Boolean))];
  dispose = mountList(root, {
    items: records,
    pageSize: 20,
    filters: tags.length
      ? [{ label: "Категория", options: tags.map((x) => [x, x]), value: (x) => x.tag }]
      : [],
    renderRow: (x) =>
      `<details class="admin-entry"><summary><span>${studyText(x.title)}</span><small>${esc(x.tag)}</small></summary><div>${cat.description(x.source)}</div></details>`,
  });
}
window.addEventListener("hashchange", render);
render();
