# Razorpay automatic unlock — Syed's exact steps

Code is ready (Budget Tracker ₹10, Gym Dashboard ₹499, one Mahira
database). Until you finish these steps, the site keeps using the
UPI QR + UTR + admin approval flow, and the Razorpay button shows
"not active yet — use UPI QR". **Never paste the Key Secret or
webhook secret in chat, email, or this repo.**

## 1. Razorpay account
- Dashboard → check KYC is approved and **Live mode** is on.
- Settings → API Keys: Key ID in code is `rzp_live_UIC9pvGsiFMmFs`
  (public, safe). Keep the Key Secret private; you will type it
  only into the Firebase command in step 3.

## 2. Firebase Blaze plan (required for Cloud Functions)
- Firebase console → project **Mahira (mahira-d7381)** → Upgrade
  to **Blaze** (pay-as-you-go). Set a budget alert (e.g. ₹500/month)
  in Google Cloud Billing. Small usage should stay near ₹0, but
  Blaze requires a billing card.

## 3. Install tools + set secrets (your computer)
```bash
npm install -g firebase-tools
firebase login
cd <this repo>
firebase use mahira-d7381
firebase functions:secrets:set RAZORPAY_KEY_SECRET
# paste Key Secret when prompted (hidden input, stored in Secret Manager)
firebase functions:secrets:set RAZORPAY_WEBHOOK_SECRET
# invent a long random value, e.g. from a password generator; keep it for step 5
```

## 4. Deploy functions
```bash
cd functions && npm install && cd ..
firebase deploy --only functions
```
Note the webhook URL printed for `razorpayWebhook`, shaped like:
`https://asia-south1-mahira-d7381.cloudfunctions.net/razorpayWebhook`
(use the exact URL Firebase prints).

## 5. Razorpay webhook
- Razorpay Dashboard → Settings → Webhooks → Add New Webhook.
- URL: the `razorpayWebhook` URL from step 4.
- Secret: the exact `RAZORPAY_WEBHOOK_SECRET` value from step 3.
- Active events: **payment.captured** and **order.paid**.
- Save.

## 6. Test before announcing
1. Sign in on the site with a non-owner Google account.
2. Premium page → Pay with Razorpay → pay ₹10 (Budget).
3. Account should unlock automatically (reload/sign in again);
   check `/admin/` shows approved, Firestore `entitlements/{uid}`
   has `budgetPremium: true`.
4. Repeat check for Gym ₹499 only if you are willing to pay it
   (refund yourself from Razorpay Dashboard if needed).
5. Confirm a second payment attempt says already Premium.

## How it works / safety
- Browser asks `createRazorpayOrder` (Google sign-in required);
  amount is fixed on the server (₹10 / ₹499), notes carry uid+product.
- After Checkout, `verifyRazorpayPayment` checks the HMAC signature
  with the secret and re-confirms amount/status/owner with Razorpay
  before setting `budgetPremium`/`gymPremium`.
- Webhook is the backup if the browser closes mid-payment; both
  paths are idempotent (`razorpayPayments/{paymentId}`), so nobody
  is double-processed and nobody unlocks without a captured payment
  for the exact amount.
- UPI QR + UTR + admin approval stays as fallback.
