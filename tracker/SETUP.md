# Budget Tracker — Setup Guide

There are two ways to use Budget Tracker. Pick **one**.

---

## Model A — Hosted version (recommended, zero setup)

Just open the hosted Budget Tracker page and sign in with Google (or
continue as guest). That's it.

- You never touch Firebase, databases, or rules.
- Your data is stored in the owner's Firebase project, in your own
  private document (`users/{your-id}`).
- Firestore Security Rules (see `firestore.rules` in this folder) lock
  every user to **only their own document** — nobody else can read or
  change your data, not even other signed-in users.

If you bought/access the hosted version, stop reading here. 🎉

---

## Model B — Self-host / code buyers (one-command setup)

You run your own copy on **your own** Firebase project. About
10 minutes, most of it clicking in the Firebase console.

### What you need
- A Google account
- Node.js (only for the Firebase CLI): https://nodejs.org
- Any static hosting (Firebase Hosting, GitHub Pages, Netlify, …)

### Step 1 — Create your Firebase project
1. Go to https://console.firebase.google.com → **Add project**.
2. Name it anything (e.g. `my-budget-tracker`). Analytics optional.

### Step 2 — Turn on Google sign-in
1. In your project: **Build → Authentication → Get started**.
2. **Sign-in method → Google → Enable** → pick a support email → Save.
3. (Optional, for guest mode) also enable **Anonymous**.

### Step 3 — Create the Firestore database
1. **Build → Firestore Database → Create database**.
2. Choose **Production mode** (the rules in this folder lock it down)
   and a region near you. Click **Enable**.

### Step 4 — Add a Web app and copy your config
1. Project settings (⚙️) → **Your apps → Web (`</>`)** → register app.
2. Copy the `firebaseConfig` values shown.
3. In this `tracker/` folder: copy `config.example.js` to `config.js`
   and paste your values in (keep the same variable name/shape as the
   `config.js` already shipped here — replace values only).

### Step 5 — Deploy the security rules (one command)
From inside this `tracker/` folder:

```bash
./setup.sh        # macOS / Linux
setup.bat         # Windows
```

The script installs the Firebase CLI if needed, logs you in, asks for
your project ID, and runs:

```bash
firebase deploy --only firestore:rules
```

That publishes `firestore.rules`: each signed-in user can access
**only** `users/{their-own-id}`; everything else is denied.

> No script? Do it by hand: Firestore Database → **Rules** tab →
> paste the contents of `firestore.rules` → **Publish**.

### Step 6 — Host the files
Upload this `tracker/` folder to any static host. With Firebase
Hosting it's one more command from this folder:

```bash
firebase deploy --only hosting
```

(`firebase.json` in this folder is already configured for both rules
and hosting.) Then add your hosting domain under
**Authentication → Settings → Authorized domains** if Google sign-in
complains about the domain.

### Step 7 — Verify (1 minute)
1. Open your hosted page, sign in with Google, add an expense.
2. Sign out, sign in with a **different** Google account — you must
   see an empty tracker, not the first account's data.
3. In the Firebase console → Firestore → Data, you should see one
   `users/{uid}` document per account.

---

## Security notes
- The web `apiKey` in `config.js` identifies your project; it is not
  a password. Your real protection is `firestore.rules` — always
  deploy it, never use open rules like `allow read, write: if true;`.
- Never share service-account JSON keys, and never put them in this
  folder or in a public repo.
- Free Firebase (Spark) plan is enough for personal/small-team use.

## Files in this setup package
| File | Purpose |
|---|---|
| `firestore.rules` | Own-user-only security rules |
| `firebase.json` | Firebase CLI config (rules + hosting) |
| `config.example.js` | Config template — placeholders only |
| `setup.sh` / `setup.bat` | One-command rules deployment |
| `SETUP.md` | This guide |
