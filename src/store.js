/* ============================================
   MedMentor AI — Reactive Store
   Pub/sub state management with persistence
   ============================================ */

import { NOTIFICATIONS } from './data/notifications.js';
import { saveProgress } from './services/userProfile.js';
import { initStorage } from './utils/storage.js';

// Migrations must run before any Store instance reads localStorage below.
// main.js also calls initStorage(), which is a no-op once the version matches.
initStorage();

class Store {
  constructor(initialState, persistKey) {
    this.persistKey = persistKey;
    this.listeners = new Map();
    this.state = this.loadPersistedState(initialState);
  }

  loadPersistedState(defaults) {
    if (!this.persistKey) return { ...defaults };
    try {
      const saved = localStorage.getItem(this.persistKey);
      if (saved) {
        return { ...defaults, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to load persisted state:', e);
    }
    return { ...defaults };
  }

  persist() {
    if (!this.persistKey) return;
    try {
      localStorage.setItem(this.persistKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Failed to persist state:', e);
    }
  }

  get(key) {
    if (key) return this.state[key];
    return { ...this.state };
  }

  /**
   * Merge state.
   * Accepts either a partial object or an updater `(state) => partial`.
   * The function form matters: spreading a function yields no own enumerable
   * properties, so without this branch `set(s => ({...}))` would silently
   * no-op instead of updating anything.
   *
   * @param {object | ((state: object) => object)} updater
   */
  set(updater) {
    const prev = { ...this.state };
    const updates = typeof updater === 'function' ? updater(prev) : updater;

    if (!updates || typeof updates !== 'object') {
      console.warn('Store.set expected an object or updater function, got:', updater);
      return;
    }

    this.state = { ...this.state, ...updates };
    this.persist();
    
    // Notify listeners
    for (const [key, value] of Object.entries(updates)) {
      if (prev[key] !== value) {
        const keyListeners = this.listeners.get(key);
        if (keyListeners) {
          keyListeners.forEach(fn => fn(value, prev[key]));
        }
      }
    }

    // Notify wildcard listeners
    const wildcardListeners = this.listeners.get('*');
    if (wildcardListeners) {
      wildcardListeners.forEach(fn => fn(this.state, prev));
    }
  }

  on(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    this.listeners.get(key).add(callback);
    
    // Return unsubscribe function
    return () => {
      const keyListeners = this.listeners.get(key);
      if (keyListeners) {
        keyListeners.delete(callback);
      }
    };
  }

  reset(defaults) {
    this.state = { ...defaults };
    this.persist();
    const wildcardListeners = this.listeners.get('*');
    if (wildcardListeners) {
      wildcardListeners.forEach(fn => fn(this.state, {}));
    }
  }
}

/* ---- User Store ---- */
export const userStore = new Store({
  isAuthenticated: false,
  user: null,
  onboardingComplete: false
}, 'medmentor_user');

/* ---- Learning Store ---- */
/* Defaults must match DEFAULT_PROGRESS in services/userProfile.js — this is
   the pre-sign-in shape and that is what a new account is seeded with. Both
   are a cold start: the numbers here used to be invented (2450 XP, a 15-day
   streak, 34 lessons), which meant a first-time student was shown someone
   else's progress as their own. */
export const learningStore = new Store({
  xp: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  streakFreezes: 2,
  dailyGoalMinutes: 20,
  lessonsCompleted: [],
  quizScores: {},
  quizAttempts: {},
  answeredQuestions: {},
  flashcardProgress: {},
  achievements: [],
  totalStudyMinutes: 0,
  totalLessonsCompleted: 0,
  totalQuizzesTaken: 0,
  totalFlashcardsReviewed: 0,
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
  /* Notification content is seeded in data/notifications.js; only which ones
     the student has read is state worth persisting. Ids, not objects, so the
     Firestore document stays small. */
  readNotifications: [],
  dismissedNotifications: []
}, 'medmentor_learning');

/* ---- Firestore sync ----
   Learning progress is mirrored to `users/{uid}.progress` whenever it
   changes, so a signed-in student keeps their XP, streak and completed
   lessons across devices. localStorage remains the synchronous read
   layer the pages already use; Firestore is the durable copy.

   userProfile imports only the Firebase SDK, never the store, so this
   static import introduces no cycle. */
let syncSuspended = false;

learningStore.on('*', (state) => {
  if (syncSuspended) return;

  const uid = userStore.get('user')?.uid;
  if (!uid) return;

  saveProgress(uid, state);
});

/**
 * The user to render in the UI.
 *
 * Identity (name, email, avatar, role…) comes from the signed-in account.
 * Sample stats are layered underneath so the pages that still read mock
 * numbers keep rendering until they are wired to live progress.
 *
 * @param {object} sampleDefaults  Usually `mockUser`.
 * @returns {object}
 */
export function getDisplayUser(sampleDefaults = {}) {
  const signedIn = userStore.get('user');
  if (!signedIn) return sampleDefaults;

  // Drop null/undefined so a missing photoURL does not blank the fallback.
  const identity = Object.fromEntries(
    Object.entries(signedIn).filter(([, v]) => v !== null && v !== undefined && v !== '')
  );
  return { ...sampleDefaults, ...identity };
}

/**
 * Apply server state without echoing it straight back to Firestore.
 * Used when hydrating after sign-in.
 *
 * @param {object} progress
 */
export function hydrateLearningState(progress) {
  syncSuspended = true;
  try {
    learningStore.set(progress);
  } finally {
    syncSuspended = false;
  }
}

/* ---- UI Store ---- */
export const uiStore = new Store({
  theme: 'light',
  sidebarOpen: true,
  sidebarCollapsed: false,
  activeModal: null,
  toasts: [],
  searchOpen: false,
  currentPage: '/'
}, 'medmentor_ui');

/* ---- Initialize theme from system preference ---- */
export function initTheme() {
  const savedTheme = uiStore.get('theme');
  if (savedTheme === 'system' || !savedTheme) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  } else {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  uiStore.set({ theme: next });

  // Only switching *to* dark counts — the achievement is "Lights Out", and
  // recording on every toggle would award it for going back to light.
  if (next === 'dark' && !learningStore.get('usedDarkMode')) {
    learningStore.set({ usedDarkMode: true });
  }
}

/* ---- Toast System ---- */
let toastId = 0;
export function showToast(message, type = 'info', duration = 4000) {
  const id = ++toastId;
  const toast = { id, message, type, timestamp: Date.now() };
  
  const toasts = [...(uiStore.get('toasts') || []), toast];
  uiStore.set({ toasts });

  // Auto remove
  setTimeout(() => {
    const current = uiStore.get('toasts') || [];
    uiStore.set({ toasts: current.filter(t => t.id !== id) });
  }, duration);

  return id;
}

/* ---- Notifications ---- */

/**
 * Seeded notifications with their read state applied, newest first, minus
 * anything dismissed.
 *
 * @returns {Array<object>}
 */
export function getNotifications() {
  const read = new Set(learningStore.get('readNotifications') || []);
  const gone = new Set(learningStore.get('dismissedNotifications') || []);

  return NOTIFICATIONS
    .filter((n) => !gone.has(n.id))
    .map((n) => ({ ...n, read: read.has(n.id) }))
    .sort((a, b) => a.age - b.age);
}

/** @returns {number} how many unread notifications remain */
export function getUnreadCount() {
  return getNotifications().filter((n) => !n.read).length;
}

/** Mark one notification read. No-op if it already was. */
export function markNotificationRead(id) {
  const read = learningStore.get('readNotifications') || [];
  if (read.includes(id)) return;
  learningStore.set({ readNotifications: [...read, id] });
}

/** Mark every visible notification read. */
export function markAllNotificationsRead() {
  learningStore.set({ readNotifications: getNotifications().map((n) => n.id) });
}

/** Remove a notification from the list for good. */
export function dismissNotification(id) {
  const gone = learningStore.get('dismissedNotifications') || [];
  if (gone.includes(id)) return;
  learningStore.set({ dismissedNotifications: [...gone, id] });
}
