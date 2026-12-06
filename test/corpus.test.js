import test from 'node:test';
import assert from 'node:assert/strict';
import { passages } from '../corpus.js';

test('В корпусе представлены четыре жанра, короткая и длинная речь', () => {
  const count = kind => passages.filter(p => p.kind === kind).length;
  assert.ok(count('speech') >= 4000);
  assert.ok(count('film') >= 90);
  assert.ok(count('music') >= 400);
  assert.ok(count('literature') >= 2000);
  assert.ok(passages.filter(p => p.words <= 7).length >= 800);
  assert.ok(passages.filter(p => p.words >= 35).length >= 700);
  const addresses = passages.filter(p => p.kind === 'speech');
  assert.equal(new Set(addresses.map(p => p.by + '|' + p.year)).size, 57);
  assert.equal(new Set(passages.filter(p => p.kind === 'film').map(p => p.title)).size, 3);
});

test('Каждый фрагмент имеет уникальный текст, происхождение и учебное задание', () => {
  const ids = new Set();
  const texts = new Set();
  for (const p of passages) {
    const words = p.line.toLowerCase().replaceAll('’', "'").match(/[a-z]+(?:['-][a-z]+)*|[0-9]+/g);
    const key = words.join(' ');
    assert.ok(!ids.has(p.id) && !texts.has(key), p.id);
    ids.add(p.id);
    texts.add(key);
    assert.ok(p.by && p.title && p.context && p.section && p.focus && p.note, p.id);
    assert.equal(new URL(p.url).protocol, 'https:');
    assert.ok(Number.isInteger(p.year) && p.year > 1700);
    assert.equal(p.words, words.length);
    assert.ok(p.words >= 2 && p.words <= 65);
    assert.doesNotMatch(p.line, /<[^>]+>|\[\d+\]|\[Pg |Project Gutenberg|transcriber|MusicXML|audio content/i);
    if (p.kind === 'film') {
      assert.match(p.section, /^\d{2}:\d{2}$/);
      assert.ok(p.credit && p.license && p.licenseUrl);
    }
    if (p.ru) {
      assert.equal(p.kind, 'film');
      assert.match(p.ru, /[а-яё]/i);
    }
  }
});

test('Выборка сохраняет связь с речью, главой, строфой и парой субтитров', () => {
  const get = id => passages.find(p => p.id === 'passage-' + id);
  const speech = get('781700ef657618');
  assert.equal(speech.by, 'Franklin D. Roosevelt');
  assert.equal(speech.year, 1933);
  assert.match(speech.url, /#link2H_4_0037$/);
  const film = get('fd072b7359cfae');
  assert.equal(film.title, 'Sintel');
  assert.equal(film.section, '02:09');
  assert.match(film.line, /land of the gatekeepers/);
  assert.match(film.ru, /страну хранителей/);
  const music = get('89368258e6d58b');
  assert.match(music.url, /#page039$/);
  assert.equal(music.section, 'Строфа 1');
  const book = get('73fd353d4fa043');
  assert.equal(book.by, 'Lewis Carroll');
  assert.match(book.url, /#chap04$/);
});

test('У каждого фрагмента есть задание для собственного ответа', async () => {
  const {workshop} = await import('../culture-workshop.js');
  const {quotes} = await import('../library.js');
  for (const q of [...quotes, ...passages]) {
    const w = workshop(q);
    assert.ok(w.prompt && (w.frame || w.model), q.id);
    if (w.key) assert.equal(new Set([w.key, ...w.alternatives]).size, 3);
  }
  assert.ok(quotes.every(q => workshop(q).model && workshop(q).key));
});

test("A cultural round uses three different unlocked extracts with unambiguous options", async () => {
  const {buildRound} = await import('../culture-round.js');
  const {collection} = await import('../collection.js');
  const pool = (await collection()).slice(0,32);
  for (let i=0;i<30;i++){
    const tasks=buildRound(pool,[]);
    assert.equal(new Set(tasks.map(t=>t.item.id)).size,3);
    for(const t of tasks){
      assert.ok(pool.includes(t.item));
      assert.equal(new Set(t.options).size,3);
      assert.ok(t.options.includes(t.target));
    }
  }
});

test("Every translated original has two dedicated contrasts; cloze items mask the entire key", async () => {
  const {collection} = await import('../collection.js');
  const {choiceGap, exercise} = await import('../culture-gaps.js');
  const {contrastFor} = await import('../data/culture-contrasts.js');
  const pool = await collection();
  for (const q of pool) {
    if (q.ru) {
      const [a,b,note] = contrastFor(q);
      assert.equal(new Set([a,b,q.line]).size,3,q.id);
      assert.ok(note,q.id);
    }
    const gap = exercise(q);
    assert.ok(gap.line.includes('_____'),q.id);
    assert.ok(!gap.line.toLowerCase().match(/[a-z]+(?:[’'-][a-z]+)*/g)?.includes(gap.target),q.id);
    if (gap.options.length) {
      assert.equal(new Set(gap.options).size,3,q.id);
      assert.ok(gap.options.includes(gap.target) && gap.hint,q.id);
    }
    if (/give me a home/i.test(q.line) && q.line.length < 240) {
      assert.deepEqual(choiceGap(q).distractors,["find","build"]);
    }
  }
});
