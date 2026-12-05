import test from "node:test";
import assert from "node:assert/strict";
import { exams, gradeExamAnswer } from "../exams.js";
import { rawBand, estimateWriting, estimateSpeaking, estimateOverall } from "../exam-data/bands.js";
test("IELTS uses the 40-question objective components and four skills", () => {
  const [ielts, first] = exams;
  assert.equal(ielts.sections.length, 4);
  assert.equal(first.sections.length, 4);
  for (const s of ielts.sections.filter((s) => s.kind === "objective")) {
    const qs = s.groups.flatMap((g) => g.qs);
    assert.equal(qs.length, 40);
    assert.equal(
      qs.reduce((a, q) => a + q.marks, 0),
      40,
    );
  }
  for (const e of exams)
    for (const s of e.sections)
      for (const group of s.groups)
        for (const q of group.qs || []) {
          assert.ok(q.why && q.keys.length);
          assert.equal(gradeExamAnswer(q, q.keys[0]), q.marks);
          assert.equal(gradeExamAnswer(q, ""), 0);
        }
  assert.equal(first.sections.find((s) => s.id === "reading").groups.length, 7);
});
test("Training bands respect section-specific thresholds, task weights and rounding", () => {
  assert.equal(rawBand("listening", 30, 40), 7);
  assert.equal(rawBand("reading", 35, 40), 8);
  assert.equal(estimateWriting([5, 5, 5, 5], [8, 8, 8, 8]), 7);
  assert.equal(estimateSpeaking([7, 7, 8, 8]), 7.5);
  assert.equal(estimateOverall([6, 6, 6.5, 6.5]), 6.5);
  assert.equal(estimateOverall([6, 6, 6.5, null]), null);
});
