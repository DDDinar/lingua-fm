import works from './data/passages.js';

const readingTasks = [
  [/\b(?:if|unless)\b/i, 'Условия', 'Найдите условие и результат. В каких обстоятельствах верно высказывание?'],
  [/\b(?:could|might|would|must|should|shall)\b/i, 'Модальные глаголы', 'Посмотрите, какое значение в этом контексте передаёт модальный глагол. Произнесите его вместе со следующим глаголом.'],
  [/\b(?:because|therefore|although|though|however|instead)\b/i, 'Связи между мыслями', 'Найдите слово, которое связывает части мысли. Как меняется смысл до и после него?'],
  [/\?["”’']?$/, 'Вопросы', 'Найдите вопросительное слово или вспомогательный глагол. Как бы вы ответили собеседнику?'],
  [/\b(?:who|whose|which|where)\b/i, 'Описание и уточнение', 'Определите, к какому человеку, предмету или месту относится уточнение. Перескажите его своими словами.'],
];
const defaults = {
  speech: ['Язык выступлений', 'Найдите слово, на которое оратор мог бы поставить смысловое ударение. Сформулируйте его мысль одним предложением.'],
  literature: ['Язык повествования', 'Определите, что происходит в отрывке и с чьей точки зрения это показано. Назовите основной глагол.'],
  film: ['Диалог', 'Произнесите реплику как участник разговора. Выберите слово, которое особенно важно для собеседника.'],
  music: ['Ритм песни', 'Прочитайте строфу вслух. Найдите повторы, ударные слова или созвучные окончания строк.'],
};

function learningTask(kind, line) {
  if (kind !== 'music') {
    const pattern = readingTasks.find(([regex]) => regex.test(line));
    if (pattern) return [pattern[1], pattern[2]];
  }
  return defaults[kind];
}

export const passages = works.flatMap(({ sections, ...work }) =>
  sections.flatMap(([anchor, section, rows]) => rows.map(([id, line, ru]) => {
    const [focus, note] = learningTask(work.kind, line);
    return {
      ...work,
      id: 'passage-' + id,
      section,
      line,
      words: (line.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*|[0-9]+/g) || []).length,
      url: anchor ? work.url.replace(/#.*$/, '') + '#' + encodeURIComponent(anchor) : work.url,
      focus,
      note,
      ...(ru ? { ru } : {}),
    };
  })),
);
