export const choice = (q, options, index, why, marks = 1) => ({ q, options, keys: [options[index]], why, marks });
export const gap = (q, answers, why, marks = 1, chunks) => ({ q, keys: answers.split('|'), why, marks, chunks });
export const fact = (q, answer, why) => choice(q, ['TRUE', 'FALSE', 'NOT GIVEN'], ['TRUE', 'FALSE', 'NOT GIVEN'].indexOf(answer), why);
