import '../styles/notifications.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { NOTIFICATION_STYLES, relativeAge } from '../data/notifications.js';
import {
  dismissNotification,
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../store.js';
import { icon } from '../utils/dom.js';
import { escapeHtml } from '../components/ui/helpers.js';

/** One row. Rendered on its own so mount() can replace rows in place. */
function NotificationItem(n) {
  const style = NOTIFICATION_STYLES[n.type] || { icon: 'bell', tone: 'blue' };

  return `
    <li class="notification-item${n.read ? '' : ' notification-item--unread'}"
        data-notification="${escapeHtml(n.id)}">
      <button type="button" class="notification-item__main"
              ${n.link ? `data-link="${escapeHtml(n.link)}"` : ''}
              aria-label="${escapeHtml(n.title)}. ${escapeHtml(n.body)}${n.read ? '' : ' (unread)'}">
        <span class="notification-item__dot" aria-hidden="true"></span>
        <span class="notification-item__icon notification-item__icon--${style.tone}" aria-hidden="true">
          ${icon(style.icon, 20)}
        </span>
        <span class="notification-item__body">
          <span class="notification-item__title">${escapeHtml(n.title)}</span>
          <span class="notification-item__text">${escapeHtml(n.body)}</span>
          <span class="notification-item__time">${relativeAge(n.age)}</span>
        </span>
      </button>
      <button type="button" class="notification-item__dismiss"
              data-dismiss="${escapeHtml(n.id)}"
              aria-label="Dismiss: ${escapeHtml(n.title)}">
        ${icon('x', 16)}
      </button>
    </li>
  `;
}

function listMarkup(items) {
  if (!items.length) {
    return `
      <div class="notifications-empty">
        <span class="notifications-empty__icon" aria-hidden="true">${icon('bell', 28)}</span>
        <h2>You're all caught up</h2>
        <p>New achievements, lessons and streak reminders will show up here.</p>
        <a class="btn btn-primary" href="#/dashboard">Back to dashboard</a>
      </div>
    `;
  }
  return `<ul class="notifications-list">${items.map(NotificationItem).join('')}</ul>`;
}

export default {
  render() {
    const items = getNotifications();
    const unread = items.filter((n) => !n.read).length;

    const html = `
      <div class="notifications-page">
        <header class="notifications-header">
          <div>
            <h1>Notifications</h1>
            <p class="notifications-subtitle" data-unread-label>
              ${unread ? `${unread} unread` : 'Stay updated on your learning journey.'}
            </p>
          </div>
          <button type="button" class="btn-link" data-mark-all ${unread ? '' : 'disabled'}>
            Mark all as read
          </button>
        </header>

        <div data-notifications-region aria-live="polite">
          ${listMarkup(items)}
        </div>
      </div>
    `;
    return createAppShell(html, 'notifications');
  },

  mount(root) {
    const scope = root || document;
    const region = scope.querySelector('[data-notifications-region]');
    const markAll = scope.querySelector('[data-mark-all]');
    const label = scope.querySelector('[data-unread-label]');
    if (!region) return;

    /** Re-render the list and header from current state. */
    const refresh = () => {
      const items = getNotifications();
      const unread = items.filter((n) => !n.read).length;
      region.innerHTML = listMarkup(items);
      if (label) {
        label.textContent = unread
          ? `${unread} unread`
          : 'Stay updated on your learning journey.';
      }
      if (markAll) markAll.disabled = unread === 0;
      // The topbar dot is rendered by the shell, so nudge it directly rather
      // than re-rendering the whole page.
      const dot = document.querySelector('.notification-dot');
      if (dot && unread === 0) dot.remove();
    };

    const onClick = (e) => {
      const dismiss = e.target.closest('[data-dismiss]');
      if (dismiss) {
        dismissNotification(dismiss.dataset.dismiss);
        refresh();
        return;
      }

      const main = e.target.closest('.notification-item__main');
      if (!main) return;

      const id = main.closest('[data-notification]')?.dataset.notification;
      if (id) markNotificationRead(id);

      const link = main.dataset.link;
      if (link) {
        window.location.hash = link.replace(/^#/, '');
      } else {
        refresh();
      }
    };

    region.addEventListener('click', onClick);
    this._onClick = onClick;
    this._region = region;

    if (markAll) {
      const onMarkAll = () => {
        markAllNotificationsRead();
        refresh();
      };
      markAll.addEventListener('click', onMarkAll);
      this._markAll = markAll;
      this._onMarkAll = onMarkAll;
    }
  },

  unmount() {
    this._region?.removeEventListener('click', this._onClick);
    this._markAll?.removeEventListener('click', this._onMarkAll);
    this._region = this._markAll = this._onClick = this._onMarkAll = null;
  },
};
