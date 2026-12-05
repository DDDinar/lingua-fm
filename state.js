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
    quizRuns: 0,
    gameRuns: 0,
    spoken: 0,
    ...data,
  };
}
let progress = defaults(loadProgress());
function update(fn) {
  progress = defaults({ ...progress, ...loadProgress() });
  fn(progress);
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    window.dispatchEvent(
      new CustomEvent("speech-notice", {
        detail: "Хранилище браузера недоступно. Прогресс сохранится до закрытия страницы.",
      }),
    );
  }
  window.dispatchEvent(new Event("progress-change"));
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
    if (!p.completed.includes(id)) {
      p.completed.push(id);
      activity(p);
    }
  });
}
window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    progress = defaults(loadProgress());
    window.dispatchEvent(new Event("progress-change"));
  }
});
export { progress, update, activity, dayKey, streak, markLesson };
