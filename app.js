import { lessons, questions } from "./curriculum.js";
import { quotes, cards } from "./library.js";
import { games, mountGame } from "./games.js";
import { mountSpeech, speak, stopAudio } from "./speech.js";
import { dueCards, mountDeck, mountQuiz } from "./practice.js";
import { dayKey, progress, activity, update, markLesson, streak } from "./state.js";
import { esc, example, icon, notice, plural, speakButton } from "./ui.js";
const nav = [
  ["home", "Обзор студии", "grid"],
  ["lessons", "Уроки", "book"],
  ["games", "Игротека", "gamepad"],
  ["culture", "Культура", "film"],
  ["cards", "Карточки", "layers"],
  ["tests", "Тесты", "test"],
  ["speech", "Произношение", "mic"],
  ["progress", "Мой прогресс", "chart"],
];
const names = Object.fromEntries(nav.map(([id, label]) => [id, label]));
const kindNames = { film: "Кино", music: "Музыка", speech: "Выступления" };
const kindIcons = { film: "film", music: "music", speech: "mic" };
const themes = [...new Set(cards.map((c) => c.theme))];
const date = new Intl.DateTimeFormat("ru", { day: "numeric", month: "long" }).format(new Date());
const shell = document.querySelector("#shell");
shell.innerHTML = `<aside class="sidebar" id="sidebar"><a class="brand" href="#home" aria-label="Lingua FM — главная"><img src="./assets/station.svg" alt="" width="42" height="42"><span>Lingua<span class="brand-fm">FM</span></span></a><button type="button" class="mobile-close circle-btn" aria-label="Закрыть меню">${icon("x")}</button><div class="nav-area"><div class="nav-caption">Навигация</div><nav aria-label="Разделы студии">${nav
  .slice(0, 7)
  .map(([id, title, ic]) => `<a href="#${id}" data-nav="${id}">${icon(ic)}${title}</a>`)
  .join(
    "",
  )}</nav><div class="nav-line"></div><nav aria-label="Статистика"><a href="#progress" data-nav="progress">${icon("chart")}Мой прогресс</a></nav></div><div id="side-goal"></div></aside><button class="scrim" tabindex="-1" aria-label="Закрыть меню"></button><div class="workspace"><header class="topbar"><div class="top-title"><button type="button" class="circle-btn mobile-open" aria-label="Открыть меню" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button><h1 id="page-title"></h1></div><div class="header-meta"><span class="date">${icon("calendar", 16)}${esc(date)}</span><a class="streak" id="header-streak" href="#progress"></a></div></header><main id="content" tabindex="-1"></main><footer><span>Lingua FM</span><a href="#sources">Материалы и источники</a></footer></div>`;
const root = document.querySelector("#content");
let cleanup = () => {},
  page = "home",
  lastFocus = null;
function menu(open) {
  if (open) lastFocus = document.activeElement;
  document.body.classList.toggle("menu-open", open);
  const opener = document.querySelector(".mobile-open");
  opener.setAttribute("aria-expanded", String(open));
  if (open) document.querySelector(".mobile-close").focus();
  else if (lastFocus) {
    lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
}
document.querySelector(".mobile-open").onclick = () => menu(true);
document.querySelector(".mobile-close").onclick = () => menu(false);
document.querySelector(".scrim").onclick = () => menu(false);
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  root.focus();
};
document.addEventListener("keydown", (e) => {
  if (!document.body.classList.contains("menu-open")) return;
  if (e.key === "Escape") menu(false);
  if (e.key === "Tab") {
    const elements = [...document.querySelectorAll(".sidebar a,.sidebar button")],
      first = elements[0],
      last = elements.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});
function meta() {
  const done = progress.days[dayKey()] || 0;
  document.querySelector("#side-goal").innerHTML =
    `<a class="side-goal" href="#progress"><div class="split"><span class="goal-icon">${icon("target", 19)}</span><span class="mono">${done} / ${progress.goal}</span></div><strong>Цель на день</strong><progress value="${Math.min(done, progress.goal)}" max="${progress.goal}"></progress><small>${done >= progress.goal ? "Цель достигнута" : `Завершите ${progress.goal} ${plural(progress.goal, "занятие", "занятия", "занятий")}`}</small></a>`;
  const n = streak();
  document.querySelector("#header-streak").innerHTML =
    `${icon("flame", 16)} ${n} ${plural(n, "день", "дня", "дней")}`;
}
const hub = {
  lessons: {
    art: "books",
    style: "lilac",
    title: "Грамматика",
    subtitle: "Правила и примеры в коротких уроках.",
    count: () => `${lessons.length} уроков`,
  },
  games: {
    art: "gamepad",
    style: "lime",
    title: "Игротека",
    subtitle: "Закрепляйте слова и правила в игре.",
    count: () => `${games.length} игр`,
  },
  cards: {
    art: "flashcards",
    style: "yellow",
    title: "Карточки",
    subtitle: "Слова и фразы с интервальным повторением.",
    count: () => `${cards.length} карточек`,
  },
};
function cardLink(id) {
  const c = hub[id];
  return `<a class="format" href="#${id}"><div class="format-art ${c.style}"><img src="./assets/${c.art}.webp" alt=""><span>${c.count()}</span></div><div class="format-copy"><h3>${c.title}${icon("chevron", 18)}</h3><p>${c.subtitle}</p></div></a>`;
}
function hero() {
  return `<article class="hero"><div class="hero-print" aria-hidden="true"></div><div class="hero-copy"><span class="hero-label">${icon("radio", 15)}Практика дня</span><h2 lang="en" aria-label="English on air.">English<br><em>on air.</em></h2><p>Настройтесь на английский. Слушайте живую речь и тренируйте произношение.</p><div class="hero-actions"><a class="btn primary" href="#speech">${icon("play", 16)}Начать практику</a><span>${icon("clock", 15)}5 мин</span></div></div><div class="hero-art" aria-hidden="true"><div class="rings"></div><span class="art-plus p1"></span><span class="art-plus p2"></span><img src="./assets/boombox.webp" alt="" fetchpriority="high"><div class="sticker" lang="en">SOUND<br>CHECK</div></div><div class="tuner" aria-hidden="true"><i></i><b>FM</b></div></article>`;
}
function home() {
  const q = quotes[0];
  return `${hero()}<section class="home-section"><div class="section-head"><div class="heading-mark"></div><h2>Выберите формат</h2><a href="#catalog">Все разделы ${icon("grid", 15)}</a></div><div class="format-grid">${Object.keys(hub).map(cardLink).join("")}</div></section><section class="home-section"><div class="section-head"><div class="heading-mark"></div><h2>Цитата в эфире</h2><a href="#culture">Вся культура ${icon("film", 16)}</a></div><div class="quote-strip"><div class="quote-glyph" aria-hidden="true">“</div><div><span class="mono">${kindNames[q.kind]} / ${esc(q.title)}</span><h3 lang="en">${esc(q.line)}</h3></div><div class="actions">${speakButton(q.line, "Озвучить цитату", true)}<a class="btn light" href="#culture/${q.id}">Разобрать фразу</a></div></div></section>`;
}
function intro(title, body) {
  return `<div class="intro"><h2>${esc(title)}</h2><p>${esc(body)}</p></div>`;
}
function crumbs(id, title) {
  return `<div class="crumb"><a href="#${id}">${names[id]}</a>${icon("chevron", 14)}<span>${esc(title)}</span></div>`;
}
function filterRow(keys, current, route) {
  return `<nav class="tabs" aria-label="Фильтр">${keys.map(([key, label]) => `<a class="${current === key ? "on" : ""}" ${current === key ? 'aria-current="true"' : ""} href="#${route}${key ? "/filter/" + encodeURIComponent(key) : ""}">${esc(label)}</a>`).join("")}</nav>`;
}
function tile({ url, title, body, ic, tag = "", color = "lilac" }) {
  return `<a class="tile" href="${url}"><div class="split"><span class="tile-icon ${color}">${icon(ic, 23)}</span>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}</div><h3>${esc(title)}</h3><p>${esc(body)}</p></a>`;
}
const catalogItems = [
  ["lessons", "Грамматика", "Правила и примеры с озвучкой.", "book", "lilac"],
  ["games", "Игротека", "Десять способов потренироваться.", "gamepad", "lime"],
  ["cards", "Карточки", "Повторение слов в своём темпе.", "layers", "yellow"],
  ["culture", "Культура", "Реплики из кино, песен и выступлений.", "film", "pink"],
  ["tests", "Тесты", "Задания на частые ошибки и их разбор.", "test", "lilac"],
  ["speech", "Произношение", "Образцы речи и запись своего голоса.", "mic", "mint"],
];
function catalog() {
  return `<div class="tile-grid">${catalogItems.map(([url, title, body, ic, color]) => tile({ url: "#" + url, title, body, ic, color })).join("")}</div>`;
}
function lessonList(filter = "") {
  return `${intro("Грамматика в примерах", "Выберите тему, послушайте примеры и закрепите правило в коротком тесте.")}${filterRow([["", "Все уровни"], ...["A1", "A2", "B1", "B2"].map((key) => [key, key])], filter, "lessons")}<div class="tile-grid">${lessons
    .filter((l) => !filter || l.level === filter)
    .map((l) =>
      tile({
        url: "#lessons/" + l.id,
        title: l.title,
        body: l.summary,
        ic: progress.completed.includes(l.id) ? "check" : "book",
        tag: l.level,
      }),
    )
    .join("")}</div>`;
}
function lessonView(l) {
  return `${crumbs("lessons", l.title)}<article class="panel reader"><span class="tag lilac">${l.level}</span><h2>${esc(l.title)}</h2><p class="lead">${esc(l.summary)}</p>${l.sections.map((s) => `<section><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>${s.examples.map((e) => example(e.en, e.ru)).join("")}</section>`).join("")}<details><summary>Источники по теме</summary><ul>${l.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title)}</a></li>`).join("")}</ul></details><div class="actions"><a class="btn primary" href="#tests/${l.id}">${icon("test", 17)}Проверить себя</a><button class="btn light" data-read="${l.id}" ${progress.completed.includes(l.id) ? "disabled" : ""}>${progress.completed.includes(l.id) ? "Урок пройден" : "Отметить прочитанным"}</button></div></article>`;
}
function cultureList(filter = "") {
  return `${intro("Английский через культуру", "Слушайте цитату, разбирайте конструкцию и пробуйте её в своей фразе.")}${filterRow([["", "Всё"], ...Object.entries(kindNames)], filter, "culture")}<div class="tile-grid">${quotes
    .filter((q) => !filter || q.kind === filter)
    .map(
      (q) =>
        `<a class="tile cultural ${q.kind}" href="#culture/${q.id}"><span class="tag">${icon(kindIcons[q.kind], 14)}${kindNames[q.kind]}</span><h3 lang="en">“${esc(q.line)}”</h3><p>${esc(q.title)} · ${q.year}</p></a>`,
    )
    .join("")}</div>`;
}
function quoteView(q) {
  return `${crumbs("culture", q.title)}<article class="panel reader"><span class="tag yellow">${icon(kindIcons[q.kind], 15)}${kindNames[q.kind]}</span><h2 lang="en">“${esc(q.line)}”</h2><p class="lead">${esc(q.ru)}</p><p class="muted">${esc(q.title)} · ${esc(q.by)} · ${q.year}</p><div class="actions">${speakButton(q.line, "Послушать цитату")}<a class="btn light" href="#speech/quote/${q.id}">${icon("mic", 16)}Произнести</a></div><section><h3>Разбор фразы</h3><p>${esc(q.note)}</p>${example(q.example, q.exampleRu)}</section><a class="source" href="${esc(q.url)}" target="_blank" rel="noreferrer">Источник цитаты · ${esc(q.title)}</a></article>`;
}
function cardList() {
  const due = dueCards().length;
  return `${intro("Слова на повторе", "Вспомните значение, откройте перевод и отметьте, легко ли дался ответ. Сложные слова вернутся раньше.")}<div class="banner yellow"><div><h3>Общая колода</h3><p>${due ? `${due} ${plural(due, "карточка", "карточки", "карточек")} для изучения и повторения.` : "Все карточки повторены."} До 10 карточек за серию.</p></div><a class="btn primary" href="#cards/study">${icon("layers", 17)}Начать серию</a></div><h2 class="subhead">По темам</h2><div class="tile-grid">${themes.map((theme, i) => tile({ url: "#cards/study/" + i, title: theme, body: `Доступно сейчас: ${dueCards(theme).length}`, ic: "layers", color: "yellow", tag: cards.filter((c) => c.theme === theme).length + " карточек" })).join("")}</div>`;
}
function testList() {
  return `${intro("Практика без подсказок", "Проверьте себя на артиклях, предлогах, временах и порядке слов. После ответа вы увидите объяснение.")}<div class="two-grid">${tile({ url: "#tests/mix", title: "Смешанная практика", body: "Восемь случайных тем за одну сессию.", ic: "test", tag: "8 заданий", color: "mint" })}${tile({ url: "#tests/retry", title: "Работа над ошибками", body: "Ваши ошибки и похожие задания по тем же правилам.", ic: "repeat", tag: String(Object.keys(progress.errors).length) + " на повтор", color: "pink" })}</div><h2 class="subhead">Тесты по темам</h2><div class="tile-grid">${lessons.map((l) => tile({ url: "#tests/" + l.id, title: l.title, body: "4 задания с разбором ответов", ic: "test", tag: l.level })).join("")}</div>`;
}
function gameList() {
  const colors = ["lime", "lilac", "yellow", "mint", "pink"];
  const symbols = ["layers", "flip", "phones", "learn", "search", "test", "grid", "radio", "mic", "clock"];
  return `${intro("Игротека", "Собирайте фразы, ловите ошибки, ищите пары и проверяйте английский на слух.")}<div class="tile-grid">${games.map((g, i) => tile({ url: "#games/" + g.id, title: g.title, body: g.subtitle, ic: symbols[i], color: colors[i % colors.length] })).join("")}</div>`;
}
function progressView() {
  const learned = Object.values(progress.reviews).filter((x) => x.interval > 0).length;
  return `${intro("Ваш ритм", "Прогресс сохраняется в этом браузере после занятий.")}<div class="stat-grid">${[
    ["Уроков пройдено", progress.completed.length, "book"],
    ["Карточек в повторении", learned, "layers"],
    ["Тестов завершено", progress.quizRuns, "test"],
    ["Игр завершено", progress.gameRuns, "gamepad"],
    ["Речевых практик", progress.spoken, "mic"],
  ]
    .map(
      ([label, n, ic]) =>
        `<div class="panel stat">${icon(ic)}<strong>${n}</strong><span>${label}</span></div>`,
    )
    .join(
      "",
    )}</div><div class="panel"><div class="split"><h3>За последние семь дней</h3>${icon("chart")}</div><div class="week">${Array.from(
    { length: 7 },
    (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - 6 + i);
      const n = progress.days[dayKey(d)] || 0;
      return `<div><b>${n}</b><i style="height:${Math.max(3, Math.min(50, n * 7))}px"></i><span>${d.toLocaleDateString("ru", { weekday: "short" })}</span></div>`;
    },
  ).join(
    "",
  )}</div><label class="field goal-field">Цель на день<select id="goal">${[1, 3, 5, 10].map((n) => `<option value="${n}" ${progress.goal === n ? "selected" : ""}>${n} ${plural(n, "занятие", "занятия", "занятий")}</option>`).join("")}</select></label></div>`;
}
function sources() {
  return `<article class="panel reader"><h2>Материалы студии</h2><p>Правила объясняются на русском, а примеры и упражнения написаны для Lingua FM. В каждом уроке есть ссылки для дальнейшего чтения.</p><h3>Грамматика и тесты</h3><ul><li><a href="https://assets.cambridge.org/97811084/57651/toc/9781108457651_toc.pdf">Raymond Murphy, English Grammar in Use</a></li><li><a href="https://learnenglish.britishcouncil.org/free-resources/grammar">British Council LearnEnglish</a></li><li><a href="https://dictionary.cambridge.org/grammar/british-grammar/common-mistakes-in-english">Cambridge Grammar и Cambridge Learner Corpus</a></li><li><a href="https://www.cambridgeenglish.org/research/academic/quality/">Cambridge English, принципы оценки</a></li></ul><p>В тренировках проверяется одно различие за вопрос. Варианты ответа и порядок тем перемешиваются. Результат показывает, какие правила стоит повторить.</p><h3>Образцы произношения</h3><p>Записи <a href="https://commons.wikimedia.org/wiki/File:En-us-think.ogg">think</a> и <a href="https://commons.wikimedia.org/wiki/File:En-us-listen.ogg">listen</a> — Dvortygirl, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Остальные примеры озвучивает браузер.</p><h3>Дизайн</h3><p>При разработке использованы <a href="https://github.com/anthropics/skills/tree/main/skills/frontend-design">Frontend Design от Anthropic</a> и <a href="https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines">Web Design Guidelines от Vercel</a>. Обложки созданы для Lingua FM.</p></article>`;
}
function render() {
  cleanup();
  cleanup = () => {};
  stopAudio();
  menu(false);
  let parts;
  try {
    parts = location.hash.slice(1).split("/").map(decodeURIComponent);
  } catch {
    parts = [];
  }
  page = parts[0] || "home";
  let sub = parts[1],
    key = parts[2];
  const titles = {
    ...names,
    home: "Учебная студия",
    catalog: "Все разделы",
    sources: "Материалы и источники",
  };
  if (!titles[page]) page = "home";
  document.title = `${titles[page]} · Lingua FM`;
  document.querySelector("#page-title").textContent = titles[page];
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === page;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (page === "home") root.innerHTML = home();
  if (page === "catalog") root.innerHTML = catalog();
  if (page === "lessons") {
    const l = lessons.find((x) => x.id === sub);
    root.innerHTML = l ? lessonView(l) : lessonList(sub === "filter" ? key : "");
  }
  if (page === "culture") {
    const q = quotes.find((x) => x.id === sub);
    root.innerHTML = q ? quoteView(q) : cultureList(sub === "filter" ? key : "");
  }
  if (page === "games") {
    const g = games.find((x) => x.id === sub);
    if (g) {
      root.innerHTML = crumbs("games", g.title) + '<div id="activity"></div>';
      cleanup = mountGame(root.querySelector("#activity"), g.id, {
        speak,
        onFinish: () =>
          update((p) => {
            p.gameRuns++;
            activity(p);
          }),
        onExit: () => {
          location.hash = "games";
        },
      });
    } else root.innerHTML = gameList();
  }
  if (page === "cards") {
    if (sub === "study") {
      root.innerHTML = crumbs("cards", themes[key] || "Общая колода") + '<div id="activity"></div>';
      cleanup = mountDeck(root.querySelector("#activity"), themes[key]);
    } else root.innerHTML = cardList();
  }
  if (page === "tests") {
    if (sub) {
      root.innerHTML = crumbs("tests", "Практика") + '<div id="activity"></div>';
      cleanup = mountQuiz(root.querySelector("#activity"), sub);
    } else root.innerHTML = testList();
  }
  if (page === "speech") {
    const q = sub === "quote" ? quotes.find((q) => q.id === key) : null;
    root.innerHTML =
      intro("Проверка произношения", "Послушайте образец, запишите свою речь и сравните звучание.") +
      '<div id="activity"></div>';
    cleanup = mountSpeech(root.querySelector("#activity"), {
      initialText: q?.line,
      initialRu: q?.ru,
      onComplete: () =>
        update((p) => {
          p.spoken++;
          activity(p);
        }),
    });
  }
  if (page === "progress") root.innerHTML = progressView();
  if (page === "sources") root.innerHTML = sources();
  window.scrollTo(0, 0);
  meta();
}
document.addEventListener("click", (e) => {
  if (e.target.closest(".sidebar a")) menu(false);
  const say = e.target.closest("[data-say]");
  if (say) speak(say.dataset.say);
  const read = e.target.closest("[data-read]");
  if (read) {
    markLesson(read.dataset.read);
    read.disabled = true;
    read.textContent = "Урок пройден";
    notice("Урок добавлен в ваш прогресс");
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "goal")
    update((p) => {
      p.goal = Number(e.target.value);
    });
});
window.addEventListener("speech-notice", (e) => notice(e.detail));
window.addEventListener("progress-change", meta);
window.addEventListener("hashchange", () => {
  render();
  root.focus({ preventScroll: true });
});
window.addEventListener("pagehide", () => {
  cleanup();
  stopAudio();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) render();
});
render();
