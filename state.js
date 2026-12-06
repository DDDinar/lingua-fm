import { awardTrophies, previousAccess } from "./route.js";
const KEY = "lingua-fm:v1";
function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}
function defaults(data) {
  return {
    goal: 3,
    days: {},
    completed: [],
    reviews: {},
    errors: {},
    // Historical attempts were anonymous. Only identifiable results can be restored.
    passedTests: [...new Set([...(data.passedTopics || []),
      ...(data.entryLevel && data.entryLevel !== "A1" ? ["entry:" + data.entryLevel] : [])])],
    gameRuns: 0,
    spoken: 0,
    entryLevel: "A1",
    readLessons: [...(data.completed || [])],
    passedTopics: [],
    cultureRead: [],
    cultureSolved: [],
    cultureBest: 0,
    cultureAnswers: {},
    lessonAnswers: {},
    wonGames: [],
    playedGames: [],
    deckRuns: 0,
    passedMix: 0,
    examHistory: [],
    awards: {},
    ...data,
  };
}
function restore(data) {
  const p = defaults(data);
  if (!Object.keys(data).length) {
    p.previousAccess = null;
  } else if (data.courseEdition !== 86) {
    if (!Object.hasOwn(data, "previousAccess")) p.previousAccess = previousAccess(p);
    p.previousAccess = previousAccess(p, 80);
    awardTrophies(p);
  }
  p.courseEdition = 86;
  return p;
}
const stored = loadProgress();
let progress = restore(stored);
if (Object.keys(stored).length && stored.courseEdition !== progress.courseEdition) {
  try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* Keep in memory. */ }
}
let volatileProgress = false;
function update(fn) {
  if (!volatileProgress) progress = defaults({ ...progress, ...loadProgress() });
  fn(progress);
  const earned = awardTrophies(progress);
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
    volatileProgress = false;
  } catch {
    volatileProgress = true;
    window.dispatchEvent(
      new CustomEvent("speech-notice", {
        detail: "Хранилище браузера недоступно. Прогресс сохранится до закрытия страницы.",
      }),
    );
  }
  window.dispatchEvent(new Event("progress-change"));
  if (earned.length) window.dispatchEvent(new CustomEvent("trophies-earned", { detail: earned }));
}
function activity(data) {
  const day = dayKey();
  data.days[day] = (data.days[day] || 0) + 1;
}
function streak() {
  const date = new Date();
  let count = 0;
  if (!progress.days[dayKey(date)]) date.setDate(date.getDate() - 1);
  while (progress.days[dayKey(date)]) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}
function markLesson(id) {
  update((p) => {
    if (!p.readLessons.includes(id)) {
      p.readLessons.push(id);
      activity(p);
    }
  });
}
window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    progress = restore(loadProgress());
    window.dispatchEvent(new Event("progress-change"));
  }
});
export { progress, update, activity, dayKey, streak, markLesson };
