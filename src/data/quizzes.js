/* ============================================
   Quizzes

   Assembled from the tagged question bank rather
   than holding their own copies of questions.
   The ids below are stable: quizScores in a
   user's saved progress is keyed by them, so
   renaming one silently orphans their history.
   ============================================ */

import { selectQuestions, shuffle, topicsFor } from './questions/index.js';

/** Topic quizzes, in study order. lessonId links a quiz to its lesson. */
const TOPIC_QUIZZES = [
  // Anatomy
  { id: 'quiz-heart-basics', subjectId: 'anatomy', topic: 'cardiovascular', title: 'Heart Anatomy', lessonId: 'anatomy-heart' },
  { id: 'quiz-nervous-system', subjectId: 'anatomy', topic: 'neuroanatomy', title: 'Nervous System Organisation' },
  { id: 'quiz-musculoskeletal', subjectId: 'anatomy', topic: 'musculoskeletal', title: 'Musculoskeletal Anatomy' },
  { id: 'quiz-thorax-abdomen', subjectId: 'anatomy', topic: 'thorax-abdomen', title: 'Thorax & Abdomen' },

  // Physiology
  { id: 'quiz-action-potential', subjectId: 'physiology', topic: 'cell-physiology', title: 'The Action Potential' },
  { id: 'quiz-cardiac-physiology', subjectId: 'physiology', topic: 'cardiovascular', title: 'Cardiac Physiology' },
  { id: 'quiz-respiratory', subjectId: 'physiology', topic: 'respiratory', title: 'Respiratory Physiology' },
  { id: 'quiz-renal-physiology', subjectId: 'physiology', topic: 'renal', title: 'Renal Filtration & Transport' },
  { id: 'quiz-endocrine', subjectId: 'physiology', topic: 'endocrine', title: 'Endocrine Control' },
  { id: 'quiz-gastrointestinal', subjectId: 'physiology', topic: 'gastrointestinal', title: 'Gastrointestinal Physiology' },

  // Pharmacology
  { id: 'quiz-pharmacokinetics', subjectId: 'pharmacology', topic: 'pharmacokinetics', title: 'Pharmacokinetics', lessonId: 'pharmacology-pharmacokinetics' },
  { id: 'quiz-pharmacodynamics', subjectId: 'pharmacology', topic: 'pharmacodynamics', title: 'Pharmacodynamics' },
  { id: 'quiz-autonomic-pharm', subjectId: 'pharmacology', topic: 'autonomic', title: 'Autonomic Pharmacology' },
  { id: 'quiz-therapeutics', subjectId: 'pharmacology', topic: 'therapeutics', title: 'Therapeutics & Antidotes' },

  // Pathology
  { id: 'quiz-inflammation', subjectId: 'pathology', topic: 'inflammation', title: 'Inflammation', lessonId: 'pathology-inflammation' },
  { id: 'quiz-cell-injury', subjectId: 'pathology', topic: 'cell-injury', title: 'Cell Injury & Cell Death' },
  { id: 'quiz-hypersensitivity', subjectId: 'pathology', topic: 'immunopathology', title: 'Hypersensitivity Reactions' },
  { id: 'quiz-neoplasia', subjectId: 'pathology', topic: 'neoplasia', title: 'Neoplasia' },
  { id: 'quiz-haemodynamics', subjectId: 'pathology', topic: 'haemodynamics', title: 'Thrombosis & Embolism' },

  // Biochemistry
  { id: 'quiz-enzymes', subjectId: 'biochemistry', topic: 'enzymes', title: 'Enzyme Kinetics', lessonId: 'biochemistry-enzymes' },
  { id: 'quiz-metabolism', subjectId: 'biochemistry', topic: 'metabolism', title: 'Metabolism & Bioenergetics' },
  { id: 'quiz-molecular-biology', subjectId: 'biochemistry', topic: 'molecular-biology', title: 'Central Dogma' },
  { id: 'quiz-signal-transduction', subjectId: 'biochemistry', topic: 'signal-transduction', title: 'Signal Transduction' },

  // Microbiology
  { id: 'quiz-bacteria', subjectId: 'microbiology', topic: 'bacteriology', title: 'Bacterial Classification' },
  { id: 'quiz-viruses', subjectId: 'microbiology', topic: 'virology', title: 'Virology' },
  { id: 'quiz-immunology', subjectId: 'microbiology', topic: 'immunology', title: 'Innate & Adaptive Immunity' },
  { id: 'quiz-resistance', subjectId: 'microbiology', topic: 'antimicrobials', title: 'Antimicrobials & Resistance' },
  { id: 'quiz-fungi-parasites', subjectId: 'microbiology', topic: 'fungi-parasites', title: 'Fungi & Parasites', lessonId: 'microbiology-fungi-parasites' },
];

const SUBJECT_TITLES = {
  anatomy: 'Anatomy',
  physiology: 'Physiology',
  pharmacology: 'Pharmacology',
  pathology: 'Pathology',
  biochemistry: 'Biochemistry',
  microbiology: 'Microbiology',
};

/** Whole-subject exams, drawing on every topic in that subject. */
const SUBJECT_EXAMS = Object.keys(SUBJECT_TITLES).map((subjectId) => ({
  id: `exam-${subjectId}`,
  subjectId,
  title: `${SUBJECT_TITLES[subjectId]} Exam`,
  kind: 'exam',
}));

/** Cross-subject drills at a single difficulty. */
const DIFFICULTY_DRILLS = [
  { id: 'drill-foundation', difficulty: 'foundation', title: 'Foundation Drill' },
  { id: 'drill-intermediate', difficulty: 'intermediate', title: 'Intermediate Drill' },
  { id: 'drill-advanced', difficulty: 'advanced', title: 'Advanced Drill' },
];

/* Exams and drills draw from a large pool, so they are sampled rather than
   served whole — a 28-question sitting is a slog and defeats the point of a
   quick check. The seed is the calendar day, so the selection varies between
   days but stays fixed within a session; reshuffling on every render would
   change the questions underneath a quiz in progress. */
const EXAM_LENGTH = 15;
const DRILL_LENGTH = 12;

function daySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function build() {
  const topic = TOPIC_QUIZZES.map((q) => ({
    ...q,
    kind: 'topic',
    questions: selectQuestions({ subjectId: q.subjectId, topic: q.topic }),
  }));

  const exams = SUBJECT_EXAMS.map((e) => ({
    ...e,
    topic: null,
    questions: shuffle(selectQuestions({ subjectId: e.subjectId }), daySeed()).slice(0, EXAM_LENGTH),
  }));

  const drills = DIFFICULTY_DRILLS.map((d) => ({
    ...d,
    subjectId: null,
    topic: null,
    kind: 'drill',
    questions: shuffle(selectQuestions({ difficulty: d.difficulty }), daySeed() + 7).slice(0, DRILL_LENGTH),
  }));

  // A quiz with no questions would render an empty shell, so drop any whose
  // topic has no entries in the bank yet.
  return [...topic, ...exams, ...drills].filter((q) => q.questions.length > 0);
}

export const quizzes = build();

/** @returns {object|undefined} */
export function quizById(id) {
  return quizzes.find((q) => q.id === id);
}

/** Quizzes grouped for the browse page. */
export function quizzesByKind() {
  return {
    topic: quizzes.filter((q) => q.kind === 'topic'),
    exam: quizzes.filter((q) => q.kind === 'exam'),
    drill: quizzes.filter((q) => q.kind === 'drill'),
  };
}

export { topicsFor };
