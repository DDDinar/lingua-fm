import { studyText } from "./ui.js";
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

const pairSets = [
  [['take a break', 'сделать перерыв'], ['keep in touch', 'поддерживать связь'], ['make a choice', 'сделать выбор'], ['miss a train', 'опоздать на поезд']],
  [['borrow a book', 'взять книгу на время'], ['lend a hand', 'протянуть руку помощи'], ['pay attention', 'обратить внимание'], ['catch a cold', 'простудиться']],
  [['change trains', 'пересесть на другой поезд'], ['pack a bag', 'собрать сумку'], ['book a seat', 'забронировать место'], ['show a ticket', 'показать билет']]
];

const sentences = [
  ['Где ты оставил ключи?', 'Where did you leave your keys?', 'В вопросе с did подлежащее стоит перед смысловым глаголом в начальной форме.'],
  ['Моя сестра работает дома.', 'My sister works from home.', 'Сочетание work from home означает «работать из дома». В третьем лице добавляется -s.'],
  ['Мы ждём автобус.', 'We are waiting for the bus.', 'После wait перед объектом нужен предлог for.'],
  ['Сколько стоит этот билет?', 'How much does this ticket cost?', 'В вопросе с does глагол cost остаётся в начальной форме.'],
  ['Я ни разу не видел кита.', 'I have never seen a whale.', 'Never ставится между have и третьей формой смыслового глагола.'],
  ['Чей это зонтик?', 'Whose umbrella is this?', 'Whose и существительное образуют одну вопросительную группу.']
];

const messages = [
  ['The shop opens at nine.', 'Магазин открывается в девять.', 'Для часов используем at. Число можно написать словом или цифрой.'],
  ['Please take a seat.', 'Пожалуйста, присаживайтесь.', 'Устойчивое выражение take a seat употребляется с артиклем a.'],
  ['We need more time.', 'Нам нужно больше времени.', 'Time в значении продолжительности употребляется без артикля.'],
  ['Could you call me back?', 'Не могли бы вы мне перезвонить?', 'Call me back — «перезвонить мне». Местоимение стоит перед back.'],
  ['Your bag is on the chair.', 'Ваша сумка на стуле.', 'Используйте on, когда предмет лежит на поверхности.'],
  ['The next stop is here.', 'Следующая остановка здесь.', 'Next перед существительным описывает его. В этой фразе нужен the.']
];

const letterWords = [
  ['receipt', 'Вы получаете это после оплаты покупки.', 'чек', 'В receipt буква p не произносится.'],
  ['island', 'Этот участок суши со всех сторон окружён водой.', 'остров', 'В island буква s не произносится.'],
  ['queue', 'Люди образуют её, когда ждут своей очереди.', 'очередь', 'Queue звучит как название буквы Q.'],
  ['enough', 'Это слово означает, что чего-либо хватает.', 'достаточно', 'Последние буквы gh в enough передают звук /f/.'],
  ['honest', 'Так говорят о человеке, который говорит правду.', 'честный', 'Первая h в honest не произносится.'],
  ['bridge', 'По нему переходят реку.', 'мост', 'Сочетание dge в конце bridge обозначает звук /dʒ/.']
];

const oddSets = [
  ['Транспорт. Какое слово обозначает место?', ['platform', 'tram', 'ferry', 'coach'], 'Platform — платформа. Остальные три слова обозначают транспорт.'],
  ['Кухня. Какое слово обозначает действие?', ['boil', 'kettle', 'pan', 'ladle'], 'Boil — кипятить. Kettle, pan и ladle называют кухонные предметы.'],
  ['Календарь. Какое слово обозначает сезон?', ['winter', 'Tuesday', 'Friday', 'Monday'], 'Winter — зима. Остальные три слова называют дни недели.'],
  ['В магазине. Что нельзя надеть?', ['receipt', 'scarf', 'glove', 'coat'], 'Receipt — чек. Остальные предметы можно носить.'],
  ['Описание человека. Какое слово говорит о внешности?', ['tall', 'patient', 'polite', 'honest'], 'Tall означает «высокий». Остальные слова описывают качества человека.']
];

const edits = [
  ['She go to work by train.', 1, 'She goes to work by train.', 'В Present Simple при she глаголу нужен суффикс -s или -es.'],
  ['I have two childs.', 3, 'I have two children.', 'У child особая форма множественного числа — children.'],
  ['Yesterday we buy some bread.', 2, 'Yesterday we bought some bread.', 'Yesterday задаёт завершённое прошлое. Прошедшая форма buy — bought.'],
  ['My brother can swims well.', 3, 'My brother can swim well.', 'После can используйте начальную форму глагола.'],
  ['They are interested on art.', 3, 'They are interested in art.', 'Прилагательное interested употребляется с предлогом in.'],
  ['This coat costs too many money.', 4, 'This coat costs too much money.', 'Money — неисчисляемое существительное. Количество обозначаем словом much.']
];

const nouns = [
  ['a suitcase for the trip', 'suitcase', true, 'Можно сказать one suitcase, two suitcases.'],
  ['some luggage for the trip', 'luggage', false, 'Luggage — собирательное название багажа. Для одного места багажа подойдёт a piece of luggage.'],
  ['some advice from a friend', 'advice', false, 'Чтобы сосчитать советы, скажите two pieces of advice.'],
  ['a suggestion from a friend', 'suggestion', true, 'У suggestion есть множественное число — suggestions.'],
  ['some equipment for the studio', 'equipment', false, 'Оборудование в целом — equipment. Отдельная единица — a piece of equipment.'],
  ['an umbrella for the rain', 'umbrella', true, 'Один зонт — an umbrella, два — two umbrellas.'],
  ['some furniture for the flat', 'furniture', false, 'Слово furniture обозначает мебель в целом. Один предмет — a piece of furniture.'],
  ['a shelf for my books', 'shelf', true, 'Множественное число shelf — shelves.']
];

const dialogues = [
  ['В кафе', 'Вы хотите заказать воду без газа.', 'Would you like still or sparkling water?', ['Still, please.', 'The bill, please.', 'Keep the change.'], 'Still water — вода без газа, sparkling water — газированная.'],
  ['На вокзале', 'Вы вернётесь на этом же поезде завтра и хотите билет туда и обратно.', 'Single or return?', ['A return, please.', 'Single, please.', 'Just the platform number.'], 'В британском английском a return ticket означает билет туда и обратно.'],
  ['В магазине', 'Рубашка велика. Попросите размер поменьше.', 'How does the shirt fit?', ['Do you have a smaller size?', 'Can I pay by card?', 'I will take two of these.'], 'Для сравнения размеров добавьте -er к small.'],
  ['В гостинице', 'У вас уже есть бронь на имя Ли.', 'Good evening. How can I help?', ['I have a reservation under Lee.', 'I would like to cancel my flight.', 'Can I book a table for two?'], 'A reservation under Lee — бронь, оформленная на имя Ли.'],
  ['На улице', 'Вы не расслышали последние слова. Попросите повторить.', 'Turn left after the second crossing.', ['Could you say that again?', 'Could you lend me one?', 'Could I have the bill?'], 'Could you say that again? — вежливая просьба повторить.']
];

const stresses = [
  ['hotel', ['ho', 'tel'], 1, '/həʊˈtel/', 'отель'],
  ['family', ['fam', 'i', 'ly'], 0, '/ˈfæməli/', 'семья'],
  ['computer', ['com', 'pu', 'ter'], 1, '/kəmˈpjuːtə/', 'компьютер'],
  ['banana', ['ba', 'na', 'na'], 1, '/bəˈnɑːnə/', 'банан'],
  ['holiday', ['hol', 'i', 'day'], 0, '/ˈhɒlədeɪ/', 'каникулы, отпуск'],
  ['understand', ['un', 'der', 'stand'], 2, '/ˌʌndəˈstænd/', 'понимать']
];

const timelines = [
  ['Before I opened the door, I found my keys. Then I stepped inside.', ['found my keys', 'opened the door', 'stepped inside'], 'Before связывает два события. Ключи нашлись до того, как открылась дверь.'],
  ['We ate lunch after the meeting ended. Later, we called a taxi.', ['the meeting ended', 'we ate lunch', 'we called a taxi'], 'After указывает, что встреча закончилась раньше обеда. Later вводит следующее событие.'],
  ['By the time Jo arrived, the film had started. We went home after the credits.', ['the film started', 'Jo arrived', 'we went home'], 'Past Perfect в had started указывает на событие, случившееся до прихода Джо.'],
  ['I washed the apples after I bought them. Only then did I bake the pie.', ['bought the apples', 'washed the apples', 'baked the pie'], 'Сначала яблоки купили, потом помыли. Only then вводит последний шаг.'],
  ['Before we sent the parcel, we packed the books. The parcel arrived on Friday.', ['packed the books', 'sent the parcel', 'the parcel arrived'], 'Before показывает, что книги упаковали до отправления.']
];

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function scrambledIndices(length) {
  const order = shuffled(Array.from({ length }, (_, i) => i));
  if (length > 1 && order.every((value, i) => value === i)) order.push(order.shift());
  return order;
}

function roundsFor(id) {
  const banks = { pairs: pairSets, builder: sentences, dictation: messages, letters: letterWords,
    odd: oddSets, editor: edits, sort: nouns, dialogue: dialogues, stress: stresses, timeline: timelines };
  return shuffled(banks[id]).slice(0, id === 'sort' ? 8 : 4);
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function normalize(text) {
  return text.toLowerCase().replace(/\b9\b/g, 'nine').replace(/[.,!?:"“”]/g, '').trim().replace(/\s+/g, ' ');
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
      state.tokens = id === 'timeline' ? item[1] : item[1].replace(/[.?!]$/, '').split(' ');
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
        Promise.resolve(speak(text)).catch(() => {});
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
      '<div class="game-tiles">' + item[1].map((syllable, i) => button('answer', syllable, i, 'game-syllable', 'lang="en" aria-label="Слог ' + (i + 1) + ': ' + esc(syllable) + '"')).join('') + '</div>' +
      button('listen', 'Послушать слово', '', 'game-audio');
    if (id === 'sort') return prompt(item[1], 'Как обозначить количество этого предмета или вещества в обычном значении?', true) +
      '<div class="game-options">' + button('answer', 'Исчисляемое', 1) + button('answer', 'Неисчисляемое', 0) + '</div>';
    const heading = id === 'odd' ? prompt(item[0]) : '<p class="game-context">' + esc(item[0]) + '</p>' + prompt(item[2], item[1], true);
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
    if (id === 'stress') return setResult(n === item[2], item[0] + ' ' + item[3], 'Главное ударение падает на слог ' + (item[2] + 1) + '. В транскрипции перед ним стоит знак ˈ.');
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
