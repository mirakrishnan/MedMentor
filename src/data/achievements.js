/* ============================================
   Achievements

   Definitions only — no earned flags. Every entry
   names a metric and a target, and whether it has
   been earned is computed from the student's real
   state by utils/achievements.js.

   The previous version baked `earned: true` and a
   2024 date into the data, so a brand-new account
   opened the page to a dozen trophies it had not
   won. Several also tracked things the app never
   measured and could never be earned; those either
   have a counter behind them now or are gone.

   Every achievement here MUST be reachable. If a
   metric is not measured, the achievement does not
   belong in this list.
   ============================================ */

/**
 * metric  — key returned by achievementMetrics()
 * target  — value of that metric at which it is earned
 * @type {Array<{id:string,name:string,description:string,icon:string,
 *               category:string,rarity:string,xp:number,
 *               metric:string,target:number}>}
 */
export const achievements = [
  /* ---- Lessons ---- */
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson', icon: 'graduation-cap', category: 'learning', rarity: 'common', xp: 25, metric: 'lessonsCompleted', target: 1 },
  { id: 'lesson-10', name: 'Getting Serious', description: 'Complete 10 lessons', icon: 'book-open', category: 'learning', rarity: 'common', xp: 75, metric: 'lessonsCompleted', target: 10 },
  { id: 'lesson-50', name: 'Half Century', description: 'Complete 50 lessons', icon: 'target', category: 'learning', rarity: 'rare', xp: 250, metric: 'lessonsCompleted', target: 50 },
  { id: 'lesson-100', name: 'Century Scholar', description: 'Complete 100 lessons', icon: 'award', category: 'learning', rarity: 'epic', xp: 600, metric: 'lessonsCompleted', target: 100 },

  /* ---- Quizzes ---- */
  { id: 'quiz-first', name: 'Opening Question', description: 'Complete your first quiz', icon: 'edit', category: 'quizzes', rarity: 'common', xp: 25, metric: 'quizzesTaken', target: 1 },
  { id: 'quiz-10', name: 'Quiz Regular', description: 'Complete 10 quizzes', icon: 'edit', category: 'quizzes', rarity: 'common', xp: 75, metric: 'quizzesTaken', target: 10 },
  { id: 'quiz-50', name: 'Quiz Veteran', description: 'Complete 50 quizzes', icon: 'award', category: 'quizzes', rarity: 'rare', xp: 300, metric: 'quizzesTaken', target: 50 },
  { id: 'quiz-perfect', name: 'Perfect Score', description: 'Score 100% on any quiz', icon: 'star', category: 'quizzes', rarity: 'uncommon', xp: 75, metric: 'perfectQuizzes', target: 1 },
  { id: 'perfect-5', name: 'Flawless Five', description: 'Score 100% on five quizzes', icon: 'star', category: 'quizzes', rarity: 'epic', xp: 400, metric: 'perfectQuizzes', target: 5 },
  { id: 'comeback', name: 'Comeback Kid', description: 'Retake a quiz and beat your earlier score by 30 points', icon: 'bar-chart', category: 'quizzes', rarity: 'uncommon', xp: 100, metric: 'bestComeback', target: 30 },
  { id: 'accuracy-90', name: 'Sharp', description: 'Reach 90% accuracy across 50 answered questions', icon: 'target', category: 'quizzes', rarity: 'rare', xp: 250, metric: 'accuracyAt50', target: 90 },

  /* ---- Flashcards ---- */
  { id: 'cards-100', name: 'Card Shark', description: 'Review 100 flashcards', icon: 'layers', category: 'learning', rarity: 'common', xp: 75, metric: 'flashcardsReviewed', target: 100 },
  { id: 'cards-1000', name: 'Spaced Repetition Devotee', description: 'Review 1,000 flashcards', icon: 'refresh-cw', category: 'learning', rarity: 'epic', xp: 500, metric: 'flashcardsReviewed', target: 1000 },

  /* ---- Streaks ---- */
  { id: 'streak-3', name: 'Warming Up', description: '3-day study streak', icon: 'sun', category: 'streaks', rarity: 'common', xp: 25, metric: 'longestStreak', target: 3 },
  { id: 'streak-7', name: 'Week Warrior', description: '7-day study streak', icon: 'flame', category: 'streaks', rarity: 'common', xp: 50, metric: 'longestStreak', target: 7 },
  { id: 'streak-14', name: 'Fortnight', description: '14-day study streak', icon: 'flame', category: 'streaks', rarity: 'uncommon', xp: 150, metric: 'longestStreak', target: 14 },
  { id: 'streak-30', name: 'Monthly Master', description: '30-day study streak', icon: 'award', category: 'streaks', rarity: 'rare', xp: 200, metric: 'longestStreak', target: 30 },
  { id: 'streak-60', name: 'Two Months Strong', description: '60-day study streak', icon: 'mountain', category: 'streaks', rarity: 'epic', xp: 600, metric: 'longestStreak', target: 60 },
  { id: 'streak-100', name: 'Centurion', description: '100-day study streak', icon: 'trophy', category: 'streaks', rarity: 'legendary', xp: 1000, metric: 'longestStreak', target: 100 },

  /* ---- Habits, from recorded session times ---- */
  { id: 'night-owl', name: 'Night Owl', description: 'Study after midnight', icon: 'moon', category: 'special', rarity: 'rare', xp: 50, metric: 'lateNightSessions', target: 1 },
  { id: 'early-bird', name: 'Early Bird', description: 'Study before 7am on five days', icon: 'sunrise', category: 'streaks', rarity: 'uncommon', xp: 100, metric: 'earlyMorningDays', target: 5 },
  { id: 'returning', name: 'Habit Forming', description: 'Come back for 10 separate study sessions', icon: 'calendar', category: 'streaks', rarity: 'common', xp: 75, metric: 'sessionCount', target: 10 },
  { id: 'hours-10', name: 'Ten Hours In', description: 'Study for 10 hours in total', icon: 'clock', category: 'streaks', rarity: 'uncommon', xp: 150, metric: 'studyHours', target: 10 },

  /* ---- Breadth ---- */
  { id: 'polymath', name: 'Polymath', description: 'Answer a question in all six subjects', icon: 'globe', category: 'learning', rarity: 'rare', xp: 200, metric: 'subjectsTouched', target: 6 },
  { id: 'anatomy-explorer', name: 'Body Explorer', description: 'Inspect 20 anatomical structures', icon: 'heart', category: 'learning', rarity: 'uncommon', xp: 100, metric: 'anatomyStructuresViewed', target: 20 },

  /* ---- AI Tutor ---- */
  { id: 'ai-curious', name: 'Curious Mind', description: 'Ask the AI Tutor 10 questions', icon: 'sparkles', category: 'learning', rarity: 'common', xp: 50, metric: 'tutorQuestions', target: 10 },
  { id: 'ai-100', name: 'Socratic', description: 'Ask the AI Tutor 100 questions', icon: 'message-circle', category: 'learning', rarity: 'rare', xp: 250, metric: 'tutorQuestions', target: 100 },

  /* ---- Levels ---- */
  { id: 'level-5', name: 'Finding Your Feet', description: 'Reach level 5', icon: 'trending-up', category: 'special', rarity: 'common', xp: 50, metric: 'level', target: 5 },
  { id: 'level-15', name: 'Second Year', description: 'Reach level 15', icon: 'trending-up', category: 'special', rarity: 'rare', xp: 250, metric: 'level', target: 15 },
  { id: 'level-30', name: 'Sub-Intern', description: 'Reach level 30', icon: 'crown', category: 'special', rarity: 'legendary', xp: 1000, metric: 'level', target: 30 },

  /* ---- Special ---- */
  { id: 'dark-mode', name: 'Lights Out', description: 'Switch to dark mode', icon: 'moon', category: 'special', rarity: 'common', xp: 10, metric: 'usedDarkMode', target: 1 },
  { id: 'profile-complete', name: 'Properly Introduced', description: 'Fill in your school and bio', icon: 'id-card', category: 'special', rarity: 'common', xp: 25, metric: 'profileComplete', target: 1 },
];

export const rarityColors = {
  common: { bg: 'var(--color-surface-hover, #F1F5F9)', text: 'var(--color-text-secondary, #64748B)', border: 'var(--color-border, #CBD5E1)' },
  uncommon: { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' },
  rare: { bg: '#EFF6FF', text: '#1D4ED8', border: '#93C5FD' },
  epic: { bg: '#F5F3FF', text: '#6D28D9', border: '#C4B5FD' },
  legendary: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' }
};
