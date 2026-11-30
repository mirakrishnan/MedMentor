/* ============================================
   StreakCounter — streak flame + week strip
   ============================================ */

import { classes, escapeHtml } from '../ui/helpers.js';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/**
 * @param {object} options
 * @param {number} options.days
 * @param {number} [options.longest]
 * @param {boolean} [options.atRisk]      Nothing studied yet today.
 * @param {'sm'|'md'|'lg'} [options.size='md']
 * @returns {string} HTML
 */
export function StreakCounter({
  days = 0,
  longest,
  atRisk = false,
  size = 'md',
  className = '',
} = {}) {
  return `
    <div class="${classes('streak', `streak--${size}`, atRisk && 'streak--at-risk', className)}">
      <span class="streak__flame" aria-hidden="true"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg></span>
      <div class="streak__body">
        <p class="streak__count">${days} <span class="streak__unit">day${days === 1 ? '' : 's'}</span></p>
        <p class="streak__label">Study streak</p>
        ${
          longest !== undefined
            ? `<p class="streak__longest">Longest: ${longest} days</p>`
            : ''
        }
      </div>
    </div>
  `;
}

/**
 * Seven-day strip showing which days were studied.
 * @param {{days: boolean[], startIndex?: number}} options  `days[0]` is Sunday.
 * @returns {string} HTML
 */
export function StreakWeek({ days = [], startIndex = 0 } = {}) {
  const cells = DAY_LABELS.map((label, i) => {
    const studied = Boolean(days[i]);
    const isToday = i === startIndex;
    return `
      <div class="${classes('streak-day', studied && 'streak-day--on', isToday && 'streak-day--today')}">
        <span class="streak-day__dot" aria-hidden="true"></span>
        <span class="streak-day__label">${label}</span>
        <span class="sr-only">${studied ? 'Studied' : 'Not studied'}</span>
      </div>
    `;
  }).join('');

  return `<div class="streak-week" role="group" aria-label="This week's study days">${cells}</div>`;
}

/**
 * GitHub-style activity heatmap.
 * @param {{data: number[], weeks?: number, max?: number}} options
 *        `data` is one intensity value per day, oldest first.
 * @returns {string} HTML
 */
export function ActivityHeatmap({ data = [], weeks = 26, max = 4 } = {}) {
  const total = weeks * 7;
  const values = data.slice(-total);
  // Pad the front so the grid is always full.
  const padded = Array(Math.max(0, total - values.length)).fill(0).concat(values);

  const squares = padded
    .map((v) => {
      const level = Math.min(max, Math.round((Number(v) || 0)));
      return `<span class="heatmap__cell" data-level="${level}" title="${level === 0 ? 'No activity' : `Level ${level}`}"></span>`;
    })
    .join('');

  const legend = Array.from(
    { length: max + 1 },
    (_, i) => `<span class="heatmap__cell" data-level="${i}"></span>`
  ).join('');

  return `
    <div class="heatmap">
      <div class="heatmap__grid" role="img" aria-label="Study activity over the last ${weeks} weeks">
        ${squares}
      </div>
      <div class="heatmap__legend">
        <span>Less</span>${legend}<span>More</span>
      </div>
    </div>
  `;
}

export default StreakCounter;
