import { cards } from "./library.js";
import { lessons } from "./curriculum.js";
import { dialogueAlternatives } from "./data/dialogue-alternatives.js";
import { dialogueCues } from "./data/game-dialogues.js";
import { stressPatterns } from "./data/game-stress.js";
import { grammarScenes, oddQuestions, nounContexts, storyRounds } from "./data/game-scenes.js";
import { drawIndices } from "./game-rotation.js";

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
  ['В кафе', 'Вы хотите заказать воду без газа.', 'Would you like still or sparkling water?', ['Still, please.', 'Sparkling, please.', 'Either, please.'], 'Still water — вода без газа, sparkling water — газированная.'],
  ['На вокзале', 'Вы вернётесь на этом же поезде завтра и хотите билет туда и обратно.', 'Single or return?', ['A return, please.', 'A single, please.', 'Two singles, please.'], 'В британском английском a return ticket означает билет туда и обратно.'],
  ['В магазине', 'Рубашка велика. Попросите размер поменьше.', 'How does the shirt fit?', ['Do you have a smaller size?', 'Do you have a larger size?', 'Do you have a longer cut?'], 'Для сравнения размеров добавьте -er к small.'],
  ['В гостинице', 'У вас уже есть бронь на имя Ли.', 'Good evening. How can I help?', ['I have a reservation under Lee.', 'I have a reservation under Green.', 'I need a reservation for Lee.'], 'A reservation under Lee — бронь, оформленная на имя Ли.'],
  ['На улице', 'Вы не расслышали последние слова. Попросите повторить.', 'Turn left after the second crossing.', ['Could you say that again?', 'Could you spell that name?', 'Could you show the turning?'], 'Could you say that again? — вежливая просьба повторить.']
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

const keyOf = s => s.normalize("NFC").toLowerCase().replace(/’/g, "'").trim();
function unique(rows, key) {
  const seen = new Set();
  return rows.filter(row => {
    const id = keyOf(key(row));
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
let lexicon, lines, scenes;
function words() {
  lexicon ??= cards.filter(c => c.id.startsWith("wd-") && /^[a-z]{3,13}$/.test(c.en) &&
    c.ru.length <= 60 && !/archaic|obsolete|derogatory|offensive|vulgar/i.test(c.gloss)).slice(0, 6500);
  return lexicon;
}
function grammar() { return scenes ??= grammarScenes(); }
function sentencePool() {
  if (lines) return lines;
  const curated = cards.filter(c => c.id.startsWith("phrase-")).map(c => ({ en: c.en, ru: c.ru }));
  const examples = cards.filter(c => c.example).map(c => ({ en: c.example, ru: c.exampleRu }));
  const course = lessons.flatMap(l => l.sections.flatMap(s => s.examples));
  lines = unique([...curated, ...examples, ...course, ...grammar()].filter(c => c.ru &&
    /^[A-Za-z][A-Za-z'’, -]+[.!?]$/.test(c.en) && c.en.split(" ").length >= 3 &&
    c.en.split(" ").length <= 14 && c.en.split(" ").every(w => /[a-z]/i.test(w))), c => c.en);
  return lines;
}
// The four translations on a board must all look like possible matches.
let boards;
function pairBoards() {
  if (boards) return boards;
  const groups = new Map(), english = new Set(), russian = new Set();
  for (const card of [...words(), ...cards.filter(c => c.id.startsWith("phrase-"))]) {
    const isPhrase = card.id.startsWith("phrase-");
    const meanings = isPhrase ? [card.ru] : card.ru.split(/[,;]/).map(part => part.trim());
    const ru = meanings[0];
    const enKey = keyOf(card.en);
    const ruKeys = meanings.map(part => keyOf(part).replace(/ё/g, "е").replace(/\u0301/g, ""));
    if (english.has(enKey) || ruKeys.some(key => russian.has(key))) continue;
    english.add(enKey);
    for (const key of ruKeys) russian.add(key);
    const group = isPhrase ? card.theme + (card.en.endsWith("?") ? "?" : ".") : card.theme;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push([card.en, ru]);
  }
  boards = [];
  for (const group of groups.values()) {
    // Neighbouring Russian lengths prevent matching a lone long gloss by sight.
    group.sort((a, b) => a[1].length - b[1].length || a[0].length - b[0].length);
    for (let start = 0; start < group.length; start += 24) {
      const band = group.slice(start, start + 24).sort((a, b) => a[0].length - b[0].length);
      for (let i = 0; i + 4 <= band.length; i += 4) boards.push(band.slice(i, i + 4));
    }
  }
  return boards;
}
function dialogueRounds() {
  return [...dialogues, ...cards.filter(c => c.id.startsWith("phrase-")).map(card => {
    const cue = dialogueCues.get(card.en);
    return [card.theme, cue ? "Передайте собеседнику мысль «" + card.ru + "»" : "Выберите английскую реплику, которая передаёт эту мысль.",
      cue || card.ru, [card.en, ...dialogueAlternatives.get(card.en)], card.en + " — " + card.ru, cue ? "en" : "ru"];
  })];
}
function stressRounds() {
  const dictionary = new Map(words().map(c => [c.en, c.ru]));
  const rounds = [...stresses];
  for (const [pattern, list] of Object.entries(stressPatterns)) {
    const [count, primary] = pattern.split(":").map(Number);
    const buttons = Array.from({length: count}, (_, i) => "Слог " + (i + 1));
    for (const word of list.split(" ")) {
      if (dictionary.has(word)) rounds.push([word, buttons, primary - 1, "", dictionary.get(word)]);
    }
  }
  return unique(rounds, r => r[0]);
}
const banks = {
  pairs: () => pairBoards().flat(),
  builder: () => unique([...sentences, ...sentencePool().map(c => [c.ru, c.en, c.rule || c.ru])], r => r[1]),
  dictation: () => unique([...messages, ...sentencePool().map(c => [c.en, c.ru, c.rule || c.ru])], r => r[0]),
  letters: () => unique([...letterWords, ...words().filter(c => c.en.length >= 4).map(c =>
    [c.en, c.ru, c.ru, c.gloss])], r => r[0]),
  odd: oddQuestions,
  editor: () => [...edits, ...grammar().map(c => [c.edit, c.index, c.en, c.rule])],
  sort: () => [...nouns, ...nounContexts()],
  dialogue: dialogueRounds,
  stress: stressRounds,
  timeline: () => [...timelines, ...storyRounds()],
};
const cached = new Map();
export function gameBank(id) {
  if (!cached.has(id)) cached.set(id, banks[id]());
  return cached.get(id);
}
export function roundsFor(id) {
  if (id === "pairs") {
    const pool = pairBoards();
    return drawIndices("pair-boards", pool.length, 4).map(i => pool[i]);
  }
  const bank = gameBank(id);
  return drawIndices(id, bank.length, id === "sort" ? 8 : 4).map(i => bank[i]);
}
