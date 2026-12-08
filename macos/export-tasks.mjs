import { lessons } from '../curriculum.js';
import fs from 'node:fs';
const seen = new Set();
const tasks = lessons.flatMap(l => l.sections.flatMap((s, i) => s.examples.map((e, j) => ({
  id: l.id + '-' + i + '-' + j, lesson: l.id, topic: l.title, level: l.level,
  russian: e.ru, answers: [e.en], explanation: s.body,
})))).filter(t => {
  const key = t.answers[0].toLowerCase();
  if (!t.russian || seen.has(key)) return false;
  seen.add(key);
  return true;
});
fs.writeFileSync(process.argv[2], JSON.stringify(tasks, null, 2));
console.log('Voice tasks:', tasks.length);
