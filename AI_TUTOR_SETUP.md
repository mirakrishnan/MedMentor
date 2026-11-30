# AI Tutor setup

The tutor runs on **Gemini via Firebase AI Logic**, inside the same Firebase
project that already handles sign-in and progress storage.

Firebase AI Logic is a proxy Google runs for you. The browser calls Firebase;
Firebase calls Gemini using credentials that live on Google's side. **No API
key for the model ever ships in the bundle**, which is the whole reason for
using it rather than calling Gemini directly from the client.

Until it is switched on, the tutor still answers — from the offline topic
bank in `src/data/tutorResponses.js` — and shows a notice saying the live
tutor is unavailable. Nothing in the app breaks while this is unconfigured.

---

## 1. Enable Firebase AI Logic

1. Firebase console → your project (`medmentor-c9db1`) → **AI Logic**.
2. Click **Get started**, and choose the **Gemini Developer API** backend.
   - This is the one with a free tier. The other option, Vertex AI, is the
     enterprise path and bills from the first request.
3. Accept the prompt to enable the required APIs. Firebase creates and stores
   the API key itself; you never see or handle it.

The project must be on the **Blaze** (pay-as-you-go) plan for AI Logic to be
enabled at all. Blaze still honours the free tier — being on Blaze does not
mean you start paying, it means you *can* exceed the free limits. Section 4
puts a hard ceiling on that.

At this point the tutor is live. Sign in and ask it something.

---

## 2. App Check — already configured

This is done. Recorded here because it is the part that will confuse whoever
touches this next.

Firebase AI Logic (`firebaseml.googleapis.com`) is set to **ENFORCED** on this
project, while Firestore and Auth are not. An unattested tutor request gets:

```
401 UNAUTHENTICATED — "Firebase App Check token is invalid."
```

That is why sign-in and progress saving can look perfectly healthy while only
the tutor falls back to offline notes.

What is in place:

- A score-based **reCAPTCHA Enterprise** key, `medmentor-appcheck`, in project
  `medmentor-c9db1`, allowing `medicalmentor.netlify.app` and `localhost`.
- That key registered against the web app in **App Check**, 1 hour token TTL.
- The site key inline in `src/firebase.js`.

### Why the site key is committed

A reCAPTCHA site key is a public identifier, not a secret — it is visible in
the markup of every site that uses reCAPTCHA. It is bound to this project and
to the two domains above, so it is useless anywhere else. It lives in the
source for the same reason the Firebase config does, and because a deploy that
silently loses App Check to a missing environment variable is a worse failure
than a visible key. `VITE_RECAPTCHA_SITE_KEY` still overrides it.

### The trap

The key must belong to the **same Google Cloud project** as Firebase. A key
made in another project is valid, passes every check you can run against
reCAPTCHA itself, and still fails here — indistinguishable from having no key
at all. Confirm the project selector before creating one.

If you ever replace the key, the console offers reCAPTCHA Enterprise or
classic v3; they need different client classes. Enterprise is the default —
set `VITE_APPCHECK_PROVIDER=v3` if you switch.

---

## 3. Also restrict the Firebase web API key

Separate from App Check, and worth doing:

Google Cloud console → **APIs & Services → Credentials** → the browser key →
**Application restrictions → HTTP referrers**, and allow only:

```
medicalmentor.netlify.app/*
localhost/*
```

This stops the config in the bundle being reused from someone else's page.

---

## 4. Cap the spend

This is the part that matters if you are worried about cost.

**Hard quota cap** — Google Cloud console → **APIs & Services → Generative
Language API → Quotas**. Set *Generate content requests per minute* and *per
day* to numbers you are willing to pay for. A quota is a real ceiling: past
it, requests fail with 429 and the app falls back to the offline bank. It is
not a warning.

**Budget alert** — Cloud console → **Billing → Budgets & alerts** → create a
budget for the project with alerts at 50% / 90% / 100%. Note that a budget
alert only emails you; the quota above is what actually stops spending.

**Client-side pacing** — `src/services/tutor.js` allows 8 questions per
minute per browser. That is courtesy, not security; the quota is the control
that a determined caller cannot get around.

### What it costs

`gemini-3.6-flash` is the model in use, chosen for exactly this reason.
(`gemini-2.5-flash` is closed to new projects and 404s.) The
free tier covers ordinary study traffic. Beyond it, Flash is priced in cents
per million tokens, and a tutor exchange is on the order of a thousand
tokens. With the quota set, your worst case is bounded by the number you
chose rather than by how many people find the site.

---

## Configuration reference

| Variable | Where | Required | Purpose |
|---|---|---|---|
| `VITE_RECAPTCHA_SITE_KEY` | Netlify env | No | Overrides the site key committed in `src/firebase.js` |
| `VITE_APPCHECK_PROVIDER` | Netlify env | Only if using reCAPTCHA v3 | Set to `v3`; defaults to Enterprise |
| `VITE_APPCHECK_DEBUG_TOKEN` | `.env.local` only | No | Local dev against an enforced project |
| `VITE_GEMINI_MODEL` | Netlify env | No | Overrides the default `gemini-3.6-flash` |

There is deliberately no model API key variable. If you ever find yourself
adding one to the client, something has gone wrong.

---

## How it fits together

```
Browser (signed in)
  └─ src/services/tutor.js      pacing, fallback decision
      └─ src/services/geminiTutor.js   firebase/ai
          └─ Firebase AI Logic   ← App Check verifies the caller here
              └─ Gemini          ← Cloud quota caps spend here
```

If Firebase AI Logic is unreachable or unconfigured, `tutor.js` catches it,
serves `src/data/tutorResponses.js`, and shows the offline notice. Quota and
safety refusals are surfaced to the user instead, because those are about one
request rather than a broken setup.

## Troubleshooting

| What you see | Cause |
|---|---|
| "Firebase AI Logic is not enabled for this project yet" | Step 1 not done, or the API is still propagating |
| "failed its App Check verification" | Step 2 not done, wrong site key for this domain, provider mismatch (Enterprise vs v3), or localhost without a debug token |
| "hit its usage limit for now" | Your quota from step 4 — raise it or wait |
| "not configured yet on this Firebase project" | Wrong project id, or AI Logic set up on a different Firebase project |
