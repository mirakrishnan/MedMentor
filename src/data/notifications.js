/* ============================================
   Notification catalogue

   The content is seeded here; whether an item has
   been read lives in the learning store, so it
   persists and syncs like the rest of a student's
   state.

   `age` is minutes-ago at seed time rather than a
   fixed date, so the list never reads as stale.
   ============================================ */

/** @type {Array<{id:string,type:string,title:string,body:string,age:number,link:string|null}>} */
export const NOTIFICATIONS = [
  {
    id: 'notif-achievement-monthly-master',
    type: 'achievement',
    title: 'Achievement unlocked',
    body: 'You earned the "Monthly Master" badge for a 30-day streak.',
    age: 2 * 60,
    link: '#/achievements',
  },
  {
    id: 'notif-streak-risk',
    type: 'warning',
    title: 'Streak at risk',
    body: "You haven't studied yet today. A quick review keeps your streak alive.",
    age: 5 * 60,
    link: '#/flashcards',
  },
  {
    id: 'notif-new-lesson-renal',
    type: 'lesson',
    title: 'New lesson available',
    body: '"Renal Physiology Part 2" has been added to your curriculum.',
    age: 24 * 60,
    link: '#/learning-hub',
  },
  {
    id: 'notif-tutor-summary',
    type: 'tutor',
    title: 'AI Tutor summary',
    body: 'Your weekly performance report is ready to review.',
    age: 2 * 24 * 60,
    link: '#/progress',
  },
  {
    id: 'notif-leaderboard-rank',
    type: 'social',
    title: 'Leaderboard update',
    body: 'You moved up to rank #4 this week. Keep it up.',
    age: 3 * 24 * 60,
    link: '#/leaderboard',
  },
  {
    id: 'notif-welcome',
    type: 'welcome',
    title: 'Welcome to MedMentor AI',
    body: 'Thanks for joining. Start by setting up your study profile.',
    age: 7 * 24 * 60,
    link: '#/profile',
  },
];

/** Icon name (utils/dom `icon()`) and colour class per notification type. */
export const NOTIFICATION_STYLES = {
  achievement: { icon: 'trophy', tone: 'indigo' },
  warning: { icon: 'alert-triangle', tone: 'amber' },
  lesson: { icon: 'book-open', tone: 'green' },
  tutor: { icon: 'sparkles', tone: 'purple' },
  social: { icon: 'users', tone: 'blue' },
  welcome: { icon: 'heart', tone: 'pink' },
};

/**
 * "2h ago", "3 days ago" — the same shape the mock markup used, but derived
 * from the record instead of hard-coded next to it.
 *
 * @param {number} minutes
 * @returns {string}
 */
export function relativeAge(minutes) {
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${Math.round(minutes)}m ago`;

  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)}h ago`;

  const days = Math.round(hours / 24);
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;

  const weeks = Math.round(days / 7);
  return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
}
