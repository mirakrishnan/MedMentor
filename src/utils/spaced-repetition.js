/* ============================================
   MedMentor AI — Spaced Repetition (SM-2)
   SuperMemo 2 algorithm for flashcard scheduling
   ============================================ */

/**
 * SM-2 Algorithm
 * 
 * Quality ratings:
 * 0 - Again (complete failure)
 * 1 - Hard (significant difficulty)
 * 2 - Good (correct with some hesitation)
 * 3 - Easy (perfect recall)
 * 
 * Mapped from our 4-button system:
 * Again → 0, Hard → 1, Good → 2, Easy → 3
 */

/**
 * Calculate next review date and updated card parameters
 * @param {Object} card - { interval, easeFactor, repetitions }
 * @param {number} quality - 0 (Again) to 3 (Easy)
 * @returns {Object} Updated card parameters
 */
export function calculateNextReview(card, quality) {
  // Map our 0-3 scale to SM-2's 0-5 scale
  const sm2Quality = quality <= 0 ? 0 : quality === 1 ? 2 : quality === 2 ? 4 : 5;
  
  let { interval = 1, easeFactor = 2.5, repetitions = 0 } = card;

  if (sm2Quality < 3) {
    // Failed review — reset
    repetitions = 0;
    interval = 1;
  } else {
    // Successful review
    repetitions += 1;
    
    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
  }

  // Update ease factor (minimum 1.3)
  easeFactor = Math.max(1.3, 
    easeFactor + (0.1 - (5 - sm2Quality) * (0.08 + (5 - sm2Quality) * 0.02))
  );

  // Calculate next review date
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    interval,
    easeFactor: Math.round(easeFactor * 100) / 100,
    repetitions,
    nextReview: nextReview.toISOString(),
    lastReviewed: new Date().toISOString()
  };
}

/**
 * Check if a card is due for review
 */
export function isCardDue(card) {
  if (!card.nextReview) return true;
  return new Date(card.nextReview) <= new Date();
}

/**
 * Get due cards from a deck
 */
export function getDueCards(cards) {
  return cards.filter(card => isCardDue(card));
}

/**
 * Sort cards by urgency (most overdue first)
 */
export function sortByUrgency(cards) {
  return [...cards].sort((a, b) => {
    if (!a.nextReview) return -1;
    if (!b.nextReview) return 1;
    return new Date(a.nextReview) - new Date(b.nextReview);
  });
}

/**
 * Get mastery level for a card
 */
export function getMasteryLevel(card) {
  if (card.repetitions >= 5 && card.easeFactor >= 2.5) return 'mastered';
  if (card.repetitions >= 3) return 'learning';
  if (card.repetitions >= 1) return 'reviewing';
  return 'new';
}

/**
 * Get mastery color
 */
export function getMasteryColor(level) {
  const colors = {
    mastered: '#10B981',
    learning: '#3B82F6',
    reviewing: '#F59E0B',
    new: '#94A3B8'
  };
  return colors[level] || colors.new;
}
