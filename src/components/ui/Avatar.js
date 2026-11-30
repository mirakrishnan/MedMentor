/* ============================================
   Avatar — image, initials, status dot
   ============================================ */

import { attrs, classes, escapeHtml } from './helpers.js';

/**
 * Derive up to two uppercase initials from a name.
 * @returns {string}
 */
export function initials(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

/**
 * @param {object} options
 * @param {string} [options.name]     Used for initials and the accessible name.
 * @param {string} [options.src]      Image URL; falls back to initials.
 * @param {'xs'|'sm'|'md'|'lg'|'xl'|'2xl'} [options.size='md']
 * @param {'online'|'busy'|'offline'} [options.status]
 * @param {boolean} [options.ring]
 * @param {string} [options.className]
 * @returns {string} HTML
 */
export function Avatar({
  name = '',
  src,
  size = 'md',
  status,
  ring = false,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const cls = classes('avatar', `avatar--${size}`, ring && 'avatar--ring', className);
  const label = name ? `${name}'s avatar` : 'Avatar';

  const inner = src
    ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(label)}" loading="lazy" />`
    : `<span aria-hidden="true">${escapeHtml(initials(name))}</span>`;

  const dot = status
    ? `<span class="avatar__status avatar__status--${status}" title="${escapeHtml(status)}"></span>`
    : '';

  return `<span ${attrs({
    class: cls,
    role: src ? undefined : 'img',
    'aria-label': src ? undefined : label,
    ...extraAttrs,
  })}>${inner}${dot}</span>`;
}

/**
 * Overlapping stack of avatars with an optional "+N" overflow chip.
 * @param {{people: Array<{name?: string, src?: string}>, max?: number, size?: string}} options
 * @returns {string} HTML
 */
export function AvatarGroup({ people = [], max = 4, size = 'sm' } = {}) {
  const shown = people.slice(0, max);
  const overflow = people.length - shown.length;

  return `
    <div class="avatar-group">
      ${shown.map((p) => Avatar({ ...p, size })).join('')}
      ${
        overflow > 0
          ? `<span class="avatar avatar--${size}" style="background:var(--surface-tertiary);color:var(--text-secondary)" aria-label="${overflow} more">+${overflow}</span>`
          : ''
      }
    </div>
  `;
}

export default Avatar;
