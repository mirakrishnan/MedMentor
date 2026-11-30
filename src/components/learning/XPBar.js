/* ============================================
   XPBar — level progress + XP gain celebration
   ============================================ */

import { getLevel, getLevelProgress, getNextLevelXP } from '../../utils/gamification.js';
import { classes, escapeHtml, prefersReducedMotion } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {number} options.xp            Total lifetime XP.
 * @param {boolean} [options.showLabel=true]
 * @param {'sm'|'md'} [options.size='md']
 * @returns {string} HTML
 */
export function XPBar({ xp = 0, showLabel = true, size = 'md', className = '' } = {}) {
  const level = getLevel(xp);
  const pct = Math.round(getLevelProgress(xp) * 100);
  const nextAt = getNextLevelXP(xp);
  const remaining = Math.max(0, nextAt - xp);

  return `
    <div class="${classes('xp-bar', `xp-bar--${size}`, className)}">
      ${
        showLabel
          ? `<div class="xp-bar__head">
              <span class="xp-bar__level">Level ${level}</span>
              <span class="xp-bar__xp">${escapeHtml(xp.toLocaleString())} XP</span>
            </div>`
          : ''
      }
      <div class="xp-bar__track"
           role="progressbar"
           aria-valuenow="${pct}"
           aria-valuemin="0"
           aria-valuemax="100"
           aria-label="Progress to level ${level + 1}">
        <div class="xp-bar__fill" style="width:${pct}%"></div>
      </div>
      ${
        showLabel
          ? `<p class="xp-bar__hint">${escapeHtml(
              remaining.toLocaleString()
            )} XP to Level ${level + 1}</p>`
          : ''
      }
    </div>
  `;
}

/**
 * Level chip — compact badge showing the current level.
 * @returns {string} HTML
 */
export function LevelBadge({ xp = 0, className = '' } = {}) {
  const level = getLevel(xp);
  return `<span class="${classes('level-badge', className)}" title="Level ${level}">
    <span class="level-badge__num">${level}</span>
  </span>`;
}

/**
 * Float a "+N XP" bubble near an element (or the viewport centre).
 *
 * @param {number} amount
 * @param {HTMLElement} [anchor]
 */
export function showXPGain(amount, anchor) {
  if (!amount) return;

  const bubble = document.createElement('div');
  bubble.className = 'xp-gain';
  bubble.textContent = `+${amount} XP`;
  bubble.setAttribute('role', 'status');

  const rect = anchor?.getBoundingClientRect();
  bubble.style.left = `${rect ? rect.left + rect.width / 2 : window.innerWidth / 2}px`;
  bubble.style.top = `${rect ? rect.top : window.innerHeight / 2}px`;

  document.body.appendChild(bubble);

  if (prefersReducedMotion()) {
    setTimeout(() => bubble.remove(), 900);
  } else {
    bubble.addEventListener('animationend', () => bubble.remove(), { once: true });
  }
}

export default XPBar;
