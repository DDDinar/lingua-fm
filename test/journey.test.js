import test from "node:test";
import assert from "node:assert/strict";
import { games } from "../games.js";
import {
  syllabus,
  journey,
  gameLimit,
  contentLimit,
  awardTrophies,
  trophies,
  examHistory,
} from "../route.js";
function fresh() {
  return {
    entryLevel: "A1",
    completed: [],
    readLessons: [],
    passedTopics: [],
    gameRuns: 0,
    deckRuns: 0,
    spoken: 0,
    passedMix: 0,
    cultureRead: [],
    examHistory: [],
    wonGames: [],
    reviews: {},
    awards: {},
  };
}
test("Only the first topic is open; practice releases more vocabulary independently", () => {
  const p = fresh(),
    start = journey(p);
  assert.equal(start.open.size, 1);
  assert.equal(start.next.id, syllabus[0].id);
  assert.equal(gameLimit(p), 2);
  assert.equal(contentLimit(6000, 100, p), 100);
  p.readLessons.push(start.next.id);
  p.gameRuns = 1;
  p.deckRuns = 1;
  assert.equal(journey(p).open.size, 1);
  assert.ok(contentLimit(6000, 100, p) > 100);
  p.completed.push(start.next.id);
  assert.equal(journey(p).next.id, syllabus[1].id);
  assert.equal(gameLimit(p), 3);
});
test("Placement gives access without awarding mastery or duplicating trophies", () => {
  const p = fresh();
  p.entryLevel = "C2";
  assert.equal(journey(p).next.level, "C2");
  assert.equal(p.completed.length, 0);
  assert.deepEqual(awardTrophies(p), []);
  p.completed = syllabus.map((l) => l.id);
  p.passedTopics = [...p.completed];
  p.wonGames = ["1", "2", "3", "4", "5"];
  p.spoken = 1;
  p.cultureRead = ["1", "2", "3", "4", "5"];
  p.reviews = Object.fromEntries(Array.from({ length: 100 }, (_, i) => [i, { interval: 1 }]));
  const completedExam = (id) => ({
    id,
    title: id,
    percent: 100,
    scoreLabel: "10/10",
    sections: [{ count: 10, answered: 10 }],
  });
  examHistory(p, { ...completedExam("blank"), sections: [{ count: 10, answered: 0 }] });
  assert.ok(!awardTrophies(p, 100).some((t) => t.id === "exam"));
  examHistory(p, completedExam("ielts-academic"));
  assert.ok(awardTrophies(p, 200).some((t) => t.id === "exam"));
  assert.equal(p.awards.platinum, undefined);
  examHistory(p, completedExam("b2-first"));
  assert.ok(!awardTrophies(p, 250).some(t => t.id === "platinum"));
  p.wonGames = games.map(g => g.id);
  p.days = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [i, 1]));
  p.cultureRead = Array.from({ length: 100 }, (_, i) => String(i));
  p.cultureAnswers = Object.fromEntries(p.cultureRead.map(id => [id, "My own line."]));
  p.reviews = Object.fromEntries(Array.from({ length: 1000 }, (_, i) => [i, {interval: 1}]));
  p.spoken = 25;
  p.passedMix = 5;
  assert.ok(awardTrophies(p, 300).some((t) => t.id === "platinum"));
  assert.equal(p.awards["win-dictation"], undefined);
  assert.ok(trophies.filter(t => !t.retired).every(t => p.awards[t.id]));
  p.wonGames.push("dictation");
  assert.ok(awardTrophies(p, 350).some(t => t.id === "win-dictation"));
  assert.equal(p.awards.exam, 200);
  assert.deepEqual(awardTrophies(p, 400), []);
  assert.equal(contentLimit(6000, 100, p), 6000);
});

test("Returning learners keep their unlocked material and dated trophies after course expansion", async () => {
  const { previousAccess } = await import("../route.js");
  const p = fresh();
  p.completed = syllabus.filter(l => l.level === "A1" && !l.assignment).map(l => l.id);
  p.previousAccess = previousAccess(p);
  assert.equal(p.previousAccess.fraction, 10 / 60);
  assert.ok(journey(p).open.has("present-continuous"));
  assert.equal(contentLimit(6100, 100, p), 1100);
  p.awards.platinum = 123;
  awardTrophies(p, 456);
  assert.equal(p.awards.platinum, 123);
});

test("A fixed test has one identity; a generated test depends on its question set", async () => {
  const {quizIdentity} = await import("../route.js");
  const bank = [{id:"be-1"},{id:"be-3"}];
  assert.equal(quizIdentity("be",bank),quizIdentity("be",[]));
  assert.equal(quizIdentity("entry:B2",bank),quizIdentity("entry:B2",[]));
  assert.equal(quizIdentity("mix",bank),quizIdentity("mix",[...bank].reverse()));
  assert.notEqual(quizIdentity("mix",bank),quizIdentity("mix",bank.slice(1)));
});

test("Platinum is attainable without retired pronunciation trophies", () => {
  const p = fresh();
  for (const t of trophies.filter(t => t.test && !t.retired)) p.awards[t.id] = 123;
  assert.deepEqual(awardTrophies(p, 456).map(t => t.id), ["platinum"]);
});

test("Expansion preserves an 80-lesson learner's next topic, access and prior awards", async () => {
  const { previousAccess } = await import("../route.js");
  const { expansionIds } = await import("../curriculum.js");
  const old = syllabus.filter(l => !expansionIds.has(l.id));
  const p = fresh();
  const next = old.findIndex(l => l.level === "B1");
  p.completed = old.slice(0, next).map(l => l.id);
  p.previousAccess = previousAccess(p, 80);
  const route = journey(p);
  assert.equal(route.next.id, old[next].id);
  assert.ok(route.open.has("can-requests") && route.open.has("too-enough"));
  assert.equal(p.previousAccess.fraction, next / old.length);
  p.completed = syllabus.filter(l => !p.previousAccess.deferred.includes(l.id)).map(l => l.id);
  assert.equal(journey(p).next.id, "can-requests");
  assert.equal(journey(p).open.size, syllabus.length);
  p.completed.push("can-requests");
  const { followingLesson } = await import("../route.js");
  assert.equal(followingLesson("can-requests", p).id, "too-enough");
  p.completed.push("too-enough");
  assert.equal(journey(p).next, undefined);
});
