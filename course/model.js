const books = {
  elementary: {title: 'Raymond Murphy · Essential Grammar in Use', url: 'https://assets.cambridge.org/97811074/80551/toc/9781107480551_toc.pdf'},
  intermediate: {title: 'Raymond Murphy · English Grammar in Use', url: 'https://assets.cambridge.org/97811084/57651/toc/9781108457651_toc.pdf'},
  advanced: {title: 'Martin Hewings · Advanced Grammar in Use', url: 'https://assets.cambridge.org/97811076/99892/frontmatter/9781107699892_frontmatter.pdf'},
};
const cefr = {title: 'Совет Европы · точность и гибкость речи на C2', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use'};

const furtherReading = {
  'can-requests': {title: 'British Council · Can and could', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/can-could'},
  'too-enough': {title: 'Cambridge Grammar · Enough', url: 'https://dictionary.cambridge.org/grammar/british-grammar/enough'},
  'future-time-clauses': {title: 'British Council · Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future'},
  'past-ability': {title: 'British Council · Past ability', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/past-ability'},
  nominalisation: {title: 'Monash University · Developing an academic writing style', url: 'https://www.monash.edu/__data/assets/pdf_file/0006/145815/Doing-Assignments-Booklet-2024.pdf#page=20'},
  presupposition: {title: 'Irene Heim · Presupposition Projection', url: 'https://web.mit.edu/heimarchive/docs/Heim-1990-Presupposition_Projection.pdf'},
  'qualified-claims': {title: 'University of Manchester · Being cautious', url: 'https://www.phrasebank.manchester.ac.uk/using-cautious-language/'},
  'polite-distance': {title: 'Cambridge Grammar · Politeness', url: 'https://dictionary.cambridge.org/grammar/british-grammar/politeness_2'},
  'end-weight': {title: 'Cambridge Grammar · Fronting', url: 'https://dictionary.cambridge.org/grammar/british-grammar/fronting'},
  'conditional-inversion': {title: 'British Council · Inversion and conditionals', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals'},
  clefts: {title: 'British Council · Emphasis', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries'},
  ellipsis: {title: 'British Council · Ellipsis', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/c1/ellipsis'},
};

export function unit(level, id, title, summary, bookTopic, concepts, items) {
  const book = books[{A: 'elementary', B: 'intermediate', C: 'advanced'}[level[0]]];
  const sources = bookTopic ? [{title: book.title + ' · ' + bookTopic, url: book.url}] : [];
  if (furtherReading[id]) sources.push(furtherReading[id]);
  if (level === 'C2') sources.push(cefr);
  const sections = concepts.map(([form, use, body, en, ru]) => ({
    title: use, body, examples: [{en, ru}],
  }));
  const table = {
    headers: ['Конструкция', 'Когда использовать', 'Пример'],
    rows: concepts.map(([form, use, , en]) => [form, use, en]),
  };
  return {lesson: {id, level, title, summary, sections, sources, table}, items};
}

export function practiceFor({lesson, items, firstNumber = 1}) {
  return items.map(([prompt, key, wrong1, wrong2, explanation], i) => {
    const id = lesson.id + '-' + (firstNumber + i);
    const answer = [...id].reduce((hash, c) => (hash * 31 + c.charCodeAt(0)) >>> 0, 0) % 3;
    const options = [wrong1, wrong2];
    options.splice(answer, 0, key);
    return {id, lesson: lesson.id, prompt, options, answer, explanation};
  });
}
