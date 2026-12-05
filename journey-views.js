import { levels, syllabus, journey, gameLimit, contentLimit, metals, trophies } from "./route.js";
import { games } from "./games.js";
import { cards } from "./library.js";
import { esc, example, icon } from "./ui.js";
const numeric = (n) => n.toLocaleString("ru");
function levelRail(level) {
  return `<nav class="level-rail" aria-label="Ступени курса">${levels.map((x, i) => `<a href="#lessons/filter/${x}" class="${level === x ? "current" : ""}"><span>${x}</span><small>${["Старт", "Основа", "Практика", "Свобода", "Точность", "Мастерство"][i]}</small></a>`).join("")}</nav>`;
}
function home(p) {
  const { next, index } = journey(p),
    level = next?.level || "C2",
    title = next?.title || "Курс пройден";
  return `<section class="studio-cover"><div class="cover-session"><span class="session-label"><i></i> ${next ? "Следующий урок" : "Маршрут завершён"}</span><h2>${esc(title)}</h2><p>${esc(next?.summary || "Повторите сложные темы или проверьте себя на экзамене.")}</p><div class="actions"><a class="btn primary" href="${next ? "#lessons/" + next.id : "#exams"}">${icon("play", 16)}${next ? "Открыть урок" : "К экзаменам"}</a><a class="cover-alt" href="#entry">Выбрать уровень</a></div></div><div class="cover-strip"><strong>${level}</strong><span>Урок ${Math.min(index + 1, syllabus.length)} из ${syllabus.length}</span><progress aria-label="Пройдено уроков" value="${p.completed.length}" max="${syllabus.length}"></progress></div></section>
  <section class="home-section"><div class="section-head"><div class="heading-mark"></div><h2>Маршрут A1–C2</h2><a href="#lessons">Мои уроки ${icon("book", 15)}</a></div>${levelRail(level)}<p class="unlock-note">${icon("pin", 16)}Следующая тема откроется после результата 75% в тесте урока. Каждые три практики дополнительно открывают слова и фрагменты.</p></section>
  <section class="home-section"><div class="section-head"><div class="heading-mark"></div><h2>Практика между уроками</h2></div><div class="format-grid">${[
    ["games", "lime", "gamepad", "Игротека", `Доступно игр: ${gameLimit(p)} из ${games.length}`],
    [
      "cards",
      "yellow",
      "flashcards",
      "Слова на повторе",
      `Открыто карточек: ${numeric(contentLimit(cards.length, 100, p))}`,
    ],
    ["culture", "lilac", "books", "Культурный эфир", "Реплики, песни и фрагменты выступлений"],
  ]
    .map(
      ([id, color, art, label, copy]) =>
        `<a class="format" href="#${id}"><div class="format-art ${color}"><img alt="" src="./assets/${art}.webp"></div><div class="format-copy"><h3>${label}${icon("chevron", 16)}</h3><p>${copy}</p></div></a>`,
    )
    .join("")}</div></section>`;
}
function gate(message, href = "#home", label = "В маршрут") {
  return `<div class="panel locked-panel"><span class="big-icon">${icon("lock", 30)}</span><h2>Этот материал ещё закрыт</h2><p>${esc(message)}</p><a class="btn primary" href="${href}">${esc(label)}</a></div>`;
}
function lessonsView(p, selected) {
  const route = journey(p),
    level = levels.includes(selected) ? selected : route.next?.level || "C2";
  const unit = syllabus.filter((l) => l.level === level),
    active = unit.filter((l) => route.open.has(l.id));
  const later = unit.find((l) => !route.open.has(l.id)),
    done = unit.filter((l) => p.completed.includes(l.id)).length;
  return `${levelRail(level)}<div class="section-head lesson-heading"><h2>Уроки ${level}</h2><span class="mono">${done} / ${unit.length}</span></div><div class="path-list">${active.map((l) => `<a class="path-stop" href="#lessons/${l.id}"><span class="stop-symbol">${icon(p.completed.includes(l.id) ? "check" : "book", 22)}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.summary)}</small></span>${icon("chevron", 17)}</a>`).join("")}${later ? `<div class="path-stop pending"><span class="stop-symbol">${icon("lock", 19)}</span><span><strong>${esc(later.title)}</strong><small>${active.length ? "Следующая тема откроется после теста предыдущего урока." : `Ступень открывается по маршруту или через входной тест ${level}.`}</small></span></div>` : ""}</div>${!active.length ? `<div class="actions"><a class="btn primary" href="#entry/${level}">Входной тест ${level}</a><a class="btn light" href="#home">Продолжить маршрут</a></div>` : ""}`;
}
function entryView(selected) {
  if (levels.indexOf(selected) > 0) {
    const from = levels[levels.indexOf(selected) - 1],
      count = syllabus.filter((l) => l.level === from).length;
    return `<article class="panel reader"><span class="tag lilac">Вход на ${selected}</span><h2>Готовы к ${selected}?</h2><p>Ответьте на ${count} вопросов по темам ${from}. При результате от 80% откроется начало ${selected} и предыдущие темы для повторения. Уже заработанные трофеи и результаты сохраняются.</p><div class="actions"><a class="btn primary" href="#tests/entry:${selected}">Начать проверку</a><a class="btn light" href="#entry">Другой уровень</a></div></article>`;
  }
  return `<section class="intro"><h2>Откуда начать?</h2><p>Для старта с A1 достаточно открыть первый урок. Для более высокой ступени подтвердите знание предыдущей в коротком тесте.</p></section><div class="level-picker">${levels.map((l, i) => `<a href="${i ? "#entry/" + l : "#lessons/filter/A1"}"><b>${l}</b><span>${i ? "Проверить готовность" : "Начать с основ"}</span>${icon("chevron", 15)}</a>`).join("")}</div>`;
}
function lessonView(l, p) {
  const t = l.table,
    read = p.readLessons.includes(l.id) || p.completed.includes(l.id);
  return `<article class="panel reader pathway-reader"><a class="source" href="#lessons/filter/${l.level}">Уроки ${l.level}</a><h2>${esc(l.title)}</h2><p class="lead">${esc(l.summary)}</p>
  ${l.sections.map((s, i) => `<details class="lesson-part" name="lesson-part" ${i === 0 ? "open" : ""}><summary><span>${i + 1}</span>${esc(s.title)}</summary><div><p>${esc(s.body)}</p>${s.examples.map((e) => example(e.en, e.ru)).join("")}</div></details>`).join("")}
  <section><h3>Таблица по теме</h3><div class="table-wrap" tabindex="0" role="region" aria-label="Грамматическая таблица"><table><thead><tr>${t.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
  ${l.assignment ? assignmentView(l, p) : ""}
  <details><summary>Источники по теме</summary><ul>${l.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noreferrer" target="_blank">${esc(s.title)}</a></li>`).join("")}</ul></details><div class="actions"><a class="btn primary" href="#tests/${l.id}">${icon("test", 16)}Тест по теме</a><button class="btn light" data-read="${l.id}" ${read ? "disabled" : ""}>${read ? "Прочитано" : "Отметить прочитанным"}</button></div><p class="unlock-note">Чтобы открыть следующий урок, ответьте верно минимум на 3 вопроса из 4.</p></article>`;
}
function assignmentView(l, p) {
  const saved = p.lessonAnswers?.[l.id] || "";
  const a = l.assignment;
  return `<section class="assignment"><h3>Ваша очередь</h3><form data-assignment="${esc(l.id)}"><label for="lesson-answer">${esc(a.prompt)}</label><textarea id="lesson-answer" name="answer" required maxlength="2500" rows="4" lang="en">${esc(saved)}</textarea><button class="btn primary">Сохранить и сверить</button></form><div data-checklist ${saved ? "" : "hidden"} role="status"><h3>Проверьте свой ответ</h3><ul>${a.criteria.map(c => `<li>${esc(c)}</li>`).join("")}</ul><p lang="en">${esc(a.model)}</p></div></section>`;
}
function trophyView(p) {
  return `<div class="intro"><h2>Полка трофеев</h2><p>Открыто ${Object.keys(p.awards).length} из ${trophies.length}. Выберите ранг, чтобы посмотреть условия.</p></div>${Object.entries(
    metals,
  )
    .map(
      ([tier, label]) =>
        `<details class="trophy-group" ${tier === "bronze" ? "open" : ""}><summary>${label} <small>${trophies.filter(t => t.tier === tier && p.awards[t.id]).length} / ${trophies.filter(t => t.tier === tier).length}</small></summary><div class="trophy-grid">${trophies
          .filter((t) => t.tier === tier)
          .map(
            (t) =>
              `<article class="trophy ${tier} ${p.awards[t.id] ? "earned" : ""}"><div class="medal">${icon("cup", 26)}</div><div><strong>${esc(t.title)}</strong><p>${esc(t.hint)}</p><small>${p.awards[t.id] ? "Получен · " + new Date(p.awards[t.id]).toLocaleDateString("ru") : t.count ? Math.min(t.count(p), t.target) + " / " + t.target : "Ещё не получен"}</small></div></article>`,
          )
          .join("")}</div></details>`,
    )
    .join("")}`;
}
export { home, gate, lessonsView, entryView, lessonView, trophyView };
