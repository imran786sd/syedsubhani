# Razorpay automatic unlock — FREE setup (no card, no Firebase Blaze)

Cloudflare Workers free plan (100,000 requests/day) replaces Firebase
Cloud Functions. Budget ₹10 / Gym ₹499, Mahira Firestore entitlements.
Until you finish, the site keeps UPI QR + UTR + admin approval, and the
Razorpay button shows "not active yet — use UPI QR".
**Never paste any secret in chat, email, or this repo.**

## 1. Cloudflare account (free, no card)
- Sign up at dash.cloudflare.com (email + password only).
- Note your workers.dev subdomain (Workers & Pages shows it).

## 2. Firebase service account (free, Spark plan OK)
- Firebase console → Mahira (mahira-d7381) → Project settings →
  Service accounts → Generate new private key. A JSON file downloads.
- Keep that file private on your computer only. Do NOT commit/share it.
  It lets the Worker update entitlements; treat it like a password.

## 3. Deploy the Worker (your computer)
```bash
npm install -g wrangler
cd worker
wrangler login            # browser opens, approve
wrangler secret put RAZORPAY_KEY_SECRET
# paste Razorpay Key Secret when prompted (hidden)
wrangler secret put RAZORPAY_WEBHOOK_SECRET
# invent a long random value; keep it for step 5
wrangler secret put FIREBASE_SERVICE_ACCOUNT_JSON
# paste the WHOLE service-account JSON as ONE line when prompted
wrangler deploy
```
Deploy prints your URL, e.g.
`https://syedsubhani-razorpay.<your-subdomain>.workers.dev`
Open it in a browser: you should see `{"ok":true,...}`.

## 4. Point the website at the Worker
In `payments/razorpay-checkout.js`, set:
```js
export const WORKER_URL = "https://syedsubhani-razorpay.<your-subdomain>.workers.dev";
```
(replacing the YOUR-SUBDOMAIN placeholder), commit/push, wait ~1 min
for GitHub Pages. Or tell Toby the URL — it is public, safe to share.

## 5. Razorpay webhook
- Razorpay Dashboard → Settings → Webhooks → Add New Webhook.
- URL: `https://syedsubhani-razorpay.<your-subdomain>.workers.dev/webhook`
- Secret: the exact `RAZORPAY_WEBHOOK_SECRET` from step 3.
- Active events: **payment.captured** and **order.paid**. Save.
- Also confirm KYC approved + Live mode on. Key ID in code is
  `rzp_live_UIC9pvGsiFMmFs` (public, safe).

## 6. Test before announcing
1. Sign in with a non-owner Google account.
2. Premium page → Pay with Razorpay → pay ₹10 (Budget).
3. Auto-unlock on reload; `/admin/` shows approved;
   Firestore `entitlements/{uid}` has `budgetPremium: true`.
4. Second attempt says already Premium. UPI QR fallback still works.

## Safety
- Amounts fixed server-side (₹10/₹499); browser cannot choose price.
- Worker verifies the buyer's Firebase ID token (Google sign-in first),
  Razorpay HMAC signature, and re-confirms amount/status/owner with
  Razorpay before granting. Webhook covers browser-closed payments.
- Idempotent via `razorpayPayments/{paymentId}`.
- If a secret ever leaks: regenerate it (Razorpay / Firebase service
  account), re-run the matching `wrangler secret put`, redeploy.
- `functions/` (Firebase Blaze version) is now optional/unused.
