# Clinic Appointments — setup

## Hosted (easiest)
Open https://syedsubhani.in/clinic/ , try the demo, sign in with Google
and buy Premium (₹499 one-time) from
https://syedsubhani.in/premium/clinic-appointments/ — sign in first,
then pay. Your appointments live in the shared Mahira database under
`clinics/{your-uid}/`, locked to your account by Firestore rules.

## Self-host on your own database
1. Create your own Firebase project (free Spark plan is enough).
2. Enable Authentication → Google sign-in, and create Firestore
   (production mode).
3. Copy `config.example.js` to `config.js`, fill in your web config,
   and change the config script tag in `index.html` from
   `../tracker/config.js` to `./config.js`.
   (`window.PREMIUM_LOCK = false` in the template turns the lock off —
   you own your copy.)
4. Publish `firestore.rules` in your project. Note: the combined rules
   also cover Budget Tracker/Gym paths; for a clinic-only copy you may
   trim them, but keep `clinics/{uid}` gated to the owner account and
   set your own email in `isOwner()`.
5. Host the `clinic/` folder on any static host (e.g. GitHub Pages).
6. Verify with two Google accounts: each sees only its own clinic.

Only appointment details (name, phone, date/time, optional reason, fee)
are stored — no diagnosis, prescriptions or medical records.
