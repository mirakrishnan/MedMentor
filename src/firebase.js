/* ============================================
   MedMentor AI — Firebase bootstrap

   The values below are the project's *public* web
   configuration. Unlike a server key, a Firebase
   web apiKey is an identifier rather than a secret:
   it ships in every client bundle by design, and
   access is controlled by Firestore Security Rules
   plus the Authorized Domains list in the console.

   They can still be overridden per-environment with
   VITE_FIREBASE_* variables if you ever point a
   staging build at a different project.
   ============================================ */

import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
} from 'firebase/auth';
// Firestore *Lite*: this app only does one-shot reads and writes, never
// realtime listeners, and the lite build is a fraction of the size.
// Swap to 'firebase/firestore' if onSnapshot is ever needed.
import { getFirestore } from 'firebase/firestore/lite';

const env = import.meta.env || {};

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyAhzm1qOI7I8AuUU3Z9mskpI7wphBhGV7Q',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'medmentor-c9db1.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'medmentor-c9db1',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'medmentor-c9db1.firebasestorage.app',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '230266337950',
  appId: env.VITE_FIREBASE_APP_ID || '1:230266337950:web:ec2c52312f9ea9db60598f',
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || 'G-1VHT7EG9VT',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

/* ---- App Check ----
   The AI tutor is called straight from the browser, so the only thing
   standing between this project's Gemini quota and a script someone points
   at it is App Check: reCAPTCHA attests that the caller is really this app
   on a real browser, and Firebase rejects requests without a valid token.

   Loaded lazily and only when a site key is configured, so local builds and
   forks keep working without one. Enforcement is switched on per-service in
   the Firebase console — see AI_TUTOR_SETUP.md. */
/* Like the config above, a reCAPTCHA site key is a public identifier, not a
   secret — it is visible in the markup of every site that uses reCAPTCHA. It
   is locked to this project and to the domains listed on the key
   (medicalmentor.netlify.app and localhost), so it is worthless anywhere
   else. Kept inline so a deploy cannot silently lose App Check by missing an
   environment variable; VITE_RECAPTCHA_SITE_KEY still overrides it. */
const APP_CHECK_KEY =
  env.VITE_RECAPTCHA_SITE_KEY || '6Le-CaEtAAAAAC3fNRj8dcE5nQaXZQdVw2Wc1hKt';

export const appCheckReady = (async () => {
  if (!APP_CHECK_KEY) return null;

  try {
    const { initializeAppCheck, ReCaptchaEnterpriseProvider, ReCaptchaV3Provider } =
      await import('firebase/app-check');

    // The console offers two reCAPTCHA flavours when you register a web app,
    // and they need different provider classes. Enterprise is the default
    // because it is what the console pushes you toward; set
    // VITE_APPCHECK_PROVIDER=v3 if you registered the classic one instead.
    const Provider =
      env.VITE_APPCHECK_PROVIDER === 'v3' ? ReCaptchaV3Provider : ReCaptchaEnterpriseProvider;

    // Lets a developer run the app locally against an enforced project by
    // pasting a debug token from the console into VITE_APPCHECK_DEBUG_TOKEN.
    if (import.meta.env?.DEV && env.VITE_APPCHECK_DEBUG_TOKEN) {
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = env.VITE_APPCHECK_DEBUG_TOKEN;
    }

    return initializeAppCheck(app, {
      provider: new Provider(APP_CHECK_KEY),
      isTokenAutoRefreshEnabled: true,
    });
  } catch (err) {
    // A failure here must not take the app down; App Check only gates the
    // tutor, and the console will show why the token was rejected.
    console.warn('[firebase] App Check unavailable:', err?.message || err);
    return null;
  }
})();

/**
 * Keep the session across browser restarts. This is the SDK default, but
 * setting it explicitly documents the intent and surfaces failures (private
 * browsing modes can reject persistent storage).
 */
export const authReady = setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.warn('[firebase] falling back to in-memory session:', err.code || err.message);
});

/**
 * Analytics is loaded lazily and only where the browser supports it.
 * `getAnalytics` throws outright in environments without cookies or
 * IndexedDB, which would otherwise take the whole app down on boot.
 *
 * @returns {Promise<import('firebase/analytics').Analytics | null>}
 */
export async function initAnalytics() {
  // Measurement calls are noise in development.
  if (env.DEV) return null;

  try {
    const { getAnalytics, isSupported } = await import('firebase/analytics');
    if (!(await isSupported())) return null;
    return getAnalytics(app);
  } catch (err) {
    console.warn('[firebase] analytics unavailable:', err.message);
    return null;
  }
}
