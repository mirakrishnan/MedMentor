/* ============================================
   Modal — focus-trapped dialog
   Imperative: openModal() mounts and returns a
   handle with .close().
   ============================================ */

import { icon } from '../../utils/dom.js';
import { classes, escapeHtml, nextId, prefersReducedMotion, trapFocus } from './helpers.js';

/**
 * Open a modal dialog.
 *
 * @param {object} options
 * @param {string} [options.title]
 * @param {string} [options.description]
 * @param {string} options.body            Raw HTML.
 * @param {string} [options.footer]        Raw HTML (typically Buttons).
 * @param {'sm'|'md'|'lg'|'full'} [options.size='md']
 * @param {boolean} [options.closeOnBackdrop=true]
 * @param {boolean} [options.showClose=true]
 * @param {(root: HTMLElement, close: () => void) => void} [options.onMount]
 * @param {() => void} [options.onClose]
 * @returns {{ close: () => void, root: HTMLElement }}
 */
export function openModal({
  title,
  description,
  body = '',
  footer = '',
  size = 'md',
  closeOnBackdrop = true,
  showClose = true,
  onMount,
  onClose,
} = {}) {
  const titleId = nextId('modal-title');
  const descId = nextId('modal-desc');
  const previouslyFocused = document.activeElement;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="${classes('modal', size !== 'md' && `modal--${size}`)}"
         role="dialog"
         aria-modal="true"
         ${title ? `aria-labelledby="${titleId}"` : ''}
         ${description ? `aria-describedby="${descId}"` : ''}>
      ${
        title || showClose
          ? `<div class="modal__header">
              <div>
                ${title ? `<h2 class="modal__title" id="${titleId}">${escapeHtml(title)}</h2>` : ''}
                ${
                  description
                    ? `<p class="modal__description" id="${descId}">${escapeHtml(description)}</p>`
                    : ''
                }
              </div>
              ${
                showClose
                  ? `<button type="button" class="modal__close" data-modal-close aria-label="Close dialog">${icon(
                      'x',
                      18
                    )}</button>`
                  : ''
              }
            </div>`
          : ''
      }
      <div class="modal__body">${body}</div>
      ${footer ? `<div class="modal__footer">${footer}</div>` : ''}
    </div>
  `;

  if (prefersReducedMotion()) {
    backdrop.style.animation = 'none';
    const panel = backdrop.querySelector('.modal');
    if (panel) panel.style.animation = 'none';
  }

  // Keep background content from scrolling behind the dialog.
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  document.body.appendChild(backdrop);

  const releaseFocus = trapFocus(backdrop);

  function close() {
    if (!backdrop.isConnected) return;
    releaseFocus();
    document.removeEventListener('keydown', onKeydown);
    backdrop.remove();
    document.body.style.overflow = previousOverflow;
    if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    onClose?.();
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  }

  document.addEventListener('keydown', onKeydown);

  backdrop.addEventListener('click', (e) => {
    if (e.target.closest('[data-modal-close]')) {
      close();
      return;
    }
    if (closeOnBackdrop && e.target === backdrop) close();
  });

  // Move focus into the dialog.
  const firstFocusable = backdrop.querySelector(
    'button:not([disabled]), a[href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  (firstFocusable || backdrop.querySelector('.modal'))?.focus?.();

  onMount?.(backdrop, close);

  return { close, root: backdrop };
}

/**
 * Confirmation dialog. Resolves true on confirm, false otherwise.
 * @returns {Promise<boolean>}
 */
export function confirmModal({
  title = 'Are you sure?',
  message = '',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
} = {}) {
  return new Promise((resolve) => {
    let settled = false;
    const settle = (value) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    const handle = openModal({
      title,
      size: 'sm',
      body: message ? `<p>${escapeHtml(message)}</p>` : '',
      footer: `
        <button type="button" class="btn btn--secondary btn--md" data-confirm="no">${escapeHtml(
          cancelLabel
        )}</button>
        <button type="button" class="btn btn--${
          danger ? 'danger' : 'primary'
        } btn--md" data-confirm="yes">${escapeHtml(confirmLabel)}</button>
      `,
      onMount(root, close) {
        root.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-confirm]');
          if (!btn) return;
          settle(btn.dataset.confirm === 'yes');
          close();
        });
      },
      onClose: () => settle(false),
    });

    return handle;
  });
}

export default openModal;
