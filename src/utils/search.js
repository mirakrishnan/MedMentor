/* ============================================
   Cross-content search

   Searches lessons, flashcard decks, anatomy
   structures, quizzes and subjects in one pass
   and ranks by where the match landed.
   ============================================ */

import { lessons, lessonText } from '../data/lessons.js';
import { subjects } from '../data/subjects.js';
import { quizzes } from '../data/quizzes.js';
import { flashcardDecks } from '../data/flashcards.js';
import { anatomyStructures, anatomySystems } from '../data/anatomy.js';

const subjectName = (id) => subjects.find((s) => s.id === id)?.name || '';

/** Build the searchable index once, lazily. */
let index = null;
function getIndex() {
  if (index) return index;

  index = [
    ...lessons.map((l) => ({
      id: l.id,
      type: 'Lesson',
      icon: 'book-open',
      title: l.title,
      subtitle: `${subjectName(l.subjectId)} · ${l.estimatedMinutes} min`,
      href: `#/lesson/${l.id}`,
      // Section text makes lesson bodies searchable, not just titles.
      // Every readable part of the lesson — tables, steps and cases have no
      // single `content` string, so reading only that would miss them.
      body: lessonText(l),
    })),

    ...flashcardDecks.map((d) => ({
      id: d.id,
      type: 'Flashcards',
      icon: 'layers',
      title: d.title,
      subtitle: `${subjectName(d.subjectId)} · ${d.cards.length} cards`,
      href: '#/flashcards',
      body: [d.description, ...d.cards.map((c) => `${c.front} ${c.back}`)].join(' '),
    })),

    ...anatomyStructures.map((a) => ({
      id: a.id,
      type: 'Anatomy',
      icon: 'heart',
      title: a.name,
      subtitle: `${anatomySystems.find((s) => s.id === a.system)?.name || a.system} system`,
      href: '#/anatomy',
      body: [a.description, a.function, a.clinicalSignificance, (a.diseases || []).join(' ')].join(' '),
    })),

    ...quizzes.map((q) => ({
      id: q.id,
      type: 'Quiz',
      icon: 'zap',
      title: q.title,
      subtitle: `${subjectName(q.subjectId)} · ${q.questions.length} questions`,
      href: `#/quiz/${q.id}`,
      body: q.questions.map((x) => x.text).join(' '),
    })),

    ...subjects.map((s) => ({
      id: s.id,
      type: 'Subject',
      icon: s.icon || 'book-open',
      title: s.name,
      subtitle: s.description || 'Subject',
      href: '#/learning',
      body: s.description || '',
    })),
  ];

  return index;
}

/**
 * Search everything.
 *
 * @param {string} query
 * @param {number} [limit=12]
 * @returns {Array<{id,type,icon,title,subtitle,href}>}
 */
export function searchAll(query, limit = 12) {
  const q = String(query || '').trim().toLowerCase();
  if (q.length < 2) return [];

  const scored = [];
  for (const entry of getIndex()) {
    const title = entry.title.toLowerCase();
    let score = 0;

    // Title matches outrank body matches, exact prefixes outrank both.
    if (title === q) score = 100;
    else if (title.startsWith(q)) score = 80;
    else if (title.includes(q)) score = 60;
    else if (entry.subtitle.toLowerCase().includes(q)) score = 30;
    else if (entry.body.toLowerCase().includes(q)) score = 15;

    if (score > 0) scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map(({ entry }) => ({
      id: entry.id,
      type: entry.type,
      icon: entry.icon,
      title: entry.title,
      subtitle: entry.subtitle,
      href: entry.href,
    }));
}

/** Distinct content types, for the result grouping label. */
export const SEARCH_TYPES = ['Lesson', 'Flashcards', 'Anatomy', 'Quiz', 'Subject'];
