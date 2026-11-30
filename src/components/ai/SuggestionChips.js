/* ============================================
   SuggestionChips — quick prompts for the tutor
   ============================================ */

import { icon } from '../../utils/dom.js';
import { escapeHtml } from '../ui/helpers.js';

/** Default quick actions offered above the composer. */
export const DEFAULT_SUGGESTIONS = [
  { id: 'explain', label: 'Explain a concept', iconName: 'lightbulb', prompt: 'Explain ' },
  { id: 'quiz', label: 'Quiz me', iconName: 'target', prompt: 'Quiz me on ' },
  { id: 'mnemonic', label: 'Create mnemonic', iconName: 'sparkles', prompt: 'Give me a mnemonic for ' },
  { id: 'simplify', label: 'Simplify this', iconName: 'zap', prompt: 'Explain in simple terms: ' },
  { id: 'clinical', label: 'Clinical case', iconName: 'stethoscope', prompt: 'Give me a clinical case about ' },
  { id: 'plan', label: 'Study plan', iconName: 'calendar', prompt: 'Build me a study plan for ' },
];

/**
 * @param {object} options
 * @param {Array<{id:string,label:string,iconName?:string,prompt?:string}>} [options.suggestions]
 * @param {string} [options.ariaLabel='Suggested prompts']
 * @returns {string} HTML
 */
export function SuggestionChips({
  suggestions = DEFAULT_SUGGESTIONS,
  ariaLabel = 'Suggested prompts',
} = {}) {
  if (!suggestions.length) return '';

  return `
    <div class="suggestion-chips no-scrollbar" role="group" aria-label="${escapeHtml(ariaLabel)}">
      ${suggestions
        .map(
          (s) => `
        <button type="button"
                class="chip"
                data-suggestion="${escapeHtml(s.id)}"
                data-prompt="${escapeHtml(s.prompt || s.label)}">
          ${s.iconName ? icon(s.iconName, 14) : ''}
          <span>${escapeHtml(s.label)}</span>
        </button>`
        )
        .join('')}
    </div>
  `;
}

/**
 * @param {HTMLElement} root
 * @param {(prompt: string, id: string) => void} onSelect
 * @returns {() => void} cleanup
 */
export function mountSuggestionChips(root, onSelect) {
  const container = root?.querySelector('.suggestion-chips');
  if (!container) return () => {};

  const onClick = (e) => {
    const chip = e.target.closest('[data-suggestion]');
    if (chip) onSelect?.(chip.dataset.prompt, chip.dataset.suggestion);
  };

  container.addEventListener('click', onClick);
  return () => container.removeEventListener('click', onClick);
}

export default SuggestionChips;
