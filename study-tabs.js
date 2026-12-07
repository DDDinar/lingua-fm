import { cards } from "./library.js";
import { lessonQuizSize, lessonPassCount, lessons } from "./curriculum.js";
import { games } from "./games.js";
import { gameBank } from "./game-bank.js";
import { journey, gameLimit } from "./route.js";
import { unlockedCards, topicDecks, wordDecks, studyCounts } from "./card-decks.js";
import { esc, studyText, example, icon, speakButton } from "./ui.js";
import { mountList } from "./browser-list.js";
function countsText(cards, p) {
  const { fresh, due } = studyCounts(cards, p.reviews);
  return `Новых: ${fresh} · К повторению: ${due}`;
}
function cardList(p) {
  const pool = unlockedCards(p);
  return `<div class="intro"><p>Открыто ${pool.length.toLocaleString("ru")} из ${cards.length.toLocaleString("ru")} карточек. В одной серии до 10 слов и фраз.</p></div>
  <div class="banner yellow"><div><h3>Серия на сегодня</h3><p>${countsText(pool, p)}. Сначала идут слова, которые пора повторить.</p></div><a class="btn primary" href="#cards/study">Начать серию</a></div>
  <div class="section-head lesson-heading"><h2>По ситуациям</h2><a href="#cards/find">${icon("search",16)}Найти слово</a></div>
  <div class="topic-deck-list">${topicDecks.map(deck => `<a class="topic-deck" href="#cards/study/${deck.key}"><h3>${esc(deck.title)}</h3><p>${deck.items.length} карточек</p><small>${countsText(deck.items,p)}</small></a>`).join("")}</div>
  <div class="section-head lesson-heading"><h2>Словарные подборки</h2></div><p>Выберите часть речи и короткую подборку внутри неё.</p><a class="btn light" href="#cards/sets">Выбрать подборку</a>`;
}
function wordSetList(root, p) {
  const open = new Set(unlockedCards(p).map(card => card.id));
  const items = wordDecks.flatMap(deck => {
    const available = deck.items.filter(card => open.has(card.id));
    if (!available.length) return [];
    return [{ ...deck, available, search: deck.title + " " + available.map(c => c.en + " " + c.ru).join(" ") }];
  });
  return mountList(root, {
    items, placeholder: "Слово или название подборки",
    filters: [{ label: "Группа", value: d => d.group, options: [...new Set(items.map(d => d.group))].map(g => [g,g]) }],
    renderRow: d => `<a class="path-stop" href="#cards/study/${d.key}"><div><strong>${esc(d.title)}</strong><small lang="en">${esc(d.available.slice(0, 3).map(c => c.en).join(" · "))}</small><small>Открыто ${d.available.length} из ${d.items.length} · ${countsText(d.available, p)}</small></div>${icon("chevron", 16)}</a>`,
  });
}
function cardSearch(root, p) {
  const items = unlockedCards(p);
  return mountList(root, {
    items,
    placeholder: "Слово или перевод",
    filters: [
      {
        label: "Тема или часть речи",
        value: (c) => c.theme,
        options: [...new Set(items.map((x) => x.theme))].map((x) => [x, x]),
      },
    ],
    renderRow: (c) =>
      `<details class="admin-entry"><summary><span lang="en">${esc(c.en)}</span><small>${esc(c.theme)}</small></summary><div><h3>${esc(c.ru)}</h3><p>${esc(c.ipa || c.gloss || "")}</p>${c.example ? example(c.example, c.exampleRu) : ""}<div class="actions">${speakButton(c.en)}</div></div></details>`,
  });
}
function testList(p) {
  const open = journey(p).open,
    available = lessons.filter((l) => open.has(l.id));
  return `<div class="intro"><h2>Проверка знаний</h2><p>В каждой теме один тест из ${lessonQuizSize} вопросов. Для открытия следующей темы нужно ${lessonPassCount(lessonQuizSize)} верных ответов.</p></div><div class="two-grid"><a class="tile" href="#tests/mix"><span class="tile-icon mint">${icon("test")}</span><h3>Смешанная практика</h3><p>До 8 вопросов по открытым темам.</p></a><a class="tile" href="#tests/retry"><span class="tile-icon pink">${icon("repeat")}</span><h3>Работа над ошибками</h3><p>Ошибок на повтор: ${Object.keys(p.errors).length}</p></a></div><h2 class="subhead">Открытые тесты</h2><div class="path-list">${available.map((l) => `<a class="path-stop" href="#tests/${l.id}"><span class="tag">${l.level}</span><strong>${studyText(l.title)}</strong>${icon("chevron", 16)}</a>`).join("")}</div>`;
}
function gameList(p) {
  const pool = games.slice(0, gameLimit(p));
  return `<div class="intro"><h2>Игротека</h2><p>Доступно ${pool.length} из ${games.length} игр. При повторном запуске вы продолжаете с новыми заданиями. Новая игра открывается через каждые два шага маршрута. Три практики также засчитываются как один шаг для открытия игр и материалов.</p></div><div class="tile-grid">${pool.map((g, i) => `<a class="tile" href="#games/${g.id}"><span class="tile-icon ${["lime", "lilac", "yellow"][i % 3]}">${icon("gamepad")}</span><h3>${esc(g.title)}</h3><p>${esc(g.subtitle)}<br><small>${g.id === "pairs" ? "Пар для игры" : "Заданий в игре"}: ${gameBank(g.id).length.toLocaleString("ru")}</small></p></a>`).join("")}</div>`;
}
function examList(exams, p) {
  return `<div class="intro"><h2>Экзаменационная студия</h2><p>Выберите тренировку по чтению, письму и устной речи. В каждой три секции с текстовыми инструкциями. Результаты показаны по навыкам.</p></div><div class="two-grid">${exams.map((e) => `<a class="tile exam-tile" href="#exams/${e.id}"><span class="tile-icon lilac">${icon("learn")}</span><h3>${esc(e.title)}</h3><p>${studyText(e.summary)}<br><small>${esc(e.duration)} с таймером</small></p></a>`).join("")}</div><h2 class="subhead">Мои результаты</h2>${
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
export { wordSetList, cardList, cardSearch, testList, gameList, examList };
