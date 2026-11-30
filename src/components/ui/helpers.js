/* ============================================
   Shared helpers for the UI component library
   ============================================ */

/** Join truthy class names. */
export function classes(...parts) {
  return parts.filter(Boolean).join(' ');
}

/**
 * Escape a value for interpolation into HTML text or a quoted attribute.
 * Every component runs user/content-supplied strings through this.
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Build an attribute string from an object.
 * `null`/`undefined`/`false` values are dropped; `true` renders a bare attribute.
 */
export function attrs(map = {}) {
  return Object.entries(map)
    .filter(([, v]) => v !== null && v !== undefined && v !== false)
    .map(([k, v]) => (v === true ? k : `${k}="${escapeHtml(v)}"`))
    .join(' ');
}

/** Monotonic id generator for aria wiring. */
let uid = 0;
export function nextId(prefix = 'mm') {
  uid += 1;
  return `${prefix}-${uid}`;
}

/** True when the user has asked for reduced motion. */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Trap Tab focus inside `container`. Returns a cleanup function.
 * Used by Modal and the mobile drawer.
 */
export function trapFocus(container) {
  const SELECTOR =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function onKeydown(e) {
    if (e.key !== 'Tab') return;
    const focusable = [...container.querySelectorAll(SELECTOR)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  container.addEventListener('keydown', onKeydown);
  return () => container.removeEventListener('keydown', onKeydown);
}
