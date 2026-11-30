# Firebase setup — MedMentor AI

The app code is wired and building. Three things still need doing in the
[Firebase console](https://console.firebase.google.com/project/medmentor-c9db1),
because they cannot be changed from client code.

Until step 1 is done, signing up returns
`This sign-in method is not enabled for the project.`

---

## 1. Enable sign-in providers (required)

**Authentication → Sign-in method**

| Provider | Needed for | Notes |
|---|---|---|
| Email/Password | the sign-in and sign-up forms | Enable. Leave "Email link" off. |
| Google | the "Continue with Google" button | Optional. Needs a support email set. |

The Apple button on the auth pages is decorative — Apple sign-in requires a
paid Apple Developer account and a Services ID. It is not wired up.

## 2. Create the Firestore database (required for saved progress)

**Firestore Database → Create database**

Pick a region close to your users and start in **production mode** — the
rules in [`firestore.rules`](firestore.rules) replace the defaults.

Without this, auth still works but progress falls back to `localStorage`;
you will see `[profile] load failed` warnings in the console.

## 3. Publish the security rules (required)

Copy [`firestore.rules`](firestore.rules) into
**Firestore Database → Rules → Publish**, or run:

```bash
npx firebase-tools deploy --only firestore:rules
```

These rules let a signed-in user read and write **only** their own
`users/{uid}` document, and deny everything else. Production mode's default
rules deny all client access, so writes fail until these are published.

## 4. Authorised domains (before deploying)

**Authentication → Settings → Authorized domains**

`localhost` is allowed by default. Add your GitHub Pages host — likely
`<your-username>.github.io` — before the deployed build will sign anyone in.
Otherwise Google sign-in fails with `auth/unauthorized-domain`.

---

## Data model

One document per user:

```
users/{uid}
├── uid, email, name, avatar        identity, refreshed on each sign-in
├── role, school, bio               editable profile fields
├── createdAt, lastLoginAt          server timestamps
└── progress
    ├── xp, level, streak, longestStreak
    ├── lessonsCompleted[], quizScores{}, flashcardProgress{}
    ├── weeklyActivity[], subjectProgress{}
    └── achievements[]
```

Progress writes are debounced ~1.5 s and flushed on tab close, so a burst
of XP updates during a quiz becomes one write rather than a dozen.

## About the API key

`firebaseConfig.apiKey` is committed in [`src/firebase.js`](src/firebase.js).
That is correct and expected: a Firebase **web** API key is a project
identifier, not a credential. It ships in every client bundle by design.
Access is controlled by the security rules above and the authorised-domain
list — not by hiding the key.

All values can still be overridden per environment with `VITE_FIREBASE_*`
variables if you point a staging build at a different project.

## Local check

```bash
npm run dev
```

Sign up at `#/signup`. On success you land on onboarding, and a document
appears under **Firestore → Data → users**.
