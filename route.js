import { lessons, expansionIds } from "./curriculum.js";
import { conversationPhrases } from "./data/conversation-phrases.js";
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
// Save access against the edition the learner actually used. Published progress
// may predate either the original 60 lessons or the later 80-lesson route.
function previousAccess(p, edition = 60) {
  const prior = syllabus.filter(l => !expansionIds.has(l.id) &&
    (edition === 80 || (!l.assignment && !["individual-quantifiers", "question-tags"].includes(l.id))));
  const first = Math.max(0, prior.findIndex(l => l.level === p.entryLevel));
  let index = first;
  while (index < prior.length && p.completed.includes(prior[index].id)) index++;
  const practice = p.gameRuns + p.spoken + p.deckRuns + p.readLessons.length + p.cultureRead.length + p.passedMix
    + (edition === 80 ? (p.cultureSolved?.length || 0) : 0);
  const step = Math.min(prior.length, index + Math.floor(practice / 3));
  const saved = p.previousAccess;
  const nextIndex = index < prior.length ? syllabus.findIndex(l => l.id === prior[index].id) : syllabus.length;
  const deferred = syllabus.slice(sectionIndex(p.entryLevel), nextIndex)
    .filter(l => expansionIds.has(l.id)).map(l => l.id);
  return {
    lessons: [...new Set([...(saved?.lessons || []), ...prior.slice(0, index + 1).map(l => l.id)])],
    fraction: Math.max(saved?.fraction || 0, step / prior.length),
    games: Math.max(saved?.games || 0, 2 + Math.floor(step / 2)),
    deferred,
  };
}
function journey(p) {
  const first = Math.max(0, sectionIndex(p.entryLevel));
  const mastered = new Set(p.completed);
  let index = first;
  const deferred = new Set(p.previousAccess?.deferred);
  while (index < syllabus.length && (mastered.has(syllabus[index].id) || deferred.has(syllabus[index].id))) index++;
  const frontier = index;
  if (index === syllabus.length) {
    const pending = syllabus.findIndex((l, i) => i >= first && deferred.has(l.id) && !mastered.has(l.id));
    if (pending >= 0) index = pending;
  }
  const practice =
    p.gameRuns + p.spoken + p.deckRuns + p.readLessons.length + p.cultureRead.length + (p.cultureSolved?.length || 0) + p.passedMix;
  const step = Math.min(syllabus.length, frontier + Math.floor(practice / 3));
  return {
    index,
    next: syllabus[index],
    step,
    practice,
    open: new Set([...syllabus.slice(0, frontier + 1).map((l) => l.id), ...mastered, ...(p.previousAccess?.lessons || [])]),
  };
}
function followingLesson(id, p) {
  if (p.previousAccess?.deferred?.includes(id) && p.completed.includes(id)) return journey(p).next;
  const index = syllabus.findIndex(l => l.id === id);
  const next = index >= 0 ? syllabus[index + 1] : undefined;
  return next && journey(p).open.has(next.id) ? next : undefined;
}
function contentLimit(total, initial, p) {
  const step = journey(p).step;
  const fraction = Math.max(step / syllabus.length, p.previousAccess?.fraction || 0);
  return Math.min(total, initial + Math.ceil(Math.max(0, total - initial) * fraction));
}
// Keep a substantial starter library while continuing to unlock new words through study.
function vocabularyLimit(total, p) {
  return contentLimit(total, 3000 + conversationPhrases.length, p);
}

function quizIdentity(mode, questions) {
  // A topic or placement test has one identity even when its questions are shuffled.
  if (mode !== "mix" && mode !== "retry") return mode;
  return mode + ":" + questions.map(q => q.id).sort().join(",");
}
function gameLimit(p) {
  return Math.min(games.length, Math.max(p.previousAccess?.games || 0, 2 + Math.floor(journey(p).step / 2)));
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
// A milestone exposes the same counter on the shelf and in the award check.
function milestone(id, tier, title, hint, target, count) {
  return { id, tier, title, hint, target, count, test: p => count(p) >= target };
}
const gameTitles = {
  pairs: "Парный эфир", builder: "Монтажёр", handoff: "Из рук в руки", letters: "Буква в букву",
  odd: "Острый взгляд", editor: "Корректор", sort: "Архивариус", dialogue: "Собеседник",
  stress: "Верный акцент", timeline: "Хранитель времени",
};
const activeDays = p => Object.keys(p.days || {}).length;
const ownLines = p => Object.keys(p.cultureAnswers || {}).length;
const memories = p => Object.values(p.reviews).filter(x => x.interval > 0).length;
const milestones = [
  ...games.map(g => milestone("win-" + g.id, "bronze", gameTitles[g.id], `Набрать 60% очков в игре «${g.title}».`, 1, p => Number(p.wonGames.includes(g.id)))),
  ...levels.map((level, i) => {
    const ids = syllabus.filter(l => l.level === level).map(l => l.id);
    return milestone("level-" + level, i < 2 ? "bronze" : i < 4 ? "silver" : "gold",
      "Выпуск " + level, `Сдать все тематические тесты ${level}.`, ids.length,
      p => ids.filter(id => p.passedTopics.includes(id)).length);
  }),
  milestone("first-answer", "bronze", "Своя реплика", "Сохранить собственный ответ по культурному фрагменту.", 1, ownLines),
  milestone("anthology", "silver", "Авторская подборка", "Сохранить ответы по 12 разным фрагментам.", 12, ownLines),
  milestone("reader", "silver", "Читательский клуб", "Закрепить 25 разных культурных фрагментов.", 25, p => p.cultureRead.length),
  milestone("culture-editor", "gold", "Культурный обозреватель", "Закрепить 100 разных фрагментов.", 100, p => p.cultureRead.length),
  { retired: true, ...milestone("win-dictation", "bronze", "На слух", "Архивный трофей за игру на слух.", 1, p => Number(p.wonGames.includes("dictation"))) },
  { retired: true, ...milestone("warmup", "bronze", "Разминка голоса", "Завершить 5 речевых практик.", 5, p => p.spoken) },
  { retired: true, ...milestone("announcer", "silver", "Диктор", "Завершить 25 речевых практик.", 25, p => p.spoken) },
  milestone("lexicon", "gold", "Тысяча слов", "Успешно повторить 1 000 разных карточек.", 1000, memories),
  milestone("regular", "silver", "В эфире неделю", "Позаниматься в 7 разных дней.", 7, activeDays),
  milestone("season", "gold", "Сезон в студии", "Позаниматься в 30 разных дней.", 30, activeDays),
  milestone("mix", "silver", "Без репетиции", "Сдать 5 смешанных тестов.", 5, p => p.passedMix),
  milestone("all-games", "gold", "Чемпион аркады", "Набрать 60% в каждой игре.", games.length, p => games.filter(g => p.wonGames.includes(g.id)).length),
];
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
    retired: true,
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
  ...milestones,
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
    const earned = t.test ? t.test(p) : trophies.filter((x) => x.test && !x.retired).every((x) => p.awards[x.id]);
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
  followingLesson,
  journey,
  contentLimit,
  vocabularyLimit,
  quizIdentity,
  gameLimit,
  trophies,
  metals,
  previousAccess,
  awardTrophies,
  examHistory,
};
