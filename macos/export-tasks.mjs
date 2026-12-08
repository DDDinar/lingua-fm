import { lessons } from '../curriculum.js';
import { conversationPhrases } from '../data/conversation-phrases.js';
import { forms } from './voice-data/forms.mjs';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const key = text => text.toLowerCase().replace(/ё/g, 'е').replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const validLevels = new Set(levels);

function domains() {
  const result = [];
  for (const line of fs.readFileSync(new URL('./voice-data/scenarios.txt', import.meta.url), 'utf8').trim().split('\n')) {
    if (line.startsWith('#')) {
      const [id, topic, minimum] = line.slice(1).split('|');
      if (!id || !topic || !validLevels.has(minimum)) throw new Error('Invalid domain: ' + line);
      result.push({id, topic, minimum, scenes: []});
    } else {
      const [russian, english, alternative] = line.split('|');
      if (!russian || !english || result.length === 0) throw new Error('Invalid scene: ' + line);
      result.at(-1).scenes.push({russian, english, alternative});
    }
  }
  if (result.length !== 60 || result.some(d => d.scenes.length !== 8)) throw new Error('Expected 60 domains with eight scenes each.');
  return result;
}

function phraseExplanation(en) {
  if (/^(could|would) you/i.test(en)) return 'Вежливая просьба начинается с Could you или Would you. Передайте запрашиваемое действие и важные детали ситуации.';
  if (/^(can|could|may) I\b/i.test(en)) return 'В этой реплике говорящий просит разрешения для себя. Сохраните лицо, действие и его дополнения.';
  if (en.endsWith('?')) return 'Сохраните предмет вопроса. Время, место, причина и исполнитель требуют разных вопросительных слов.';
  if (/\b(haven.t|hasn.t|didn.t|don.t|can.t|not|never)\b/i.test(en)) return 'Проверьте, к какому действию относится отрицание. Пропущенное not или never может полностью изменить смысл реплики.';
  return 'Передайте основную мысль и уточнения о времени, месте и участниках. Разговорный перевод может отличаться от учебного образца.';
}

export function voiceTasks() {
  const seenEnglish = new Set(), seenRussian = new Set(), tasks = [];
  function add(task, preserve = false) {
    const en = key(task.answers[0]), ru = key(task.russian);
    if (!preserve && (seenEnglish.has(en) || seenRussian.has(ru))) return false;
    if (!en || !ru) throw new Error('Empty task ' + task.id);
    seenEnglish.add(en); seenRussian.add(ru); tasks.push(task); return true;
  }
  // Keep the published identifiers so saved progress and unfinished drafts remain valid.
  for (const lesson of lessons) {
    lesson.sections.forEach((section, i) => section.examples.forEach((example, j) => {
      if (seenEnglish.has(key(example.en))) return;
      add({id: lesson.id + '-' + i + '-' + j, lesson: lesson.id, topic: lesson.title,
        category: 'Грамматика', level: lesson.level, russian: example.ru,
        answers: [example.en], explanation: section.body}, true);
    }));
  }
  for (const phrase of conversationPhrases) {
    const advanced = /\b(wish|would|had|might|should)\b/i.test(phrase.en) || phrase.en.split(' ').length > 10;
    add({id: 'voice-' + phrase.id, lesson: 'conversation', topic: phrase.theme, category: phrase.theme,
      level: advanced ? 'B1' : 'A2', russian: phrase.ru, answers: [phrase.en], explanation: phraseExplanation(phrase.en)});
  }
  const topics = domains();
  const remaining = 5000 - tasks.length;
  for (const [di, domain] of topics.entries()) {
    const count = Math.floor(remaining / topics.length) + Number(di < remaining % topics.length);
    let added = 0;
    // Interleave communicative forms so a topic contains a comparable share of each.
    for (let pass = 0; pass < domain.scenes.length && added < count; pass++) {
      for (const [fi, form] of forms.entries()) {
        if (added === count) break;
        const index = (pass + fi + di) % domain.scenes.length;
        const scene = domain.scenes[index];
        const inflect = phrase => form.person === 'we' ? phrase.replace(/\bmy\b/g, 'our').replace(/\bI\b/g, 'we') : phrase;
        const answers = [scene.english, scene.alternative].filter(Boolean).map(p => form.en(inflect(p)));
        const task = {id: 'voice-' + domain.id + '-' + index + '-' + form.id, lesson: domain.id,
          topic: domain.topic, category: domain.topic,
          level: levels[Math.max(levels.indexOf(form.level), levels.indexOf(domain.minimum))],
          russian: form.ru(scene.russian), answers,
          explanation: form.why + ' Выражение ' + inflect(scene.english) + ' передаёт действие «' + scene.russian + '».'};
        if (add(task)) added++;
      }
    }
    if (added !== count) throw new Error('Not enough distinct tasks for ' + domain.id);
  }
  if (tasks.length !== 5000) throw new Error('Expected 5000 tasks, got ' + tasks.length);
  return tasks;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tasks = voiceTasks();
  fs.writeFileSync(process.argv[2], JSON.stringify(tasks, null, 2));
  console.log('Voice tasks:', tasks.length);
}
