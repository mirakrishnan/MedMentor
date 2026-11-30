/* ============================================
   ProgressRing — learning-flavoured wrappers
   around the ui/Progress ring primitive.
   ============================================ */

import { ProgressRing as Ring, animateRings } from '../ui/Progress.js';
import { escapeHtml } from '../ui/helpers.js';

export { animateRings };

/**
 * Daily goal ring: minutes studied against the goal.
 * @param {{minutes:number, goal:number, size?:number}} options
 * @returns {string} HTML
 */
export function DailyGoalRing({ minutes = 0, goal = 20, size = 120 } = {}) {
  const pct = goal > 0 ? (minutes / goal) * 100 : 0;
  const met = minutes >= goal;

  return `
    <div class="goal-ring${met ? ' goal-ring--met' : ''}">
      ${Ring({
        value: pct,
        size,
        stroke: size >= 120 ? 10 : 8,
        valueText: `${minutes}/${goal}`,
        caption: 'min today',
        color: met ? 'var(--color-success-500)' : undefined,
      })}
    </div>
  `;
}

/**
 * Subject mastery ring with the subject's own accent colour.
 * @param {{subject:object, size?:number}} options
 * @returns {string} HTML
 */
export function SubjectRing({ subject, size = 88 } = {}) {
  if (!subject) return '';
  return `
    <div class="subject-ring" title="${escapeHtml(subject.name)}">
      ${Ring({
        value: subject.progress || 0,
        size,
        stroke: 8,
        color: subject.color,
      })}
      <span class="subject-ring__label">${escapeHtml(subject.name)}</span>
    </div>
  `;
}

export { Ring as ProgressRing };
export default DailyGoalRing;
