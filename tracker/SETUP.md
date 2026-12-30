# Budget Tracker — Setup Guide

There are two ways to use Budget Tracker. Pick **one**.

---

## Model A — Hosted version (recommended, zero setup)

Open the hosted Budget Tracker page. The free demo (sample data only,
nothing saved) needs no payment. The full tracker is **Premium —
₹10 one-time**: sign in with Google, pay by UPI QR on the Premium page,
then on the tracker lock screen enter your UTR/transaction ID and tap
**“I have paid — request activation”**. The owner verifies the payment
and approves your account (email is only a backup).

- You never touch Firebase, databases, or rules.
- Your data is stored in the owner's Firebase project (**Mahira** —
  the ONE shared database for Budget Tracker + Gym Dashboard), in your
  own private document (`users/{your-id}`). One Google sign-in works
  for both apps; each app unlocks only with its own product field.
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
**only** `users/{their-own-id}`, and only with a premium entitlement
(see below); everything else is denied.

> **Self-host note:** your copy has `window.PREMIUM_LOCK = false` in
> `config.js` (from `config.example.js`), so the app itself won't lock
> you. But these rules still require an `entitlements/{your-uid}`
> document with `budgetPremium: true` (legacy `premium: true` also
> counts as Budget) before `users/{your-uid}` can be read
> or written — create it once for yourself (steps below), or simplify
> the `users` rule in your own project. Your choice; it's your database.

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

---

## Owner only — approving a Premium buyer (hosted version)

Semi-automatic flow (no payment gateway needed):

1. Buyer signs in with Google, pays ₹10 by UPI QR, then submits
   **“I have paid — request activation”** with their UTR on the lock
   screen. This writes `activationRequests/{their-uid}_budget` with
   `product: "budget"` (status `pending`), so the same user can also
   buy Gym (`{uid}_gym`) without overwriting this request. Buyers can only create/update their own request with
   status `pending` — they cannot approve themselves or read others'.
2. Owner opens **`/admin/`** (one page, one sign-in for both apps),
   signs in with the owner Google
   account (`subhanisyed440@gmail.com` or
   `projectaclassification@gmail.com`), checks the UTR against PhonePe,
   and taps **Approve** (writes `entitlements/{uid}`
   `budgetPremium: true` — Budget only, never Gym)
   or **Reject**. Only a verified owner email can do this — enforced by
   `firestore.rules` (`isOwner()`), not just by the page.
3. Buyer signs in again — full tracker unlocks. Revoke any time by
   setting `budgetPremium` (and legacy `premium`) to `false` in console.

Email backup: if a buyer emails screenshot/UTR + UID instead, approve
manually in the console: Firestore → Data → `entitlements` → Add
document, ID = buyer UID, field `budgetPremium` boolean `true`.

> ⚠️ **Publish the combined rules in `firestore.rules`** in the
> **Mahira** project only (Firestore → Rules → paste → Publish) — the
> identical file in `Gym/firestore.rules` is the same combined ruleset;
> do not publish it in the old Gym project. Until published, the new
> product fields/request IDs are UI-only. First set YOUR owner
> entitlement `budgetPremium: true` AND `gymPremium: true` (console,
> your UID) so neither app locks you out. Console access bypasses
> rules, so you can always fix things there.

## Razorpay automatic unlock (hosted site)
See `../functions/RAZORPAY_SETUP.md` — Blaze plan, Secret Manager
secrets, deploy, webhook. Until deployed, UPI QR + UTR approval applies.
