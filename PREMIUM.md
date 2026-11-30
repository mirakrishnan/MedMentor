# Premium (Pro) setup

The paywall is built and enforced in the app. Taking money is not connected —
that needs a Stripe account, which only you can create.

## What is in place

**Plans.** `src/config/plans.js` defines Free and Pro in one place. Both the
paywall copy and the gating logic read from it, so a plan cannot advertise
something the gate does not grant.

| | Free | Pro |
|---|---|---|
| Questions | 56 of 179 (foundation) | all 179 |
| Topic quizzes | all 27 | all 27 |
| Subject exams | — | 6 |
| Difficulty drills | — | 3 |
| Daily practice | 20 questions | unlimited |
| Review missed questions | — | yes |
| AI Tutor, progress, streaks | yes | yes |

**Entitlement.** `plan` is a field on the user's Firestore document, read into
`userStore.user.plan` at sign-in. `src/services/entitlements.js` interprets it.

**The plan field cannot be written by the browser.** `firestore.rules` freezes
`plan`, `planSince`, `planSource`, `stripeCustomerId` and `stripeSubscriptionId`
against client writes, and a client-created document may only claim `free`.
Without this, any user could grant themselves Pro from the devtools console
and the paywall would be decorative.

These rules are deployed and verified. After changing them, re-run the suite
and redeploy:

```bash
python3 test/firestore-rules.test.py
firebase deploy --only firestore:rules
```

## What is missing, and why

Nothing charges a card, and nothing flips `plan` to `pro`. Those need:

1. **A Stripe account and a Price for the Pro plan.**
2. **A checkout link.** Simplest is a Stripe Payment Link. Put it in Netlify as
   `VITE_STRIPE_CHECKOUT_URL`. Until it is set, the upgrade button says
   checkout is not connected rather than pretending to take a payment.
3. **Something to grant Pro after payment.** This is the part that cannot be
   done from the browser, by design. A Stripe webhook must receive
   `checkout.session.completed` and write `plan: 'pro'` using admin
   credentials.

The lightest route for 3 is the Firebase extension **Run Payments with
Stripe**, which installs the webhook, verifies signatures and writes to
Firestore for you. Otherwise it is a small server endpoint holding your Stripe
secret key — that key must never reach the client, for the same reason the
Gemini key does not.

Optionally set `VITE_STRIPE_PORTAL_URL` to a Stripe billing portal link so
subscribers can cancel without contacting you.

## Granting Pro manually

For testing, or to comp an account, set the field directly in the Firebase
console: Firestore → `users/{uid}` → add `plan` = `pro` (string). The rules
block the client, not the console.

To revoke, set it back to `free`. Progress is untouched either way — a
downgrade only re-locks content.

## An honest limit

The gating above controls the interface. The premium questions still ship
inside the JavaScript bundle, so a determined person can read all 179 from
devtools without paying. That is a product boundary, not content security.

Closing it means serving premium questions from Firestore instead of bundling
them. The rules already contain the matching half:

```
match /content/{docId} {
  allow read: if request.auth != null
              && get(/databases/$(database)/documents/users/$(request.auth.uid))
                   .data.get('plan', 'free') == 'pro';
  allow write: if false;
}
```

With the intermediate and advanced questions moved into `content/`, an
unpaid client cannot fetch them at all — the server refuses. The trade is an
extra read on first use and handling the offline case. Worth doing before
charging real money; not worth doing before you know anyone will pay.
