/* ============================================
   Flashcard — 3D flip card + SM-2 rating bar
   ============================================ */

import { icon } from '../../utils/dom.js';
import { classes, escapeHtml } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {object} options.card       { id, front, back, difficulty }
 * @param {boolean} [options.flipped=false]
 * @param {string} [options.deckTitle]
 * @returns {string} HTML
 */
export function Flashcard({ card, flipped = false, deckTitle, className = '' } = {}) {
  if (!card) return '';

  return `
    <div class="${classes('flashcard', flipped && 'flashcard--flipped', className)}"
         data-card-id="${escapeHtml(card.id)}"
         role="button"
         tabindex="0"
         aria-live="polite"
         aria-label="Flashcard. Press Enter or Space to reveal the answer.">
      <div class="flashcard__inner">
        <div class="flashcard__face flashcard__face--front">
          ${deckTitle ? `<span class="flashcard__deck">${escapeHtml(deckTitle)}</span>` : ''}
          <p class="flashcard__text">${escapeHtml(card.front)}</p>
          <span class="flashcard__hint">${icon('rotate-3d', 14)} Tap to flip</span>
        </div>
        <div class="flashcard__face flashcard__face--back">
          <p class="flashcard__text flashcard__text--answer">${escapeHtml(card.back)}</p>
        </div>
      </div>
    </div>
  `;
}

/** SM-2 grades, worst to best. */
export const RATINGS = [
  { grade: 0, label: 'Again', hint: '<1 min', tone: 'error' },
  { grade: 3, label: 'Hard', hint: 'Soon', tone: 'warning' },
  { grade: 4, label: 'Good', hint: 'On track', tone: 'info' },
  { grade: 5, label: 'Easy', hint: 'Later', tone: 'success' },
];

/**
 * Rating buttons shown once the answer is revealed.
 * @returns {string} HTML
 */
export function FlashcardRating({ disabled = false } = {}) {
  return `
    <div class="flashcard-rating" role="group" aria-label="How well did you know this?">
      ${RATINGS.map(
        (r) => `
        <button type="button"
                class="flashcard-rating__btn flashcard-rating__btn--${r.tone}"
                data-grade="${r.grade}"
                ${disabled ? 'disabled' : ''}>
          <span class="flashcard-rating__label">${escapeHtml(r.label)}</span>
          <span class="flashcard-rating__hint">${escapeHtml(r.hint)}</span>
        </button>`
      ).join('')}
    </div>
  `;
}

/**
 * Wire up flip-on-click/keyboard and swipe gestures.
 *
 * @param {HTMLElement} cardEl
 * @param {object} handlers
 * @param {() => void} [handlers.onFlip]
 * @param {(grade: number) => void} [handlers.onSwipe]  0 for left (Again), 5 for right (Easy).
 * @returns {() => void} cleanup
 */
export function mountFlashcard(cardEl, { onFlip, onSwipe } = {}) {
  if (!cardEl) return () => {};

  const flip = () => {
    cardEl.classList.toggle('flashcard--flipped');
    onFlip?.(cardEl.classList.contains('flashcard--flipped'));
  };

  const onClick = () => flip();
  const onKeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  };

  // --- Swipe ---
  let startX = 0;
  let startY = 0;
  let tracking = false;
  const THRESHOLD = 70;

  const onPointerDown = (e) => {
    tracking = true;
    startX = e.clientX;
    startY = e.clientY;
  };

  const onPointerUp = (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    // Ignore mostly-vertical drags so page scrolling still works.
    if (Math.abs(dx) < THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    onSwipe?.(dx > 0 ? 5 : 0);
  };

  cardEl.addEventListener('click', onClick);
  cardEl.addEventListener('keydown', onKeydown);
  cardEl.addEventListener('pointerdown', onPointerDown);
  cardEl.addEventListener('pointerup', onPointerUp);
  cardEl.addEventListener('pointercancel', () => {
    tracking = false;
  });

  return () => {
    cardEl.removeEventListener('click', onClick);
    cardEl.removeEventListener('keydown', onKeydown);
    cardEl.removeEventListener('pointerdown', onPointerDown);
    cardEl.removeEventListener('pointerup', onPointerUp);
  };
}

export default Flashcard;
