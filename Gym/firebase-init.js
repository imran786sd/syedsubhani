// firebase-init.js

// 1. Import functions from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    query, 
    where, 
    getDocs, 
    doc, 
    updateDoc, 
    deleteDoc, 
    orderBy, 
    onSnapshot,
    setDoc  // <--- ADDED THIS
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// 2. Firebase configuration.
// Hosted: ../tracker/config.js (Mahira, shared with Budget Tracker)
// declares the global firebaseConfig. Self-host: Gym/config.js (from
// config.example.js) sets window.firebaseConfig with the buyer's OWN
// project, which takes precedence. No project config is hard-coded here.
const resolvedFirebaseConfig =
    (typeof window !== "undefined" && window.firebaseConfig) ||
    (typeof firebaseConfig !== "undefined" ? firebaseConfig : null);
if (!resolvedFirebaseConfig) throw new Error("Firebase config missing: load ../tracker/config.js (hosted) or set window.firebaseConfig in Gym/config.js (self-host).");

// 3. Initialize Firebase
const app = initializeApp(resolvedFirebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// 4. Export services so app.js can use them
export { 
    app,
    auth, 
    db, 
    provider, 
    signInWithPopup, 
    signOut, 
    onAuthStateChanged, 
    collection, 
    addDoc, 
    query, 
    where, 
    getDocs, 
    doc, 
    updateDoc, 
    deleteDoc, 
    orderBy, 
    onSnapshot,
    setDoc // <--- ADDED THIS TO EXPORT
};
