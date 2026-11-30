/* ============================================
   AI Tutor client

   Talks to Gemini through Firebase AI Logic, using
   the Firebase project that already handles sign-in.
   No API key ships in the bundle.

   Falls back to the offline topic bank when the
   model is unreachable — not yet enabled on the
   project, offline, or out of quota — and says so
   rather than pretending to be the model.
   ============================================ */

import { getTutorResponse } from '../data/tutorResponses.js';
import { askGemini, describeGeminiError } from './geminiTutor.js';
import { auth } from '../firebase.js';
import { learningStore } from '../store.js';

/** Remembered after a configuration failure so we stop retrying pointlessly. */
let liveTutorAvailable = null;
let lastUnavailableReason = '';

/** True when the last answer came from the offline bank. */
export function isUsingFallback() {
  return liveTutorAvailable === false;
}

export function fallbackReason() {
  return lastUnavailableReason;
}

/**
 * Client-side pacing. Not a security control — the real limits are the
 * Google Cloud quotas on the project — but it stops a stuck loop or an
 * impatient user burning through the free tier.
 */
const RECENT = [];
const BURST_MAX = 8;
const BURST_MS = 60 * 1000;

function withinRateLimit() {
  const now = Date.now();
  while (RECENT.length && now - RECENT[0] > BURST_MS) RECENT.shift();
  if (RECENT.length >= BURST_MAX) return false;
  RECENT.push(now);
  return true;
}

/**
 * Ask the tutor a question.
 *
 * @param {object} options
 * @param {Array<{role:'user'|'assistant', content:string}>} options.messages
 * @param {(chunk: string, full: string) => void} [options.onDelta]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<{text:string, source:'model'|'offline'}>}
 */
export async function askTutor({ messages, onDelta, signal }) {
  const question = [...messages].reverse().find((m) => m.role === 'user')?.content || '';

  // Counted for every question asked, including ones answered from the
  // offline bank — the student asked either way.
  learningStore.set({ tutorQuestions: (learningStore.get('tutorQuestions') || 0) + 1 });

  if (liveTutorAvailable === false) {
    return offline(question, onDelta);
  }

  // The tutor is behind the auth guard already, but check explicitly: an
  // unauthenticated call to Firebase AI Logic would fail anyway, and this
  // gives a clearer reason.
  if (!auth.currentUser) {
    liveTutorAvailable = false;
    lastUnavailableReason = 'not signed in';
    return offline(question, onDelta);
  }

  if (!withinRateLimit()) {
    throw Object.assign(
      new Error('You are asking faster than the tutor can keep up. Give it a moment.'),
      { status: 429 }
    );
  }

  try {
    const text = await askGemini({ messages, onDelta, signal });
    liveTutorAvailable = true;
    return { text, source: 'model' };
  } catch (err) {
    if (err?.name === 'AbortError') throw err;

    // Keep the raw error in the console. The user gets a readable sentence,
    // but without this the underlying cause is unrecoverable when debugging.
    console.error('[tutor] live tutor failed:', err);

    const reason = describeGeminiError(err);

    // Quota and safety refusals are about this request, not the setup — tell
    // the user rather than permanently downgrading to the offline bank.
    if (/usage limit|can't answer that one|empty answer/i.test(reason)) {
      throw Object.assign(new Error(reason), { status: 429 });
    }

    liveTutorAvailable = false;
    lastUnavailableReason = reason;
    return offline(question, onDelta);
  }
}

/** Offline topic bank, revealed at a readable pace when the tab is visible. */
async function offline(question, onDelta) {
  const text = getTutorResponse(question);

  const animate =
    typeof document !== 'undefined' &&
    !document.hidden &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (onDelta && animate) {
    const CHUNK = 28;
    let full = '';
    for (let i = 0; i < text.length; i += CHUNK) {
      const piece = text.slice(i, i + CHUNK);
      full += piece;
      onDelta(piece, full);
      await new Promise((r) => setTimeout(r, 16));
    }
  } else {
    onDelta?.(text, text);
  }

  return { text, source: 'offline' };
}
