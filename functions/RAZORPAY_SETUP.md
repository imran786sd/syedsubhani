# Razorpay automatic unlock — use the FREE Worker setup

**Recommended (no card, no Firebase Blaze): follow `worker/SETUP.md`.**
Cloudflare Workers free plan runs the same create-order / verify /
webhook flow and updates Mahira entitlements. Budget ₹10, Gym ₹499.
Until deployed, UPI QR + UTR + admin approval stays live and the
Razorpay button shows "not active yet — use UPI QR".
Never paste any secret in chat, email, or this repo.

The `functions/` code in this folder is the older Firebase Cloud
Functions version. It needs the Blaze plan (billing card) and is now
optional/unused — do not deploy it unless you later choose Blaze.
