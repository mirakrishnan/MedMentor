/* ============================================
   Topbar — page title, search trigger, actions
   ============================================ */

import { icon } from '../../utils/dom.js';
import { Avatar } from '../ui/Avatar.js';
import { escapeHtml } from '../ui/helpers.js';
import { pageTitleFor } from './navConfig.js';

/**
 * @param {object} options
 * @param {string} options.activePage
 * @param {object} [options.user]
 * @param {number} [options.unreadCount=0]
 * @returns {string} HTML
 */
export function Topbar({ activePage, user = {}, unreadCount = 0 } = {}) {
  const title = pageTitleFor(activePage);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

  return `
    <header class="app-topbar">
      <div class="topbar-left">
        <button type="button"
                class="mobile-menu-btn"
                data-sidebar-toggle
                aria-label="Open navigation menu"
                aria-expanded="false"
                aria-controls="app-sidebar">${icon('menu', 22)}</button>
        <h1 class="page-title">${escapeHtml(title)}</h1>
      </div>

      <div class="topbar-center">
        <button type="button" class="search-trigger" data-search-trigger aria-label="Search everywhere">
          ${icon('search', 16)}
          <span class="search-placeholder">Search everywhere…</span>
          <kbd class="search-shortcut">${isMac ? '⌘' : 'Ctrl'}K</kbd>
        </button>
      </div>

      <div class="topbar-right">
        <a href="#/notifications" class="notification-btn" aria-label="Notifications${
          unreadCount ? `, ${unreadCount} unread` : ''
        }">
          ${icon('bell', 20)}
          ${unreadCount ? '<span class="notification-dot" aria-hidden="true"></span>' : ''}
        </a>
        ${/* The name comes from visually-hidden text rather than aria-label:
              an aria-label would override the avatar's visible initials,
              which axe flags as a label/content mismatch. */ ''}
        <a href="#/profile" class="topbar-avatar">
          ${Avatar({
            name: user.name || 'Guest',
            src: user.avatar,
            size: 'sm',
            attrs: { 'aria-hidden': 'true', role: null, 'aria-label': null },
          })}
          <span class="sr-only">Your profile</span>
        </a>
      </div>
    </header>
  `;
}

export default Topbar;
