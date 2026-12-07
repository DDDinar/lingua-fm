import { lessonQuizSize, lessonPassCount } from "./curriculum.js";
import { levels, syllabus, followingLesson, journey, gameLimit, vocabularyLimit, metals, trophies } from "./route.js";
import { games } from "./games.js";
import { cards } from "./library.js";
import { esc, studyText, example, icon } from "./ui.js";
const numeric = (n) => n.toLocaleString("ru");
function levelRail(level) {
  return `<nav class="level-rail" aria-label="Ступени курса">${levels.map((x, i) => `<a href="#lessons/filter/${x}" class="${level === x ? "current" : ""}"><span>${x}</span><small>${["Старт", "Основа", "Практика", "Свобода", "Точность", "Мастерство"][i]}</small></a>`).join("")}</nav>`;
}
function home(p) {
  const { next, index } = journey(p),
    level = next?.level || "C2",
    title = next?.title || "Курс пройден";
  const target = next ? "#lessons/" + next.id : "#exams";
  const practice = [
    ["cards/study","Повторить слова", `Из ${numeric(vocabularyLimit(cards.length, p))} открытых карточек`, "layers"],
    ["games","Сыграть раунд",`Открыто игр: ${gameLimit(p)} из ${games.length}`,"gamepad"],
    ["culture","Сыграть в культурный эфир","Три задания по цитатам","film"],
  ];
  return `<div class="programme"><div class="turntable"><div class="platter" aria-hidden="true"></div>
      <a class="jacket" href="${target}" aria-label="${esc(next?.title || "К экзаменам")}"><img width="720" height="720" src="./assets/articulation.webp" alt="">
      <span class="jacket-type" aria-hidden="true">English<br><b>${level}</b></span></a></div>
    <section class="cue"><p class="cue-meta"><span>${level}</span>Урок ${Math.min(index+1,syllabus.length)} из ${syllabus.length}</p>
    <h2>${studyText(title)}</h2><p class="cue-description">${studyText(next?.summary || "Повторите сложные темы или пройдите тренировочный экзамен.")}</p>
    <div class="cue-actions"><a class="btn primary" href="${target}">${icon("play",17)} ${next ? "Начать урок" : "К экзаменам"}</a><a href="#entry">Выбрать уровень</a></div></section></div>
    <div class="programme-lower"><section><h2>Практика</h2><div class="track-list">${practice.map(([id,title,sub,ic]) => `<a href="#${id}"><span class="track-icon">${icon(ic,19)}</span><span><b>${title}</b><small>${sub}</small></span>${icon("chevron",17)}</a>`).join("")}</div></section>
    <section class="course-index"><h2>Ступени курса</h2>${levelRail(level)}<a class="course-result" href="#progress">Пройдено уроков <b>${p.completed.length} / ${syllabus.length}</b></a></section></div>`;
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
  return `${levelRail(level)}<div class="section-head lesson-heading"><h2>Уроки ${level}</h2><span class="mono">${done} / ${unit.length}</span></div><div class="path-list">${active.map((l) => `<a class="path-stop" href="#lessons/${l.id}"><span class="stop-symbol">${icon(p.completed.includes(l.id) ? "check" : "book", 22)}</span><span><strong>${studyText(l.title)}</strong><small>${studyText(l.summary)}</small></span>${icon("chevron", 17)}</a>`).join("")}${later ? `<div class="path-stop pending"><span class="stop-symbol">${icon("lock", 19)}</span><span><strong>${esc(later.title)}</strong><small>${active.length ? "Следующая тема откроется после теста предыдущего урока." : `Ступень открывается по маршруту или через входной тест ${level}.`}</small></span></div>` : ""}</div>${!active.length ? `<div class="actions"><a class="btn primary" href="#entry/${level}">Входной тест ${level}</a><a class="btn light" href="#home">Продолжить маршрут</a></div>` : ""}`;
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
  const t = l.table;
  const next = followingLesson(l.id, p);
  const passed = p.passedTopics.includes(l.id);
  const continuation = next
    ? `<a class="btn primary" href="#lessons/${esc(next.id)}">Следующий урок · ${studyText(next.title)}</a>`
    : passed && !journey(p).next ? '<a class="btn primary" href="#progress">Итоги маршрута</a>' : "";
  return `<article class="reader pathway-reader"><header class="folio-heading"><a class="source" href="#lessons/filter/${l.level}">Уроки ${l.level}</a><h2>${studyText(l.title)}</h2><p class="lead">${studyText(l.summary)}</p><p class="folio-level">${l.level}</p>${continuation || '<button type="button" class="btn light" data-jump-check>Перейти к проверке</button>'}</header><div class="folio-pages"><section class="lesson-reason"><h3>Почему так говорят</h3><p>${studyText(l.reason)}</p></section>
  ${l.sections.map((s, i) => `<details class="lesson-part" name="lesson-part" ${i === 0 ? "open" : ""}><summary><span>${i + 1}</span>${studyText(s.title)}</summary><div><p>${studyText(s.body)}</p>${s.examples.map((e) => example(e.en, e.ru)).join("")}</div></details>`).join("")}
  <section><h3>Таблица по теме</h3><div class="table-wrap" tabindex="0" role="region" aria-label="Грамматическая таблица"><table><thead><tr>${t.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((row) => `<tr>${row.map((c) => `<td>${studyText(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
  ${l.assignment ? assignmentView(l, p) : ""}
  <details><summary>Источники по теме</summary><ul>${l.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noreferrer" target="_blank">${studyText(s.title)}</a></li>`).join("")}</ul></details>
  <section class="lesson-check">${continuation ? `<div class="actions">${continuation}</div>` : ""}
    <details class="topic-check" ${continuation ? "" : "open"}><summary>${passed ? "Повторить проверку" : "Проверка по теме"}</summary>
    <p class="unlock-note">В тесте ${lessonQuizSize} вопросов. Для зачёта нужно верно ответить хотя бы на ${lessonPassCount(lessonQuizSize)}.</p><div data-lesson-quiz></div></details></section></div></article>`;
}
function assignmentView(l, p) {
  const saved = p.lessonAnswers?.[l.id] || "";
  const a = l.assignment;
  return `<section class="assignment"><h3>Ваша очередь</h3><form data-assignment="${esc(l.id)}"><label for="lesson-answer">${studyText(a.prompt)}</label><textarea id="lesson-answer" name="answer" required maxlength="2500" rows="4" lang="en">${esc(saved)}</textarea><button class="btn primary">Сохранить и сверить</button></form><div data-checklist ${saved ? "" : "hidden"} role="status"><h3>Проверьте свой ответ</h3><ul>${a.criteria.map(c => `<li>${studyText(c)}</li>`).join("")}</ul><p lang="en">${esc(a.model)}</p></div></section>`;
}
function trophyView(p) {
  const visible = trophies.filter(t => !t.retired || p.awards[t.id]);
  return `<div class="awards-register"><header class="awards-count"><h2>В коллекции</h2><p>${visible.filter(t => p.awards[t.id]).length}<span> / ${visible.length}</span></p></header><div>${Object.entries(
    metals,
  )
    .map(
      ([tier, label]) =>
        `<details class="trophy-group" ${tier === "bronze" ? "open" : ""}><summary>${label} <small>${visible.filter(t => t.tier === tier && p.awards[t.id]).length} / ${visible.filter(t => t.tier === tier).length}</small></summary><div class="trophy-grid">${visible
          .filter((t) => t.tier === tier)
          .map(
            (t) =>
              `<article class="trophy ${tier} ${p.awards[t.id] ? "earned" : ""}"><div class="medal">${icon("cup", 26)}</div><div><strong>${esc(t.title)}</strong><p>${esc(t.hint)}</p><small>${p.awards[t.id] ? "Получен · " + new Date(p.awards[t.id]).toLocaleDateString("ru") : t.count ? Math.min(t.count(p), t.target) + " / " + t.target : "Ещё не получен"}</small></div></article>`,
          )
          .join("")}</div></details>`,
    )
    .join("")}</div></div>`;
}
export { home, gate, lessonsView, entryView, lessonView, trophyView };
