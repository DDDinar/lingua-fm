import test from "node:test";
import assert from "node:assert/strict";
import { exams, gradeExamAnswer } from "../exams.js";
import { rawBand, estimateWriting, estimateSpeaking, estimateOverall } from "../exam-data/bands.js";
test("Exam practice offers reading, writing and speaking with text prompts", () => {
  const [ielts, first] = exams;
  for (const exam of exams) assert.deepEqual(exam.sections.map(s => s.id), ["reading","writing","speaking"]);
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
          if (q.options) {
            assert.deepEqual(q.options.filter(option => gradeExamAnswer(q, option) > 0), q.keys);
          }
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

test("V1 drafts keep text, selected tasks, rubric entries and running timers in the matching sections", async () => {
  const {migrateExamDraft} = await import("../exams.js");
  const [ielts, b2] = exams;
  const old = {page:"work",section:2,group:1,deadline:456,answers:{"0.0.0":"audio","1.0.0":"read","2.1.response":"essay"},
    ratings:{"2.1.1":"yes"},choices:{"2.1.response":2},spoken:{"3.0.response":true},bands:{"writing.0.1":8}};
  const draft=migrateExamDraft(ielts,old);
  assert.deepEqual([draft.section,draft.group,draft.deadline],[1,1,456]);
  assert.deepEqual(draft.answers,{"0.0.0":"read","1.1.response":"essay"});
  assert.equal(draft.spoken["2.0.response"],true);
  assert.equal(draft.ratings["1.1.1"],"yes");
  assert.equal(draft.bands["writing.0.1"],8);
  assert.equal(draft.choices["1.1.response"],2);
  assert.deepEqual([migrateExamDraft(b2,old).section,migrateExamDraft(b2,old).page],[2,"ready"]);
  assert.equal(migrateExamDraft(ielts,{...old,page:"finished",notified:true}),null);
});
