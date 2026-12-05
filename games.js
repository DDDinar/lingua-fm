import { roundsFor } from "./game-bank.js";
import { studyText, shuffled } from "./ui.js";
export const games = [
  { id: 'pairs', title: 'Найди пару', subtitle: 'Соедините английские выражения с переводом.', icon: 'layers' },
  { id: 'builder', title: 'Монтаж фразы', subtitle: 'Соберите реплику из перемешанных слов.', icon: 'puzzle' },
  { id: 'dictation', title: 'Радиодиктант', subtitle: 'Поймайте короткое сообщение на слух.', icon: 'radio' },
  { id: 'letters', title: 'По буквам', subtitle: 'Откройте слово по подсказке и буквам.', icon: 'type' },
  { id: 'odd', title: 'Лишнее слово', subtitle: 'Определите, какое слово выпадает из группы.', icon: 'circle-dot' },
  { id: 'editor', title: 'Найдите ошибку', subtitle: 'Нажмите на слово, которое подвело автора.', icon: 'pencil' },
  { id: 'sort', title: 'Два ящика', subtitle: 'Распределите существительные по двум группам.', icon: 'archive' },
  { id: 'dialogue', title: 'Ваша реплика', subtitle: 'Договоритесь за столиком, в магазине и на вокзале.', icon: 'messages-square' },
  { id: 'stress', title: 'Поймайте ударение', subtitle: 'Укажите ударный слог английского слова.', icon: 'audio-lines' },
  { id: 'timeline', title: 'Хронология', subtitle: 'Восстановите порядок событий в рассказе.', icon: 'list-ordered' }
];

function scrambledIndices(length) {
  const order = shuffled(Array.from({ length }, (_, i) => i));
  if (length > 1 && order.every((value, i) => value === i)) order.push(order.shift());
  return order;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function normalize(text) {
  return text.toLowerCase().replace(/\b9\b/g, 'nine').replace(/['’‘.,!?:;"“”]/g, '').trim().replace(/\s+/g, ' ');
}

function button(action, label, value = '', css = '', extra = '') {
  return '<button type="button" class="game-btn ' + css + '" data-game-action="' + action +
    '" data-value="' + esc(value) + '" ' + extra + '>' + esc(label) + '</button>';
}

export function mountGame(root, id, { speak, onFinish, onExit } = {}) {
  const game = games.find(item => item.id === id);
  if (!game) throw new RangeError('Неизвестная игра');
  let rounds, pos, points, state, ended, disposed = false;

  function restart() {
    rounds = roundsFor(id);
    pos = 0;
    points = 0;
    ended = false;
    prepare();
    render();
  }

  function prepare() {
    const item = rounds[pos];
    state = { result: null, picked: [], missed: new Set(), matched: new Set(), partial: 0 };
    if (id === 'pairs') {
      state.left = shuffled(item.map((_, i) => i));
      state.right = shuffled(item.map((_, i) => i));
    }
    if (id === 'builder' || id === 'timeline') {
      state.tokens = id === 'timeline' ? item[1] : item[1].replace(/[.?!,]/g, '').split(' ');
      state.order = scrambledIndices(state.tokens.length);
    }
    if (id === 'letters') {
      const unique = [...new Set(item[0])];
      const extras = shuffled([...'abcdefghijklmnopqrstuvwxyz'].filter(c => !unique.includes(c))).slice(0, 6);
      state.letters = [...unique, ...extras].sort();
    }
    if (id === 'odd' || id === 'dialogue') {
      state.options = id === 'odd' ? item[1] : item[3];
      state.order = shuffled(state.options.map((_, i) => i));
    }
  }

  function setResult(ok, solution, note) {
    if (state.result || ended) return;
    if (id !== 'pairs' && ok) points++;
    state.result = { ok, solution, note };
    render('next');
  }

  function totals() {
    return id === 'pairs' ? rounds.reduce((sum, group) => sum + group.length, 0) : rounds.length;
  }

  function advance() {
    if (!state.result || ended) return;
    if (pos + 1 < rounds.length) {
      pos++;
      prepare();
      render('round');
      return;
    }
    ended = true;
    render('restart');
    onFinish?.({ correct: points, total: totals() });
  }

  function listen(text) {
    if (typeof speak === 'function') {
      try {
        Promise.resolve(speak(text, id === 'stress' && !rounds[pos][3] ? { locale: 'en-US' } : undefined)).catch(() => {});
        return;
      } catch { /* Continue with the browser voice if available. */ }
    }
    if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = 'en-US';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);
    }
  }

  function prompt(title, body = '', english = false) {
    return '<h3 class="game-question" data-game-focus="round" tabindex="-1"' + (english ? ' lang="en"' : '') + '>' + (english ? esc(title) : studyText(title)) + '</h3>' +
      (body ? '<p class="game-instructions">' + studyText(body) + '</p>' : '');
  }

  function sequenceBoard(item) {
    const timeline = id === 'timeline';
    const selected = state.picked.map((n, i) => button('remove', state.tokens[n], i, 'game-tile game-picked', 'lang="en" aria-label="Убрать: ' + esc(state.tokens[n]) + '"')).join('');
    const available = state.order.map(n => button('pick', state.tokens[n], n, 'game-tile', 'lang="en" ' + (state.picked.includes(n) ? 'disabled' : ''))).join('');
    return prompt(item[0], timeline ? 'Расставьте события от самого раннего к самому позднему.' : 'Соберите английскую фразу. Нажмите на выбранное слово ещё раз, чтобы убрать его.', timeline) +
      '<div class="game-sequence" role="group" aria-label="Ваш порядок">' + (selected || '<span class="game-placeholder">Здесь появится ваш ответ</span>') + '</div>' +
      '<div class="game-tiles" role="group" aria-label="Доступные варианты">' + available + '</div>' +
      button('check-sequence', 'Проверить', '', 'game-primary', state.picked.length !== state.tokens.length ? 'disabled' : '');
  }

  function pairBoard(item) {
    const column = (side, lang) => state[side].map(i => {
      const done = state.matched.has(i);
      const selected = state.side === side && state.choice === i;
      const label = item[i][side === 'left' ? 0 : 1];
      return button('pair-' + side, done ? '✓ ' + label : label, i, 'game-pair' + (done ? ' game-matched' : ''),
        'lang="' + lang + '" aria-pressed="' + selected + '" ' + (done ? 'disabled' : ''));
    }).join('');
    return prompt('Где чей перевод?', 'Выберите выражение в одном столбце и его пару в другом. Очко получает каждая пара, найденная с первой попытки.') +
      '<div class="game-pairs"><div class="game-stack">' + column('left', 'en') + '</div><div class="game-stack">' + column('right', 'ru') + '</div></div>' +
      '<p class="game-status" role="status">' + esc(state.notice || 'Найдено пар: 0 из ' + item.length) + '</p>';
  }

  function letterBoard(item) {
    const hidden = [...item[0]].map(c => state.picked.includes(c) ? c : '_').join(' ');
    return prompt(item[1], 'Открывайте буквы. Четвёртая неверная попытка завершает раунд.') +
      '<p class="game-hidden" lang="en" aria-label="Открытые буквы">' + esc(hidden) + '</p>' +
      '<div class="game-letters">' + state.letters.map(c => button('letter', c.toUpperCase(), c, 'game-key', 'lang="en" ' + (state.picked.includes(c) ? 'disabled' : ''))).join('') + '</div>' +
      '<p class="game-status" role="status">' + esc(state.notice || '') + ' Осталось ошибок до конца раунда: ' + (4 - state.missed.size) + '.</p>';
  }

  function dictationBoard(item) {
    return prompt('Что прозвучало?', 'Запишите сообщение по-английски. Регистр и знаки препинания можно пропустить.') +
      '<div class="game-tools">' + button('listen', 'Прослушать фразу', '', 'game-audio') +
      button('visual', 'Режим без звука', '', '', 'aria-expanded="' + !!state.visual + '"') + '</div>' +
      '<div class="game-visual' + (state.visual ? '' : ' game-off') + '"><p>' + esc(item[1]) +
      '</p><p class="game-pattern" lang="en">' + esc(item[0].split(' ').map(w => w[0] + '·'.repeat(w.replace(/[^A-Za-z]/g, '').length - 1)).join('  ')) +
      '</p><small>Показаны первая буква и длина каждого слова.</small></div>' +
      '<form class="game-form" data-game-form><label>Ваш ответ<input name="answer" type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" required></label><button class="game-btn game-primary" type="submit">Проверить</button></form>';
  }

  function choiceBoard(item) {
    if (id === 'editor') return prompt('Какое слово нужно заменить?', 'Выберите одно слово. После ответа появится исправленная фраза.') +
      '<div class="game-tiles">' + item[0].split(' ').map((word, i) => button('answer', word, i, 'game-tile', 'lang="en"')).join('') + '</div>';
    if (id === 'stress') return prompt(item[0], 'Значение — ' + item[4] + '. В каком слоге главное ударение?', true) +
      '<div class="game-tiles">' + item[1].map((syllable, i) => button('answer', syllable, i, 'game-syllable', (item[3] ? 'lang="en"' : 'lang="ru"') + ' aria-label="Слог ' + (i + 1) + (item[3] ? ', ' + esc(syllable) : '') + '"')).join('') + '</div>' +
      button('listen', 'Послушать слово', '', 'game-audio');
    if (id === 'sort') return prompt(item[1], 'Как обозначить количество этого предмета или вещества в обычном значении?', true) +
      '<div class="game-options">' + button('answer', 'Исчисляемое', 1) + button('answer', 'Неисчисляемое', 0) + '</div>';
    const heading = id === 'odd' ? prompt(item[0]) : '<p class="game-context">' + esc(item[0]) + '</p>' + prompt(item[2], item[1], item[5] !== 'ru');
    return heading + '<div class="game-options">' + state.order.map(i => button('answer', state.options[i], i, '', 'lang="en"')).join('') + '</div>';
  }

  function board() {
    const item = rounds[pos];
    if (id === 'pairs') return pairBoard(item);
    if (id === 'builder' || id === 'timeline') return sequenceBoard(item);
    if (id === 'dictation') return dictationBoard(item);
    if (id === 'letters') return letterBoard(item);
    return choiceBoard(item);
  }

  function feedback() {
    const result = state.result;
    const label = id === 'pairs' ? 'Пары собраны' : result.ok ? 'Верно!' : 'Разбор ответа';
    return '<section class="game-feedback ' + (result.ok ? 'game-good' : 'game-review') + '"><h3>' + label +
      '</h3>' + (state.submitted ? '<p class="game-submitted">Ваш ответ: <span lang="en">' + esc(state.submitted) + '</span></p>' : '') +
      '<p class="game-solution">' + studyText(result.solution) + '</p><p>' + studyText(result.note) + '</p></section>' +
      button('next', pos + 1 === rounds.length ? 'Посмотреть результат' : 'Следующий раунд', '', 'game-primary');
  }

  function render(focus) {
    if (disposed) return;
    const total = totals();
    const progress = ended ? 100 : Math.round((pos + (state.result ? 1 : 0)) / rounds.length * 100);
    const final = '<div class="game-finish"><p class="game-score">' + points + ' <span>/ ' + total + '</span></p><h3>Партия завершена</h3>' +
      '<p>' + (id === 'pairs' ? 'Пар, которые вы нашли с первой попытки' : 'Правильных ответов') + ': ' + points + ' из ' + total + '.</p><div class="game-tools">' +
      button('restart', 'Сыграть ещё', '', 'game-primary') + button('exit', 'К списку игр') + '</div></div>';
    root.innerHTML = '<section class="game-shell" aria-label="' + esc(game.title) + '"><div class="game-hud"><span>' +
      (ended ? 'Результат партии' : 'Раунд ' + (pos + 1) + ' из ' + rounds.length) + '</span>' +
      '<span>Очки · ' + points + '</span></div><div class="game-meter" aria-hidden="true"><i style="width:' + progress + '%"></i></div>' +
      '<div class="game-stage">' + (ended ? final : state.result ? feedback() : board()) + '</div>' +
      (!ended ? '<footer class="game-foot">' + button('exit', 'К списку игр', '', 'game-text') + '</footer>' : '') + '</section>';
    if (!focus) return;
    const target = focus === 'round' ? root.querySelector('[data-game-focus="round"]') : root.querySelector('[data-game-action="' + focus + '"]:not(:disabled)');
    target?.focus({ preventScroll: true });
  }

  function tryPair(side, n) {
    if (state.matched.has(n)) return;
    if (!state.side || state.side === side) {
      const cancel = state.side === side && state.choice === n;
      state.side = cancel ? null : side;
      state.choice = n;
      state.notice = cancel ? 'Выбор снят.' : 'Выберите пару в другом столбце.';
      render();
      root.querySelector('[data-game-action="pair-' + side + '"][data-value="' + n + '"]')?.focus({ preventScroll: true });
      return;
    }
    const enIndex = side === 'left' ? n : state.choice;
    const match = state.choice === n;
    state.side = null;
    if (match) {
      state.matched.add(n);
      if (!state.missed.has(n)) { points++; state.partial++; }
      state.notice = 'Верно. Найдено пар: ' + state.matched.size + ' из ' + rounds[pos].length + '.';
    } else {
      state.missed.add(enIndex);
      state.notice = 'Выражение и перевод не совпадают. Попробуйте другую пару.';
    }
    if (state.matched.size === rounds[pos].length) {
      setResult(state.partial === rounds[pos].length, 'С первой попытки: ' + state.partial + ' из ' + rounds[pos].length + '.',
        rounds[pos].map(pair => pair.join(' — ')).join(' · '));
    } else render('pair-left');
  }

  function tryLetter(c) {
    if (state.picked.includes(c)) return;
    const item = rounds[pos];
    state.picked.push(c);
    if (!item[0].includes(c)) state.missed.add(c);
    state.notice = item[0].includes(c) ? 'Буква ' + c.toUpperCase() + ' есть.' : 'Буквы ' + c.toUpperCase() + ' нет.';
    const solved = [...item[0]].every(ch => state.picked.includes(ch));
    if (solved || state.missed.size >= 4) setResult(solved, item[0] + ' — ' + item[2], item[3]);
    else render('letter');
  }

  function answer(n) {
    const item = rounds[pos];
    if (id === 'stress') return setResult(n === item[2], [item[0], item[3]].filter(Boolean).join(' '),
      'Главное ударение падает на слог ' + (item[2] + 1) + (item[3] ? '. В транскрипции перед ним стоит знак ˈ.' : ' (американский вариант).'));
    if (id === 'editor') return setResult(n === item[1], item[2], item[3]);
    if (id === 'sort') return setResult(Boolean(n) === item[2], item[0], item[3]);
    return setResult(n === 0, state.options[0], id === 'odd' ? item[2] : item[4]);
  }

  function click(event) {
    const target = event.target.closest('button[data-game-action]');
    if (!target || !root.contains(target) || target.disabled || disposed) return;
    const action = target.dataset.gameAction;
    const value = target.dataset.value;
    const n = Number(value);
    if (action === 'exit') { onExit?.(); return; }
    if (action === 'restart' && ended) { restart(); root.querySelector('[data-game-focus="round"]')?.focus({ preventScroll: true }); return; }
    if (ended) return;
    if (action === 'next') { advance(); return; }
    if (state.result) return;
    const item = rounds[pos];
    switch (action) {
      case 'pair-left': case 'pair-right': tryPair(action.slice(5), n); break;
      case 'letter': tryLetter(value); break;
      case 'pick':
        state.picked.push(n);
        render(state.picked.length === state.tokens.length ? 'check-sequence' : 'pick');
        break;
      case 'remove': state.picked.splice(n, 1); render('pick'); break;
      case 'check-sequence': {
        if (state.picked.length !== state.tokens.length) return;
        const actual = state.picked.map(i => state.tokens[i]);
        const ok = actual.every((token, i) => token === state.tokens[i]);
        if (!ok) state.submitted = actual.join(id === 'timeline' ? ' → ' : ' ');
        setResult(ok, id === 'timeline' ? item[1].join(' → ') : item[1], item[2]);
        break;
      }
      case 'visual': {
        state.visual = !state.visual;
        target.setAttribute('aria-expanded', String(state.visual));
        root.querySelector('.game-visual').classList.toggle('game-off', !state.visual);
        break;
      }
      case 'listen': listen(item[0]); break;
      case 'answer': answer(n); break;
    }
  }

  function submit(event) {
    if (!event.target.matches('[data-game-form]') || ended || state.result || disposed) return;
    event.preventDefault();
    const input = event.target.elements.answer;
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const [expected, , note] = rounds[pos];
    state.submitted = text;
    setResult(normalize(text) === normalize(expected), expected, note);
  }

  root.addEventListener('click', click);
  root.addEventListener('submit', submit);
  restart();
  return () => {
    disposed = true;
    root.removeEventListener('click', click);
    root.removeEventListener('submit', submit);
  };
}
