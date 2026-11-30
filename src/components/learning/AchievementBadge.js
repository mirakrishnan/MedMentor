/* ============================================
   AchievementBadge — earned / locked / in-progress
   ============================================ */

import { icon } from '../../utils/dom.js';
import { ProgressBar } from '../ui/Progress.js';
import { classes, escapeHtml } from '../ui/helpers.js';

/** Visual treatment per rarity tier. */
export const RARITY = {
  common: { label: 'Common', color: '#64748B' },
  uncommon: { label: 'Uncommon', color: '#10B981' },
  rare: { label: 'Rare', color: '#3B82F6' },
  epic: { label: 'Epic', color: '#8B5CF6' },
  legendary: { label: 'Legendary', color: '#F59E0B' },
};

/**
 * @param {object} options
 * @param {object} options.achievement  Record from data/achievements.js.
 * @param {'grid'|'compact'} [options.layout='grid']
 * @returns {string} HTML
 */
export function AchievementBadge({ achievement, layout = 'grid', className = '' } = {}) {
  if (!achievement) return '';

  const { id, name, description, icon: emoji, earned, earnedDate, rarity, xp, progress, target } =
    achievement;

  const tier = RARITY[rarity] || RARITY.common;
  const inProgress = !earned && typeof progress === 'number' && typeof target === 'number';

  return `
    <button type="button"
            class="${classes(
              'achievement',
              `achievement--${layout}`,
              earned ? 'achievement--earned' : 'achievement--locked',
              className
            )}"
            style="--rarity-color:${escapeHtml(tier.color)}"
            data-achievement-id="${escapeHtml(id)}"
            aria-label="${escapeHtml(name)} — ${earned ? 'earned' : 'locked'}">
      <span class="achievement__medal" aria-hidden="true">
        <span class="achievement__emoji">${icon(emoji || 'award', 24)}</span>
        ${!earned ? `<span class="achievement__lock">${icon('lock', 14)}</span>` : ''}
      </span>

      <span class="achievement__body">
        <span class="achievement__name">${escapeHtml(name)}</span>
        <span class="achievement__desc">${escapeHtml(description)}</span>

        ${
          earned && earnedDate
            ? `<span class="achievement__date">Earned ${escapeHtml(earnedDate)}</span>`
            : ''
        }

        ${
          inProgress
            ? `<span class="achievement__progress">
                ${ProgressBar({
                  value: (progress / target) * 100,
                  size: 'sm',
                  showValue: false,
                })}
                <span class="achievement__progress-text">${progress} / ${target}</span>
              </span>`
            : ''
        }

        <span class="achievement__foot">
          <span class="achievement__rarity">${escapeHtml(tier.label)}</span>
          ${xp ? `<span class="achievement__xp">+${xp} XP</span>` : ''}
        </span>
      </span>
    </button>
  `;
}

/** Compact strip of recently earned badges. */
export function AchievementStrip({ achievements = [], limit = 5 } = {}) {
  const earned = achievements.filter((a) => a.earned).slice(0, limit);
  if (!earned.length) return '';

  return `
    <div class="achievement-strip">
      ${earned
        .map(
          (a) => `<span class="achievement-strip__item"
                        style="--rarity-color:${escapeHtml((RARITY[a.rarity] || RARITY.common).color)}"
                        data-tooltip="${escapeHtml(a.name)}"
                        tabindex="0">${icon(a.icon || 'award', 20)}</span>`
        )
        .join('')}
    </div>
  `;
}

export default AchievementBadge;
