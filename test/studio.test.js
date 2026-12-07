import test from "node:test";
import assert from "node:assert/strict";
import { lessons, questions, lessonQuizSize, lessonPassCount } from "../curriculum.js";
import { quotes, cards } from "../library.js";
import { games } from "../games.js";
test("Every lesson has bilingual examples and one test with twenty distinct, keyed exercises", () => {
  assert.equal(lessonQuizSize, 20);
  assert.equal(lessonPassCount(lessonQuizSize), 15);
  assert.ok(lessons.length >= 60);
  for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"])
    assert.ok(lessons.filter((l) => l.level === level).length >= 10);
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  assert.equal(new Set(questions.map((q) => q.id)).size, lessons.length * 20);
  for (const l of lessons) {
    assert.ok(l.table.headers.length >= 2 && l.table.rows.length >= 2);
    assert.ok(l.table.rows.every((row) => row.length === l.table.headers.length && row.every(Boolean)));
    assert.ok(l.sections.every((s) => s.examples.length && s.examples.every((e) => e.en && e.ru)));
    assert.ok(l.sources.every((s) => new URL(s.url).protocol === "https:"));
    const bank = questions.filter((q) => q.lesson === l.id);
    assert.equal(bank.length, 20);
    assert.equal(new Set(bank.map(q => q.prompt)).size, 20, l.id);
    assert.deepEqual(bank.map(q => q.id), Array.from({length: 20}, (_, i) => l.id + "-" + (i + 1)));
    for (const q of bank) {
      assert.ok(q.options[q.answer] && q.explanation);
      const lengths = q.options.map(option => option.split(/\s+/).length);
      const others = lengths.filter((_, i) => i !== q.answer);
      assert.ok(lengths[q.answer] >= Math.min(...others) - 1 &&
        lengths[q.answer] <= Math.max(...others) + 1, q.id + " singles out the key by length");
      assert.equal(new Set(q.options).size, q.options.length);
    }
  }
});
test("Ten games and three sourced cultural collections are available", () => {
  assert.equal(new Set(games.map((g) => g.id)).size, 10);
  assert.ok(!games.some(g => g.id === "dictation"));
  for (const kind of ["film", "music", "speech"]) {
    const items = quotes.filter((q) => q.kind === kind);
    assert.equal(items.length, 4);
    assert.ok(items.every((q) => q.example && q.exampleRu && q.note && new URL(q.url).protocol === "https:"));
  }
});
test("Due cards include new and expired items, but exclude future reviews", async () => {
  globalThis.window = new EventTarget();
  const storage = new Map();
  globalThis.localStorage = { getItem: (k) => storage.get(k) || null, setItem: (k, v) => storage.set(k, v) };
  const { update, markLesson, progress, dayKey } = await import("../state.js");
  const { dueCards } = await import("../practice.js");
  assert.equal(dueCards().length, 3540);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  assert.equal(new Set(cards.map((c) => c.en.toLowerCase())).size, cards.length);
  assert.ok(cards.length > 40000);
  const [later, expired] = cards;
  update((s) => {
    s.reviews[later.id] = { due: Date.now() + 86400000, interval: 1 };
    s.reviews[expired.id] = { due: Date.now() - 1, interval: 1 };
  });
  assert.equal(dueCards()[0].id, expired.id);
  assert.ok(!dueCards().some((c) => c.id === later.id));
  assert.ok(dueCards(later.theme).every((c) => c.theme === later.theme));
  markLesson(lessons[0].id);
  markLesson(lessons[0].id);
  const saved = JSON.parse(storage.get("lingua-fm:v1"));
  assert.equal(saved.days[dayKey()], 1);
  assert.equal(saved.readLessons.length, 1);
  assert.equal(saved.completed.length, 0);
});

test("Every lesson explains its choices, and English examples preserve safe literal text", async () => {
  const { studyText } = await import("../ui.js");
  assert.ok(lessons.every(l => l.reason && l.reason.length > 100), "Each lesson needs its own explanation");
  assert.equal(new Set(lessons.map(l => l.reason)).size, lessons.length);
  assert.match(studyText("Сравните I called her и She called me."), /lang="en">I called her<\/span> и/);
  assert.ok(!studyText("A1").includes("span"));
  assert.match(studyText("<img> & /"), /&lt;.*&gt; &amp;/);
});

test("Study decks partition the entire library and keep reviewed cards available", async () => {
  const { topicDecks, wordDecks, resolveDeck, unlockedCards, studyCounts } = await import("../card-decks.js");
  const { progress } = await import("../state.js");
  assert.deepEqual(topicDecks.map(d => d.items.length), [100, 100, 100, 100, 100, 100]);
  assert.ok(wordDecks.every(d => d.items.length >= 93 && d.items.length <= 100));
  assert.equal(resolveDeck("words-1"), wordDecks[0]);
  assert.equal(resolveDeck("words-1474"), wordDecks.at(-1));
  const ids = [...topicDecks, ...wordDecks].flatMap(d => d.items.map(c => c.id));
  assert.equal(ids.length, cards.length);
  assert.equal(new Set(ids).size, cards.length);
  assert.equal(resolveDeck("1").title, "В дороге");
  const last = wordDecks.at(-1), card = last.items.at(-1);
  const learner = { ...progress, reviews: {} };
  assert.deepEqual(unlockedCards(learner, last.items), []);
  learner.reviews[card.id] = { due: 10, interval: 3 };
  assert.deepEqual(unlockedCards(learner, resolveDeck(last.key).items), [card]);
  assert.deepEqual(studyCounts([card, cards[0]], learner.reviews, 9), { fresh: 1, due: 0 });
  assert.deepEqual(studyCounts([card, cards[0]], learner.reviews, 10), { fresh: 1, due: 1 });
});
