/* ============================================
   MedMentor AI — Gamification Engine
   XP, levels, streaks, and achievement logic
   ============================================ */

/* ---- Levels ----

   Thresholds are generated rather than listed. The old hard-coded table
   stopped at level 20 and getNextLevelXP() then returned "last + 5000"
   forever, so a capped learner saw a progress bar that never moved again.

   The curve is quadratic: level n begins at 50n(n-1) XP, giving 100 XP for
   level 2 and widening steadily after. Round numbers, no table to maintain,
   and it never runs out. */

export const MAX_LEVEL = 60;

/** XP required to reach a given level. Level 1 starts at 0. */
export function xpForLevel(level) {
  const n = Math.max(1, Math.floor(level));
  return 50 * n * (n - 1);
}

/** Level thresholds as an array, index 0 = level 1. Useful for charts. */
export const LEVEL_THRESHOLDS = Array.from({ length: MAX_LEVEL }, (_, i) => xpForLevel(i + 1));

/* Named tiers. A number alone stops meaning much past level 10; a title
   gives the learner something to be. Each spans six levels. */
const TIERS = [
  { from: 1,  to: 6,  name: 'Pre-Med',      blurb: 'Finding your footing.' },
  { from: 7,  to: 12, name: 'First Year',   blurb: 'Foundations taking hold.' },
  { from: 13, to: 18, name: 'Second Year',  blurb: 'Systems joining up.' },
  { from: 19, to: 24, name: 'Clerkship',    blurb: 'Applying it to patients.' },
  { from: 25, to: 30, name: 'Sub-Intern',   blurb: 'Carrying real weight.' },
  { from: 31, to: 36, name: 'Intern',       blurb: 'Recall under pressure.' },
  { from: 37, to: 42, name: 'Resident',     blurb: 'Depth across subjects.' },
  { from: 43, to: 48, name: 'Chief Resident', blurb: 'Teaching what you know.' },
  { from: 49, to: 54, name: 'Fellow',       blurb: 'Specialist command.' },
  { from: 55, to: 60, name: 'Attending',    blurb: 'Mastery of the material.' },
];

/**
 * @param {number} level
 * @returns {{name:string, blurb:string, from:number, to:number}}
 */
export function tierForLevel(level) {
  return TIERS.find((t) => level >= t.from && level <= t.to) || TIERS[TIERS.length - 1];
}

export { TIERS as LEVEL_TIERS };

/**
 * Level from total XP.
 *
 * @param {number} xp
 * @returns {number}
 */
export function getLevel(xp) {
  const safe = Math.max(0, Number(xp) || 0);
  // Inverse of 50n(n-1): n = (1 + sqrt(1 + 4·xp/50)) / 2
  const level = Math.floor((1 + Math.sqrt(1 + safe / 12.5)) / 2);
  return Math.min(MAX_LEVEL, Math.max(1, level));
}

/**
 * XP at which the next level begins. At the cap this returns the cap's own
 * threshold, so getLevelProgress() reports a full bar rather than dividing
 * by zero.
 *
 * @param {number} xp
 * @returns {number}
 */
export function getNextLevelXP(xp) {
  const level = getLevel(xp);
  return level >= MAX_LEVEL ? xpForLevel(MAX_LEVEL) : xpForLevel(level + 1);
}

/**
 * Progress through the current level, 0-1.
 *
 * @param {number} xp
 * @returns {number}
 */
export function getLevelProgress(xp) {
  const level = getLevel(xp);
  if (level >= MAX_LEVEL) return 1;

  const floor = xpForLevel(level);
  const ceiling = xpForLevel(level + 1);
  const span = ceiling - floor;
  return span > 0 ? Math.min(1, Math.max(0, (xp - floor) / span)) : 1;
}

/** XP still needed to reach the next level. 0 at the cap. */
export function xpToNextLevel(xp) {
  const level = getLevel(xp);
  return level >= MAX_LEVEL ? 0 : xpForLevel(level + 1) - xp;
}

/**
 * XP rewards for different activities
 */
export const XP_REWARDS = {
  LESSON_COMPLETE: 50,
  QUIZ_CORRECT: 10,
  QUIZ_PERFECT: 50,
  FLASHCARD_REVIEW: 5,
  FLASHCARD_MASTERED: 15,
  DAILY_GOAL_MET: 25,
  STREAK_MILESTONE_7: 100,
  STREAK_MILESTONE_30: 300,
  STREAK_MILESTONE_100: 1000,
  ANATOMY_EXPLORE: 5,
  AI_TUTOR_QUESTION: 3,
  FIRST_LESSON: 25,
};

/**
 * Award XP
 */
export function awardXP(learningStore, amount, reason) {
  const currentXP = learningStore.get('xp') || 0;
  const newXP = currentXP + amount;
  const oldLevel = getLevel(currentXP);
  const newLevel = getLevel(newXP);

  learningStore.set({
    xp: newXP,
    level: newLevel
  });

  return {
    xpGained: amount,
    newXP,
    levelUp: newLevel > oldLevel,
    newLevel,
    reason
  };
}

/**
 * Get difficulty label and color
 */
export function getDifficultyInfo(difficulty) {
  const map = {
    easy: { label: 'Easy', color: '#10B981', bg: '#ECFDF5' },
    intermediate: { label: 'Intermediate', color: '#F59E0B', bg: '#FFFBEB' },
    advanced: { label: 'Advanced', color: '#EF4444', bg: '#FEF2F2' },
    expert: { label: 'Expert', color: '#8B5CF6', bg: '#F5F3FF' }
  };
  return map[difficulty] || map.intermediate;
}

/**
 * Get time of day greeting
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Medical motivational quotes
 */
export const DAILY_QUOTES = [
  { text: 'The art of medicine consists of amusing the patient while nature cures the disease.', author: 'Voltaire' },
  { text: 'Wherever the art of medicine is loved, there is also a love of humanity.', author: 'Hippocrates' },
  { text: 'The good physician treats the disease; the great physician treats the patient who has the disease.', author: 'William Osler' },
  { text: 'Medicine is a science of uncertainty and an art of probability.', author: 'William Osler' },
  { text: 'The best way to find yourself is to lose yourself in the service of others.', author: 'Mahatma Gandhi' },
  { text: 'Let food be thy medicine and medicine be thy food.', author: 'Hippocrates' },
  { text: 'The greatest medicine of all is to teach people how not to need it.', author: 'Hippocrates' },
];

export function getDailyQuote() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}

/**
 * Format study time
 */
export function formatStudyTime(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
