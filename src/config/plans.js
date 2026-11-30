/* ============================================
   Plans and entitlements

   One place defining what each plan includes.
   Both the paywall UI and the gating logic read
   from here, so a plan cannot advertise something
   the gate does not actually grant.
   ============================================ */

/** Difficulties a free account can practise. */
export const FREE_DIFFICULTIES = ['foundation'];

/** Questions a free account may answer per day. */
export const FREE_DAILY_QUESTIONS = 20;

/** Quiz kinds a free account can open. */
export const FREE_QUIZ_KINDS = ['topic'];

export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    tagline: 'Enough to study with, every day.',
    features: [
      'Foundation questions across all six subjects',
      `${FREE_DAILY_QUESTIONS} practice questions a day`,
      'All topic quizzes',
      'Progress, streaks and achievements',
      'AI Tutor',
    ],
    limits: [
      'Intermediate and advanced questions locked',
      'Subject exams and difficulty drills locked',
      'No review of missed questions',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 8,
    period: 'month',
    tagline: 'The whole bank, no daily limit.',
    features: [
      'Every question — foundation, intermediate and advanced',
      'Unlimited daily practice',
      'Subject exams and difficulty drills',
      'Review of every question you have missed',
      'Everything in Free',
    ],
    limits: [],
  },
};

export const PLAN_IDS = Object.keys(PLANS);

/**
 * Stripe hosted checkout, set per environment. Left empty the upgrade button
 * says so plainly rather than pretending to take a payment.
 *
 * Card details are never handled by this app — checkout is Stripe's page.
 */
export const CHECKOUT_URL = import.meta.env?.VITE_STRIPE_CHECKOUT_URL || '';

/** Where a subscriber manages or cancels. Stripe's billing portal. */
export const BILLING_PORTAL_URL = import.meta.env?.VITE_STRIPE_PORTAL_URL || '';
