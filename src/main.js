/* ============================================
   MedMentor AI — Application Bootstrap
   Main entry point: initializes router, theme,
   state, and service worker
   ============================================ */

import { router } from './router.js';
import { userStore, uiStore, initTheme, hydrateLearningState } from './store.js';
import { installSessionTracking } from './services/session.js';
import { initStorage } from './utils/storage.js';
import { initAnalytics } from './firebase.js';
import { onAuthChange, waitForAuthInit } from './services/auth.js';
import {
  installProgressFlushOnExit,
  loadUserProfile,
} from './services/userProfile.js';

/**
 * Auth guard — redirects unauthenticated visitors to sign-in.
 *
 * Reads the store rather than `auth.currentUser` because the store is
 * already hydrated from the resolved session by the time routing starts
 * (see `init` below), which keeps the guard synchronous.
 */
function requireAuth() {
  if (!userStore.get('isAuthenticated')) {
    router.navigate('#/signin');
    return false;
  }
  return true;
}

/**
 * Mirror a resolved Firebase session into the local store, and pull the
 * user's saved progress down from Firestore so the app hydrates with
 * their real data rather than the defaults.
 *
 * @param {object|null} user  App-shaped user from services/auth.js
 */
async function syncSession(user) {
  userStore.set({
    isAuthenticated: Boolean(user),
    user: user || null,
  });

  if (!user) return;

  const profile = await loadUserProfile(user.uid);
  if (profile?.progress) {
    // Firestore is the source of truth once signed in. Hydrate without
    // re-triggering the sync listener, which would write it straight back.
    hydrateLearningState(profile.progress);
  }
  if (profile) {
    userStore.set({
      user: { ...user, ...pickProfileFields(profile) },
      onboardingComplete: Boolean(profile.onboardingComplete),
    });
  }
}

/** Profile fields the UI displays, kept separate from auth identity. */
function pickProfileFields(profile) {
  const { role, school, bio, createdAt, plan, planSince } = profile;
  return {
    role: role || 'Medical Student',
    school: school || '',
    bio: bio || '',
    joinDate: createdAt?.toDate?.().toISOString().slice(0, 10) || null,
    // Entitlement. Written server-side only; the client reads it to decide
    // what to unlock, and Firestore rules stop it being written from here.
    plan: plan === 'pro' ? 'pro' : 'free',
    planSince: planSince?.toDate?.().toISOString().slice(0, 10) || null,
  };
}

// ---- Initialize ----
async function init() {
  // Initialize storage
  initStorage();

  // Initialize theme
  initTheme();

  // Get app container
  const app = document.getElementById('app');
  if (!app) {
    console.error('App container not found');
    return;
  }

  // Resolve the persisted Firebase session BEFORE the router runs.
  // Session restore is async: without this await, `auth.currentUser` is
  // still null on first paint and every guarded route would bounce a
  // signed-in user to the sign-in page on reload.
  const restored = await waitForAuthInit();
  await syncSession(restored);

  // Keep the store in step with later sign-in / sign-out / token refresh.
  onAuthChange((user) => {
    const wasAuthed = userStore.get('isAuthenticated');
    syncSession(user);

    // Signing out from anywhere should not strand the user on a guarded page.
    if (wasAuthed && !user) router.navigate('#/signin');
  });

  // ---- Register Routes ----
  
  // Public routes (no guard)
  router.addRoute('/', () => import('./pages/Landing.js'));
  router.addRoute('/signin', () => import('./pages/SignIn.js'));
  router.addRoute('/signup', () => import('./pages/SignUp.js'));
  router.addRoute('/onboarding', () => import('./pages/Onboarding.js'));

  // Authenticated routes (with auth guard)
  router.addRoute('/dashboard', () => import('./pages/Dashboard.js'), requireAuth);
  router.addRoute('/learning', () => import('./pages/LearningHub.js'), requireAuth);
  router.addRoute('/lesson/:id', () => import('./pages/Lesson.js'), requireAuth);
  router.addRoute('/quizzes', () => import('./pages/Quizzes.js'), requireAuth);
  router.addRoute('/quiz/:id', () => import('./pages/Quiz.js'), requireAuth);
  router.addRoute('/flashcards', () => import('./pages/Flashcards.js'), requireAuth);
  router.addRoute('/ai-tutor', () => import('./pages/AITutor.js'), requireAuth);
  router.addRoute('/anatomy', () => import('./pages/AnatomyExplorer.js'), requireAuth);
  router.addRoute('/progress', () => import('./pages/Progress.js'), requireAuth);
  router.addRoute('/achievements', () => import('./pages/Achievements.js'), requireAuth);
  router.addRoute('/planner', () => import('./pages/StudyPlanner.js'), requireAuth);
  router.addRoute('/leaderboard', () => import('./pages/Leaderboard.js'), requireAuth);
  router.addRoute('/search', () => import('./pages/Search.js'), requireAuth);
  router.addRoute('/profile', () => import('./pages/Profile.js'), requireAuth);
  router.addRoute('/settings', () => import('./pages/Settings.js'), requireAuth);
  router.addRoute('/subscription', () => import('./pages/Subscription.js'), requireAuth);
  router.addRoute('/notifications', () => import('./pages/Notifications.js'), requireAuth);
  router.addRoute('/help', () => import('./pages/HelpCenter.js'), requireAuth);
  router.addRoute('/feedback', () => import('./pages/Feedback.js'), requireAuth);

  // Initialize router
  router.init(app);

  // ---- Global Keyboard Shortcuts ----
  document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K → Search
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      router.navigate('#/search');
    }
  });

  // ---- Listen for system theme changes ----
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    const theme = uiStore.get('theme');
    if (theme === 'system') {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });

  // ---- Page visibility for streak tracking ----
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      // Could refresh streak status here
    }
  });

  // ---- Persist in-flight progress when the tab goes away ----
  installProgressFlushOnExit();

  // ---- Study sessions ----
  // Installed after auth has resolved and any stored progress has hydrated,
  // so the first session record merges into the student's real state rather
  // than the cold-start defaults.
  installSessionTracking();

  // ---- Analytics (production, supported browsers only) ----
  initAnalytics();

  // ---- Service worker (production only) ----
  registerServiceWorker();

  console.log('%c+ MedMentor AI', 'color: #0891B2; font-size: 24px; font-weight: bold;');
  console.log('%cMaster Medicine. One Concept at a Time.', 'color: #64748B; font-size: 14px;');
}

/**
 * Register the offline service worker.
 * Skipped in dev so it never serves stale modules over Vite's HMR.
 */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;

  window.addEventListener('load', () => {
    const swPath = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker.register(swPath).catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

/**
 * Placeholder shown while the persisted Firebase session resolves.
 * Without it the first paint is an empty page for as long as the SDK
 * takes to read its storage.
 */
function showBootSplash() {
  const app = document.getElementById('app');
  if (!app || app.childElementCount) return;
  app.innerHTML = `
    <div class="boot-splash" role="status" aria-live="polite">
      <span class="boot-splash__mark" aria-hidden="true"></span>
      <p class="boot-splash__text">Loading MedMentor…</p>
    </div>
  `;
}

function boot() {
  showBootSplash();
  init().catch((err) => {
    console.error('Boot failed:', err);
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div class="error-state">
          <h2>MedMentor could not start</h2>
          <p>${err?.message || 'An unexpected error occurred.'}</p>
          <a href="#/" class="btn btn--primary btn--md">Reload</a>
        </div>
      `;
    }
  });
}

// ---- Boot ----
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
