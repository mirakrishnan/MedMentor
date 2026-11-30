/* ============================================
   Help centre content

   Answers describe what this app actually does.
   If behaviour changes, change the answer — a
   help page that lies is worse than no help page.
   ============================================ */

/** @type {Array<{id:string,category:string,q:string,a:string}>} */
export const FAQS = [
  {
    id: 'faq-spaced-repetition',
    category: 'study-tools',
    q: 'How does the spaced repetition algorithm work?',
    a: 'Flashcards use an SM-2 style schedule. Each card carries an ease factor and an interval. Rating a card "Good" multiplies its interval by that ease, so cards you know keep receding — days, then weeks. Rating it "Again" resets the interval and lowers the ease, bringing the card back quickly and more often. The effect is that your reviews concentrate on the material you keep getting wrong.',
  },
  {
    id: 'faq-offline',
    category: 'study-tools',
    q: 'Can I use MedMentor AI offline?',
    a: 'Partly. Lessons, flashcards and quizzes are bundled with the app, and your progress is written to local storage first, so studying works without a connection and syncs when you reconnect. The AI Tutor needs the network — offline it falls back to a small bank of prepared topic notes and tells you it has done so rather than pretending to be the live model.',
  },
  {
    id: 'faq-reset-progress',
    category: 'account',
    q: 'How do I reset my study progress for a specific subject?',
    a: 'Settings → Study preferences → Reset progress lets you clear a single subject without touching the others. It clears completed lessons, quiz scores and flashcard scheduling for that subject. XP and streak are account-wide and are deliberately left alone. The reset applies immediately and syncs to your account, so it also affects your other devices.',
  },
  {
    id: 'faq-tutor-sources',
    category: 'ai-tutor',
    q: 'What sources does the AI Tutor use for medical information?',
    a: 'The tutor runs on Google’s Gemini model. It answers from what the model learned in training rather than by searching a specific textbook or looking anything up live, so it can be wrong or out of date. Treat it as a study aid that explains mechanisms and quizzes you, not as a clinical reference — check anything that matters against your course material. It will not give advice about a real medical situation.',
  },
  {
    id: 'faq-export-decks',
    category: 'study-tools',
    q: 'Can I export my flashcard decks?',
    a: 'Not yet. Your decks and their review schedules are stored on your account, so they follow you between devices and survive reinstalling, but there is no export file today. If you need your cards elsewhere, send us a note through Feedback — it helps us judge how much this is wanted.',
  },
  {
    id: 'faq-xp',
    category: 'getting-started',
    q: 'How is my XP and level calculated?',
    a: 'You earn XP for completing lessons, finishing quizzes (scaled by your score) and reviewing flashcards. Levels follow a rising curve, so each one needs more XP than the last — your level reflects total effort rather than recent activity. Your streak counts consecutive days with any study activity, and streak freezes cover a missed day without breaking it.',
  },
  {
    id: 'faq-subscription',
    category: 'account',
    q: 'How do I change my subscription plan?',
    a: 'Settings → Subscription, or the Subscription page directly, shows your current plan with options to change it. Upgrades take effect immediately. Downgrades take effect at the end of the period you have already paid for, and you keep full access until then — nothing is lost at the moment you click.',
  },
  {
    id: 'faq-mobile',
    category: 'getting-started',
    q: 'Is there a mobile app available?',
    a: 'There is no native app in the stores yet, but MedMentor is built to work on a phone browser and you can install it to your home screen — "Add to Home Screen" on iOS, "Install app" on Android — which gives it its own icon and a full-screen window. Your progress is the same account either way.',
  },
];

/** Category cards at the top of the help page. */
export const HELP_CATEGORIES = [
  { id: 'getting-started', icon: 'zap', title: 'Getting Started', blurb: 'Accounts, XP, levels and streaks.' },
  { id: 'study-tools', icon: 'book-open', title: 'Study Tools', blurb: 'Lessons, flashcards and quizzes.' },
  { id: 'ai-tutor', icon: 'sparkles', title: 'AI Tutor', blurb: 'What it can and cannot answer.' },
  { id: 'account', icon: 'user', title: 'Account', blurb: 'Progress, billing and preferences.' },
];
