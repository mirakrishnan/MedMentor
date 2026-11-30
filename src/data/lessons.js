/* ============================================
   Lessons

   Authored per subject under data/lessons/. This
   module assembles them and derives what should
   never be typed by hand.

   Lesson ids are permanent: a student's
   lessonsCompleted is keyed by them, so renaming
   one silently un-completes it.

   There is deliberately no `progress` or
   `completed` on a lesson. Those used to be
   authored here — The Heart shipped at 65% done —
   so every account was told to "continue" a lesson
   it had never opened. Completion lives in the
   learning store.
   ============================================ */

import { anatomyLessons } from './lessons/anatomy.js';
import { biochemistryLessons } from './lessons/biochemistry.js';
import { microbiologyLessons } from './lessons/microbiology.js';
import { pathologyLessons } from './lessons/pathology.js';
import { pharmacologyLessons } from './lessons/pharmacology.js';
import { physiologyLessons } from './lessons/physiology.js';

/** Words per minute for dense technical reading, slower than prose. */
const READING_WPM = 160;
/** Allowance for working through the check-your-understanding questions. */
const PRACTICE_MINUTES = 2;

const strip = (t) => String(t || '').replace(/\*\*/g, '');

/**
 * Every piece of readable text in a lesson, flattened. Used for search and
 * for reading time, so neither drifts from what is actually on the page.
 *
 * @param {object} lesson
 * @returns {string}
 */
export function lessonText(lesson) {
  const parts = [lesson.title, lesson.description, ...(lesson.objectives || [])];
  for (const s of lesson.sections || []) {
    parts.push(s.title, s.content, s.intro, s.caption, s.vignette, s.question, s.answer);
    (s.items || []).forEach((i) => parts.push(i.label, i.detail));
    if (s.headers) parts.push(...s.headers);
    (s.rows || []).forEach((r) => parts.push(...r));
  }
  parts.push(...(lesson.summary || []));
  return parts.filter(Boolean).map(strip).join(' ');
}

/** @returns {number} */
export function lessonWordCount(lesson) {
  return lessonText(lesson).split(/\s+/).filter(Boolean).length;
}

/* estimatedMinutes was invented per lesson — a 126-word lesson claimed 20
   minutes. It is now computed from the content itself. */
function withReadingTime(lesson) {
  const minutes = Math.ceil(lessonWordCount(lesson) / READING_WPM) + PRACTICE_MINUTES;
  return { ...lesson, estimatedMinutes: minutes };
}

export const lessons = [
  ...anatomyLessons,
  ...physiologyLessons,
  ...pharmacologyLessons,
  ...pathologyLessons,
  ...biochemistryLessons,
  ...microbiologyLessons,
].map(withReadingTime);

const byId = new Map(lessons.map((l) => [l.id, l]));

/** @returns {object|undefined} */
export function lessonById(id) {
  return byId.get(id);
}
