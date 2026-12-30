// Clinic Appointments — Firebase web config TEMPLATE (no real values).
// Self-host: copy this file to config.js in this clinic/ folder, fill in
// YOUR Firebase project values (Project settings -> Your apps -> Web app),
// and point the <script src="../tracker/config.js"> tag in index.html at
// ./config.js. Deploy firestore.rules to your project — the rules are
// your real protection; never share service-account keys or secrets.
// Hosted version users: you do NOT need this file at all.

// Self-host buyers own their copy, so the premium lock is OFF.
window.PREMIUM_LOCK = false;

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
