/* ============================================
   Derived user statistics

   One place that turns raw learningStore state
   into the numbers screens display, so the
   dashboard, profile, progress page and sidebar
   can never disagree with each other.
   ============================================ */

import { lessons } from '../data/lessons.js';
import { questionBank, questionById } from '../data/questions/index.js';
import { learningStore } from '../store.js';
import { getLevel, getLevelProgress, getNextLevelXP } from './gamification.js';
import { currentWeekKeys, daysBetween, localDateKey } from './dates.js';

/* Lesson and question totals per subject, computed once — the denominators
   for subject progress. */
const SUBJECT_TOTALS = (() => {
  const totals = {};
  const bump = (id, key) => {
    if (!id) return;
    totals[id] = totals[id] || { lessons: 0, questions: 0 };
    totals[id][key] += 1;
  };
  lessons.forEach((l) => bump(l.subjectId, 'lessons'));
  questionBank.forEach((q) => bump(q.subjectId, 'questions'));
  return totals;
})();

/**
 * Percentage complete per subject, derived rather than stored.
 *
 * The field used to be a stored map that nothing ever wrote, so it read zero
 * for every subject no matter how much was studied. Deriving it means the
 * bars on the progress page and learning hub cannot drift from the work
 * behind them.
 *
 * Half the score is lessons finished, half is questions answered correctly —
 * so reading without practising, or practising without reading, both show as
 * partial.
 *
 * @param {object} state  learningStore snapshot
 * @returns {Record<string, number>}
 */
function deriveSubjectProgress(state) {
  const doneLessons = new Set(state.lessonsCompleted || []);
  const answered = state.answeredQuestions || {};

  const lessonsBySubject = {};
  doneLessons.forEach((id) => {
    const lesson = lessons.find((l) => l.id === id);
    if (lesson?.subjectId) {
      lessonsBySubject[lesson.subjectId] = (lessonsBySubject[lesson.subjectId] || 0) + 1;
    }
  });

  const correctBySubject = {};
  Object.entries(answered).forEach(([qid, record]) => {
    if (!record?.lastCorrect) return;
    const q = questionById(qid);
    if (q) correctBySubject[q.subjectId] = (correctBySubject[q.subjectId] || 0) + 1;
  });

  const out = {};
  Object.entries(SUBJECT_TOTALS).forEach(([subjectId, totals]) => {
    const lessonPart = totals.lessons
      ? Math.min(1, (lessonsBySubject[subjectId] || 0) / totals.lessons)
      : 0;
    const questionPart = totals.questions
      ? Math.min(1, (correctBySubject[subjectId] || 0) / totals.questions)
      : 0;
    out[subjectId] = Math.round(((lessonPart + questionPart) / 2) * 100);
  });
  return out;
}

/**
 * @returns {{
 *   xp:number, level:number, levelPercent:number, xpToNext:number,
 *   streak:number, longestStreak:number,
 *   minutesToday:number, goalMinutes:number, goalPercent:number,
 *   lessonsCompleted:number, lessonsThisWeek:number,
 *   quizzesTaken:number, averageQuizScore:number,
 *   flashcardsReviewed:number, totalStudyHours:number,
 *   weeklyActivity:number[], subjectProgress:Record<string,number>
 * }}
 */
export function getStats() {
  const s = learningStore.get();

  const xp = Number(s.xp) || 0;
  const level = getLevel(xp);
  const goalMinutes = Number(s.dailyGoalMinutes) || 20;
  // Windowed figures are read from the dated log, so they reset on their
  // own at local midnight and at the start of each week.
  const log = s.dailyLog || {};
  const today = localDateKey();
  const week = currentWeekKeys();
  const minutesToday = Number(log[today]?.minutes) || 0;
  const lessonsThisWeek = week.reduce((n, k) => n + (Number(log[k]?.lessons) || 0), 0);

  // The stored streak only changes when the student studies, so a lapsed
  // streak would keep displaying its old length. Show what it actually is:
  // alive if today or yesterday was active, or if freezes cover the gap.
  const storedStreak = Number(s.streak) || 0;
  const sinceActive = s.lastActiveDate ? daysBetween(s.lastActiveDate, today) : Infinity;
  const streak =
    sinceActive <= 1 || sinceActive - 1 <= (Number(s.streakFreezes) || 0) ? storedStreak : 0;

  const scores = Object.values(s.quizScores || {}).filter((n) => typeof n === 'number');
  const averageQuizScore = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 0;

  // Sunday-first, matching what the streak strip and progress chart expect.
  const weeklyActivity = week.map((k) => Number(log[k]?.actions) || 0);

  const lessonsCompleted = Number(s.totalLessonsCompleted) || (s.lessonsCompleted || []).length;

  return {
    xp,
    level,
    levelPercent: Math.round(getLevelProgress(xp) * 100),
    xpToNext: Math.max(0, getNextLevelXP(xp) - xp),

    streak,
    longestStreak: Number(s.longestStreak) || 0,

    minutesToday,
    goalMinutes,
    goalPercent: goalMinutes > 0 ? Math.min(100, Math.round((minutesToday / goalMinutes) * 100)) : 0,

    lessonsCompleted,
    lessonsThisWeek,

    quizzesTaken: Number(s.totalQuizzesTaken) || 0,
    averageQuizScore,

    flashcardsReviewed: Number(s.totalFlashcardsReviewed) || 0,
    totalStudyHours: Math.round(((Number(s.totalStudyMinutes) || 0) / 60) * 10) / 10,

    weeklyActivity,
    subjectProgress: deriveSubjectProgress(s),
  };
}

/** Locale-aware thousands separator, safe for 0. */
export function num(n) {
  return (Number(n) || 0).toLocaleString();
}

/** "day" / "days" without a stray 1 days. */
export function plural(n, one, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

/* ---- What to study next ----

   Both used to read authored `progress`/`completed` fields on the lessons, so
   every account — including a brand-new one — was told to resume The Heart
   at 65%. They now read the student's own completion and last-opened lesson. */

const SUBJECT_ORDER = ['anatomy', 'physiology', 'pharmacology', 'pathology', 'biochemistry', 'microbiology'];

/** Lessons in study order: subject, then authored order within it. */
function studyOrder() {
  return [...lessons].sort(
    (a, b) =>
      SUBJECT_ORDER.indexOf(a.subjectId) - SUBJECT_ORDER.indexOf(b.subjectId) ||
      (a.order || 0) - (b.order || 0)
  );
}

/**
 * The lesson to put in front of the student.
 *
 * @returns {{lesson:object, status:'in-progress'|'next'|'start'|'all-done'}}
 */
export function continueLearning() {
  const s = learningStore.get();
  const done = new Set(s.lessonsCompleted || []);
  const ordered = studyOrder();
  const last = ordered.find((l) => l.id === s.lastLessonId);

  // Opened and not finished: pick up exactly there.
  if (last && !done.has(last.id)) return { lesson: last, status: 'in-progress' };

  // Finished the last one: the next unfinished lesson in the same subject.
  if (last) {
    const sameSubject = ordered.filter((l) => l.subjectId === last.subjectId && !done.has(l.id));
    const after = sameSubject.find((l) => (l.order || 0) > (last.order || 0)) || sameSubject[0];
    if (after) return { lesson: after, status: 'next' };
  }

  const firstOpen = ordered.find((l) => !done.has(l.id));
  if (firstOpen) return { lesson: firstOpen, status: done.size ? 'next' : 'start' };

  return { lesson: ordered[0], status: 'all-done' };
}

/**
 * Unfinished lessons, one per subject, excluding the one already offered.
 *
 * @param {number} [limit=6]
 * @returns {object[]}
 */
export function recommendedLessons(limit = 6) {
  const done = new Set(learningStore.get('lessonsCompleted') || []);
  const skip = continueLearning().lesson?.id;
  const seenSubject = new Set();
  return studyOrder()
    .filter((l) => !done.has(l.id) && l.id !== skip)
    .filter((l) => (seenSubject.has(l.subjectId) ? false : seenSubject.add(l.subjectId)))
    .slice(0, limit);
}
