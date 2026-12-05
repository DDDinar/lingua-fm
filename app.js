import { lessons } from "./curriculum.js";
import { cards } from "./library.js";
import { games, mountGame } from "./games.js";
import { mountSpeech, speak, stopAudio } from "./speech.js";
import { mountDeck, mountQuiz } from "./practice.js";
import { dayKey, progress, activity, update, streak } from "./state.js";
import { esc, icon, notice, plural } from "./ui.js";
import { journey, levels, gameLimit, contentLimit, metals, examHistory } from "./route.js";
import { home, gate, lessonsView, lessonView, entryView, trophyView } from "./journey-views.js";
import { themes, unlockedCards, cardList, cardSearch, testList, gameList, examList } from "./study-tabs.js";
import { cultureLobby, mountRound } from "./culture-round.js";
import { collection, mountCulture, mountQuote } from "./collection.js";
const nav = [
  ["home", "Мой маршрут", "radio"],
  ["lessons", "Уроки", "book"],
  ["games", "Игротека", "gamepad"],
  ["culture", "Культура", "film"],
  ["cards", "Карточки", "layers"],
  ["tests", "Тесты", "test"],
  ["speech", "Произношение", "mic"],
  ["exams", "Экзамены", "learn"],
  ["trophies", "Трофеи", "cup"],
  ["progress", "Мой прогресс", "chart"],
];
const names = Object.fromEntries(nav.map(([id, label]) => [id, label]));
const shell = document.querySelector("#shell");
const wordmark = `<span class="logotype">Lingua<span>FM</span></span>`;
const navLink = ([id, title]) => `<a href="#${id}" data-nav="${id}">${esc(title)}</a>`;
shell.innerHTML = `<header class="masthead"><div class="masthead-inner"><a class="brand" href="#home" aria-label="Lingua FM · главная">${wordmark}</a>
<nav class="primary-nav" aria-label="Основные разделы">${[nav[0],nav[1],nav[3]].map(navLink).join("")}</nav>
<div class="header-meta"><a class="streak" id="header-streak" href="#progress"></a><button type="button" class="index-button mobile-open" aria-label="Открыть меню" aria-controls="sidebar" aria-expanded="false">${icon("menu",18)} Разделы</button></div></div></header>
<aside class="sidebar" id="sidebar" aria-label="Меню студии" hidden><div class="menu-heading"><strong>Разделы</strong><button type="button" class="mobile-close circle-btn" aria-label="Закрыть меню">${icon("x")}</button></div><nav aria-label="Все разделы">${nav.map(navLink).join("")}</nav></aside><button class="scrim" tabindex="-1" aria-label="Закрыть меню"></button>
<div class="workspace"><header class="topbar"><h1 id="page-title"></h1><div id="side-goal"></div></header><main id="content" tabindex="-1"></main><footer><a class="brand" href="#home">${wordmark}</a><span class="footer-links"><a href="#sources">Источники</a><a href="./admin.html">Каталог администратора</a></span></footer></div>`;
const root = document.querySelector("#content");
let cleanup = () => {},
  page = "home",
  lastFocus = null;
function menu(open) {
  if (open) lastFocus = document.activeElement;
  document.querySelector("#sidebar").hidden = !open;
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
    `<a class="daily-counter" href="#progress">${icon("target", 16)} Цель дня <b>${done} / ${progress.goal}</b></a>`;
  const n = streak();
  document.querySelector("#header-streak").innerHTML =
    `${icon("flame", 16)} ${n} ${plural(n, "день", "дня", "дней")}`;
}
function intro(title, body) {
  return `<div class="intro"><h2>${esc(title)}</h2><p>${esc(body)}</p></div>`;
}
function crumbs(id, title) {
  return `<div class="crumb"><a href="#${id}">${names[id]}</a>${icon("chevron", 14)}<span>${esc(title)}</span></div>`;
}
function progressView() {
  const learned = Object.values(progress.reviews).filter((x) => x.interval > 0).length;
  return `${intro("Ваш ритм", "Прогресс сохраняется в этом браузере после занятий.")}<div class="stat-grid">${[
    ["Уроков пройдено", progress.completed.length, "book"],
    ["Карточек в повторении", learned, "layers"],
    ["Разных тестов сдано", progress.passedTests.length, "test"],
    ["Цитат разгадано", progress.cultureSolved.length, "film"],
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
  return `<article class="panel reader"><h2>Материалы студии</h2><p>Правила объясняются на русском, а примеры и упражнения написаны для Lingua FM. В каждом уроке есть ссылки для дальнейшего чтения.</p><h3>Грамматика и тесты</h3><ul><li><a href="https://assets.cambridge.org/97811084/57651/toc/9781108457651_toc.pdf">Raymond Murphy, English Grammar in Use</a></li><li><a href="https://learnenglish.britishcouncil.org/free-resources/grammar">British Council LearnEnglish</a></li><li><a href="https://dictionary.cambridge.org/grammar/british-grammar/common-mistakes-in-english">Cambridge Grammar и Cambridge Learner Corpus</a></li><li><a href="https://www.cambridgeenglish.org/research/academic/quality/">Cambridge English, принципы оценки</a></li></ul><p>В тренировках проверяется одно различие за вопрос. Варианты ответа и порядок тем перемешиваются. Результат показывает, какие правила стоит повторить.</p><h3>Словарь и архив</h3><p>Дополнительные двуязычные карточки используют выбранные значения Wiktionary и WikDict. <a href="./data/VOCABULARY.md">Происхождение данных и лицензия CC BY-SA 4.0</a>. <a href="./data/CORPUS.md">Источники и лицензии культурного архива</a>. У фрагментов указаны автор, произведение и источник.</p><h3>Образцы произношения</h3><p>Записи <a href="https://commons.wikimedia.org/wiki/File:En-us-think.ogg">think</a> и <a href="https://commons.wikimedia.org/wiki/File:En-us-listen.ogg">listen</a> — Dvortygirl, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Остальные примеры озвучивает браузер.</p><h3>Дизайн</h3><p>При разработке использованы <a href="https://github.com/anthropics/skills/tree/main/skills/frontend-design">Frontend Design от Anthropic</a>, <a href="https://github.com/pbakaus/impeccable">Impeccable Пола Бакауса</a> и <a href="https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines">Web Design Guidelines от Vercel</a>. Обложки созданы для Lingua FM.</p></article>`;
}
let renderToken = 0;
function activityRoot(title = "") {
  root.innerHTML = title + '<div id="activity"></div>';
  return root.querySelector("#activity");
}
async function render() {
  const token = ++renderToken;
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
  const sub = parts[1],
    key = parts[2];
  const titles = { ...names, entry: "Выбор уровня", sources: "Материалы и источники" };
  if (!Object.hasOwn(titles, page)) page = "home";
  document.body.dataset.page = page;
  document.title = `${titles[page]} · Lingua FM`;
  document.querySelector("#page-title").textContent = titles[page];
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === page;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
  meta();
  const route = journey(progress);
  const closed = () =>
    gate(
      "Откройте предыдущую тему и наберите не менее 75% в её тесте. Для перехода на более высокий уровень доступна входная проверка.",
    );
  if (page === "home") root.innerHTML = home(progress);
  if (page === "entry") root.innerHTML = entryView(sub);
  if (page === "trophies") root.innerHTML = trophyView(progress);
  if (page === "lessons") {
    const l = lessons.find((x) => x.id === sub);
    if (l && route.open.has(l.id)) {
      root.innerHTML = lessonView(l, progress);
      cleanup = mountQuiz(root.querySelector("[data-lesson-quiz]"), l.id, { inLesson: true });
    } else {
      root.innerHTML = l ? closed() : lessonsView(progress, sub === "filter" ? key : null);
    }
  }
  if (page === "games") {
    const idx = games.findIndex((x) => x.id === sub);
    if (idx < 0) root.innerHTML = gameList(progress);
    else if (idx >= gameLimit(progress))
      root.innerHTML = gate(
        "Пройдите темы или завершите больше практик, чтобы открыть эту игру.",
        "#games",
        "К открытым играм",
      );
    else {
      const g = games[idx];
      cleanup = mountGame(activityRoot(crumbs("games", g.title)), g.id, {
        speak,
        onFinish: ({ correct, total }) =>
          update((p) => {
            p.gameRuns++;
            if (!p.playedGames.includes(g.id)) p.playedGames.push(g.id);
            if (total > 0 && correct / total >= 0.6 && !p.wonGames.includes(g.id)) p.wonGames.push(g.id);
            activity(p);
          }),
        onExit: () => {
          location.hash = "games";
        },
      });
    }
  }
  if (page === "cards") {
    if (sub === "study") {
      const theme = key == null ? null : themes[key];
      const permitted = !key || unlockedCards(progress).some((c) => c.theme === theme);
      if (!permitted)
        root.innerHTML = gate("Эта колода откроется по мере прохождения маршрута.", "#cards", "К колодам");
      else cleanup = mountDeck(activityRoot(crumbs("cards", theme || "Общая колода")), theme);
    } else if (sub === "find") {
      cleanup = cardSearch(activityRoot(crumbs("cards", "Поиск слов")), progress);
    } else root.innerHTML = cardList(progress);
  }
  if (page === "tests") {
    const topic = lessons.find((l) => l.id === sub);
    const placement = typeof sub === "string" && sub.startsWith("entry:") && levels.indexOf(sub.slice(6)) > 0;
    if (topic && !route.open.has(topic.id)) root.innerHTML = closed();
    else if (topic || placement || ["mix", "retry"].includes(sub))
      cleanup = mountQuiz(activityRoot(crumbs("tests", "Практика")), sub);
    else root.innerHTML = testList(progress);
  }
  if (page === "progress") root.innerHTML = progressView();
  if (page === "sources") root.innerHTML = sources();
  try {
    let phrase = null;
    if (page === "culture" || (page === "speech" && sub === "quote")) {
      root.innerHTML = '<p class="panel" role="status">Загрузка культурного архива…</p>';
      const all = await collection();
      if (token !== renderToken) return;
      const available = () => {
        const limit = contentLimit(all.length, 32, progress);
        const saved = new Set([...progress.cultureRead, ...progress.cultureSolved]);
        return all.filter((x,i) => i < limit || saved.has(x.id));
      };
      const pool = available();
      if (page === "culture" && !sub) {
        root.innerHTML = cultureLobby(progress.cultureSolved, progress.cultureBest);
        return;
      }
      if (page === "culture" && sub === "round") {
        cleanup = mountRound(root, available, () => progress.cultureSolved, ids => {
          let added = 0;
          update(p => {
            const fresh = ids.filter(id => !p.cultureSolved.includes(id));
            added = fresh.length;
            p.cultureSolved.push(...fresh);
            p.cultureBest = Math.max(p.cultureBest, ids.length);
            if (added) activity(p);
          });
          return added;
        });
        return;
      }
      const requested = page === "speech" ? key : sub;
      const item = requested && pool.find((x) => x.id === requested);
      if (requested && !["filter","archive"].includes(requested) && !item) {
        root.innerHTML = gate(
          "Следующие фрагменты откроются после тестов и практики.",
          "#culture",
          "К открытым фрагментам",
        );
        return;
      }
      if (page === "culture" && item)
        cleanup = mountQuote(root, item, progress.cultureRead.includes(item.id), (id, answer) => {
          update((p) => {
            p.cultureAnswers[id] = answer;
            if (!p.cultureRead.includes(id)) {
              p.cultureRead.push(id);
              activity(p);
            }
          });
          notice("Ваш ответ сохранён.");
        }, progress.cultureAnswers[item.id]);
      else if (page === "culture")
        cleanup = mountCulture(
          activityRoot(
            intro(
              "Архив цитат",
              `Открыто ${pool.length.toLocaleString("ru")} из ${all.length.toLocaleString("ru")} фрагментов. Прочитайте или послушайте оригинал, разберите его и сохраните собственную реплику на английском.`,
            ),
          ),
          pool,
          sub === "filter" ? key : null,
        );
      else phrase = item;
    }
    if (page === "speech") {
      if (sub === "card") {
        const card = unlockedCards(progress).find((c) => c.id === key);
        if (!card) {
          root.innerHTML = gate("Сначала откройте эту карточку в маршруте.", "#cards", "К карточкам");
          return;
        }
        phrase = { line: card.en, ru: card.ru };
      }
      cleanup = mountSpeech(
        activityRoot(
          intro("Проверка произношения", "Послушайте образец, запишите свою речь и сравните звучание."),
        ),
        {
          initialText: phrase?.line,
          initialRu: phrase?.ru,
          onComplete: () =>
            update((p) => {
              p.spoken++;
              activity(p);
            }),
        },
      );
    }
    if (page === "exams") {
      root.innerHTML = '<p class="panel" role="status">Загрузка экзаменов…</p>';
      const { exams, mountExam } = await import("./exams.js");
      if (token !== renderToken) return;
      const exam = exams.find((x) => x.id === sub);
      if (!exam) root.innerHTML = examList(exams, progress);
      else
        cleanup = mountExam(activityRoot(crumbs("exams", exam.title)), exam.id, {
          speak,
          onFinish: (result) =>
            update((p) => {
              if (examHistory(p, result) && result.sections?.some((s) => s.answered > 0)) activity(p);
            }),
          onExit: () => {
            location.hash = "exams";
          },
        });
    }
  } catch (error) {
    if (token !== renderToken) return;
    console.error(error);
    root.innerHTML =
      '<div class="panel"><h2>Раздел не загрузился</h2><p>Обновите страницу, чтобы повторить загрузку материалов.</p></div>';
  }
}
const queue = [];
let trophyTimer;
function toastNext() {
  const trophy = queue.shift(),
    slot = document.querySelector("#trophy-toast");
  if (!trophy) {
    slot.hidden = true;
    trophyTimer = undefined;
    return;
  }
  slot.className = trophy.tier;
  slot.hidden = false;
  slot.innerHTML = `<span class="medal">${icon("cup", 24)}</span><span><small>Трофей получен · ${metals[trophy.tier]}</small><strong>${esc(trophy.title)}</strong></span>`;
  trophyTimer = setTimeout(toastNext, 3800);
}
window.addEventListener("trophies-earned", (e) => {
  queue.push(...e.detail);
  if (!trophyTimer) toastNext();
});
document.addEventListener("submit", e => {
  const form = e.target.closest("[data-assignment]");
  if (!form) return;
  e.preventDefault();
  const field = form.elements.answer;
  if (!/[a-z]/i.test(field.value)) {
    field.setCustomValidity("Введите собственный ответ на английском.");
    field.reportValidity();
    field.setCustomValidity("");
    return;
  }
  update(p => { p.lessonAnswers[form.dataset.assignment] = field.value.trim(); });
  form.parentElement.querySelector("[data-checklist]").hidden = false;
  notice("Ответ сохранён.");
});
document.addEventListener("click", (e) => {
  if (e.target.closest(".sidebar a")) menu(false);
  if (e.target.closest("[data-jump-check]")) {
    const check = root.querySelector(".topic-check");
    check.open = true;
    check.scrollIntoView({block: "start"});
    (check.querySelector("[data-option]:not(:disabled), .result .actions > *, [data-next]") || check.querySelector("summary")).focus({preventScroll: true});
  }
  const say = e.target.closest("[data-say]");
  if (say) speak(say.dataset.say);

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
