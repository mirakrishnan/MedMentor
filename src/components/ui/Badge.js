/* ============================================
   Badge — status / category pill
   ============================================ */

import { icon } from '../../utils/dom.js';
import { attrs, classes, escapeHtml } from './helpers.js';

/**
 * @param {object} options
 * @param {string} options.label
 * @param {'neutral'|'brand'|'success'|'warning'|'error'|'info'|'purple'} [options.variant='neutral']
 * @param {'sm'|'lg'} [options.size='sm']
 * @param {boolean} [options.solid]    Filled rather than tinted.
 * @param {boolean} [options.outline]
 * @param {boolean} [options.dot]      Leading status dot.
 * @param {string} [options.iconName]
 * @param {string} [options.className]
 * @param {Record<string,string|number|boolean>} [options.attrs]
 * @returns {string} HTML
 */
export function Badge({
  label = '',
  variant = 'neutral',
  size = 'sm',
  solid = false,
  outline = false,
  dot = false,
  iconName,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const cls = classes(
    'badge',
    `badge--${variant}`,
    size === 'lg' && 'badge--lg',
    solid && 'badge--solid',
    outline && 'badge--outline',
    dot && 'badge--dot',
    className
  );

  return `<span ${attrs({ class: cls, ...extraAttrs })}>${
    iconName ? icon(iconName, size === 'lg' ? 14 : 12) : ''
  }${escapeHtml(label)}</span>`;
}

/** Map a difficulty string to a Badge. */
export function DifficultyBadge(difficulty = '') {
  const key = String(difficulty).toLowerCase();
  const variant =
    { beginner: 'success', intermediate: 'warning', advanced: 'error' }[key] || 'neutral';
  return Badge({
    label: difficulty,
    variant,
    className: 'badge--difficulty',
  });
}

export default Badge;
