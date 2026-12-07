import { lessons, questions, lessonPassCount } from "./curriculum.js";
import { unlockedCards } from "./card-decks.js";
import { esc, studyText, example, icon, shuffled, speakButton } from "./ui.js";
import { activity, progress, update } from "./state.js";
import { quizIdentity, followingLesson, journey, levels, syllabus } from "./route.js";
function mountQuiz(root, mode, { inLesson = false } = {}) {
  let bank, title;
  const topic = lessons.find((x) => x.id === mode);
  const target = mode.startsWith("entry:") ? mode.slice(6) : null;
  const open = journey(progress).open;
  if (topic && !open.has(topic.id)) throw new Error("Сначала откройте тему в маршруте.");
  if (topic) {
    bank = shuffled(questions.filter((q) => q.lesson === mode));
    title = topic.title;
  } else if (target && levels.indexOf(target) > 0) {
    const prerequisite = levels[levels.indexOf(target) - 1];
    bank = shuffled(syllabus.filter((l) => l.level === prerequisite)).map(
      (l) => shuffled(questions.filter((q) => q.lesson === l.id))[0],
    );
    title = "Вход на " + target;
  } else if (mode === "retry") {
    const misses = new Set(Object.keys(progress.errors));
    const topics = new Set(
      questions.filter((q) => open.has(q.lesson) && misses.has(q.id)).map((q) => q.lesson),
    );
    const related = shuffled(questions.filter((q) => topics.has(q.lesson) && !misses.has(q.id)));
    bank = shuffled([
      ...shuffled(questions.filter((q) => open.has(q.lesson) && misses.has(q.id))).slice(0, 4),
      ...related.slice(0, 4),
    ]);
    title = "Работа над ошибками";
  } else {
    bank = shuffled(questions.filter((q) => open.has(q.lesson))).slice(0, 8);
    title = "Смешанная практика";
  }
  let index = 0,
    score = 0,
    answered = false,
    options = [];
  const wrong = new Set();
  function draw() {
    if (!bank.length) {
      root.innerHTML =
        '<div class="panel"><h2>Пока всё чисто</h2><p>Здесь появятся задания по правилам, где вы ошиблись.</p><a class="btn primary" href="#tests/mix">Пройти тест</a></div>';
      return;
    }
    const q = bank[index];
    options = shuffled(q.options.map((value, i) => ({ value, i })));
    answered = false;
    root.innerHTML = `<div class="panel activity"><div class="split"><span class="tag">${studyText(title)}</span><strong class="mono">${index + 1} / ${bank.length}</strong></div><progress value="${index}" max="${bank.length}"></progress><p class="muted">${studyText(lessons.find((l) => l.id === q.lesson).title)}</p><h2 class="question">${studyText(q.prompt)}</h2><div class="answers">${options.map((o, i) => `<button class="answer" data-option="${i}"><span class="key">${String.fromCharCode(65 + i)}</span><span>${studyText(o.value)}</span></button>`).join("")}</div><div class="feedback-target" aria-live="polite"></div></div>`;
  }
  function finish(lastFeedback = "") {
    const required = target ? Math.ceil(bank.length * 0.8) : lessonPassCount(bank.length);
    const passed = score >= required;
    let previouslyPassed = false;
    update((p) => {
      const identity = quizIdentity(mode, bank);
      previouslyPassed = p.passedTests.includes(identity);
      if (passed && !previouslyPassed) {
        p.passedTests.push(identity);
        activity(p);
        if (mode === "mix") p.passedMix++;
      }
      if (topic && passed && !p.completed.includes(topic.id)) p.completed.push(topic.id);
      if (topic && passed && !p.passedTopics.includes(topic.id)) p.passedTopics.push(topic.id);
      if (target && passed && levels.indexOf(target) > levels.indexOf(p.entryLevel)) p.entryLevel = target;
    });
    const next = topic ? followingLesson(topic.id, progress) : journey(progress).next;
    let action = '<a class="btn primary" href="#tests">К тестам</a>';
    if (topic || target) {
      if (!passed) action = '<button class="btn primary" data-again>Попробовать ещё раз</button>';
      else if (next) action = `<a class="btn primary" href="#lessons/${esc(next.id)}">Следующий урок · ${studyText(next.title)}</a>`;
      else {
        const resume = journey(progress).next;
        action = resume ? `<a class="btn primary" href="#lessons/${esc(resume.id)}">Продолжить курс</a>` : '<a class="btn primary" href="#progress">Итоги маршрута</a>';
      }
    }
    const report = topic ? (passed ? "Урок пройден" : `Для зачёта нужны ${required} из ${bank.length}`) :
      target ? (passed ? "Открыт уровень " + target : "Для входа нужно 80%") : "Практика завершена";
    root.innerHTML = `<div class="panel result"><h2>${esc(report)}</h2><p class="score">${score} / ${bank.length}</p>${passed && previouslyPassed ? "<p>Повторение завершено. Этот тест уже учтён в прогрессе.</p>" : ""}<div class="actions">${action}</div>${lastFeedback}
      ${[...wrong].filter(id => !(inLesson && topic?.id === id)).map(id => `<a class="topic-link" href="#lessons/${esc(id)}">${icon("book")}${studyText(lessons.find(l => l.id === id).title)}</a>`).join("")}
      ${Object.keys(progress.errors).length ? '<button class="btn light" data-retry>Работа над ошибками</button>' : ""}</div>`;
    const primary = root.querySelector(".actions > *");
    if (inLesson && passed) root.closest(".pathway-reader").querySelector("[data-jump-check]")?.replaceWith(primary.cloneNode(true));
    primary.focus();
  }
  function click(e) {
    if (e.target.closest("[data-again]")) {
      index = score = 0;
      wrong.clear();
      bank = shuffled(bank);
      draw();
      root.querySelector("[data-option]").focus();
      return;
    }
    const option = e.target.closest("[data-option]");
    if (option && !answered) {
      answered = true;
      const q = bank[index],
        choice = options[+option.dataset.option].i,
        correct = choice === q.answer;
      score += Number(correct);
      if (!correct) wrong.add(q.lesson);
      if (!target)
        update((p) => {
          if (inLesson && !p.readLessons.includes(topic.id)) p.readLessons.push(topic.id);
          if (correct) delete p.errors[q.id];
          else p.errors[q.id] = true;
        });
      root.querySelectorAll("[data-option]").forEach((btn, i) => {
        btn.disabled = true;
        if (options[i].i === q.answer) btn.classList.add("right");
        else if (btn === option) btn.classList.add("wrong");
      });
      const feedback = `<div class="feedback ${correct ? "good" : ""}"><strong>${correct ? "Верно" : `Правильный ответ — <span class="answer-key">${studyText(q.options[q.answer])}</span>`}</strong><p>${studyText(q.explanation)}</p></div>`;
      if (topic && index + 1 === bank.length) {
        finish(feedback);
        return;
      }
      root.querySelector(".feedback-target").innerHTML = feedback + `<button class="btn primary" data-next>${index + 1 === bank.length ? "Посмотреть результат" : "Следующий вопрос"}</button>`;
      root.querySelector("[data-next]").focus({ preventScroll: true });
    } else if (e.target.closest("[data-next]") && answered) {
      index++;
      if (index === bank.length) finish();
      else {
        draw();
        root.querySelector("[data-option]").focus({ preventScroll: true });
      }
    } else if (e.target.closest("[data-retry]")) {
      if (mode === "retry") window.dispatchEvent(new Event("hashchange"));
      else location.hash = "tests/retry";
    }
  }
  function cleanup() {
    root.removeEventListener("click", click);
  }
  draw();
  root.addEventListener("click", click);
  return cleanup;
}
function dueCards(theme) {
  const deadline = Date.now();
  return unlockedCards(progress, theme?.items)
    .filter(c => (typeof theme !== "string" || c.theme === theme) &&
      (!progress.reviews[c.id] || progress.reviews[c.id].due <= deadline))
    .sort((a, b) => {
      const x = progress.reviews[a.id],
        y = progress.reviews[b.id];
      return (x?.due ?? Infinity) - (y?.due ?? Infinity);
    });
}
function mountDeck(root, theme) {
  let queue = dueCards(theme).slice(0, 10),
    size = queue.length,
    done = 0,
    flipped = false;
  function render() {
    const c = queue[0];
    if (!c) {
      root.innerHTML = `<div class="panel result"><span class="big-icon">${icon("layers", 34)}</span><h2>${size ? "Серия завершена" : "Всё повторено"}</h2><p>${size ? `Карточек в этой серии: ${done}. Следующее повторение назначено по вашим ответам.` : "Новые карточки появятся, когда подойдёт срок повторения."}</p><div class="actions"><a class="btn primary" href="#cards">К колодам</a>${dueCards(theme).length ? '<button class="btn light" data-more>Ещё одна серия</button>' : ""}</div></div>`;
      return;
    }
    root.innerHTML = `<div class="panel activity"><div class="split"><span class="tag">${esc(c.theme)}</span><span class="mono">${done} / ${size}</span></div><progress value="${done}" max="${size}"></progress><div class="flash-face"><span class="paper-icon">${icon("layers", 27)}</span><h2 lang="en">${esc(c.en)}</h2>${c.ipa ? `<p class="ipa">${esc(c.ipa)}</p>` : c.gloss ? `<p class="muted" lang="en">${esc(c.gloss)}</p>` : ""}${speakButton(c.en, "Послушать слово или фразу", true)}${flipped ? `<h3>${esc(c.ru)}</h3>${c.example ? example(c.example, c.exampleRu) : c.url ? `<a class="source" href="${esc(c.url)}" rel="noreferrer" target="_blank">Словарная статья</a>` : ""}` : '<p class="muted">Вспомните перевод и проверьте себя.</p>'}</div><div class="actions center">${flipped ? '<button class="btn light" data-rate="repeat">Ещё раз</button><button class="btn light" data-rate="hard">С трудом</button><button class="btn primary" data-rate="good">Помню</button>' : '<button class="btn primary" data-flip>Показать перевод</button>'}</div></div>`;
  }
  function click(e) {
    if (e.target.closest("[data-more]")) {
      queue = dueCards(theme).slice(0, 10);
      size = queue.length;
      done = 0;
      flipped = false;
      render();
      return;
    }
    if (e.target.closest("[data-flip]")) {
      flipped = true;
      render();
      root.querySelector('[data-rate="good"]').focus({ preventScroll: true });
      return;
    }
    const rate = e.target.closest("[data-rate]")?.dataset.rate;
    if (!rate || !flipped || !queue.length) return;
    const c = queue.shift(),
      again = rate === "repeat";
    if (again) queue.push(c);
    else done++;
    update((p) => {
      const previous = p.reviews[c.id]?.interval || 0;
      const interval = again
        ? 0
        : rate === "hard"
          ? 1
          : Math.min(90, previous ? Math.round(previous * 2.2) : 3);
      p.reviews[c.id] = { interval, due: Date.now() + interval * 86400000 };
      if (!queue.length) {
        p.deckRuns++;
        activity(p);
      }
    });
    flipped = false;
    render();
  }
  render();
  root.addEventListener("click", click);
  return () => root.removeEventListener("click", click);
}
export { mountQuiz, dueCards, mountDeck };
