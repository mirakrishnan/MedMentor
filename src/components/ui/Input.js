/* ============================================
   Input / Textarea / Select + password strength
   ============================================ */

import { icon } from '../../utils/dom.js';
import { attrs, classes, escapeHtml, nextId } from './helpers.js';

/**
 * @param {object} options
 * @param {string} [options.name]
 * @param {string} [options.label]
 * @param {string} [options.type='text']
 * @param {string} [options.placeholder]
 * @param {string} [options.value]
 * @param {string} [options.hint]        Helper text below the control.
 * @param {string} [options.error]       Error text; also flips the control to the error style.
 * @param {string} [options.iconLeft]    Icon name from utils/dom.js.
 * @param {string} [options.iconRight]
 * @param {string} [options.iconRightId] Makes the right icon an interactive button with this id.
 * @param {boolean} [options.required]
 * @param {boolean} [options.disabled]
 * @param {string} [options.id]
 * @param {string} [options.className]
 * @param {Record<string,string|number|boolean>} [options.attrs]
 * @returns {string} HTML
 */
export function Input({
  name,
  label,
  type = 'text',
  placeholder = '',
  value = '',
  hint,
  error,
  iconLeft,
  iconRight,
  iconRightId,
  required = false,
  disabled = false,
  id,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const fieldId = id || name || nextId('input');
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  const controlAttrs = attrs({
    class: classes(
      'input',
      iconLeft && 'input--with-icon-left',
      iconRight && 'input--with-icon-right',
      error && 'input--error',
      className
    ),
    id: fieldId,
    name: name || fieldId,
    type,
    placeholder,
    value,
    required: required || undefined,
    disabled: disabled || undefined,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    ...extraAttrs,
  });

  const rightIcon = iconRight
    ? iconRightId
      ? `<button type="button" id="${escapeHtml(iconRightId)}" class="field__icon field__icon--right field__icon--button" aria-label="Toggle">${icon(iconRight, 18)}</button>`
      : `<span class="field__icon field__icon--right">${icon(iconRight, 18)}</span>`
    : '';

  return `
    <div class="field">
      ${
        label
          ? `<label class="field__label" for="${escapeHtml(fieldId)}">${escapeHtml(label)}${
              required ? '<span class="field__required" aria-hidden="true"> *</span>' : ''
            }</label>`
          : ''
      }
      <div class="field__control">
        ${iconLeft ? `<span class="field__icon field__icon--left">${icon(iconLeft, 18)}</span>` : ''}
        <input ${controlAttrs} />
        ${rightIcon}
      </div>
      ${error ? `<p class="field__error" id="${escapeHtml(errorId)}">${escapeHtml(error)}</p>` : ''}
      ${hint && !error ? `<p class="field__hint" id="${escapeHtml(hintId)}">${escapeHtml(hint)}</p>` : ''}
    </div>
  `;
}

/**
 * Multi-line variant. Same options as Input, plus `rows`.
 * @returns {string} HTML
 */
export function Textarea({
  name,
  label,
  placeholder = '',
  value = '',
  hint,
  error,
  rows = 4,
  required = false,
  disabled = false,
  id,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const fieldId = id || name || nextId('textarea');
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  const controlAttrs = attrs({
    class: classes('input', 'textarea', error && 'input--error', className),
    id: fieldId,
    name: name || fieldId,
    rows,
    placeholder,
    required: required || undefined,
    disabled: disabled || undefined,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': [errorId, hintId].filter(Boolean).join(' ') || undefined,
    ...extraAttrs,
  });

  return `
    <div class="field">
      ${
        label
          ? `<label class="field__label" for="${escapeHtml(fieldId)}">${escapeHtml(label)}${
              required ? '<span class="field__required" aria-hidden="true"> *</span>' : ''
            }</label>`
          : ''
      }
      <textarea ${controlAttrs}>${escapeHtml(value)}</textarea>
      ${error ? `<p class="field__error" id="${escapeHtml(errorId)}">${escapeHtml(error)}</p>` : ''}
      ${hint && !error ? `<p class="field__hint" id="${escapeHtml(hintId)}">${escapeHtml(hint)}</p>` : ''}
    </div>
  `;
}

/**
 * @param {object} options
 * @param {Array<{value:string,label:string}>} options.options
 * @returns {string} HTML
 */
export function Select({
  name,
  label,
  options = [],
  value = '',
  hint,
  required = false,
  disabled = false,
  id,
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const fieldId = id || name || nextId('select');

  const controlAttrs = attrs({
    class: classes('input', className),
    id: fieldId,
    name: name || fieldId,
    required: required || undefined,
    disabled: disabled || undefined,
    ...extraAttrs,
  });

  const opts = options
    .map(
      (o) =>
        `<option value="${escapeHtml(o.value)}"${o.value === value ? ' selected' : ''}>${escapeHtml(
          o.label
        )}</option>`
    )
    .join('');

  return `
    <div class="field">
      ${label ? `<label class="field__label" for="${escapeHtml(fieldId)}">${escapeHtml(label)}</label>` : ''}
      <select ${controlAttrs}>${opts}</select>
      ${hint ? `<p class="field__hint">${escapeHtml(hint)}</p>` : ''}
    </div>
  `;
}

const STRENGTH_LEVELS = ['weak', 'weak', 'fair', 'good', 'strong'];

/**
 * Score a password 0–4 and describe it.
 * @returns {{score:number, level:string, label:string}}
 */
export function scorePassword(password = '') {
  if (!password) return { score: 0, level: 'weak', label: '' };

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  score = Math.min(score, 4);
  const level = STRENGTH_LEVELS[score];
  const label = { weak: 'Weak', fair: 'Fair', good: 'Good', strong: 'Strong' }[level];
  return { score, level, label };
}

/**
 * Markup for the strength meter. Call `updateStrengthMeter` on input.
 * @returns {string} HTML
 */
export function StrengthMeter({ id = 'password-strength' } = {}) {
  const segs = Array.from({ length: 4 }, () => '<span class="strength__seg"></span>').join('');
  return `
    <div class="strength" id="${escapeHtml(id)}" aria-live="polite">
      <div class="strength__track">${segs}</div>
      <span class="strength__label"></span>
    </div>
  `;
}

/**
 * Paint an existing strength meter for the given password.
 * @param {HTMLElement} root  The `.strength` element.
 */
export function updateStrengthMeter(root, password) {
  if (!root) return;
  const { score, level, label } = scorePassword(password);
  const segs = root.querySelectorAll('.strength__seg');

  segs.forEach((seg, i) => {
    seg.className = 'strength__seg';
    if (i < score) seg.classList.add(`strength__seg--on-${level}`);
  });

  const labelEl = root.querySelector('.strength__label');
  if (labelEl) labelEl.textContent = password ? `${label} password` : '';
}

export default Input;
