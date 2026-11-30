/* ============================================
   MedMentor AI — Storage Utilities
   LocalStorage wrapper with versioning
   ============================================ */

/* v3 drops the seeded fake progress (2450 XP, 15-day streak) that shipped as
   the local default, and adds the session and per-question fields. Signed-in
   users re-hydrate from Firestore, which is the durable copy; only stale
   local state is discarded. */
const STORAGE_VERSION = 3;
const VERSION_KEY = 'medmentor_version';

/**
 * Keys whose *shape* is owned by the app rather than the user. When the
 * schema version moves, these are dropped so freshly added fields cannot
 * merge with older saved state and produce impossible combinations
 * (e.g. "0 lessons completed" alongside "+3 this week").
 *
 * `medmentor_user` is deliberately absent: it mirrors the Firebase
 * session and must survive upgrades.
 */
const VERSIONED_KEYS = ['medmentor_learning'];

/**
 * Initialize storage, migrating any state written by an older version.
 */
export function initStorage() {
  const version = getItem(VERSION_KEY);
  if (version === STORAGE_VERSION) return;

  if (version !== null) {
    VERSIONED_KEYS.forEach(removeItem);
    console.info(`[storage] migrated v${version} → v${STORAGE_VERSION}; learning state reset to defaults`);
  }

  setItem(VERSION_KEY, STORAGE_VERSION);
}

/**
 * Get item from localStorage with JSON parsing
 */
export function getItem(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

/**
 * Set item in localStorage with JSON serialization
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('Storage write failed:', e);
    return false;
  }
}

/**
 * Remove item from localStorage
 */
export function removeItem(key) {
  localStorage.removeItem(key);
}

/**
 * Clear all MedMentor data
 */
export function clearAllData() {
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith('medmentor_')) {
      localStorage.removeItem(key);
    }
  });
}

/**
 * Get storage usage info
 */
export function getStorageInfo() {
  let totalSize = 0;
  const keys = Object.keys(localStorage);
  const medmentorKeys = keys.filter(k => k.startsWith('medmentor_'));

  medmentorKeys.forEach(key => {
    totalSize += localStorage.getItem(key).length * 2; // UTF-16 characters
  });

  return {
    keys: medmentorKeys.length,
    sizeBytes: totalSize,
    sizeFormatted: totalSize < 1024 
      ? `${totalSize} B` 
      : `${(totalSize / 1024).toFixed(1)} KB`
  };
}
