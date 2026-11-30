/* ============================================
   Button — primitive
   Returns markup so it composes inside the
   template-literal pages. Renders an <a> when
   `href` is set, otherwise a <button>.
   ============================================ */

import { icon } from '../../utils/dom.js';
import { attrs, classes, escapeHtml } from './helpers.js';

/**
 * @param {object} options
 * @param {string} [options.label]      Visible text.
 * @param {'primary'|'secondary'|'ghost'|'danger'|'outline'} [options.variant='primary']
 * @param {'sm'|'md'|'lg'} [options.size='md']
 * @param {string} [options.iconLeft]   Icon name from utils/dom.js.
 * @param {string} [options.iconRight]  Icon name from utils/dom.js.
 * @param {string} [options.href]       Renders an anchor instead of a button.
 * @param {'button'|'submit'|'reset'} [options.type='button']
 * @param {boolean} [options.disabled]
 * @param {boolean} [options.loading]
 * @param {boolean} [options.block]     Full width.
 * @param {string} [options.ariaLabel]  Required when there is no label.
 * @param {string} [options.className]
 * @param {Record<string,string|number|boolean>} [options.attrs]
 * @returns {string} HTML
 */
export function Button({
  label = '',
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  href,
  type = 'button',
  disabled = false,
  loading = false,
  block = false,
  ariaLabel,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const iconOnly = !label && (iconLeft || iconRight);
  const iconSize = size === 'lg' ? 20 : size === 'sm' ? 15 : 18;

  const cls = classes(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    block && 'btn--block',
    iconOnly && 'btn--icon',
    loading && 'btn--loading',
    className
  );

  const inner = [
    iconLeft ? icon(iconLeft, iconSize) : '',
    label ? `<span>${escapeHtml(label)}</span>` : '',
    iconRight ? icon(iconRight, iconSize) : '',
  ].join('');

  const shared = attrs({
    class: cls,
    'aria-label': ariaLabel || (iconOnly ? undefined : null),
    'aria-busy': loading || undefined,
    ...extraAttrs,
  });

  if (href) {
    // A disabled link is not focusable, so drop the href entirely.
    const linkAttrs = disabled
      ? `${shared} role="link" aria-disabled="true"`
      : `${shared} href="${escapeHtml(href)}"`;
    return `<a ${linkAttrs}>${inner}</a>`;
  }

  return `<button ${shared} type="${type}"${disabled ? ' disabled' : ''}>${inner}</button>`;
}

export default Button;
