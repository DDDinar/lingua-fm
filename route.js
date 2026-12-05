import { lessons } from "./curriculum.js";
import { games } from "./games.js";
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const teachingOrder = {
  A1: [
    "be",
    "pronouns",
    "possessives",
    "articles",
    "plurals",
    "demonstratives",
    "there-is",
    "present-simple",
    "time-prepositions",
    "imperatives",
  ],
  A2: [
    "present-continuous",
    "past-simple",
    "questions",
    "place",
    "some-any",
    "countability",
    "comparison",
    "adverbs",
    "going-to",
    "verb-patterns",
  ],
  B1: [
    "past-continuous",
    "present-perfect",
    "perfect-continuous",
    "used-to",
    "modals",
    "conditionals",
    "passive",
    "defining-relatives",
    "phrasal-verbs",
    "reported-questions",
  ],
  B2: [
    "past-perfect",
    "future-perfect",
    "past-conditionals",
    "wish",
    "past-deductions",
    "nondefining",
    "reported-statements",
    "causative",
    "meaning-patterns",
    "contrast",
  ],
};
const syllabus = levels.flatMap((level) => {
  const order = teachingOrder[level] || [];
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
  return lessons.filter((l) => l.level === level).sort((a, b) => rank(a.id) - rank(b.id));
});
const sectionIndex = (level) => syllabus.findIndex((l) => l.level === level);
function journey(p) {
  const first = Math.max(0, sectionIndex(p.entryLevel));
  const mastered = new Set(p.completed);
  let index = first;
  while (index < syllabus.length && mastered.has(syllabus[index].id)) index++;
  const practice =
    p.gameRuns + p.spoken + p.deckRuns + p.readLessons.length + p.cultureRead.length + p.passedMix;
  const step = Math.min(syllabus.length, index + Math.floor(practice / 3));
  return {
    index,
    next: syllabus[index],
    step,
    practice,
    open: new Set([...syllabus.slice(0, index + 1).map((l) => l.id), ...mastered]),
  };
}
function contentLimit(total, initial, p) {
  const step = journey(p).step;
  return Math.min(total, initial + Math.ceil((Math.max(0, total - initial) * step) / syllabus.length));
}
function gameLimit(p) {
  return Math.min(games.length, 2 + Math.floor(journey(p).step / 2));
}
function examHistory(p, result) {
  if (result.attemptId && p.examHistory.some((r) => r.attemptId === result.attemptId)) return false;
  const entry = {
    id: result.id,
    title: result.title,
    attemptId: result.attemptId,
    scoreLabel: result.scoreLabel,
    percent: result.percent,
    sectionScores: result.sectionScores || [],
    completeResponses:
      result.sections?.length > 0 && result.sections.every((s) => s.count > 0 && s.answered === s.count),
    aided: Boolean(result.aided),
    date: Date.now(),
  };
  p.examHistory.push(entry);
  return true;
}
const trophies = [
  {
    id: "debut",
    tier: "bronze",
    title: "Первый эфир",
    hint: "Завершить первый тематический тест на 75% или выше.",
    test: (p) => p.passedTopics.length >= 1,
  },
  {
    id: "memory",
    tier: "bronze",
    title: "На повторе",
    hint: "Успешно повторить 10 разных карточек.",
    test: (p) => Object.values(p.reviews).filter((x) => x.interval > 0).length >= 10,
  },
  {
    id: "mic",
    tier: "bronze",
    title: "Микрофон включён",
    hint: "Завершить первую речевую практику.",
    test: (p) => p.spoken >= 1,
  },
  {
    id: "culture",
    tier: "bronze",
    title: "Между строк",
    hint: "Завершить разбор 5 разных фрагментов.",
    test: (p) => p.cultureRead.length >= 5,
  },
  {
    id: "arcade",
    tier: "silver",
    title: "Мультиинструменталист",
    hint: "Набрать не менее 60% очков в 5 разных играх.",
    test: (p) => p.wonGames.length >= 5,
  },
  {
    id: "exam",
    tier: "silver",
    title: "Генеральная репетиция",
    hint: "Ответить на все задания одного тренировочного экзамена.",
    test: (p) => p.examHistory.some((r) => r.completeResponses),
  },
  {
    id: "vocabulary",
    tier: "silver",
    title: "Личный словарь",
    hint: "Успешно повторить 100 разных карточек.",
    test: (p) => Object.values(p.reviews).filter((x) => x.interval > 0).length >= 100,
  },
  {
    id: "both-exams",
    tier: "gold",
    title: "Двойная программа",
    hint: "Ответить на все задания IELTS Academic и B2 First.",
    test: (p) => new Set(p.examHistory.filter((x) => x.completeResponses).map((x) => x.id)).size >= 2,
  },
  {
    id: "scholar",
    tier: "gold",
    title: "Полный курс",
    hint: "Сдать тематический тест по каждому уроку A1–C2.",
    test: (p) => syllabus.every((l) => p.passedTopics.includes(l.id)),
  },
  {
    id: "platinum",
    tier: "platinum",
    title: "Легенда студии",
    hint: "Получить все бронзовые, серебряные и золотые трофеи.",
  },
];
const metals = { bronze: "Бронза", silver: "Серебро", gold: "Золото", platinum: "Платина" };
function awardTrophies(p, now = Date.now()) {
  const fresh = [];
  for (const t of trophies) {
    if (p.awards[t.id]) continue;
    const earned = t.test ? t.test(p) : trophies.filter((x) => x.test).every((x) => p.awards[x.id]);
    if (earned) {
      p.awards[t.id] = now;
      fresh.push(t);
    }
  }
  return fresh;
}
export {
  levels,
  syllabus,
  sectionIndex,
  journey,
  contentLimit,
  gameLimit,
  trophies,
  metals,
  awardTrophies,
  examHistory,
};
