/* ============================================
   Progress — linear bar and circular ring
   ============================================ */

import { attrs, classes, escapeHtml } from './helpers.js';

const clampPercent = (n) => Math.max(0, Math.min(100, Number(n) || 0));

/**
 * Linear progress bar.
 *
 * @param {object} options
 * @param {number} options.value            0–100.
 * @param {string} [options.label]          Shown above the bar.
 * @param {string} [options.valueLabel]     Right-aligned text; defaults to "N%".
 * @param {boolean} [options.showValue=true]
 * @param {'sm'|'md'|'lg'} [options.size='md']
 * @param {'brand'|'success'|'warning'|'error'} [options.tone='brand']
 * @param {string} [options.className]
 * @returns {string} HTML
 */
export function ProgressBar({
  value = 0,
  label,
  valueLabel,
  showValue = true,
  size = 'md',
  tone = 'brand',
  className = '',
  attrs: extraAttrs = {},
} = {}) {
  const pct = clampPercent(value);
  const meta =
    label || showValue
      ? `<div class="progress__meta">
          ${label ? `<span class="progress__label">${escapeHtml(label)}</span>` : '<span></span>'}
          ${
            showValue
              ? `<span class="progress__value">${escapeHtml(valueLabel ?? `${Math.round(pct)}%`)}</span>`
              : ''
          }
        </div>`
      : '';

  const barAttrs = attrs({
    class: classes('progress', size !== 'md' && `progress--${size}`, className),
    role: 'progressbar',
    'aria-valuenow': Math.round(pct),
    'aria-valuemin': 0,
    'aria-valuemax': 100,
    'aria-label': label || undefined,
    ...extraAttrs,
  });

  return `
    <div class="progress-wrap">
      ${meta}
      <div ${barAttrs}>
        <div class="progress__fill${
          tone !== 'brand' ? ` progress__fill--${tone}` : ''
        }" style="width: ${pct}%"></div>
      </div>
    </div>
  `;
}

/**
 * Circular progress ring.
 *
 * @param {object} options
 * @param {number} options.value       0–100.
 * @param {number} [options.size=120]  Diameter in px.
 * @param {number} [options.stroke=10]
 * @param {string} [options.valueText] Centre text; defaults to "N%".
 * @param {string} [options.caption]   Small text under the value.
 * @param {string} [options.color]     Stroke colour; defaults to the brand teal.
 * @returns {string} HTML
 */
export function ProgressRing({
  value = 0,
  size = 120,
  stroke = 10,
  valueText,
  caption,
  color,
  className = '',
} = {}) {
  const pct = clampPercent(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct / 100);
  const center = size / 2;
  const fontSize = size >= 120 ? 'var(--text-2xl)' : size >= 80 ? 'var(--text-lg)' : 'var(--text-sm)';

  return `
    <div class="${classes('ring', className)}"
         style="width:${size}px;height:${size}px"
         role="progressbar"
         aria-valuenow="${Math.round(pct)}"
         aria-valuemin="0"
         aria-valuemax="100"${caption ? ` aria-label="${escapeHtml(caption)}"` : ''}>
      <svg class="ring__svg" width="${size}" height="${size}" aria-hidden="true">
        <circle class="ring__track"
                cx="${center}" cy="${center}" r="${radius}"
                stroke-width="${stroke}" />
        <circle class="ring__indicator"
                cx="${center}" cy="${center}" r="${radius}"
                stroke-width="${stroke}"
                stroke-dasharray="${circumference.toFixed(2)}"
                stroke-dashoffset="${offset.toFixed(2)}"
                ${color ? `style="stroke:${escapeHtml(color)}"` : ''} />
      </svg>
      <div class="ring__content">
        <span class="ring__value" style="font-size:${fontSize}">${escapeHtml(
          valueText ?? `${Math.round(pct)}%`
        )}</span>
        ${caption ? `<span class="ring__caption">${escapeHtml(caption)}</span>` : ''}
      </div>
    </div>
  `;
}

/**
 * Animate a rendered ring from 0 to its value once it scrolls into view.
 * @param {HTMLElement} root  Element containing one or more `.ring`s.
 */
export function animateRings(root = document) {
  const rings = root.querySelectorAll('.ring');
  if (!rings.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const indicator = entry.target.querySelector('.ring__indicator');
        if (indicator) {
          const target = indicator.getAttribute('stroke-dashoffset');
          if (reduce) {
            indicator.style.transition = 'none';
          } else {
            indicator.style.strokeDashoffset = indicator.getAttribute('stroke-dasharray');
            // Next frame, transition to the real value.
            requestAnimationFrame(() => {
              indicator.style.strokeDashoffset = target;
            });
          }
        }
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.3 }
  );

  rings.forEach((r) => observer.observe(r));
}

export default ProgressBar;
