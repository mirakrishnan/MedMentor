import '../styles/paywall.css';
import '../styles/quizzes.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { quizzesByKind } from '../data/quizzes.js';
import { bankStats } from '../data/questions/index.js';
import { learningStore } from '../store.js';
import { subjects } from '../data/subjects.js';
import { icon } from '../utils/dom.js';
import { escapeHtml } from '../components/ui/helpers.js';
import { accessibleQuestions, canAccessQuiz, isPro, lockReason } from '../services/entitlements.js';

const SUBJECT_LABEL = Object.fromEntries(subjects.map((s) => [s.id, s.name]));

function scoreBadge(quizId) {
  const best = (learningStore.get('quizScores') || {})[quizId];
  const attempts = (learningStore.get('quizAttempts') || {})[quizId];

  if (best === undefined) return '<span class="quiz-card__badge quiz-card__badge--new">Not attempted</span>';

  const tone = best >= 80 ? 'good' : best >= 50 ? 'mid' : 'low';
  const tries = attempts?.count ? ` · ${attempts.count} attempt${attempts.count === 1 ? '' : 's'}` : '';
  return `<span class="quiz-card__badge quiz-card__badge--${tone}">Best ${best}%${tries}</span>`;
}

function QuizCard(quiz) {
  const subject = quiz.subjectId ? SUBJECT_LABEL[quiz.subjectId] || quiz.subjectId : 'Mixed';
  const locked = !canAccessQuiz(quiz);
  const open = accessibleQuestions(quiz.questions).length;
  const partial = !locked && open < quiz.questions.length;

  // A locked card still links through: the quiz page shows the paywall with
  // the specific reason, which is more use than a card that does nothing.
  const count = locked
    ? `${quiz.questions.length} questions`
    : partial
      ? `${open} of ${quiz.questions.length} questions`
      : `${quiz.questions.length} question${quiz.questions.length === 1 ? '' : 's'}`;

  return `
    <a class="quiz-card${locked ? ' quiz-card--locked' : ''}"
       href="#/quiz/${escapeHtml(quiz.id)}"
       data-subject="${escapeHtml(quiz.subjectId || 'mixed')}">
      <span class="quiz-card__subject">${escapeHtml(subject)}</span>
      <span class="quiz-card__title">
        ${escapeHtml(quiz.title)}
        ${locked || partial ? `<span class="quiz-card__lock" aria-label="Pro">${icon('lock', 14)}</span>` : ''}
      </span>
      <span class="quiz-card__meta">${escapeHtml(count)}</span>
      ${locked
        ? '<span class="quiz-card__badge quiz-card__badge--pro">Pro</span>'
        : scoreBadge(quiz.id)}
    </a>
  `;
}

function Section(title, blurb, list) {
  if (!list.length) return '';
  return `
    <section class="quiz-section">
      <div class="quiz-section__head">
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(blurb)}</p>
      </div>
      <div class="quiz-grid">${list.map(QuizCard).join('')}</div>
    </section>
  `;
}

export default {
  render() {
    const { topic, exam, drill } = quizzesByKind();
    const stats = bankStats();
    const scores = learningStore.get('quizScores') || {};
    const attempted = Object.keys(scores).length;
    const totalQuizzes = topic.length + exam.length + drill.length;
    const reachable = isPro()
      ? stats.total
      : [...topic, ...exam, ...drill]
          .filter(canAccessQuiz)
          .reduce((set, q) => {
            accessibleQuestions(q.questions).forEach((x) => set.add(x.id));
            return set;
          }, new Set()).size;

    const html = `
      <div class="quizzes-page">
        <header class="quizzes-header">
          <div>
            <h1>Quizzes</h1>
            <p>${reachable} of ${stats.total} questions unlocked ·
               ${attempted} of ${totalQuizzes} quizzes attempted</p>
            ${isPro() ? '' : `
              <a class="quizzes-upsell" href="#/subscription">
                ${icon('lock', 14)} Unlock ${stats.total - reachable} more questions with Pro
              </a>`}
          </div>
        </header>

        <div class="quiz-filters" role="group" aria-label="Filter by subject">
          <button type="button" class="quiz-filter quiz-filter--active" data-filter="all">All</button>
          ${subjects
            .map(
              (s) =>
                `<button type="button" class="quiz-filter" data-filter="${escapeHtml(s.id)}">${escapeHtml(s.name)}</button>`
            )
            .join('')}
        </div>

        <div data-quiz-sections>
          ${Section('Topic quizzes', 'Short and focused — one topic at a time.', topic)}
          ${Section('Subject exams', 'Fifteen questions drawn from across a subject.', exam)}
          ${Section('Difficulty drills', 'Mixed subjects at a single level.', drill)}
        </div>

        <p class="quiz-empty" data-quiz-empty hidden>No quizzes for that subject yet.</p>
      </div>
    `;
    return createAppShell(html, 'quiz');
  },

  mount(root) {
    const scope = root || document;
    const filters = [...scope.querySelectorAll('[data-filter]')];
    const cards = [...scope.querySelectorAll('.quiz-card')];
    const empty = scope.querySelector('[data-quiz-empty]');
    if (!filters.length) return;

    const onFilter = (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;

      const want = btn.dataset.filter;
      filters.forEach((f) => f.classList.toggle('quiz-filter--active', f === btn));

      let visible = 0;
      cards.forEach((card) => {
        // Mixed-subject drills stay visible under "all" only.
        const show = want === 'all' || card.dataset.subject === want;
        card.hidden = !show;
        if (show) visible += 1;
      });

      // Hide a section whose cards are now all filtered out.
      scope.querySelectorAll('.quiz-section').forEach((section) => {
        section.hidden = ![...section.querySelectorAll('.quiz-card')].some((c) => !c.hidden);
      });

      if (empty) empty.hidden = visible > 0;
    };

    const bar = scope.querySelector('.quiz-filters');
    bar?.addEventListener('click', onFilter);
    this._cleanup = () => bar?.removeEventListener('click', onFilter);
  },

  unmount() {
    this._cleanup?.();
    this._cleanup = null;
  },
};
