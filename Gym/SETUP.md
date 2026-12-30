# Gym — Setup Guide

There are two ways to use Gym. Pick **one**.

---

## Model A — Hosted version (recommended, zero setup)

Open the hosted Gym page and try the **free demo** (sample data, nothing
saved). Full use with your own gym data is **Gym Dashboard Premium —
₹499 one-time**: sign in with Google, pay by PhonePe/UPI QR on the lock
screen (enter ₹499 manually), submit your UTR with “I have paid —
request activation”, and access unlocks after owner verification. You
never touch Firebase, databases, or rules.

- Your gym's data is stored in the owner's Firebase project (**Mahira**
  — the ONE shared database for Gym Dashboard + Budget Tracker; the
  hosted Gym loads `../tracker/config.js`), under your
  own private path (`gyms/{your-id}/…` — profile, members, plans,
  payments, attendance).
- Firestore Security Rules (see `firestore.rules` in this folder) lock
  every gym owner to **only their own data** — nobody else can read or
  change your members, not even other signed-in gym owners.
- On first sign-in, complete the **first-run wizard** (below) to create
  your gym profile before adding members.

If you use the hosted version, stop reading here. 🎉

---

## Model B — Self-host / code buyers (one-command setup)

You run your own copy on **your own** Firebase project, so your member
data lives in a database only you control. About 10 minutes, most of it
clicking in the Firebase console.

### What you need
- A Google account
- Node.js (only for the Firebase CLI): https://nodejs.org
- Any static hosting (Firebase Hosting, GitHub Pages, Netlify, …)

### Step 1 — Create your Firebase project
1. Go to https://console.firebase.google.com → **Add project**.
2. Name it anything (e.g. `my-gym`). Analytics optional.

### Step 2 — Turn on Google sign-in
1. In your project: **Build → Authentication → Get started**.
2. **Sign-in method → Google → Enable** → pick a support email → Save.

### Step 3 — Create the Firestore database
1. **Build → Firestore Database → Create database**.
2. Choose **Production mode** (the rules in this folder lock it down)
   and a region near you. Click **Enable**.

### Step 4 — Add a Web app and copy your config
1. Project settings (⚙️) → **Your apps → Web (`</>`)** → register app.
2. Copy the `firebaseConfig` values shown.
3. In this `Gym/` folder: copy `config.example.js` to `config.js` and
   paste your values in (replace values only, keep the same shape).
   `window.firebaseConfig` there overrides the hosted shared config —
   your copy uses **your own project only**, fully separate. No other
   file needs editing.

### Step 5 — Deploy the security rules (one command)
From inside this `Gym/` folder:

```bash
./setup.sh        # macOS / Linux
setup.bat         # Windows
```

The script installs the Firebase CLI if needed, logs you in, asks for
your project ID, and runs:

```bash
firebase deploy --only firestore:rules
```

That publishes `firestore.rules`: each signed-in gym owner can access
**only** `gyms/{their-own-id}/**`; `entitlements/{uid}` is own-read /
owner-write and `activationRequests/{uid}_gym` is own-pending / owner (see
"Owner only" below); everything else is denied.

> **Premium gating is now built in.** `firestore.rules` gates
> `gyms/{userId}/**` behind `entitlements/{uid}.gymPremium == true`
> (legacy `premium: true` is Budget Tracker only and never unlocks Gym).
> Self-host buyers set `window.PREMIUM_LOCK = false` in `config.js`
> (already in `config.example.js`) so their own copy is unlocked; if you
> keep the lock on for your own buyers, create an entitlement for
> yourself FIRST (see Owner section) or you will lock yourself out.

> No script? Do it by hand: Firestore Database → **Rules** tab →
> paste the contents of `firestore.rules` → **Publish**.

### Step 6 — Host the files
Upload this `Gym/` folder to any static host. With Firebase Hosting
it's one more command from this folder:

```bash
firebase deploy --only hosting
```

(`firebase.json` in this folder is already configured for both rules
and hosting.) Then add your hosting domain under
**Authentication → Settings → Authorized domains** if Google sign-in
complains about the domain.

### Step 7 — First run: gym profile wizard
1. Open your hosted page and sign in with Google.
2. The first-run wizard asks for your **gym profile** — gym name,
   owner/contact details, address, and basic preferences (currency,
   plans/pricing defaults where offered). Fill it in and save; this
   creates your `gyms/{your-id}` document.
3. Then add your membership plans and your first members. Everything
   you enter is stored under your own `gyms/{your-id}/…` path.

### Step 8 — Verify (1 minute)
1. Add a test member, sign out, and sign in with a **different**
   Google account — you must see a fresh wizard / empty gym, not the
   first account's members.
2. In the Firebase console → Firestore → Data, you should see one
   `gyms/{uid}` document per gym-owner account.

---

## Member privacy (PII) — please read

This app stores **member personal data**: names, phone numbers,
photos/signatures, health notes, payment history, and attendance.
Whoever controls the Firebase project can see all of it in the console,
even though the rules stop other app users from seeing it.

- **Hosted version:** member data sits in the site owner's Firebase
  project. Only add members who are OK with that, and never enter
  data you have no right to store.
- **Self-host version:** member data sits in **your** project — you are
  responsible for it. Keep your Google account secured (strong
  password + 2-step verification), limit who has console access, and
  delete a member's data when they ask / when you no longer need it.
- Collect the minimum you need, never share exports publicly, and
  never put service-account JSON keys in this folder or a public repo.

---

## Security notes
- The web `apiKey` in `config.js` identifies your project; it is not
  a password. Your real protection is `firestore.rules` — always
  deploy it, never use open rules like `allow read, write: if true;`.
- Never share service-account JSON keys, and never put them in this
  folder or in a public repo.
- Free Firebase (Spark) plan is enough for a small gym.

## Files in this setup package
| File | Purpose |
|---|---|
| `firestore.rules` | Own-gym-only security rules (+ entitlements/activation) |
| `firebase.json` | Firebase CLI config (rules + hosting) |
| `config.example.js` | Config template — placeholders only |
| `setup.sh` / `setup.bat` | One-command rules deployment |
| `SETUP.md` | This guide |

---

## Owner only — entitlements & activation requests (₹499 premium)

Hosted Gym and Budget Tracker share **one database (Mahira)** and one
Google sign-in. Product fields keep purchases separate:

- Buyer: Google sign-in → lock screen → pays ₹499 via static PhonePe/UPI
  QR (`upi://pay?pa=9533357614@ybl`, amount entered manually) → submits
  UTR → `activationRequests/{uid}_gym` with `product: "gym"` (status
  `pending`). The same user can separately buy Budget
  (`{uid}_budget`) — requests never overwrite each other.
- Owner: open **`/admin/`**, sign in once with an owner Google account,
  verify the ₹499 payment/UTR in PhonePe, then Approve (writes
  `entitlements/{uid}` `gymPremium: true` — Gym only) or Reject.
- `entitlements/{uid}` — buyer reads their own; **only** a verified
  owner email (`subhanisyed440@gmail.com` or
  `projectaclassification@gmail.com`) can write (approve/revoke).
  `budgetPremium` unlocks Budget, `gymPremium` unlocks Gym, legacy
  `premium: true` counts as Budget only, owner accounts unlock both.
- `activationRequests/{uid}_{product}` — buyer creates/updates **only
  their own** request with status `pending`; they cannot approve
  themselves. Legacy `activationRequests/{uid}` Budget requests remain
  readable in `/admin/`.

**Before publishing the combined rules:** publish
`firestore.rules` (identical in `Gym/` and `tracker/`) **only in the
Mahira project**, after first setting your owner entitlement
`budgetPremium: true` AND `gymPremium: true` (Firestore → Data →
`entitlements` → your UID). Then verify with a second unpaid account:
lock screen shown, no `gyms/` or `users/` data readable, UTR request
appears in `/admin/`, approve → sign in again unlocks that product
only. Do not publish these rules in the old `the-ultimate-gym-2`
project — hosted Gym no longer uses it. Console access bypasses rules.

## Razorpay automatic unlock (hosted site)
See `../functions/RAZORPAY_SETUP.md` — Blaze plan, Secret Manager
secrets, deploy, webhook. Until deployed, UPI QR + UTR approval applies.
