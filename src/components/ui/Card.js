/* ============================================
   Card — surface container
   ============================================ */

import { attrs, classes, escapeHtml } from './helpers.js';

/**
 * @param {object} options
 * @param {string} options.body             Raw HTML for the card body.
 * @param {string} [options.title]
 * @param {string} [options.subtitle]
 * @param {string} [options.headerAction]   Raw HTML rendered at the header's right edge.
 * @param {string} [options.footer]         Raw HTML for the footer.
 * @param {'padded'|'compact'|'flush'} [options.padding='padded']
 * @param {boolean} [options.interactive]   Hover lift + pointer cursor.
 * @param {boolean} [options.glass]
 * @param {boolean} [options.accent]        Teal left border.
 * @param {string} [options.href]           Renders the card as a link.
 * @param {string} [options.className]
 * @param {Record<string,string|number|boolean>} [options.attrs]
 * @returns {string} HTML
 */
export function Card({
  body = '',
  title,
  subtitle,
  headerAction = '',
  footer = '',
  padding = 'padded',
  interactive = false,
  glass = false,
  accent = false,
  href,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const cls = classes(
    'card',
    `card--${padding}`,
    (interactive || href) && 'card--interactive',
    glass && 'card--glass',
    accent && 'card--accent',
    className
  );

  const header =
    title || subtitle || headerAction
      ? `<div class="card__header">
          <div>
            ${title ? `<h3 class="card__title">${escapeHtml(title)}</h3>` : ''}
            ${subtitle ? `<p class="card__subtitle">${escapeHtml(subtitle)}</p>` : ''}
          </div>
          ${headerAction}
        </div>`
      : '';

  const inner = `${header}${body}${footer ? `<div class="card__footer">${footer}</div>` : ''}`;
  const base = attrs({ class: cls, ...extraAttrs });

  if (href) {
    return `<a ${base} href="${escapeHtml(href)}">${inner}</a>`;
  }
  return `<div ${base}>${inner}</div>`;
}

export default Card;
