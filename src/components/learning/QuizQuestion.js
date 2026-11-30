/* ============================================
   QuizQuestion — question stem, answer cards,
   and post-answer feedback
   ============================================ */

import { icon } from '../../utils/dom.js';
import { classes, escapeHtml } from '../ui/helpers.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * @param {object} options
 * @param {object} options.question   { id, text, options[], correctIndex, explanation }
 * @param {number} options.index      Zero-based position.
 * @param {number} options.total
 * @param {number|null} [options.selectedIndex]  Set once answered.
 * @param {boolean} [options.revealed=false]     Show correctness + explanation.
 * @returns {string} HTML
 */
export function QuizQuestion({
  question,
  index = 0,
  total = 1,
  selectedIndex = null,
  revealed = false,
} = {}) {
  if (!question) return '';

  const { text, options = [], correctIndex, explanation } = question;
  const isCorrect = selectedIndex === correctIndex;

  const answers = options
    .map((option, i) => {
      let state = '';
      if (revealed) {
        if (i === correctIndex) state = 'quiz-answer--correct';
        else if (i === selectedIndex) state = 'quiz-answer--wrong';
        else state = 'quiz-answer--muted';
      } else if (i === selectedIndex) {
        state = 'quiz-answer--selected';
      }

      const mark =
        revealed && i === correctIndex
          ? icon('check', 18)
          : revealed && i === selectedIndex
            ? icon('x', 18)
            : '';

      return `
        <button type="button"
                class="${classes('quiz-answer', state)}"
                data-answer-index="${i}"
                ${revealed ? 'disabled' : ''}
                aria-pressed="${i === selectedIndex}">
          <span class="quiz-answer__letter" aria-hidden="true">${LETTERS[i] || i + 1}</span>
          <span class="quiz-answer__text">${escapeHtml(option)}</span>
          <span class="quiz-answer__mark">${mark}</span>
        </button>
      `;
    })
    .join('');

  return `
    <div class="quiz-question" data-question-id="${escapeHtml(question.id || index)}">
      <p class="quiz-question__counter">Question ${index + 1} of ${total}</p>
      <h2 class="quiz-question__stem">${escapeHtml(text)}</h2>

      <div class="quiz-answers" role="group" aria-label="Answer options">
        ${answers}
      </div>

      ${
        revealed
          ? `<div class="quiz-feedback ${
              isCorrect ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'
            }" role="status" aria-live="polite">
              <div class="quiz-feedback__head">
                ${icon(isCorrect ? 'check-circle' : 'x-circle', 20)}
                <strong>${isCorrect ? 'Correct' : 'Not quite'}</strong>
              </div>
              ${
                explanation
                  ? `<p class="quiz-feedback__text">${escapeHtml(explanation)}</p>`
                  : ''
              }
            </div>`
          : ''
      }
    </div>
  `;
}

/**
 * Row of dots showing per-question status.
 * @param {{total:number, current:number, results:Array<boolean|null>}} options
 * @returns {string} HTML
 */
export function QuizProgressDots({ total = 0, current = 0, results = [] } = {}) {
  const dots = Array.from({ length: total }, (_, i) => {
    const result = results[i];
    const state =
      result === true
        ? 'quiz-dot--correct'
        : result === false
          ? 'quiz-dot--wrong'
          : i === current
            ? 'quiz-dot--current'
            : '';
    return `<span class="${classes('quiz-dot', state)}"></span>`;
  }).join('');

  return `<div class="quiz-dots" role="progressbar" aria-valuenow="${current + 1}" aria-valuemin="1" aria-valuemax="${total}" aria-label="Question ${current + 1} of ${total}">${dots}</div>`;
}

export default QuizQuestion;
