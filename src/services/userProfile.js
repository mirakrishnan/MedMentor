/* ============================================
   User profile & progress persistence

   One document per user at `users/{uid}` holding
   both the profile and their learning progress.
   A single doc keeps reads cheap and lets the
   whole app hydrate from one fetch.

   Every call degrades gracefully: if Firestore is
   not provisioned yet, or rules reject the write,
   the app keeps working from localStorage rather
   than breaking.
   ============================================ */

import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore/lite';
import { db } from '../firebase.js';

const COLLECTION = 'users';

/**
 * Learning stats a brand-new account starts from.
 *
 * A true cold start. Earlier versions seeded 2450 XP, a 15-day streak and 34
 * completed lessons so a new dashboard looked populated, which meant the
 * numbers a student saw on day one were fiction and their "progress" began
 * as someone else's. Everything here is now zero and every figure the UI
 * shows is something they actually did.
 */
export const DEFAULT_PROGRESS = {
  xp: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  streakFreezes: 2,
  dailyGoalMinutes: 20,
  totalStudyMinutes: 0,
  lessonsCompleted: [],
  totalLessonsCompleted: 0,
  quizScores: {},
  quizAttempts: {},
  totalQuizzesTaken: 0,
  answeredQuestions: {},
  flashcardProgress: {},
  totalFlashcardsReviewed: 0,
  achievements: [],
  readNotifications: [],
  dismissedNotifications: [],
  // Session bookkeeping — see services/session.js.
  sessionCount: 0,
  firstSeenAt: null,
  lastSeenAt: null,
  recentSessions: [],
  // Free-tier practice allowance, reset when the date rolls over.
  dailyPractice: { date: null, count: 0 },
  // Dated record of study per local day; every time-window figure is derived
  // from it in utils/stats.js. See recordActivity() in utils/progress.js.
  dailyLog: {},
  // Most recently opened lesson, for "Continue learning".
  lastLessonId: null,
  // Counters behind the achievement metrics. Each is written by the feature
  // it measures; an achievement whose metric nothing writes was removed
  // rather than shipped as an unreachable goal.
  tutorQuestions: 0,
  anatomyStructuresViewed: [],
  usedDarkMode: false,
};

const userRef = (uid) => doc(db, COLLECTION, uid);

/**
 * Create the user document on first sign-in, or refresh the identity
 * fields on subsequent ones. Never overwrites existing progress.
 *
 * @param {import('firebase/auth').User} user
 * @param {{name?: string}} [overrides]
 * @returns {Promise<object>} the stored profile
 */
export async function ensureUserProfile(user, overrides = {}) {
  const ref = userRef(user.uid);
  const snapshot = await getDoc(ref);

  const identity = {
    uid: user.uid,
    email: user.email || '',
    name: overrides.name || user.displayName || user.email?.split('@')[0] || 'Student',
    avatar: user.photoURL || null,
    lastLoginAt: serverTimestamp(),
  };

  if (!snapshot.exists()) {
    const profile = {
      ...identity,
      role: 'Medical Student',
      school: '',
      bio: '',
      // Written once at creation. Security rules permit a client-created
      // document to say 'free' and nothing else; only the Stripe webhook,
      // holding admin credentials, may change it afterwards.
      plan: 'free',
      createdAt: serverTimestamp(),
      progress: DEFAULT_PROGRESS,
    };
    await setDoc(ref, profile);
    return profile;
  }

  // Returning user: refresh identity only, leave progress untouched.
  await updateDoc(ref, identity);
  return { ...snapshot.data(), ...identity };
}

/**
 * @param {string} uid
 * @returns {Promise<object|null>}
 */
export async function loadUserProfile(uid) {
  if (!uid) return null;
  try {
    const snapshot = await getDoc(userRef(uid));
    return snapshot.exists() ? snapshot.data() : null;
  } catch (err) {
    console.warn('[profile] load failed:', err.message);
    return null;
  }
}

/**
 * Merge editable profile fields (name, school, bio, …).
 *
 * @param {string} uid
 * @param {object} fields
 * @returns {Promise<boolean>} whether the write landed
 */
export async function saveUserProfile(uid, fields) {
  if (!uid) return false;
  try {
    await setDoc(userRef(uid), { ...fields, updatedAt: serverTimestamp() }, { merge: true });
    return true;
  } catch (err) {
    console.warn('[profile] save failed:', err.message);
    return false;
  }
}

/**
 * Merge learning progress. Writes are coalesced so a burst of XP updates
 * during a quiz becomes one network round-trip rather than a dozen.
 */
let flushTimer = null;
let pending = {};
let pendingUid = null;

/**
 * @param {string} uid
 * @param {object} patch     Partial progress fields.
 * @param {{immediate?: boolean}} [options]
 * @returns {Promise<void>}
 */
export async function saveProgress(uid, patch, { immediate = false } = {}) {
  if (!uid) return;

  pendingUid = uid;
  pending = { ...pending, ...patch };

  if (immediate) return flushProgress();

  clearTimeout(flushTimer);
  flushTimer = setTimeout(flushProgress, 1500);
}

/** Push any queued progress to Firestore now. */
export async function flushProgress() {
  clearTimeout(flushTimer);
  flushTimer = null;

  const uid = pendingUid;
  const patch = pending;
  pending = {};

  if (!uid || !Object.keys(patch).length) return;

  // Nested merge so a partial patch never clobbers sibling progress fields.
  const nested = Object.fromEntries(
    Object.entries(patch).map(([key, value]) => [`progress.${key}`, value])
  );

  try {
    await setDoc(userRef(uid), { updatedAt: serverTimestamp() }, { merge: true });
    await updateDoc(userRef(uid), nested);
  } catch (err) {
    console.warn('[profile] progress save failed:', err.message);
    // Put it back so the next flush retries rather than losing the update.
    pending = { ...patch, ...pending };
  }
}

/** Flush on tab close so in-flight progress is not lost. */
export function installProgressFlushOnExit() {
  const handler = () => {
    if (Object.keys(pending).length) flushProgress();
  };
  window.addEventListener('pagehide', handler);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') handler();
  });
}
