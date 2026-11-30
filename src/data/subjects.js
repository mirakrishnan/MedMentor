export const subjects = [
  { id: 'anatomy', name: 'Anatomy', icon: 'heart', color: '#EF4444', description: 'Study the structure of the human body', progress: 0 },
  { id: 'physiology', name: 'Physiology', icon: 'activity', color: '#3B82F6', description: 'Understand how body systems function', progress: 0 },
  { id: 'pharmacology', name: 'Pharmacology', icon: 'pill', color: '#8B5CF6', description: 'Learn about drugs and their mechanisms', progress: 0 },
  { id: 'pathology', name: 'Pathology', icon: 'microscope', color: '#F59E0B', description: 'Study the nature of diseases', progress: 0 },
  { id: 'biochemistry', name: 'Biochemistry', icon: 'dna', color: '#10B981', description: 'Explore molecular processes in living organisms', progress: 0 },
  { id: 'microbiology', name: 'Microbiology', icon: 'microscope', color: '#0891B2', description: 'Study microorganisms and infectious diseases', progress: 0 }
];

/**
 * Subjects with `lessonCount` derived from the actual lesson data, so the
 * number a card advertises always matches what opening it will show.
 * @returns {Array<object>}
 */
export function getSubjectsWithCounts(lessons, progressById = null) {
  return subjects.map((s) => ({
    ...s,
    lessonCount: lessons.filter((l) => l.subjectId === s.id).length,
    // Live progress when supplied, so the Learning Hub and the Progress
    // page can never show different numbers for the same subject.
    progress: progressById ? Math.round(progressById[s.id] ?? 0) : s.progress,
  }));
}
