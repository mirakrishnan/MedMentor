/* ============================================
   Entitlements

   What the signed-in account is allowed to do.

   The plan itself is NOT decided here — it is read
   from the user's Firestore document, which the
   client cannot write (see firestore.rules). This
   module only interprets it.

   Scope, stated plainly: this gates the interface.
   Premium questions that ship inside the JavaScript
   bundle are readable by anyone willing to open
   devtools, so this is a product boundary rather
   than a content-security one. Moving premium
   questions behind a Firestore read — which the
   same rules already protect — is the step that
   makes it enforceable, and PREMIUM.md describes it.
   ============================================ */

import {
  FREE_DAILY_QUESTIONS,
  FREE_DIFFICULTIES,
  FREE_QUIZ_KINDS,
  PLANS,
} from '../config/plans.js';
import { learningStore, userStore } from '../store.js';
import { localDateKey } from '../utils/dates.js';

/** @returns {'free'|'pro'} */
export function currentPlan() {
  const plan = userStore.get('user')?.plan;
  return plan === 'pro' ? 'pro' : 'free';
}

/** @returns {boolean} */
export function isPro() {
  return currentPlan() === 'pro';
}

/** @returns {object} the plan definition */
export function planDetails() {
  return PLANS[currentPlan()];
}

/** Difficulties the current plan may practise. */
export function allowedDifficulties() {
  return isPro() ? ['foundation', 'intermediate', 'advanced'] : [...FREE_DIFFICULTIES];
}

/**
 * @param {object} question
 * @returns {boolean}
 */
export function canAccessQuestion(question) {
  return isPro() || FREE_DIFFICULTIES.includes(question.difficulty);
}

/**
 * @param {object} quiz
 * @returns {boolean}
 */
export function canAccessQuiz(quiz) {
  return isPro() || FREE_QUIZ_KINDS.includes(quiz.kind);
}

/**
 * Questions from a quiz the current plan may actually answer.
 *
 * @param {Array<object>} questions
 * @returns {Array<object>}
 */
export function accessibleQuestions(questions = []) {
  return isPro() ? questions : questions.filter(canAccessQuestion);
}

/* ---- Daily practice allowance ---- */

// Local date: the free allowance resets at the student's midnight, not UTC's.
const todayKey = () => localDateKey();

/**
 * Questions answered today, reset automatically when the date rolls over.
 *
 * @returns {number}
 */
export function questionsAnsweredToday() {
  const record = learningStore.get('dailyPractice');
  if (!record || record.date !== todayKey()) return 0;
  return record.count || 0;
}

/** @returns {number} remaining today; Infinity for Pro */
export function questionsRemainingToday() {
  if (isPro()) return Infinity;
  return Math.max(0, FREE_DAILY_QUESTIONS - questionsAnsweredToday());
}

/** @returns {boolean} */
export function hasDailyAllowance() {
  return questionsRemainingToday() > 0;
}

/**
 * Count answered questions against today's allowance.
 *
 * Recorded for Pro as well: the number is shown on the dashboard as practice
 * volume, and it means a downgrade has an accurate figure to work from.
 *
 * @param {number} [n=1]
 */
export function countPracticeQuestions(n = 1) {
  const record = learningStore.get('dailyPractice');
  const today = todayKey();

  learningStore.set({
    dailyPractice:
      record && record.date === today
        ? { date: today, count: (record.count || 0) + n }
        : { date: today, count: n },
  });
}

/**
 * A single description of why something is locked, for the paywall to show.
 *
 * @param {object} quiz
 * @returns {string|null} null when nothing is locked
 */
export function lockReason(quiz) {
  if (isPro()) return null;

  if (!FREE_QUIZ_KINDS.includes(quiz.kind)) {
    return quiz.kind === 'exam'
      ? 'Subject exams are a Pro feature.'
      : 'Difficulty drills are a Pro feature.';
  }

  const total = quiz.questions.length;
  const open = accessibleQuestions(quiz.questions).length;
  if (open < total) {
    return `${total - open} of ${total} questions in this quiz are Pro.`;
  }
  return null;
}
