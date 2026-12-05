// Minimum raw marks for indicative bands 2.5–9.0. IELTS.org supplies the
// 5/6/7/8 anchors; IDP supplies the intermediate example thresholds.
const thresholds = {
  listening: [3, 5, 7, 10, 13, 16, 18, 23, 26, 30, 32, 35, 37, 39],
  reading: [4, 6, 8, 10, 13, 15, 19, 23, 27, 30, 33, 35, 37, 39],
};

export function rawBand(section, raw, answered) {
  if (!thresholds[section] || !Number.isInteger(raw) || raw < 0 || raw > 40) return null;
  if (answered === 0) return 0;
  let band = null;
  thresholds[section].forEach((minimum, i) => {
    if (raw >= minimum) band = 2.5 + i / 2;
  });
  return band;
}

const mean = (values) => values.reduce((sum, n) => sum + n, 0) / values.length;
const valid = (n) => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 9;
const half = (n) => Math.round(n * 2) / 2;
function criteria(values) {
  return Array.isArray(values) && values.length === 4 && values.every(valid) ? mean(values) : null;
}

export function estimateWriting(task1, task2) {
  const first = criteria(task1),
    second = criteria(task2);
  if (first === null || second === null) return null;
  return half((first + second * 2) / 3);
}

export function estimateSpeaking(scores) {
  const average = criteria(scores);
  return average === null ? null : half(average);
}

export function estimateOverall(bands) {
  const average = criteria(bands);
  return average === null ? null : half(average);
}
