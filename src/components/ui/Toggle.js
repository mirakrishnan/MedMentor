/* ============================================
   Toggle — accessible switch
   ============================================ */

import { attrs, classes, escapeHtml, nextId } from './helpers.js';

/**
 * @param {object} options
 * @param {string} [options.name]
 * @param {string} [options.label]     Text beside the switch.
 * @param {boolean} [options.checked]
 * @param {boolean} [options.disabled]
 * @param {string} [options.color]     Track colour when on.
 * @param {string} [options.id]
 * @param {string} [options.className]
 * @param {Record<string,string|number|boolean>} [options.attrs]
 * @returns {string} HTML
 */
export function Toggle({
  name,
  label,
  checked = false,
  disabled = false,
  color,
  id,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const fieldId = id || name || nextId('toggle');

  const inputAttrs = attrs({
    class: 'toggle__input',
    type: 'checkbox',
    role: 'switch',
    id: fieldId,
    name: name || fieldId,
    checked: checked || undefined,
    disabled: disabled || undefined,
    'aria-label': label ? undefined : 'Toggle',
    ...extraAttrs,
  });

  return `
    <label class="${classes('toggle', className)}" for="${escapeHtml(fieldId)}"${
      color ? ` style="--toggle-color:${escapeHtml(color)}"` : ''
    }>
      <input ${inputAttrs} />
      <span class="toggle__track" aria-hidden="true"><span class="toggle__thumb"></span></span>
      ${label ? `<span class="toggle__label">${escapeHtml(label)}</span>` : ''}
    </label>
  `;
}

/**
 * A labelled row: description on the left, switch on the right.
 * @returns {string} HTML
 */
export function ToggleRow({ title, description, ...toggleOptions } = {}) {
  return `
    <div class="toggle-row" style="display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);padding:var(--space-4) 0;border-bottom:1px solid var(--border-secondary)">
      <div>
        <p style="font-weight:var(--font-medium);color:var(--text-primary)">${escapeHtml(title || '')}</p>
        ${
          description
            ? `<p style="font-size:var(--text-sm);color:var(--text-secondary);margin-top:2px">${escapeHtml(
                description
              )}</p>`
            : ''
        }
      </div>
      ${Toggle(toggleOptions)}
    </div>
  `;
}

export default Toggle;
