/* ============================================
   Shared navigation model
   Single source of truth for the sidebar, the
   mobile bar, and the topbar's page title.
   ============================================ */

/**
 * `id` doubles as the `activePage` key that pages pass to createAppShell,
 * so it must match exactly (e.g. 'ai-tutor', not 'aiTutor').
 */
export const NAV_GROUPS = [
  {
    label: 'Learn',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '#/dashboard', iconName: 'grid', title: 'Dashboard' },
      { id: 'learning', label: 'Learning Hub', href: '#/learning', iconName: 'book-open', title: 'Learning Hub' },
      { id: 'ai-tutor', label: 'AI Tutor', href: '#/ai-tutor', iconName: 'sparkles', title: 'AI Tutor' },
      { id: 'anatomy', label: 'Anatomy', href: '#/anatomy', iconName: 'heart', title: 'Anatomy Explorer' },
    ],
  },
  {
    label: 'Practice',
    items: [
      { id: 'flashcards', label: 'Flashcards', href: '#/flashcards', iconName: 'layers', title: 'Flashcards' },
      { id: 'quiz', label: 'Quizzes', href: '#/quizzes', iconName: 'zap', title: 'Quiz' },
    ],
  },
  {
    label: 'Track',
    items: [
      { id: 'progress', label: 'Progress', href: '#/progress', iconName: 'bar-chart', title: 'Progress' },
      { id: 'achievements', label: 'Achievements', href: '#/achievements', iconName: 'trophy', title: 'Achievements' },
      { id: 'planner', label: 'Study Planner', href: '#/planner', iconName: 'calendar', title: 'Study Planner' },
      { id: 'leaderboard', label: 'Leaderboard', href: '#/leaderboard', iconName: 'crown', title: 'Leaderboard' },
    ],
  },
];

/** Items shown in the bottom bar on small screens. */
export const MOBILE_NAV = [
  { id: 'dashboard', label: 'Home', href: '#/dashboard', iconName: 'grid' },
  { id: 'learning', label: 'Learn', href: '#/learning', iconName: 'book-open' },
  { id: 'ai-tutor', label: 'Tutor', href: '#/ai-tutor', iconName: 'sparkles' },
  { id: 'flashcards', label: 'Cards', href: '#/flashcards', iconName: 'layers' },
  { id: 'profile', label: 'Profile', href: '#/profile', iconName: 'user' },
];

/** Pages that live outside the nav groups but still need a topbar title. */
const EXTRA_TITLES = {
  settings: 'Settings',
  profile: 'Profile',
  notifications: 'Notifications',
  search: 'Search',
  subscription: 'Subscription',
  help: 'Help Center',
  feedback: 'Send Feedback',
  lesson: 'Lesson',
};

const TITLES = Object.fromEntries([
  ...NAV_GROUPS.flatMap((g) => g.items.map((i) => [i.id, i.title || i.label])),
  ...Object.entries(EXTRA_TITLES),
]);

/**
 * Topbar heading for a page key.
 * @param {string} activePage
 * @returns {string}
 */
export function pageTitleFor(activePage) {
  return TITLES[activePage] || 'MedMentor AI';
}
