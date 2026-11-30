/* ============================================
   Tooltip — hover/focus bubble
   Attach via data-tooltip="text" on any element,
   then call mountTooltips().
   ============================================ */

import { escapeHtml, nextId } from './helpers.js';

/**
 * Wrap content in a tooltip trigger.
 *
 * @param {object} options
 * @param {string} options.content   Trigger HTML (or text).
 * @param {string} options.text      Tooltip body.
 * @param {'top'|'bottom'} [options.placement='top']
 * @param {boolean} [options.underline]  Dotted underline hint (for key terms).
 * @returns {string} HTML
 */
export function Tooltip({ content = '', text = '', placement = 'top', underline = false } = {}) {
  return `<span class="${underline ? 'has-tooltip' : ''}" data-tooltip="${escapeHtml(
    text
  )}" data-tooltip-placement="${placement}" tabindex="0">${content}</span>`;
}

let bubble = null;
let activeTrigger = null;

function getBubble() {
  if (bubble?.isConnected) return bubble;
  bubble = document.createElement('div');
  bubble.className = 'tooltip-bubble';
  bubble.setAttribute('role', 'tooltip');
  bubble.id = nextId('tooltip');
  document.body.appendChild(bubble);
  return bubble;
}

function show(trigger) {
  const text = trigger.dataset.tooltip;
  if (!text) return;

  const el = getBubble();
  el.textContent = text;
  el.classList.add('tooltip-bubble--visible');
  trigger.setAttribute('aria-describedby', el.id);
  activeTrigger = trigger;

  // Measure after the text is set so the size is correct.
  const rect = trigger.getBoundingClientRect();
  const bubbleRect = el.getBoundingClientRect();
  const gap = 8;
  const placement = trigger.dataset.tooltipPlacement || 'top';

  let top =
    placement === 'bottom' ? rect.bottom + gap : rect.top - bubbleRect.height - gap;
  let left = rect.left + rect.width / 2 - bubbleRect.width / 2;

  // Flip if it would run off the top, and keep it inside the viewport.
  if (top < gap) top = rect.bottom + gap;
  left = Math.max(gap, Math.min(left, window.innerWidth - bubbleRect.width - gap));

  el.style.top = `${top}px`;
  el.style.left = `${left}px`;
}

function hide() {
  if (bubble) bubble.classList.remove('tooltip-bubble--visible');
  activeTrigger?.removeAttribute('aria-describedby');
  activeTrigger = null;
}

/**
 * Enable tooltips for every `[data-tooltip]` under `root`.
 * Delegated, so markup added later still works.
 *
 * @param {ParentNode|Document} [root=document]
 * @returns {() => void} cleanup
 */
export function mountTooltips(root = document) {
  const host = root instanceof Document ? document.body : root;

  const onOver = (e) => {
    const trigger = e.target.closest?.('[data-tooltip]');
    if (trigger) show(trigger);
  };
  const onOut = (e) => {
    if (e.target.closest?.('[data-tooltip]')) hide();
  };
  const onKeydown = (e) => {
    if (e.key === 'Escape') hide();
  };

  host.addEventListener('mouseover', onOver);
  host.addEventListener('mouseout', onOut);
  host.addEventListener('focusin', onOver);
  host.addEventListener('focusout', onOut);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', hide, true);

  return () => {
    host.removeEventListener('mouseover', onOver);
    host.removeEventListener('mouseout', onOut);
    host.removeEventListener('focusin', onOver);
    host.removeEventListener('focusout', onOut);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('scroll', hide, true);
    hide();
  };
}

export default Tooltip;
