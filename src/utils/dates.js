/* ============================================
   Local calendar dates

   Every "today" in the app — the daily goal, the
   free question allowance, the streak — must turn
   over at the student's midnight. Keys built from
   toISOString() are UTC, so for a student on
   UTC-5 the day ended at 7pm: an evening study
   session straddled two "days" and the allowance
   reset mid-session.
   ============================================ */

const pad = (n) => String(n).padStart(2, '0');

/**
 * YYYY-MM-DD in the device's local timezone.
 *
 * @param {Date} [d]
 * @returns {string}
 */
export function localDateKey(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Parse a YYYY-MM-DD key as local midnight (not UTC midnight). */
export function parseDateKey(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/**
 * Whole calendar days from `a` to `b` (both YYYY-MM-DD). Rounding absorbs the
 * 23- and 25-hour days at daylight-saving changes.
 */
export function daysBetween(a, b) {
  return Math.round((parseDateKey(b) - parseDateKey(a)) / 86400000);
}

/** The seven date keys of the current week, Sunday first. */
export function currentWeekKeys(today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
  return Array.from({ length: 7 }, (_, i) =>
    localDateKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
  );
}
