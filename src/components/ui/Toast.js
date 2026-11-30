/* ============================================
   Toast — transient notifications
   ============================================ */

import { icon } from '../../utils/dom.js';
import { classes, escapeHtml, prefersReducedMotion } from './helpers.js';

const ICON_FOR = {
  success: 'check-circle',
  error: 'x-circle',
  warning: 'alert-triangle',
  info: 'info',
};

let region = null;

function getRegion() {
  if (region?.isConnected) return region;
  region = document.createElement('div');
  region.className = 'toast-region';
  region.setAttribute('role', 'region');
  region.setAttribute('aria-label', 'Notifications');
  document.body.appendChild(region);
  return region;
}

/**
 * Show a toast.
 *
 * @param {object} options
 * @param {string} [options.title]
 * @param {string} options.message
 * @param {'success'|'error'|'warning'|'info'} [options.variant='info']
 * @param {number} [options.duration=4000]  0 keeps it until dismissed.
 * @returns {{ dismiss: () => void }}
 */
export function toast({ title, message = '', variant = 'info', duration = 4000 } = {}) {
  const host = getRegion();

  const el = document.createElement('div');
  el.className = classes('toast', `toast--${variant}`);
  // Errors interrupt; everything else waits for a pause in speech.
  el.setAttribute('role', variant === 'error' ? 'alert' : 'status');
  el.setAttribute('aria-live', variant === 'error' ? 'assertive' : 'polite');
  el.innerHTML = `
    <span class="toast__icon">${icon(ICON_FOR[variant] || 'info', 18)}</span>
    <div class="toast__body">
      ${title ? `<p class="toast__title">${escapeHtml(title)}</p>` : ''}
      ${message ? `<p class="toast__message">${escapeHtml(message)}</p>` : ''}
    </div>
    <button type="button" class="toast__close" aria-label="Dismiss notification">${icon('x', 16)}</button>
  `;

  if (prefersReducedMotion()) el.style.animation = 'none';

  let timer = null;

  function dismiss() {
    if (!el.isConnected) return;
    clearTimeout(timer);
    if (prefersReducedMotion()) {
      el.remove();
      return;
    }
    el.classList.add('toast--leaving');
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }

  el.querySelector('.toast__close').addEventListener('click', dismiss);

  // Pause the auto-dismiss while the pointer rests on the toast.
  if (duration > 0) {
    const start = () => {
      timer = setTimeout(dismiss, duration);
    };
    el.addEventListener('mouseenter', () => clearTimeout(timer));
    el.addEventListener('mouseleave', start);
    start();
  }

  host.appendChild(el);
  return { dismiss };
}

export const toastSuccess = (message, title) => toast({ message, title, variant: 'success' });
export const toastError = (message, title) => toast({ message, title, variant: 'error' });
export const toastWarning = (message, title) => toast({ message, title, variant: 'warning' });
export const toastInfo = (message, title) => toast({ message, title, variant: 'info' });

export default toast;
