/* ============================================
   Paywall

   Shown wherever Pro content is reached. States
   plainly what is locked and what unlocking gives,
   without dark patterns: the free tier is named,
   the price is shown, and nothing here collects a
   card — checkout is Stripe's hosted page.
   ============================================ */

import { CHECKOUT_URL, FREE_DAILY_QUESTIONS, PLANS } from '../../config/plans.js';
import { icon } from '../../utils/dom.js';
import { escapeHtml } from './helpers.js';

/**
 * @param {object} options
 * @param {string} options.title
 * @param {string|null} [options.reason]   What specifically is locked.
 * @param {boolean} [options.compact]      Inline variant for cards.
 * @returns {string} HTML
 */
export function Paywall({ title, reason = null, compact = false } = {}) {
  const pro = PLANS.pro;

  if (compact) {
    return `
      <div class="paywall paywall--compact">
        <span class="paywall__lock" aria-hidden="true">${icon('lock', 16)}</span>
        <span>${escapeHtml(reason || 'Pro')}</span>
        <a class="paywall__link" href="#/subscription">Upgrade</a>
      </div>
    `;
  }

  return `
    <div class="paywall">
      <span class="paywall__lock paywall__lock--large" aria-hidden="true">${icon('lock', 28)}</span>
      <h2>${escapeHtml(title || 'This is a Pro feature')}</h2>
      ${reason ? `<p class="paywall__reason">${escapeHtml(reason)}</p>` : ''}

      <ul class="paywall__features">
        ${pro.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
      </ul>

      <p class="paywall__price">
        <strong>$${pro.price}</strong> / ${escapeHtml(pro.period)}
      </p>

      <div class="paywall__actions">
        <a class="btn btn-primary" href="#/subscription">See plans</a>
        <a class="btn btn-outline" href="#/quizzes">Keep practising free</a>
      </div>

      <p class="paywall__footnote">
        Free includes foundation questions across every subject and
        ${FREE_DAILY_QUESTIONS} practice questions a day.
      </p>
      ${CHECKOUT_URL ? '' : '<!-- checkout not configured; see PREMIUM.md -->'}
    </div>
  `;
}

/**
 * Banner shown when the day's free practice allowance is spent.
 *
 * @returns {string} HTML
 */
export function DailyLimitReached() {
  return `
    <div class="paywall">
      <span class="paywall__lock paywall__lock--large" aria-hidden="true">${icon('clock', 28)}</span>
      <h2>That's today's ${FREE_DAILY_QUESTIONS} questions</h2>
      <p class="paywall__reason">
        Your free allowance resets at midnight. Pro removes the daily limit
        and opens the intermediate and advanced questions.
      </p>
      <div class="paywall__actions">
        <a class="btn btn-primary" href="#/subscription">See plans</a>
        <a class="btn btn-outline" href="#/dashboard">Back to dashboard</a>
      </div>
    </div>
  `;
}
