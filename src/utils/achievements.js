/* ============================================
   Achievement engine

   Achievements are derived, never stored as flags.
   The only thing persisted is the id and date of
   each one earned, so the list cannot drift out of
   step with the progress it is supposed to reflect
   — and cannot claim a trophy the student's own
   numbers do not support.

   Every metric here reads from state that something
   in the app actually writes. If a metric would
   always return 0, its achievement was removed
   rather than displayed as an unreachable goal.
   ============================================ */

import { achievements } from '../data/achievements.js';
import { questionById } from '../data/questions/index.js';
import { learningStore, userStore } from '../store.js';
import { awardXP, getLevel } from './gamification.js';
import { localDateKey } from './dates.js';

/**
 * Every metric an achievement can be defined against.
 *
 * @returns {Record<string, number>}
 */
export function achievementMetrics() {
  const s = learningStore.get();
  const user = userStore.get('user') || {};

  const quizScores = Object.values(s.quizScores || {});
  const attempts = Object.values(s.quizAttempts || {});
  const answered = Object.values(s.answeredQuestions || {});
  const sessions = s.recentSessions || [];

  const seen = answered.reduce((n, r) => n + (r.seen || 0), 0);
  const correct = answered.reduce((n, r) => n + (r.correct || 0), 0);

  // Subjects the student has actually answered a question in, resolved
  // through the question bank rather than the seeded subjectProgress map.
  const subjectsTouched = new Set();
  Object.keys(s.answeredQuestions || {}).forEach((id) => {
    const q = questionById(id);
    if (q) subjectsTouched.add(q.subjectId);
  });

  // Largest improvement between the first and best score on any one quiz.
  const bestComeback = attempts.reduce((max, a) => {
    const history = a.history || [];
    if (history.length < 2) return max;
    return Math.max(max, Math.max(...history) - history[0]);
  }, 0);

  const hourOf = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? null : d.getHours();
  };

  const lateNightSessions = sessions.filter((x) => {
    const h = hourOf(x.startedAt);
    return h !== null && h >= 0 && h < 5;
  }).length;

  const earlyMorningDays = new Set(
    sessions
      .filter((x) => {
        const h = hourOf(x.startedAt);
        return h !== null && h >= 4 && h < 7;
      })
      .map((x) => x.date)
  ).size;

  return {
    lessonsCompleted: Number(s.totalLessonsCompleted) || (s.lessonsCompleted || []).length,
    quizzesTaken: Number(s.totalQuizzesTaken) || 0,
    perfectQuizzes: quizScores.filter((n) => n === 100).length,
    bestComeback,
    accuracyAt50: seen >= 50 ? Math.round((correct / seen) * 100) : 0,
    flashcardsReviewed: Number(s.totalFlashcardsReviewed) || 0,
    longestStreak: Number(s.longestStreak) || 0,
    sessionCount: Number(s.sessionCount) || 0,
    studyHours: Math.floor((Number(s.totalStudyMinutes) || 0) / 60),
    subjectsTouched: subjectsTouched.size,
    anatomyStructuresViewed: (s.anatomyStructuresViewed || []).length,
    tutorQuestions: Number(s.tutorQuestions) || 0,
    level: getLevel(Number(s.xp) || 0),
    usedDarkMode: s.usedDarkMode ? 1 : 0,
    profileComplete: user.school && user.bio ? 1 : 0,
    lateNightSessions,
    earlyMorningDays,
  };
}

/**
 * Every achievement with its current state applied.
 *
 * @returns {Array<object>} definitions plus {earned, earnedDate, progress, target, percent}
 */
export function evaluateAchievements() {
  const metrics = achievementMetrics();
  const earnedRecord = learningStore.get('achievements') || [];
  const earnedMap = new Map(
    earnedRecord.map((a) => (typeof a === 'string' ? [a, null] : [a.id, a.date]))
  );

  return achievements.map((a) => {
    const value = metrics[a.metric] ?? 0;
    const already = earnedMap.has(a.id);
    // Once earned, it stays earned — a broken streak must not silently
    // repossess a trophy the student already has.
    const earned = already || value >= a.target;

    return {
      ...a,
      earned,
      earnedDate: earnedMap.get(a.id) || null,
      progress: Math.min(value, a.target),
      percent: a.target > 0 ? Math.min(100, Math.round((value / a.target) * 100)) : 0,
    };
  });
}

/**
 * Award anything newly earned: persist it and grant its XP.
 *
 * Safe to call after any progress write; already-earned achievements are
 * skipped, so XP is granted exactly once.
 *
 * @returns {Array<object>} the achievements newly earned by this call
 */
export function syncAchievements() {
  const awarded = [];

  // Awarding XP can itself cross a level threshold, which can earn a
  // level-based achievement, whose XP can cross another. Loop until the
  // state stops changing rather than leaving the second one to be noticed
  // on some later, unrelated action. The bound is a guard against a
  // definition that could somehow re-earn itself.
  for (let pass = 0; pass < 5; pass += 1) {
    const metrics = achievementMetrics();
    const record = learningStore.get('achievements') || [];
    const have = new Set(record.map((a) => (typeof a === 'string' ? a : a.id)));

    const newly = achievements.filter(
      (a) => !have.has(a.id) && (metrics[a.metric] ?? 0) >= a.target
    );
    if (!newly.length) break;

    const today = localDateKey();
    // The record is written before the XP is granted, so a failure between
    // the two cannot hand out the same XP twice on the next call.
    learningStore.set({
      achievements: [...record, ...newly.map((a) => ({ id: a.id, date: today }))],
    });
    newly.forEach((a) => awardXP(learningStore, a.xp, `achievement:${a.id}`));
    awarded.push(...newly);
  }

  return awarded;
}

/** @returns {{earned:number, total:number, xpEarned:number}} */
export function achievementSummary() {
  const list = evaluateAchievements();
  const earned = list.filter((a) => a.earned);
  return {
    earned: earned.length,
    total: list.length,
    xpEarned: earned.reduce((n, a) => n + a.xp, 0),
  };
}
