import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { voiceTasks } from '../macos/export-tasks.mjs';
import { lessons } from '../curriculum.js';

test('Voice bank provides 5,000 distinct bilingual tasks with balanced topic collections', () => {
  const tasks = voiceTasks();
  assert.equal(tasks.length, 5000);
  assert.equal(new Set(tasks.map(t => t.id)).size, 5000);
  assert.equal(new Set(tasks.map(t => t.russian)).size, 5000);
  assert.equal(new Set(tasks.map(t => t.answers[0].toLowerCase())).size, 5000);
  const groups = new Map();
  for (const task of tasks) {
    assert.match(task.russian, /[А-Яа-я]/);
    assert.ok(task.explanation && task.answers.length);
    assert.ok(task.answers.every(en => /^[“"']?[A-Za-z]/.test(en) && en.split(' ').length <= 45));
    assert.doesNotMatch(JSON.stringify(task), /undefined|\{\w+\}/);
    if (!groups.has(task.category)) groups.set(task.category, []);
    groups.get(task.category).push(task);
  }
  assert.equal(groups.size, 67);
  const domains = fs.readFileSync(new URL('../macos/voice-data/scenarios.txt', import.meta.url), 'utf8')
    .split('\n').filter(line => line.startsWith('#')).map(line => line.split('|')[1]);
  const sizes = domains.map(domain => groups.get(domain).length);
  assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) assert.ok(tasks.some(t => t.level === level));
  assert.deepEqual(voiceTasks(), tasks);
});

test('Published course example IDs survive expansion for saved drafts and progress', () => {
  const tasks = new Map(voiceTasks().map(t => [t.id, t]));
  const seen = new Set();
  for (const lesson of lessons) lesson.sections.forEach((section, i) => section.examples.forEach((example, j) => {
    if (seen.has(example.en.toLowerCase())) return;
    seen.add(example.en.toLowerCase());
    const task = tasks.get(lesson.id + '-' + i + '-' + j);
    assert.equal(task?.russian, example.ru);
    assert.equal(task?.answers[0], example.en);
  }));
});
