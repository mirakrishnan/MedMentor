/* ============================================
   Sidebar — primary navigation (desktop) and
   slide-in drawer (mobile)
   ============================================ */

import { icon } from '../../utils/dom.js';
import { Avatar } from '../ui/Avatar.js';
import { getLevel } from '../../utils/gamification.js';
import { classes, escapeHtml } from '../ui/helpers.js';
import { NAV_GROUPS } from './navConfig.js';

function NavItem(item, activePage) {
  const active = item.id === activePage;
  return `
    <a href="${escapeHtml(item.href)}"
       class="${classes('nav-item', active && 'nav-item--active')}"
       data-nav-id="${escapeHtml(item.id)}"
       ${active ? 'aria-current="page"' : ''}>
      ${icon(item.iconName, 20)}
      <span class="nav-label">${escapeHtml(item.label)}</span>
    </a>
  `;
}

/**
 * @param {object} options
 * @param {string} options.activePage
 * @param {object} [options.user]  Record from data/user.js.
 * @returns {string} HTML
 */
export function Sidebar({ activePage, user = {} } = {}) {
  const level = user.xp !== undefined ? getLevel(user.xp) : user.level;

  return `
    <aside class="app-sidebar" id="app-sidebar">
      <div class="sidebar-logo">
        <a href="#/dashboard" class="logo-link">
          <span class="logo-mark" aria-hidden="true">${icon('stethoscope', 22)}</span>
          <span class="logo-text">MedMentor</span>
        </a>
      </div>

      <nav class="sidebar-nav-container" aria-label="Main navigation">
        ${NAV_GROUPS.map(
          (group) => `
          <div class="nav-group">
            <div class="nav-group-label">${escapeHtml(group.label)}</div>
            ${group.items.map((item) => NavItem(item, activePage)).join('')}
          </div>`
        ).join('')}
      </nav>

      <div class="sidebar-bottom">
        ${NavItem(
          { id: 'settings', label: 'Settings', href: '#/settings', iconName: 'settings' },
          activePage
        )}

        <button type="button" class="theme-toggle" data-theme-toggle aria-label="Toggle colour theme">
          ${icon('moon', 20)}
          <span class="nav-label">Theme</span>
        </button>

        <button type="button" class="theme-toggle" data-sign-out aria-label="Sign out">
          ${icon('log-out', 20)}
          <span class="nav-label">Sign out</span>
        </button>

        <a href="#/profile" class="${classes(
          'user-profile-link',
          activePage === 'profile' && 'nav-item--active'
        )}">
          ${Avatar({ name: user.name || 'Guest', src: user.avatar, size: 'md' })}
          <div class="user-info">
            <div class="user-name">${escapeHtml(user.name || 'Guest')}</div>
            ${level ? `<div class="user-level">Level ${level}</div>` : ''}
          </div>
        </a>
      </div>
    </aside>
  `;
}

export default Sidebar;
