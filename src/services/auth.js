/* ============================================
   Authentication service

   Wraps Firebase Auth so pages never import the
   SDK directly, and so every failure surfaces as
   a message worth showing a user.
   ============================================ */

import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';

import { auth } from '../firebase.js';
import { userStore } from '../store.js';
import { ensureUserProfile, loadUserProfile } from './userProfile.js';

/**
 * Firebase error codes are not presentable. Map the ones a user can
 * actually cause; anything else falls back to a generic message.
 */
const ERROR_MESSAGES = {
  'auth/invalid-email': 'That does not look like a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/user-not-found': 'No account found with that email.',
  'auth/wrong-password': 'Incorrect email or password.',
  // Modern Firebase collapses wrong-password/user-not-found into this one
  // to avoid leaking which emails are registered.
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/email-already-in-use': 'An account already exists with that email.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/missing-password': 'Please enter a password.',
  'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
  'auth/popup-closed-by-user': 'Sign-in window closed before completing.',
  'auth/popup-blocked': 'Your browser blocked the sign-in popup. Allow popups and retry.',
  'auth/cancelled-popup-request': 'Sign-in already in progress.',
  'auth/account-exists-with-different-credential':
    'An account with this email already exists using a different sign-in method.',
  'auth/operation-not-allowed':
    'This sign-in method is not enabled for the project. Enable it under Authentication → Sign-in method in the Firebase console.',
  'auth/unauthorized-domain':
    'This domain is not authorised for sign-in. Add it under Authentication → Settings → Authorized domains.',
};

/**
 * Turn any thrown value into a message safe to render.
 * @param {unknown} error
 * @returns {string}
 */
export function describeAuthError(error) {
  const code = error?.code;
  if (code && ERROR_MESSAGES[code]) return ERROR_MESSAGES[code];
  if (code) {
    console.warn('[auth] unmapped error code:', code, error);
    return 'Something went wrong signing you in. Please try again.';
  }
  return error?.message || 'Something went wrong. Please try again.';
}

/**
 * Shape passed around the app, so nothing downstream depends on the
 * Firebase User object.
 *
 * @param {import('firebase/auth').User | null} user
 * @returns {{uid:string,name:string,email:string,avatar:string|null,emailVerified:boolean}|null}
 */
export function toAppUser(user) {
  if (!user) return null;
  return {
    uid: user.uid,
    name: user.displayName || user.email?.split('@')[0] || 'Student',
    email: user.email || '',
    avatar: user.photoURL || null,
    emailVerified: user.emailVerified,
  };
}

/**
 * Create an account, set the display name, and seed a Firestore profile.
 *
 * @param {{name:string, email:string, password:string}} details
 * @returns {Promise<object>} the app-shaped user
 */
export async function signUp({ name, email, password }) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);

  if (name) {
    await updateProfile(user, { displayName: name });
    // onAuthStateChanged already fired — before the display name existed —
    // and updateProfile does not re-trigger it. Without this the app shows
    // the email prefix instead of the name until the next page load.
    userStore.set({ isAuthenticated: true, user: toAppUser(user) });
  }

  // Firestore may be unprovisioned; never let that block account creation.
  await ensureUserProfile(user, { name }).catch((err) =>
    console.warn('[auth] profile seed failed:', err.message)
  );

  return toAppUser(user);
}

/**
 * @param {{email:string, password:string}} credentials
 * @returns {Promise<object>}
 */
export async function signIn({ email, password }) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  await ensureUserProfile(user).catch((err) =>
    console.warn('[auth] profile sync failed:', err.message)
  );
  return toAppUser(user);
}

/**
 * Google OAuth via popup.
 * @returns {Promise<object>}
 */
export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const { user } = await signInWithPopup(auth, provider);
  await ensureUserProfile(user).catch((err) =>
    console.warn('[auth] profile sync failed:', err.message)
  );
  return toAppUser(user);
}

/** @returns {Promise<void>} */
export function signOutUser() {
  return signOut(auth);
}

/**
 * @param {string} email
 * @returns {Promise<void>}
 */
export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

/**
 * Subscribe to auth changes. Fires immediately with the restored session
 * (or null) once Firebase has finished reading persisted state.
 *
 * @param {(user: object | null, raw: import('firebase/auth').User | null) => void} callback
 * @returns {() => void} unsubscribe
 */
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, (user) => callback(toAppUser(user), user));
}

/**
 * Resolve once the initial auth state is known.
 *
 * Session restoration is asynchronous: on a page load `auth.currentUser` is
 * null until Firebase reads persisted storage. Route guards must await this,
 * otherwise a signed-in user gets bounced to the sign-in page on every reload.
 *
 * @returns {Promise<object|null>} the app-shaped user, or null
 */
export function waitForAuthInit() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        unsubscribe();
        resolve(toAppUser(user));
      },
      (err) => {
        unsubscribe();
        console.warn('[auth] init failed:', err.message);
        resolve(null);
      }
    );
  });
}

/** Current user without waiting. Null before init completes. */
export function currentUser() {
  return toAppUser(auth.currentUser);
}

export { loadUserProfile };
