import { cards } from "./library.js";
import { lessons } from "./curriculum.js";
import { games } from "./games.js";
import { journey, gameLimit, vocabularyLimit } from "./route.js";
import { dueCards } from "./practice.js";
import { esc, studyText, example, icon, speakButton } from "./ui.js";
import { mountList } from "./browser-list.js";
const themes = [...new Set(cards.map((c) => c.theme))];
function unlockedCards(p) {
  const limit = vocabularyLimit(cards.length, p);
  return cards.filter((c, i) => i < limit || p.reviews[c.id]);
}
function cardList(p) {
  const pool = unlockedCards(p),
    due = dueCards().length;
  return `<section class="intro"><h2>Слова на повторе</h2><p>Открыто ${pool.length.toLocaleString("ru")} из ${cards.length.toLocaleString("ru")} карточек. Сначала возвращаются слова, у которых подошёл срок повторения.</p></section><div class="banner yellow"><div><h3>Серия на сегодня</h3><p>Доступно к изучению и повторению: ${due}. До 10 карточек за серию.</p></div><a class="btn primary" href="#cards/study">Начать серию</a></div><div class="section-head lesson-heading"><h2>Открытые колоды</h2><a href="#cards/find">${icon("search", 16)}Найти слово</a></div><div class="tile-grid">${themes
    .map((theme, i) => {
      const count = pool.filter((x) => x.theme === theme).length;
      if (!count) return "";
      return `<a class="tile" href="#cards/study/${i}"><span class="tile-icon yellow">${icon("layers")}</span><h3>${esc(theme)}</h3><p>Открыто: ${count} · На повтор: ${dueCards(theme).length}</p></a>`;
    })
    .join("")}</div>`;
}
function cardSearch(root, p) {
  const items = unlockedCards(p);
  return mountList(root, {
    items,
    placeholder: "Слово или перевод",
    filters: [
      {
        label: "Колода",
        value: (c) => c.theme,
        options: [...new Set(items.map((x) => x.theme))].map((x) => [x, x]),
      },
    ],
    renderRow: (c) =>
      `<details class="admin-entry"><summary><span lang="en">${esc(c.en)}</span><small>${esc(c.theme)}</small></summary><div><h3>${esc(c.ru)}</h3><p>${esc(c.ipa || c.gloss || "")}</p>${c.example ? example(c.example, c.exampleRu) : ""}<div class="actions">${speakButton(c.en)}<a class="btn light" href="#speech/card/${encodeURIComponent(c.id)}">Произнести</a></div></div></details>`,
  });
}
function testList(p) {
  const open = journey(p).open,
    available = lessons.filter((l) => open.has(l.id));
  return `<div class="intro"><h2>Проверка знаний</h2><p>Тематический тест открывает следующую тему при результате от 75%.</p></div><div class="two-grid"><a class="tile" href="#tests/mix"><span class="tile-icon mint">${icon("test")}</span><h3>Смешанная практика</h3><p>До 8 вопросов по открытым темам.</p></a><a class="tile" href="#tests/retry"><span class="tile-icon pink">${icon("repeat")}</span><h3>Работа над ошибками</h3><p>Ошибок на повтор: ${Object.keys(p.errors).length}</p></a></div><h2 class="subhead">Открытые тесты</h2><div class="path-list">${available.map((l) => `<a class="path-stop" href="#tests/${l.id}"><span class="tag">${l.level}</span><strong>${studyText(l.title)}</strong>${icon("chevron", 16)}</a>`).join("")}</div>`;
}
function gameList(p) {
  const pool = games.slice(0, gameLimit(p));
  return `<div class="intro"><h2>Игротека</h2><p>Доступно ${pool.length} из ${games.length} игр. Новая игра открывается через каждые два шага маршрута. Три практики также засчитываются как один шаг для открытия игр и материалов.</p></div><div class="tile-grid">${pool.map((g, i) => `<a class="tile" href="#games/${g.id}"><span class="tile-icon ${["lime", "lilac", "yellow"][i % 3]}">${icon("gamepad")}</span><h3>${esc(g.title)}</h3><p>${esc(g.subtitle)}</p></a>`).join("")}</div>`;
}
function examList(exams, p) {
  return `<div class="intro"><h2>Экзаменационная студия</h2><p>Выберите пробный формат. Состав заданий, длительность и способ расчёта результата показаны перед стартом.</p></div><div class="two-grid">${exams.map((e) => `<a class="tile exam-tile" href="#exams/${e.id}"><span class="tile-icon lilac">${icon("learn")}</span><h3>${esc(e.title)}</h3><p>${studyText(e.summary)}</p></a>`).join("")}</div><h2 class="subhead">Мои результаты</h2>${
    p.examHistory.length
      ? `<div class="path-list">${p.examHistory
          .slice()
          .reverse()
          .map(
            (e) =>
              `<div class="path-stop"><div><strong>${esc(e.title)}</strong><small>${new Date(e.date).toLocaleDateString("ru")}</small></div><div><b>${esc(e.scoreLabel)}</b>${(e.sectionScores || []).map((s) => `<small>${esc(s.title)} · ${esc(s.value)}</small>`).join("")}</div></div>`,
          )
          .join("")}</div>`
      : '<p class="panel">После первой завершённой попытки здесь появятся дата и балл.</p>'
  }`;
}
export { themes, unlockedCards, cardList, cardSearch, testList, gameList, examList };
