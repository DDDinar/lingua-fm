import { workshop } from "./culture-workshop.js";
import { exercise } from "./collection.js";
import { esc, shuffled, speakButton, studyText } from "./ui.js";

function pick(candidates, used, mastered) {
  const available = candidates.filter(q => !used.has(q.id));
  const fresh = available.filter(q => !mastered.has(q.id));
  const group = fresh.length ? fresh : available;
  const item = group[Math.floor(Math.random() * group.length)];
  used.add(item.id);
  return item;
}

export function buildRound(pool, solved) {
  const used = new Set(), mastered = new Set(solved);
  const meaning = pick(pool.filter(q => workshop(q).key), used, mastered);
  const translated = pool.filter(q => q.ru && q.line.length < 190);
  const translation = pick(translated, used, mastered);
  const missing = pick(pool.filter(q => q.line.length < 240 && /[a-z]{3}/i.test(q.line)), used, mastered);
  const guide = workshop(meaning), gap = exercise(missing);
  const alternatives = shuffled([...new Set(translated.filter(q => q.ru !== translation.ru && q.line !== translation.line).map(q => q.line))]);
  return [
    { item: meaning, title: "Уловите смысл", prompt: guide.question, stimulus: meaning.line, target: guide.key,
      options: shuffled([guide.key, ...guide.alternatives]), explanation: guide.explanation },
    { item: missing, title: "Верните слово", prompt: "Какое слово звучит в оригинале? Если нужно, послушайте фрагмент.",
      stimulus: gap.line, target: gap.target, options: gap.options, explanation: missing.line, audio: true },
    { item: translation, title: "Найдите оригинал", prompt: "Какая английская реплика передаёт этот смысл?",
      stimulus: translation.ru, russian: true, target: translation.line,
      options: shuffled([translation.line, ...alternatives.slice(0, 2)]), explanation: translation.line },
  ];
}

export function cultureLobby(solved, best) {
  return `<section class="panel reader round-lobby"><h2>Поймайте реплику</h2>
    <ol class="round-steps"><li>Раскройте смысл реплики</li><li>Верните пропущенное слово</li><li>Узнайте оригинал по переводу</li></ol>
    <p>Каждый верный ответ приносит одно очко в раунде. Разгаданные впервые цитаты пополняют ваш результат.</p>
    <div class="actions"><a class="btn primary" href="#culture/round">Начать раунд</a><a class="btn light" href="#culture/archive">Открыть архив</a></div>
    <p class="muted">Личный рекорд: ${best} / 3. Разгадано разных цитат: ${solved.length}.</p></section>`;
}

export function mountRound(root, getPool, getSolved, finish) {
  let tasks, position, wins, answered, added;
  function show() {
    answered = false;
    const t = tasks[position];
    root.innerHTML = `<section class="panel reader culture-reader"><div class="split"><span>Культурный эфир</span><strong>Задание ${position + 1} / ${tasks.length}</strong></div>
      <h2 tabindex="-1">${t.title}</h2><p>${studyText(t.prompt)}</p><blockquote lang="${t.russian ? "ru" : "en"}">${esc(t.stimulus)}</blockquote>
      ${t.audio ? speakButton(t.item.line, "Послушать фразу") : ""}
      <div class="answers">${t.options.map((o,i) => `<button class="answer" data-round-option="${i}"><span>${studyText(o)}</span></button>`).join("")}</div><div data-feedback aria-live="polite"></div></section>`;
    root.querySelector("h2").focus();
  }
  function start() {
    tasks = buildRound(getPool(), getSolved());
    position = 0;
    wins = [];
    show();
  }
  function results() {

    root.innerHTML = `<section class="panel reader result"><h2 tabindex="-1">${wins.length === tasks.length ? "Чистый эфир!" : "Эфир завершён"}</h2><p class="score">${wins.length} / ${tasks.length}</p>
      <p>Новых разгаданных цитат: ${added}. Всего в вашем прогрессе: ${getSolved().length}.</p>
      <div class="actions"><button class="btn primary" data-another>Новый раунд</button><a class="btn light" href="#culture/archive">К архиву</a></div>
      <h3>Фразы этого раунда</h3>${tasks.map(t => `<a class="topic-link" href="#culture/${esc(t.item.id)}">${esc(t.item.title)} · ${esc(t.item.by)}</a>`).join("")}</section>`;
    root.querySelector("h2").focus();
  }
  function click(e) {
    if (e.target.closest("[data-another]")) return start();
    if (answered && e.target.closest("[data-round-next]")) {
      position++;
      return position === tasks.length ? results() : show();
    }
    const option = e.target.closest("[data-round-option]");
    if (answered || !option || position >= tasks.length) return;
    answered = true;
    const t = tasks[position];
    const correct = t.options[Number(option.dataset.roundOption)] === t.target;
    if (correct) wins.push(t.item.id);
    if (position === tasks.length - 1) added = finish(wins);
    for (const b of root.querySelectorAll("[data-round-option]")) {
      b.disabled = true;
      if (t.options[Number(b.dataset.roundOption)] === t.target) b.classList.add("right");
      else if (b === option) b.classList.add("wrong");
    }
    root.querySelector("[data-feedback]").innerHTML = `<div class="feedback ${correct ? "good" : ""}"><strong>${correct ? "Верно · +1 очко" : "Правильный ответ — " + studyText(t.target)}</strong><p>${studyText(t.explanation)}</p><small>${esc(t.item.by)} · ${esc(t.item.title)}</small></div>
      <button class="btn primary" data-round-next>${position === tasks.length - 1 ? "Подвести итог" : "Дальше"}</button>`;
    root.querySelector("[data-round-next]").focus();
  }
  root.addEventListener("click", click);
  start();
  return () => root.removeEventListener("click", click);
}
