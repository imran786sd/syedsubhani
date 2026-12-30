// Gym — Firebase web config TEMPLATE (no real values).
//
// Self-host setup:
//   1. Copy this file to config.js  (in this same Gym/ folder)
//   2. Replace every YOUR_... placeholder with values from YOUR
//      Firebase project: console.firebase.google.com -> Project settings
//      -> Your apps -> Web app -> SDK setup and configuration.
//   3. Also put the SAME values in firebase-init.js, which currently
//      carries its own inline firebaseConfig — both files must point at
//      your project, or sign-in/data will go to the wrong database.
//   4. Never commit a filled-in config.js to a public repo if you can
//      avoid it, and never share service-account keys or secrets.
//      (The web apiKey identifies your project; your real protection is
//      the Firestore rules in firestore.rules — deploy them!)
//
// Hosted version users: you do NOT need this file at all.

// Self-host buyers own their copy, so the premium lock is OFF.
// Hosted version: lock is ON (₹499) unless this is set to false.
// NOTE: index.html loads config.js before app.js, so this takes effect.
window.PREMIUM_LOCK = false;

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
