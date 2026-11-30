/* ============================================
   LessonCard — lesson tile with progress + meta
   ============================================ */

import { isLessonComplete } from '../../utils/progress.js';
import { icon } from '../../utils/dom.js';
import { Badge, DifficultyBadge } from '../ui/Badge.js';
import { ProgressBar } from '../ui/Progress.js';
import { classes, escapeHtml } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {object} options.lesson       A record from data/lessons.js.
 * @param {object} [options.subject]    Matching record from data/subjects.js.
 * @param {'grid'|'row'|'compact'} [options.layout='grid']
 * @param {boolean} [options.showProgress=true]
 * @returns {string} HTML
 */
export function LessonCard({
  lesson,
  subject,
  layout = 'grid',
  showProgress = true,
  className = '',
} = {}) {
  if (!lesson) return '';

  const {
    id,
    title,
    description,
    difficulty,
    estimatedMinutes,
    xpReward,
    progress = 0,
  } = lesson;
  // Completion is the student's, not the lesson's — read it from the store.
  const completed = lesson.completed ?? isLessonComplete(id);

  const accent = subject?.color || 'var(--color-teal-600)';

  const meta = `
    <div class="lesson-card__meta">
      <span class="lesson-card__meta-item">${icon('clock', 14)}${escapeHtml(
        `${estimatedMinutes} min`
      )}</span>
      <span class="lesson-card__meta-item">${icon('zap', 14)}${escapeHtml(`${xpReward} XP`)}</span>
    </div>
  `;

  return `
    <a href="#/lesson/${escapeHtml(id)}"
       class="${classes('lesson-card', `lesson-card--${layout}`, completed && 'lesson-card--done', className)}"
       style="--lesson-accent:${escapeHtml(accent)}"
       data-lesson-id="${escapeHtml(id)}">
      <div class="lesson-card__top">
        <div class="lesson-card__badges">
          ${subject ? Badge({ label: subject.name, variant: 'brand' }) : ''}
          ${difficulty ? DifficultyBadge(difficulty) : ''}
        </div>
        ${
          completed
            ? `<span class="lesson-card__check" aria-label="Completed">${icon('check-circle', 18)}</span>`
            : ''
        }
      </div>

      <h3 class="lesson-card__title">${escapeHtml(title)}</h3>
      ${description ? `<p class="lesson-card__desc">${escapeHtml(description)}</p>` : ''}

      ${meta}

      ${
        showProgress && progress > 0 && !completed
          ? `<div class="lesson-card__progress">${ProgressBar({
              value: progress,
              size: 'sm',
              showValue: false,
              label: undefined,
            })}</div>`
          : ''
      }
    </a>
  `;
}

/** Horizontal scroller of lesson cards. */
export function LessonCarousel({ lessons = [], subjects = [], title, viewAllHref } = {}) {
  if (!lessons.length) return '';
  const byId = new Map(subjects.map((s) => [s.id, s]));

  return `
    <section class="lesson-carousel">
      ${
        title
          ? `<div class="lesson-carousel__head">
              <h2 class="section-title">${escapeHtml(title)}</h2>
              ${
                viewAllHref
                  ? `<a href="${escapeHtml(viewAllHref)}" class="link-more">View all ${icon(
                      'chevron-right',
                      14
                    )}</a>`
                  : ''
              }
            </div>`
          : ''
      }
      <div class="lesson-carousel__track no-scrollbar">
        ${lessons
          .map((l) => LessonCard({ lesson: l, subject: byId.get(l.subjectId), layout: 'compact' }))
          .join('')}
      </div>
    </section>
  `;
}

export default LessonCard;
