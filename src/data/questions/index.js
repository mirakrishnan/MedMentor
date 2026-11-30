/* ============================================
   Question bank

   One flat, tagged pool. Quizzes are selections
   from it (see data/quizzes.js) rather than
   separate copies, so a question can appear in a
   topic quiz, a subject exam and a mixed review
   without being written three times.
   ============================================ */

import { anatomyQuestions } from './anatomy.js';
import { biochemistryQuestions } from './biochemistry.js';
import { microbiologyQuestions } from './microbiology.js';
import { pathologyQuestions } from './pathology.js';
import { pharmacologyQuestions } from './pharmacology.js';
import { physiologyQuestions } from './physiology.js';

const withSubject = (subjectId, list) => list.map((q) => ({ ...q, subjectId }));

/** Every question, tagged with its subject. */
export const questionBank = [
  ...withSubject('anatomy', anatomyQuestions),
  ...withSubject('physiology', physiologyQuestions),
  ...withSubject('pharmacology', pharmacologyQuestions),
  ...withSubject('pathology', pathologyQuestions),
  ...withSubject('biochemistry', biochemistryQuestions),
  ...withSubject('microbiology', microbiologyQuestions),
];

export const DIFFICULTIES = ['foundation', 'intermediate', 'advanced'];

/** @returns {object|undefined} */
export function questionById(id) {
  return questionBank.find((q) => q.id === id);
}

/**
 * @param {{subjectId?:string, topic?:string, difficulty?:string, exclude?:Set<string>}} filter
 * @returns {Array<object>}
 */
export function selectQuestions({ subjectId, topic, difficulty, exclude } = {}) {
  return questionBank.filter(
    (q) =>
      (!subjectId || q.subjectId === subjectId) &&
      (!topic || q.topic === topic) &&
      (!difficulty || q.difficulty === difficulty) &&
      (!exclude || !exclude.has(q.id))
  );
}

/**
 * Deterministic shuffle. A seed keeps a given quiz stable within a session
 * while still varying between quizzes — a fresh random order on every render
 * would reshuffle mid-quiz.
 *
 * @param {Array} list
 * @param {number} seed
 * @returns {Array}
 */
export function shuffle(list, seed = Date.now()) {
  const out = [...list];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;

  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Distinct topics present for a subject, in bank order. */
export function topicsFor(subjectId) {
  const seen = new Set();
  return questionBank
    .filter((q) => q.subjectId === subjectId)
    .map((q) => q.topic)
    .filter((t) => (seen.has(t) ? false : seen.add(t)));
}

/** @returns {{total:number, bySubject:object, byDifficulty:object}} */
export function bankStats() {
  const bySubject = {};
  const byDifficulty = {};
  questionBank.forEach((q) => {
    bySubject[q.subjectId] = (bySubject[q.subjectId] || 0) + 1;
    byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
  });
  return { total: questionBank.length, bySubject, byDifficulty };
}
