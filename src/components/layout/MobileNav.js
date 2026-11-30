/* ============================================
   MobileNav — bottom tab bar for small screens
   ============================================ */

import { icon } from '../../utils/dom.js';
import { classes, escapeHtml } from '../ui/helpers.js';
import { MOBILE_NAV } from './navConfig.js';

/**
 * @param {object} options
 * @param {string} options.activePage
 * @returns {string} HTML
 */
export function MobileNav({ activePage } = {}) {
  return `
    <nav class="mobile-nav" aria-label="Primary">
      ${MOBILE_NAV.map((item) => {
        const active = item.id === activePage;
        return `
          <a href="${escapeHtml(item.href)}"
             class="${classes('mobile-nav-item', active && 'active')}"
             ${active ? 'aria-current="page"' : ''}>
            ${icon(item.iconName, 22)}
            <span>${escapeHtml(item.label)}</span>
          </a>`;
      }).join('')}
    </nav>
  `;
}

export default MobileNav;
