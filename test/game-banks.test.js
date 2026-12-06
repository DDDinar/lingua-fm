import test from "node:test";
import assert from "node:assert/strict";
import { gameBank, roundsFor } from "../game-bank.js";
import { drawIndices } from "../game-rotation.js";

test("Games draw real, distinct content with playable answers", () => {
  for (const id of ["pairs","builder","dictation","letters","odd","editor","sort","dialogue","stress","timeline"]) {
    const pool = gameBank(id);
    assert.ok(pool.length >= 100, id);
    const rounds = roundsFor(id);
    assert.equal(rounds.length, id === "sort" ? 8 : 4);
    if (id === "pairs") assert.ok(rounds.every(r => r.length === 4));
    for (const row of pool) {
      if (id === "editor") {
        const wrong = row[0].split(" "), corrected = row[2].split(" ");
        assert.equal(wrong.length, corrected.length);
        assert.deepEqual(wrong.flatMap((w,i) => w === corrected[i] ? [] : [i]), [row[1]]);
      }
      if (id === "stress") assert.ok(row[1].length > 1 && row[1][row[2]] && row[4]);
      if (id === "odd" || id === "dialogue" || id === "timeline") {
        const options = row[id === "dialogue" ? 3 : 1];
        assert.equal(new Set(options).size, options.length);
      }
      if (id === "letters") assert.match(row[0], /^[a-z]+$/);
      if (id === "dictation") assert.ok(row[0].split(" ").every(w => /[a-z]/i.test(w)));
    }
  }
});
test("A game deals every item before reuse, including after reload and across a cycle boundary", async () => {
  const values = new Map();
  globalThis.localStorage = {getItem: k => values.get(k), setItem: (k,v) => values.set(k,v)};
  const first = drawIndices("sample", 23, 8);
  const { drawIndices: resume } = await import("../game-rotation.js?reload");
  const second = resume("sample", 23, 8), third = resume("sample", 23, 8);
  assert.equal(new Set([...first,...second,...third.slice(0,7)]).size, 23);
  assert.equal(new Set(third).size, 8);
  assert.ok(!third.slice(0,7).includes(third[7]));
  for (const id of ["pairs","builder","dictation","letters","odd","editor","sort","dialogue","stress","timeline"]) {
    const seen = new Set();
    for (let i=0; i<10; i++) {
      const match = roundsFor(id);
      for (const round of id === "pairs" ? match.flat() : match) {
        const identity = JSON.stringify(round);
        assert.ok(!seen.has(identity), id);
        seen.add(identity);
      }
    }
  }
});

test("Every dialogue has two similarly sized replies with matching sentence punctuation", () => {
  for (const [, , , options] of gameBank("dialogue")) {
    const counts = options.map(text => text.split(/\s+/).length);
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 3, options.join(" / "));
    assert.ok(options.every(text => text.at(-1) === options[0].at(-1)), options.join(" / "));
  }
});

test("Matching boards use a common part of speech or conversation situation", async () => {
  const { cards } = await import("../library.js");
  const groups = new Map(cards.filter(c => c.id.startsWith("wd-") || c.id.startsWith("phrase-"))
    .map(c => [c.en, c.id.startsWith("phrase-") ? c.theme + c.en.endsWith("?") : c.theme]));
  const pool = gameBank("pairs");
  assert.equal(pool.length % 4, 0);
  for (let i = 0; i < pool.length; i += 4) {
    const board = pool.slice(i, i + 4);
    assert.equal(new Set(board.map(([en]) => groups.get(en))).size, 1, JSON.stringify(board));
  }
});

test("Category questions keep spelling length and capitalisation comparable", () => {
  for (const [, options] of gameBank("odd")) {
    const lengths = options.map(word => word.length);
    assert.ok(Math.max(...lengths) - Math.min(...lengths) <= 4);
    assert.equal(new Set(options.map(word => /^[A-Z]/.test(word))).size, 1);
  }
});
