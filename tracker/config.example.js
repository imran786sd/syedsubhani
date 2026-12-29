// Budget Tracker — Firebase web config TEMPLATE (no real values).
//
// Self-host setup:
//   1. Copy this file to config.js  (in this same tracker/ folder)
//   2. Keep the SAME variable name/shape as the config.js already in
//      this folder (rename window.FIREBASE_CONFIG below if yours differs),
//      and replace every YOUR_... placeholder with values from YOUR
//      Firebase project: console.firebase.google.com -> Project settings
//      -> Your apps -> Web app -> SDK setup and configuration.
//   3. Never commit a filled-in config.js to a public repo if you can
//      avoid it, and never share service-account keys or secrets.
//      (The web apiKey identifies your project; your real protection is
//      the Firestore rules in firestore.rules — deploy them!)
//
// Hosted version users: you do NOT need this file at all.

window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
