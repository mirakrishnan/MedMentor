/* ============================================
   Skeleton — loading placeholders
   ============================================ */

import { classes } from './helpers.js';

/**
 * @param {object} options
 * @param {'text'|'title'|'circle'|'card'|'block'} [options.variant='block']
 * @param {string} [options.width]   Any CSS length.
 * @param {string} [options.height]
 * @param {number} [options.lines=1] For variant 'text'.
 * @returns {string} HTML
 */
export function Skeleton({
  variant = 'block',
  width,
  height,
  lines = 1,
  className = '',
} = {}) {
  const style = [width && `width:${width}`, height && `height:${height}`]
    .filter(Boolean)
    .join(';');

  if (variant === 'text' && lines > 1) {
    return Array.from({ length: lines }, (_, i) =>
      // Ragged last line reads more like real text.
      `<div class="skeleton skeleton--text" style="width:${i === lines - 1 ? '70%' : '100%'}"></div>`
    ).join('');
  }

  const cls = classes('skeleton', variant !== 'block' && `skeleton--${variant}`, className);
  return `<div class="${cls}"${style ? ` style="${style}"` : ''}></div>`;
}

/** Placeholder matching the shape of a content card. */
export function SkeletonCard({ className = '' } = {}) {
  return `
    <div class="card card--padded ${className}" aria-hidden="true">
      <div style="display:flex;gap:var(--space-4);align-items:center;margin-bottom:var(--space-4)">
        ${Skeleton({ variant: 'circle', width: '2.5rem', height: '2.5rem' })}
        <div style="flex:1">
          ${Skeleton({ variant: 'title' })}
          ${Skeleton({ variant: 'text', width: '40%' })}
        </div>
      </div>
      ${Skeleton({ variant: 'text', lines: 3 })}
    </div>
  `;
}

/** A grid of skeleton cards, for list-loading states. */
export function SkeletonGrid({ count = 6, columns = 3 } = {}) {
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(${
      columns === 2 ? '20rem' : '16rem'
    },1fr));gap:var(--space-4)" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: count }, () => SkeletonCard()).join('')}
    </div>
  `;
}

export default Skeleton;
