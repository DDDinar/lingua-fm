import { lessons, questions } from "./curriculum.js";
import { cards } from "./library.js";
import { esc, example, icon, shuffled, speakButton } from "./ui.js";
import { activity, progress, update } from "./state.js";
function mountQuiz(root, mode) {
  let bank, title;
  const topic = lessons.find((x) => x.id === mode);
  if (topic) {
    bank = shuffled(questions.filter((q) => q.lesson === mode));
    title = topic.title;
  } else if (mode === "retry") {
    const misses = new Set(Object.keys(progress.errors));
    const topics = new Set(questions.filter((q) => misses.has(q.id)).map((q) => q.lesson));
    const related = shuffled(questions.filter((q) => topics.has(q.lesson) && !misses.has(q.id)));
    bank = shuffled([
      ...shuffled(questions.filter((q) => misses.has(q.id))).slice(0, 4),
      ...related.slice(0, 4),
    ]);
    title = "Работа над ошибками";
  } else {
    bank = shuffled(lessons)
      .slice(0, 8)
      .map((l) => shuffled(questions.filter((q) => q.lesson === l.id))[0]);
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
    root.innerHTML = `<div class="panel activity"><div class="split"><span class="tag">${esc(title)}</span><strong class="mono">${index + 1} / ${bank.length}</strong></div><progress value="${index}" max="${bank.length}"></progress><p class="muted">${esc(lessons.find((l) => l.id === q.lesson).title)}</p><h2 class="question">${esc(q.prompt)}</h2><div class="answers">${options.map((o, i) => `<button class="answer" data-option="${i}"><span class="key">${String.fromCharCode(65 + i)}</span>${esc(o.value)}</button>`).join("")}</div><div class="feedback-target" aria-live="polite"></div></div>`;
  }
  function finish() {
    update((p) => {
      activity(p);
      p.quizRuns++;
      if (topic && score === bank.length && !p.completed.includes(topic.id)) p.completed.push(topic.id);
    });
    root.innerHTML = `<div class="panel result"><span class="big-icon">${icon("test", 30)}</span><h2>Практика завершена</h2><p class="score">${score} / ${bank.length}</p><p>${wrong.size ? "Повторите правила, в которых была ошибка." : "Все ответы верны. Можно переходить к следующей теме."}</p>${[...wrong].map((id) => `<a class="topic-link" href="#lessons/${id}">${icon("book")}${esc(lessons.find((l) => l.id === id).title)}</a>`).join("")}<div class="actions"><a class="btn primary" href="#tests">К тестам</a>${Object.keys(progress.errors).length ? '<button class="btn light" data-retry>Работа над ошибками</button>' : ""}</div></div>`;
  }
  function click(e) {
    const option = e.target.closest("[data-option]");
    if (option && !answered) {
      answered = true;
      const q = bank[index],
        choice = options[+option.dataset.option].i,
        correct = choice === q.answer;
      score += Number(correct);
      if (!correct) wrong.add(q.lesson);
      update((p) => {
        if (correct) delete p.errors[q.id];
        else p.errors[q.id] = true;
      });
      root.querySelectorAll("[data-option]").forEach((btn, i) => {
        btn.disabled = true;
        if (options[i].i === q.answer) btn.classList.add("right");
        else if (btn === option) btn.classList.add("wrong");
      });
      root.querySelector(".feedback-target").innerHTML =
        `<div class="feedback ${correct ? "good" : ""}"><strong>${correct ? "Верно" : "Правильный ответ — " + esc(q.options[q.answer])}</strong><p>${esc(q.explanation)}</p></div><button class="btn primary" data-next>${index + 1 === bank.length ? "Посмотреть результат" : "Следующий вопрос"}</button>`;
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
  return cards
    .filter(
      (c) =>
        (!theme || c.theme === theme) && (!progress.reviews[c.id] || progress.reviews[c.id].due <= deadline),
    )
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
    root.innerHTML = `<div class="panel activity"><div class="split"><span class="tag">${esc(c.theme)}</span><span class="mono">${done} / ${size}</span></div><progress value="${done}" max="${size}"></progress><div class="flash-face"><span class="paper-icon">${icon("layers", 27)}</span><h2 lang="en">${esc(c.en)}</h2><p class="ipa">${esc(c.ipa)}</p>${speakButton(c.en, "Послушать слово или фразу", true)}${flipped ? `<h3>${esc(c.ru)}</h3>${example(c.example, c.exampleRu)}` : '<p class="muted">Вспомните перевод и проверьте себя.</p>'}</div><div class="actions center">${flipped ? '<button class="btn light" data-rate="repeat">Ещё раз</button><button class="btn light" data-rate="hard">С трудом</button><button class="btn primary" data-rate="good">Помню</button>' : '<button class="btn primary" data-flip>Показать перевод</button>'}</div></div>`;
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
      if (!queue.length) activity(p);
    });
    flipped = false;
    render();
  }
  render();
  root.addEventListener("click", click);
  return () => root.removeEventListener("click", click);
}
export { mountQuiz, dueCards, mountDeck };
