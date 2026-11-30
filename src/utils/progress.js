/* ============================================
   Progress recording

   The single place study activity is written
   back to state. Everything here goes through
   learningStore, which persists to localStorage
   and mirrors to Firestore for signed-in users.
   ============================================ */

import { learningStore } from '../store.js';
import { awardXP, XP_REWARDS } from './gamification.js';
import { syncAchievements } from './achievements.js';
import { daysBetween, localDateKey } from './dates.js';

/* ---- Daily activity log ----

   Time-window figures — minutes today, this week's activity bars, lessons
   this week — used to be counters with no date attached. None of them ever
   reset: meet the daily goal once and it read as met forever, and last week's
   Tuesday carried into this week's chart. They are now derived (utils/stats.js)
   from a log keyed by local date, so a window is correct by construction.

   Bounded to LOG_DAYS so the synced document cannot grow without limit. */
const LOG_DAYS = 35;

/**
 * The one writer of the daily log. Every recorder that represents studying
 * calls this, which is also what keeps the streak alive.
 *
 * @param {{minutes?:number, actions?:number, lessons?:number}} delta
 * @returns {object|null} XP result if this crossed today's goal
 */
export function recordActivity({ minutes = 0, actions = 0, lessons = 0 } = {}) {
  const today = localDateKey();
  const log = { ...(learningStore.get('dailyLog') || {}) };
  const day = log[today] || { minutes: 0, actions: 0, lessons: 0 };

  const goal = Number(learningStore.get('dailyGoalMinutes')) || 20;
  const before = day.minutes;

  log[today] = {
    minutes: day.minutes + minutes,
    actions: day.actions + actions,
    lessons: day.lessons + lessons,
  };

  // Drop entries older than the window, by local date.
  Object.keys(log).forEach((key) => {
    if (daysBetween(key, today) >= LOG_DAYS) delete log[key];
  });

  learningStore.set({
    dailyLog: log,
    totalStudyMinutes: (Number(learningStore.get('totalStudyMinutes')) || 0) + minutes,
  });

  updateStreak();

  // Goal XP is granted on the crossing, so it lands once per day.
  if (minutes && before < goal && before + minutes >= goal) {
    return awardXP(learningStore, XP_REWARDS.DAILY_GOAL_MET, 'daily-goal');
  }
  return null;
}

/**
 * Advance, preserve or reset the streak for activity happening today.
 *
 * Nothing called the previous version, so streaks never moved past zero. It
 * also spent a single freeze however many days had been missed — ten days
 * away with one freeze kept the streak intact. Now each missed day costs one
 * freeze, and the streak survives only if there are enough.
 */
export function updateStreak() {
  const today = localDateKey();
  const last = learningStore.get('lastActiveDate');
  if (last === today) return learningStore.get('streak') || 0;

  const streak = Number(learningStore.get('streak')) || 0;
  const freezes = Number(learningStore.get('streakFreezes')) || 0;
  const gap = last ? daysBetween(last, today) : null;

  let next;
  let freezesLeft = freezes;
  if (gap === 1) {
    next = streak + 1;
  } else if (gap !== null && gap > 1 && gap - 1 <= freezes) {
    freezesLeft = freezes - (gap - 1);
    next = streak + 1;
  } else {
    next = 1; // first activity ever, a broken streak, or a clock moved backwards
  }

  learningStore.set({
    streak: next,
    longestStreak: Math.max(next, Number(learningStore.get('longestStreak')) || 0),
    lastActiveDate: today,
    streakFreezes: freezesLeft,
  });
  return next;
}

/**
 * answeredQuestions with these outcomes folded in. Shared by quizzes and the
 * in-lesson checks so both feed the same review list and subject progress.
 *
 * @param {Array<{questionId:string, correct:boolean}>} answers
 * @returns {object}
 */
function mergeAnswers(answers) {
  const answered = { ...(learningStore.get('answeredQuestions') || {}) };
  answers.forEach(({ questionId, correct: wasCorrect }) => {
    if (!questionId) return;
    const seen = answered[questionId] || { seen: 0, correct: 0 };
    answered[questionId] = {
      seen: seen.seen + 1,
      correct: seen.correct + (wasCorrect ? 1 : 0),
      lastCorrect: !!wasCorrect,
      lastSeenAt: new Date().toISOString(),
    };
  });
  return answered;
}

/**
 * Record a check-your-understanding answer inside a lesson.
 *
 * It updates the per-question history (so a miss shows up for review and
 * counts toward subject progress) but deliberately is not a quiz: it adds no
 * quiz attempt, grants no XP, and does not spend the free daily allowance.
 * The same three questions appear every time a lesson is opened, so XP here
 * would be free to farm.
 *
 * @param {{questionId:string, correct:boolean}} answer
 */
export function recordPracticeAnswer({ questionId, correct }) {
  if (!questionId) return;
  learningStore.set({ answeredQuestions: mergeAnswers([{ questionId, correct }]) });
  recordActivity({ actions: 1 });
  syncAchievements();
}

/** @returns {boolean} */
export function isLessonComplete(lessonId) {
  return (learningStore.get('lessonsCompleted') || []).includes(lessonId);
}

/**
 * Remember the lesson the student opened, for "Continue learning". Not
 * logged as activity: opening a page is not studying, and the time spent
 * reading is counted by the session heartbeat.
 *
 * @param {string} lessonId
 */
export function recordLessonOpened(lessonId) {
  if (lessonId && learningStore.get('lastLessonId') !== lessonId) {
    learningStore.set({ lastLessonId: lessonId });
  }
}

/**
 * Record a finished quiz: score, attempt count, XP and streak.
 *
 * @param {object} options
 * @param {string} options.quizId
 * @param {number} options.correct   Number answered correctly.
 * @param {number} options.total     Number of questions.
 * @param {Array<{questionId:string, correct:boolean}>} [options.answers]
 *        Per-question outcomes, recorded so missed questions can be revisited.
 * @returns {{xpGained:number, levelUp:boolean, newLevel:number, percent:number}}
 */
export function recordQuizResult({ quizId, correct, total, answers = [] }) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  const xp =
    correct * XP_REWARDS.QUIZ_CORRECT +
    (percent === 100 ? XP_REWARDS.QUIZ_PERFECT : 0);

  // Keep the best score for a quiz rather than the most recent.
  const scores = { ...(learningStore.get('quizScores') || {}) };
  scores[quizId] = Math.max(scores[quizId] || 0, percent);

  // Attempt history, so a rising score is visible rather than just the best.
  const attempts = { ...(learningStore.get('quizAttempts') || {}) };
  const prior = attempts[quizId] || { count: 0, history: [] };
  attempts[quizId] = {
    count: prior.count + 1,
    lastAttemptAt: new Date().toISOString(),
    best: Math.max(prior.best || 0, percent),
    // Bounded: enough to draw a trend without growing forever.
    history: [...(prior.history || []), percent].slice(-10),
  };

  // Per-question record. With a bank this size, knowing which questions were
  // missed is what makes targeted review possible later.
  const answered = mergeAnswers(answers);

  learningStore.set({
    quizScores: scores,
    quizAttempts: attempts,
    answeredQuestions: answered,
    totalQuizzesTaken: (learningStore.get('totalQuizzesTaken') || 0) + 1,
  });
  recordActivity({ actions: 1 });

  const result = awardXP(learningStore, xp, `quiz:${quizId}`);

  // Evaluated after the XP award so a level-based achievement can be earned
  // by the same quiz that pushed the student over the threshold.
  const unlocked = syncAchievements();

  return { ...result, percent, unlocked };
}

/**
 * Question ids the student has seen and got wrong most recently — the pool
 * worth putting in front of them again.
 *
 * @returns {string[]}
 */
export function questionsToReview() {
  const answered = learningStore.get('answeredQuestions') || {};
  return Object.entries(answered)
    .filter(([, record]) => record.lastCorrect === false)
    .sort((a, b) => String(a[1].lastSeenAt).localeCompare(String(b[1].lastSeenAt)))
    .map(([id]) => id);
}

/**
 * Accuracy across every question ever answered.
 *
 * @returns {{seen:number, correct:number, percent:number}}
 */
export function answerAccuracy() {
  const answered = Object.values(learningStore.get('answeredQuestions') || {});
  const seen = answered.reduce((n, r) => n + (r.seen || 0), 0);
  const correct = answered.reduce((n, r) => n + (r.correct || 0), 0);
  return { seen, correct, percent: seen ? Math.round((correct / seen) * 100) : 0 };
}

/**
 * Record a completed lesson. Completing the same lesson twice does not
 * double-count it, but still refreshes activity.
 *
 * @param {{lessonId:string, minutes?:number}} options
 */
export function recordLessonComplete({ lessonId, xp = XP_REWARDS.LESSON_COMPLETE }) {
  const done = new Set(learningStore.get('lessonsCompleted') || []);
  const isNew = !done.has(lessonId);
  done.add(lessonId);

  learningStore.set({
    lessonsCompleted: [...done],
    totalLessonsCompleted: done.size,
  });

  // Reading time is counted by the session heartbeat; adding the lesson's
  // minutes here too would count the same time twice. A repeat completion
  // changes nothing, so it logs nothing.
  if (isNew) recordActivity({ actions: 1, lessons: 1 });

  // The lesson header advertises its own XP; award that, not a flat 50.
  const result = isNew ? awardXP(learningStore, xp, `lesson:${lessonId}`) : null;
  syncAchievements();
  return result;
}

/**
 * Record a flashcard review.
 * @param {{cardId:string, grade:number}} options  grade is the SM-2 rating.
 */
export function recordFlashcardReview({ cardId, grade }) {
  learningStore.set({
    totalFlashcardsReviewed: (learningStore.get('totalFlashcardsReviewed') || 0) + 1,
  });
  recordActivity({ actions: 1 });

  const xp = grade >= 4 ? XP_REWARDS.FLASHCARD_MASTERED : XP_REWARDS.FLASHCARD_REVIEW;
  const result = awardXP(learningStore, xp, `flashcard:${cardId}`);
  syncAchievements();
  return result;
}

/**
 * Add study minutes, and award the daily-goal bonus the first time the
 * goal is met today.
 *
 * @param {number} minutes
 */
export function recordStudyTime(minutes) {
  if (!minutes) return null;
  const result = recordActivity({ minutes });
  syncAchievements();
  return result;
}

/**
 * Note that an anatomical structure was inspected.
 *
 * Stored as a list of distinct ids rather than a count: the achievement asks
 * for 20 different structures, and a counter would let one structure clicked
 * twenty times satisfy it.
 *
 * @param {string} id
 */
export function recordAnatomyStructureViewed(id) {
  if (!id) return;
  const seen = learningStore.get('anatomyStructuresViewed') || [];
  if (seen.includes(id)) return;
  learningStore.set({ anatomyStructuresViewed: [...seen, id] });

  syncAchievements();
}
