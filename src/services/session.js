/* ============================================
   Study sessions

   Progress totals say what a student has done.
   They do not say when, or across how many
   sittings — so a returning user could not be
   told "welcome back" with anything behind it,
   and streak logic had only a single date to
   work from.

   A session opens on load and closes when the
   tab is hidden for longer than IDLE_GAP_MS.
   Only a bounded window of recent sessions is
   kept; the aggregate counters carry the rest,
   so the Firestore document cannot grow without
   limit.
   ============================================ */

import { learningStore } from '../store.js';
import { localDateKey } from '../utils/dates.js';

/** Hidden longer than this and the next activity counts as a new session. */
const IDLE_GAP_MS = 30 * 60 * 1000;

/** How many session records to retain. Enough for a fortnight of daily use. */
const MAX_RECENT = 20;

let sessionStart = null;
let lastBeat = null;
let heartbeat = null;
let lastInput = 0;

/* A visible tab is not a studying student — a lesson left open over lunch
   would otherwise log an hour. A minute counts only if there was some input
   within this window before the heartbeat. */
const ACTIVE_WINDOW_MS = 2 * 60 * 1000;
const INPUT_EVENTS = ['pointerdown', 'keydown', 'scroll', 'wheel'];

/**
 * Whether the minute ending at `at` counts as study time.
 *
 * @param {number} lastInputMs  Epoch ms of the most recent user input.
 * @param {number} [at]
 * @returns {boolean}
 */
export function isActiveMinute(lastInputMs, at = Date.now()) {
  return lastInputMs > 0 && at - lastInputMs >= 0 && at - lastInputMs < ACTIVE_WINDOW_MS;
}

const now = () => Date.now();
const todayKey = () => localDateKey();

/** Minutes elapsed in the open session, rounded down. */
function openMinutes() {
  if (!sessionStart) return 0;
  return Math.floor((now() - sessionStart) / 60000);
}

/**
 * Write the open session into the store. Called on close and periodically
 * while active, so a browser that is killed outright still loses at most
 * one heartbeat interval rather than the whole session.
 */
function persist({ closing = false } = {}) {
  if (!sessionStart) return;

  const minutes = openMinutes();
  const recent = [...(learningStore.get('recentSessions') || [])];
  const startedAt = new Date(sessionStart).toISOString();

  const existing = recent.findIndex((s) => s.startedAt === startedAt);
  const record = {
    startedAt,
    endedAt: new Date(now()).toISOString(),
    minutes,
    date: todayKey(),
  };

  if (existing >= 0) recent[existing] = record;
  else recent.push(record);

  learningStore.set({
    recentSessions: recent.slice(-MAX_RECENT),
    lastSeenAt: record.endedAt,
  });

  if (closing) sessionStart = null;
}

/**
 * Begin a session, or resume the current one if the gap was short.
 * Idempotent — calling it while a session is open only refreshes the beat.
 */
/**
 * Whether activity at `at` belongs to the sitting that was last seen at
 * `lastSeenMs`, rather than starting a new one.
 *
 * Pure and exported so the boundary can be tested without a browser: the
 * off-by-one here is the difference between counting one study session and
 * counting one per page refresh.
 *
 * @param {number|null} lastSeenMs  Epoch ms of the last recorded activity.
 * @param {number} [at]             Epoch ms of the new activity.
 * @returns {boolean}
 */
export function isSameSession(lastSeenMs, at = Date.now()) {
  if (!lastSeenMs) return false;
  const gap = at - lastSeenMs;
  return gap >= 0 && gap < IDLE_GAP_MS;
}

/**
 * Begin a session, or resume the one already under way.
 *
 * Idempotent: calling it while a session is open only refreshes the beat.
 */
export function startSession() {
  const state = learningStore.get();

  // The decision rests on the stored timestamp alone. Mixing in the in-memory
  // beat made the outcome depend on whether this module had been touched
  // earlier in the page's life, which is not something the user did — and it
  // made a refresh count as a new sitting. lastBeat now only paces the
  // heartbeat.
  const storedMs = state.lastSeenAt ? Date.parse(state.lastSeenAt) : null;
  const resuming = isSameSession(storedMs);

  if (sessionStart && resuming) {
    lastBeat = now();
    return;
  }

  sessionStart = now();
  lastBeat = sessionStart;

  const patch = {
    firstSeenAt: state.firstSeenAt || new Date(sessionStart).toISOString(),
    lastSeenAt: new Date(sessionStart).toISOString(),
  };
  // Only a genuine new sitting increments the counter.
  if (!resuming) patch.sessionCount = (state.sessionCount || 0) + 1;

  learningStore.set(patch);
}

/** Close the open session and write its final duration. */
export function endSession() {
  if (!sessionStart) return;
  persist({ closing: true });
}

/**
 * Wire session tracking to the page lifecycle. Returns a teardown function.
 *
 * @returns {() => void}
 */
export function installSessionTracking() {
  startSession();

  // Study time had no source at all: nothing called recordStudyTime, so the
  // daily goal never moved. Each visible, recently-touched minute now counts.
  lastInput = now();
  const onInput = () => {
    lastInput = now();
  };
  INPUT_EVENTS.forEach((type) =>
    window.addEventListener(type, onInput, { passive: true, capture: true })
  );

  // A periodic write means an abruptly closed tab loses a minute at most.
  heartbeat = setInterval(() => {
    if (document.visibilityState === 'visible') {
      lastBeat = now();
      persist();
      if (isActiveMinute(lastInput)) {
        // Loaded on first use, not at boot. A static import here pulled
        // progress → achievements → the whole question bank (~64 kB) into
        // every page load, just to bank a minute that cannot happen until a
        // minute after boot anyway.
        import('../utils/progress.js').then((m) => m.recordStudyTime(1));
      }
    }
  }, 60 * 1000);

  const onVisibility = () => {
    if (document.visibilityState === 'hidden') {
      persist();
      lastBeat = now();
    } else {
      // Back after a long absence starts a fresh session.
      startSession();
    }
  };

  const onExit = () => endSession();

  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onExit);

  return () => {
    clearInterval(heartbeat);
    INPUT_EVENTS.forEach((type) =>
      window.removeEventListener(type, onInput, { capture: true })
    );
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', onExit);
    endSession();
  };
}

/**
 * Session history summarised for the UI.
 *
 * @returns {{count:number, firstSeenAt:string|null, lastSeenAt:string|null,
 *            daysActive:number, minutesThisSession:number, recent:Array}}
 */
export function sessionSummary() {
  const recent = learningStore.get('recentSessions') || [];
  return {
    count: learningStore.get('sessionCount') || 0,
    firstSeenAt: learningStore.get('firstSeenAt'),
    lastSeenAt: learningStore.get('lastSeenAt'),
    daysActive: new Set(recent.map((s) => s.date)).size,
    minutesThisSession: openMinutes(),
    recent,
  };
}
