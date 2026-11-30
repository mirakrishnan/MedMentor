/* ============================================
   AppShell — authenticated page chrome
   Composes Sidebar + Topbar + MobileNav around
   page content, and wires the shell's own
   interactions (theme, drawer, search).
   ============================================ */

import '../../styles/components.css';
import '../../styles/ui.css';
import '../../styles/learning-components.css';

import { mockUser } from '../../data/user.js';
import { getUnreadCount, toggleTheme, userStore } from '../../store.js';
import { signOutUser } from '../../services/auth.js';
import { flushProgress } from '../../services/userProfile.js';
import { mountTooltips } from '../ui/Tooltip.js';
import { Sidebar } from './Sidebar.js';
import { Topbar } from './Topbar.js';
import { MobileNav } from './MobileNav.js';

export { pageTitleFor } from './navConfig.js';

/**
 * Wrap page content in the app chrome.
 *
 * @param {string} pageContent   Raw HTML for the page.
 * @param {string} activePage    Nav id of the current page (see navConfig.js).
 * @param {object} [options]
 * @param {object} [options.user]
 * @param {number} [options.unreadCount=2]
 * @returns {string} HTML
 */
export function createAppShell(pageContent, activePage, { user, unreadCount } = {}) {
  // Prefer the signed-in account; fall back to the sample profile so the
  // shell still renders for the mock-data pages that have not been wired
  // to live data yet.
  const signedIn = userStore.get('user');
  const shellUser = user || (signedIn ? { ...mockUser, ...signedIn } : mockUser);
  // Real unread count, not a hard-coded 2 — the bell dot must agree with the
  // notifications page or one of them is lying.
  const unread = unreadCount ?? getUnreadCount();
  return buildShell(pageContent, activePage, shellUser, unread);
}

function buildShell(pageContent, activePage, user, unreadCount) {
  return `
    <div class="app-layout" data-app-shell>
      ${Sidebar({ activePage, user })}
      ${Topbar({ activePage, user, unreadCount })}

      <main id="main-content" class="app-main" tabindex="-1">
        ${pageContent}
      </main>

      ${MobileNav({ activePage })}

      <div class="sidebar-scrim" data-sidebar-scrim hidden></div>
    </div>
  `;
}

/**
 * Activate the shell's interactive parts. Pages call this from `mount()`.
 * Safe to call when no shell is present.
 *
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup
 */
export function mountAppShell(root = document) {
  const shell = root.querySelector('[data-app-shell]');
  if (!shell) return () => {};

  const sidebar = shell.querySelector('#app-sidebar');
  const scrim = shell.querySelector('[data-sidebar-scrim]');
  const menuBtn = shell.querySelector('[data-sidebar-toggle]');

  const setDrawer = (open) => {
    sidebar?.classList.toggle('app-sidebar--open', open);
    if (scrim) scrim.hidden = !open;
    menuBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  const onMenuClick = () => setDrawer(!sidebar?.classList.contains('app-sidebar--open'));
  const onScrimClick = () => setDrawer(false);

  // Following a link inside the drawer should close it.
  const onSidebarClick = (e) => {
    if (e.target.closest('a')) setDrawer(false);
  };

  const onKeydown = (e) => {
    if (e.key === 'Escape' && sidebar?.classList.contains('app-sidebar--open')) setDrawer(false);
  };

  const onThemeClick = () => toggleTheme();

  const onSearchClick = () => {
    window.location.hash = '#/search';
  };

  // Flush queued progress before tearing down the session, so the last
  // few XP updates are not lost on sign-out.
  const onSignOut = async () => {
    try {
      await flushProgress();
    } catch {
      /* best effort — never block sign-out on a failed sync */
    }
    await signOutUser();
    window.location.hash = '#/signin';
  };

  menuBtn?.addEventListener('click', onMenuClick);
  scrim?.addEventListener('click', onScrimClick);
  sidebar?.addEventListener('click', onSidebarClick);
  shell.querySelector('[data-theme-toggle]')?.addEventListener('click', onThemeClick);
  shell.querySelector('[data-search-trigger]')?.addEventListener('click', onSearchClick);
  shell.querySelector('[data-sign-out]')?.addEventListener('click', onSignOut);
  document.addEventListener('keydown', onKeydown);

  const releaseTooltips = mountTooltips(shell);

  return () => {
    menuBtn?.removeEventListener('click', onMenuClick);
    scrim?.removeEventListener('click', onScrimClick);
    sidebar?.removeEventListener('click', onSidebarClick);
    shell.querySelector('[data-theme-toggle]')?.removeEventListener('click', onThemeClick);
    shell.querySelector('[data-search-trigger]')?.removeEventListener('click', onSearchClick);
    shell.querySelector('[data-sign-out]')?.removeEventListener('click', onSignOut);
    document.removeEventListener('keydown', onKeydown);
    document.body.style.overflow = '';
    releaseTooltips();
  };
}

export default createAppShell;
