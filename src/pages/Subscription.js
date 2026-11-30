import '../styles/subscription.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { BILLING_PORTAL_URL, CHECKOUT_URL, PLANS } from '../config/plans.js';
import { currentPlan, isPro } from '../services/entitlements.js';
import { userStore } from '../store.js';
import { icon } from '../utils/dom.js';
import { escapeHtml } from '../components/ui/helpers.js';

function FeatureList(items, { off = false } = {}) {
  if (!items.length) return '';
  return `
    <ul class="plan-card__list${off ? ' plan-card__list--off' : ''}">
      ${items
        .map(
          (text) => `
        <li class="plan-card__item">
          <span class="plan-card__mark" aria-hidden="true">${icon(off ? 'x' : 'check', 16)}</span>
          <span>${escapeHtml(text)}</span>
        </li>`
        )
        .join('')}
    </ul>
  `;
}

function PlanCard(plan, { active, action }) {
  return `
    <article class="plan-card${plan.id === 'pro' ? ' plan-card--pro' : ''}${active ? ' plan-card--active' : ''}"
             aria-label="${escapeHtml(plan.name)} plan">
      <header class="plan-card__head">
        <div class="plan-card__title-row">
          <h2 class="plan-card__name">${escapeHtml(plan.name)}</h2>
          ${active ? '<span class="plan-card__badge">Current plan</span>' : ''}
        </div>
        <p class="plan-card__tagline">${escapeHtml(plan.tagline)}</p>
        <p class="plan-card__price">
          <span class="plan-card__amount">$${plan.price}</span>
          <span class="plan-card__period">/ ${escapeHtml(plan.period)}</span>
        </p>
      </header>

      <div class="plan-card__body">
        ${FeatureList(plan.features)}
        ${plan.limits.length
          ? `<p class="plan-card__subhead">Not included</p>${FeatureList(plan.limits, { off: true })}`
          : ''}
      </div>

      ${action ? `<div class="plan-card__action">${action}</div>` : ''}
    </article>
  `;
}

export default {
  render() {
    const plan = currentPlan();
    const pro = isPro();
    const since = userStore.get('user')?.planSince;

    let proAction;
    if (pro) {
      proAction = BILLING_PORTAL_URL
        ? `<a class="plan-btn plan-btn--outline" href="${escapeHtml(BILLING_PORTAL_URL)}" target="_blank" rel="noopener noreferrer">Manage billing</a>`
        : '<button type="button" class="plan-btn plan-btn--outline" data-portal-unconfigured>Manage billing</button>';
    } else if (CHECKOUT_URL) {
      // Stripe's hosted checkout. No card details are entered in this app.
      proAction = `<a class="plan-btn plan-btn--primary" data-checkout href="${escapeHtml(CHECKOUT_URL)}" target="_blank" rel="noopener noreferrer">Upgrade to Pro</a>`;
    } else {
      proAction = '<button type="button" class="plan-btn plan-btn--primary" data-checkout-unconfigured>Upgrade to Pro</button>';
    }

    const faqs = [
      ['Can I cancel at any time?',
       'Yes. Cancelling stops the next payment, and Pro stays active until the end of the period you have already paid for.'],
      ['What happens to my progress if I downgrade?',
       'Nothing is deleted. Your XP, streak, scores and history stay as they are; the intermediate and advanced questions simply lock again.'],
      ['Where are my card details handled?',
       "On Stripe's own checkout page. This app never sees or stores a card number."],
    ];

    const html = `
      <div class="subscription-page">
        <header class="subscription-header">
          <h1>Plans</h1>
          <p>
            You are on the <strong>${escapeHtml(PLANS[plan].name)}</strong> plan${
              since ? ` since ${escapeHtml(since)}` : ''
            }.
          </p>
        </header>

        <div class="plans-grid">
          ${PlanCard(PLANS.free, { active: !pro, action: '' })}
          ${PlanCard(PLANS.pro, { active: pro, action: proAction })}
        </div>

        <p class="subscription-note" data-plan-note role="status" hidden></p>

        <section class="plans-faq" aria-labelledby="plans-faq-title">
          <h2 id="plans-faq-title">Common questions</h2>
          <div class="plans-faq__grid">
            ${faqs
              .map(
                ([q, a]) => `
              <div class="plans-faq__item">
                <h3>${escapeHtml(q)}</h3>
                <p>${escapeHtml(a)}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>
      </div>
    `;
    return createAppShell(html, 'subscription');
  },

  mount(root) {
    const scope = root || document;
    const note = scope.querySelector('[data-plan-note]');

    // Say plainly that billing is not wired up rather than presenting a
    // button that appears to take a payment and does nothing.
    const explain = (message) => {
      if (!note) return;
      note.textContent = message;
      note.hidden = false;
    };

    const onClick = (e) => {
      if (e.target.closest('[data-checkout-unconfigured]')) {
        explain(
          'Checkout is not connected on this deployment yet, so upgrading is not possible from here. Setup steps are in PREMIUM.md.'
        );
      } else if (e.target.closest('[data-portal-unconfigured]')) {
        explain('The billing portal link is not configured on this deployment yet.');
      }
    };

    scope.addEventListener('click', onClick);
    this._scope = scope;
    this._onClick = onClick;
  },

  unmount() {
    this._scope?.removeEventListener('click', this._onClick);
    this._scope = this._onClick = null;
  },
};
