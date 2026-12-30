// ==========================================
// HELPERS (escaping, validation, dates, CSV, merge)
// ==========================================
function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function(c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
}
function safeColor(v) { return /^#[0-9a-fA-F]{3,8}$/.test(String(v || "")) ? String(v) : "#8b5cf6"; }
function safeIcon(v) { return /^fa-[a-z0-9-]+$/.test(String(v || "")) ? String(v) : "fa-tag"; }
function safeLogoUrl(v) {
    const u = String(v || "").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : "";
}
// Parse YYYY-MM-DD as a LOCAL date (new Date("YYYY-MM-DD") is UTC and can shift the day/month).
function parseLocalDate(str) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(str || ""));
    if (!m) { const d = new Date(str); return isNaN(d) ? null : d; }
    return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
}
function todayLocalStr() {
    const t = new Date();
    return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
}
// Safe calculator evaluation: only digits, one dot per number, and + - * / between numbers.
// Rejects 1.2.3, trailing operators, Infinity/NaN, <= 0 and absurd amounts.
function evalAmountExpr(expr) {
    const e = String(expr == null ? "" : expr).trim();
    if (!/^\d+(\.\d+)?([+\-*/]\d+(\.\d+)?)*$/.test(e)) return null;
    let val;
    try { val = Function('"use strict"; return (' + e + ")")(); } catch (err) { return null; }
    if (!Number.isFinite(val) || val <= 0 || val > 1e9) return null;
    return Math.round(val * 100) / 100;
}
function validPositiveAmount(v, cap) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 && n <= (cap || 1e9) ? n : null;
}
// CSV cell: quote everything, double internal quotes, neutralise spreadsheet formulas.
function csvCell(v) {
    let str = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(str)) str = "'" + str;
    return '"' + str.replace(/"/g, '""') + '"';
}
function emptyDeletedIds() { return { tx: [], goals: [], bills: [], accounts: [] }; }
function normalizeDeletedIds(d) {
    const out = emptyDeletedIds();
    if (d && typeof d === "object") {
        ["tx", "goals", "bills", "accounts"].forEach(function(k) {
            if (Array.isArray(d[k])) out[k] = d[k].slice(-5000);
        });
    }
    return out;
}
function unionDeletedIds(a, b) {
    const out = emptyDeletedIds();
    ["tx", "goals", "bills", "accounts"].forEach(function(k) {
        out[k] = Array.from(new Set([].concat((a && a[k]) || [], (b && b[k]) || []))).slice(-5000);
    });
    return out;
}
function addTombstone(kind, key) {
    if (!window.deletedIds) window.deletedIds = emptyDeletedIds();
    if (!window.deletedIds[kind].some(function(x) { return String(x) === String(key); })) {
        window.deletedIds[kind].push(key);
    }
}
function clearTombstone(kind, key) {
    if (!window.deletedIds) return;
    window.deletedIds[kind] = window.deletedIds[kind].filter(function(x) { return String(x) !== String(key); });
}
// Merge transactions by id: tombstoned ids stay deleted; newer updatedAt wins.
function mergeTransactions(localTx, cloudTx, deletedTxIds) {
    const dead = new Set((deletedTxIds || []).map(String));
    const map = new Map();
    (cloudTx || []).forEach(function(t) { if (t && t.id != null && !dead.has(String(t.id))) map.set(String(t.id), t); });
    (localTx || []).forEach(function(t) {
        if (!t || t.id == null || dead.has(String(t.id))) return;
        const existing = map.get(String(t.id));
        if (!existing || (Number(t.updatedAt) || 0) > (Number(existing.updatedAt) || 0)) map.set(String(t.id), t);
    });
    return Array.from(map.values());
}
// Merge goals/bills by name: tombstoned names stay deleted; newer updatedAt wins,
// otherwise preferLocal decides (used when local changed since last cloud sync).
function mergeNamed(localList, cloudList, deletedNames, preferLocal) {
    const dead = new Set((deletedNames || []).map(String));
    const map = new Map();
    (cloudList || []).forEach(function(item) {
        if (item && item.name != null && !dead.has(String(item.name))) map.set(String(item.name), item);
    });
    (localList || []).forEach(function(item) {
        if (!item || item.name == null || dead.has(String(item.name))) return;
        const existing = map.get(String(item.name));
        if (!existing) { map.set(String(item.name), item); return; }
        const lt = Number(item.updatedAt) || 0, ct = Number(existing.updatedAt) || 0;
        if (lt > ct || (lt === ct && preferLocal)) map.set(String(item.name), item);
    });
    return Array.from(map.values());
}
function toast(msg, ms) {
    try {
        let box = document.getElementById("app-toast-box");
        if (!box) {
            box = document.createElement("div");
            box.id = "app-toast-box";
            box.setAttribute("aria-live", "polite");
            document.body.appendChild(box);
        }
        const el = document.createElement("div");
        el.className = "app-toast";
        el.textContent = msg;
        box.appendChild(el);
        setTimeout(function() { el.remove(); }, ms || 4500);
    } catch (e) { console.warn(msg); }
}
window.toast = toast;
// In-app confirmation dialog. Native confirm() is silently suppressed in some
// embedded/PWA/automation browsers (returns false with no dialog shown), which
// made every Delete button appear dead. Never use confirm() in this app.
function confirmAction(message, confirmLabel) {
    return new Promise(function(resolve) {
        let settled = false;
        const overlay = document.createElement("div");
        overlay.className = "app-confirm-overlay";
        overlay.innerHTML = '<div class="app-confirm-box" role="alertdialog" aria-modal="true" aria-label="Confirm">' +
            '<p class="app-confirm-msg"></p>' +
            '<div class="app-confirm-btns">' +
            '<button type="button" class="app-confirm-cancel">Cancel</button>' +
            '<button type="button" class="app-confirm-ok"></button>' +
            '</div></div>';
        overlay.querySelector(".app-confirm-msg").textContent = message;
        const okBtn = overlay.querySelector(".app-confirm-ok");
        const cancelBtn = overlay.querySelector(".app-confirm-cancel");
        okBtn.textContent = confirmLabel || "Delete";
        function done(v) {
            if (settled) return; settled = true;
            document.removeEventListener("keydown", onKey, true);
            overlay.remove();
            resolve(v);
        }
        function onKey(e) {
            if (e.key === "Escape") { e.preventDefault(); done(false); }
            else if (e.key === "Enter") { e.preventDefault(); done(true); }
        }
        okBtn.addEventListener("click", function() { done(true); });
        cancelBtn.addEventListener("click", function() { done(false); });
        overlay.addEventListener("click", function(e) { if (e.target === overlay) done(false); });
        document.addEventListener("keydown", onKey, true);
        document.body.appendChild(overlay);
        cancelBtn.focus();
    });
}
window.confirmAction = confirmAction;
// Toast with an Undo button (toast box is pointer-events:none; opt back in).
function toastUndo(message, undoFn) {
    try {
        let box = document.getElementById("app-toast-box");
        if (!box) {
            box = document.createElement("div");
            box.id = "app-toast-box";
            box.setAttribute("aria-live", "polite");
            document.body.appendChild(box);
        }
        const el = document.createElement("div");
        el.className = "app-toast app-toast-undo";
        const span = document.createElement("span");
        span.textContent = message;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "app-toast-undo-btn";
        btn.textContent = "Undo";
        let used = false;
        btn.addEventListener("click", function() {
            if (used) return; used = true;
            el.remove();
            try { undoFn(); } catch (e) { console.error("Undo failed:", e); }
        });
        el.appendChild(span); el.appendChild(btn);
        box.appendChild(el);
        setTimeout(function() { el.remove(); }, 8000);
    } catch (e) { console.warn(message); }
}
window.toastUndo = toastUndo;
// Delegated clicks for dynamically rendered rows: user strings never enter inline handlers.
document.addEventListener("click", function(event) {
    const el = event.target.closest ? event.target.closest("[data-action]") : null;
    if (!el) return;
    const action = el.getAttribute("data-action");
    const idx = parseInt(el.getAttribute("data-index"), 10);
    if (action === "edit-tx") { event.stopPropagation(); window.editTx(el.getAttribute("data-tx-id")); }
    else if (action === "delete-tx") { event.stopPropagation(); window.deleteTx(el.getAttribute("data-tx-id")); }
    else if (action === "toggle-debt") { const card = document.getElementById("debt-card-" + idx); if (card) card.classList.toggle("open"); }
    else if (action === "settle-debt") {
        event.stopPropagation();
        const person = (window._debtPeople || [])[idx];
        if (person) window.settleDebt(person.name, person.bal);
    } else if (action === "wa-debt") {
        event.stopPropagation();
        const person = (window._debtPeople || [])[idx];
        if (person) {
            const msg = "Hi " + person.name + ", reminder regarding balance: " + formatMoney(Math.abs(person.bal)) + ".";
            window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
        }
    } else if (action === "pay-bill") { const b = (window._renderedBills || [])[idx]; if (b) window.payBill(b.name, b.amount); }
    else if (action === "edit-bill") { window.editBill(idx); }
    else if (action === "delete-bill") { const b = (window._renderedBills || [])[idx]; if (b) window.deleteBill(b.name); }
    else if (action === "delete-account") { const acc = (window.accounts || [])[idx]; if (acc != null) window.deleteAccount(acc); }
    else if (action === "add-goal-money") { window.addMoneyToGoal(idx); }
    else if (action === "delete-goal") { window.deleteGoal(idx); }
});

// --- 2. FIREBASE LOGIC ---
    let auth, db, currentUserUID;
    window.transactions = [];
    window.goals = [];
    window.bills = [];
    window.accounts = [];
    window.deletedIds = emptyDeletedIds();
    window.currentUserAnonymous = false;
    // Premium lock: ON by default (hosted). Self-host copies set
    // window.PREMIUM_LOCK = false in their own config.js (see config.example.js).
    const PREMIUM_LOCK = window.PREMIUM_LOCK !== false;
    window.isPremium = !PREMIUM_LOCK;
    window.isDemoMode = false;
    let currentUserEmail = "";
    let localCloudSyncedAt = 0; // ms epoch of last successful cloud save known to this device
    let localLastUpdatedAt = 0; // ms epoch of the local cache we loaded

    function localStorageKey(uid) { return "budget_data_local_" + uid; }
    function clearInMemoryData() {
        window.transactions = [];
        window.goals = [];
        window.bills = [];
        window.accounts = [];
        window.deletedIds = emptyDeletedIds();
        window._debtPeople = [];
        window._renderedBills = [];
        localCloudSyncedAt = 0;
        localLastUpdatedAt = 0;
    }
    function updateSyncStatus() {
        const title = document.getElementById("sync-status-title");
        const text = document.getElementById("sync-status-text");
        if (!title || !text) return;
        if (window.isDemoMode) {
            title.textContent = "DEMO mode";
            text.textContent = "Sample data only — nothing here is saved to the cloud or this device. Buy Premium (₹10) and sign in with Google to track your real money.";
        } else if (window.currentUserAnonymous) {
            title.textContent = "Guest (anonymous)";
            text.textContent = "Data syncs to the site owner's Firebase project under an anonymous account ID. Sign in with Google to keep it across devices.";
        } else {
            title.textContent = "Cloud sync on";
            text.textContent = "Data is stored in Firestore in the site owner's Firebase project under your account ID, and cached on this device.";
        }
    }

    if (window.firebaseModules) {
        initFirebase();
    } else {
        window.addEventListener('firebase-modules-loaded', () => {
            initFirebase();
        });
    }

    async function initFirebase() {
        try {
            const app = window.firebaseModules.initializeApp(firebaseConfig); window.__rzpApp = app;
            auth = window.firebaseModules.getAuth(app);
            db = window.firebaseModules.getFirestore(app);

            window.firebaseModules.onAuthStateChanged(auth, async (user) => {
                if (user) {
                    currentUserUID = user.uid;
                    currentUserEmail = user.email || "";
                    window.currentUserAnonymous = !!user.isAnonymous;
                    updateProfileUI(user.isAnonymous ? "Guest (Demo)" : user.displayName, user.photoURL);
                    if (PREMIUM_LOCK && user.isAnonymous) {
                        // Free = demo only: sample data in memory, no cloud/local save.
                        enterDemoMode();
                        return;
                    }
                    if (PREMIUM_LOCK && !user.isAnonymous) {
                        window.isPremium = await checkEntitlement(user);
                        if (currentUserUID !== user.uid) return; // switched while checking
                        if (!window.isPremium) { showPremiumLock(user); return; }
                    }
                    window.isDemoMode = false;
                    hideDemoBanner();
                    updateSyncStatus();
                    showApp();
                    loadData();
                } else {
                    // Never leave the previous user's data in memory for the next sign-in.
                    currentUserUID = null;
                    currentUserEmail = "";
                    window.currentUserAnonymous = false;
                    window.isDemoMode = false;
                    window.isPremium = !PREMIUM_LOCK;
                    clearInMemoryData();
                    hideDemoBanner();
                    document.getElementById('premium-lock').style.display = 'none';
                    document.getElementById('auth-wrapper').style.display = 'flex';
                    document.getElementById('app-wrapper').style.display = 'none';
                }
            });
        } catch(e) {
            console.error("Firebase Error:", e);
            alert("Firebase Error: " + e.message);
        }
    }


    const OWNER_EMAILS = ["subhanisyed440@gmail.com", "projectaclassification@gmail.com"];
    async function checkEntitlement(user) {
        // One shared Mahira database: product field budgetPremium unlocks
        // Budget Tracker; legacy premium=true (pre-merge) counts as Budget
        // only. Owner accounts unlock both products.
        if (user && OWNER_EMAILS.includes(String(user.email || "").toLowerCase())) return true;
        try {
            const snap = await window.firebaseModules.getDoc(
                window.firebaseModules.doc(db, "entitlements", user.uid));
            const d = snap.exists() ? (snap.data() || {}) : {};
            return d.budgetPremium === true || d.premium === true;
        } catch (e) {
            console.warn("Entitlement check failed:", e);
            return false;
        }
    }

    function showPremiumLock(user) {
        clearInMemoryData();
        document.getElementById('auth-wrapper').style.display = 'none';
        document.getElementById('app-wrapper').style.display = 'none';
        const lock = document.getElementById('premium-lock');
        document.getElementById('lock-email').textContent = user.email || "(no email on account)";
        document.getElementById('lock-uid').textContent = user.uid;
        const mailBtn = document.getElementById('lock-activate-mail');
        if (mailBtn) {
            const body = "Hi,\n\nI paid \u20B910 for Budget Tracker Premium. Please activate my access.\n\n" +
                "My User ID (from the tracker lock screen): " + user.uid + "\n" +
                "UTR / reference number: \n" +
                "Google email I signed in with: " + (user.email || "") + "\n\n" +
                "I have attached the payment screenshot.\n";
            mailBtn.href = "mailto:projectaclassification@gmail.com" +
                "?subject=" + encodeURIComponent("Budget Tracker Premium \u2014 activate my access") +
                "&body=" + encodeURIComponent(body);
        }
        lock.style.display = 'flex';
        showExistingActivationRequest(user.uid);
    }

    window.payWithRazorpay = async function() {
        const st = document.getElementById('razorpay-status');
        try {
            const m = await import("../payments/razorpay-checkout.js");
            const user = auth && auth.currentUser;
            await m.startRazorpayCheckout({ app: window.__rzpApp, user: user, product: "budget",
                onStatus: function(t){ if (st) st.textContent = t; } });
            setTimeout(function(){ location.reload(); }, 1200);
        } catch (e) { if (st && e.message !== "dismissed" && !st.textContent) st.textContent = e.message; }
    };

    window.copyLockUid = async function() {
        const uid = document.getElementById('lock-uid').textContent;
        try { await navigator.clipboard.writeText(uid); toast("User ID copied — email it with your payment screenshot or UTR number."); }
        catch (e) { toast("Copy failed — long-press the User ID to copy it manually."); }
    };

    window.requestActivation = async function() {
        const utrEl = document.getElementById('activation-utr');
        const noteEl = document.getElementById('activation-note');
        const statusEl = document.getElementById('activation-status');
        const btn = document.getElementById('activation-submit');
        const utr = (utrEl.value || "").trim();
        if (!currentUserUID || window.currentUserAnonymous) { statusEl.textContent = "Please sign in with Google first."; return; }
        if (utr.length < 6) { statusEl.textContent = "Please enter your UTR / transaction ID from your UPI app (at least 6 characters)."; utrEl.focus(); return; }
        btn.disabled = true; statusEl.textContent = "Sending your activation request…";
        try {
            const fm = window.firebaseModules;
            await fm.setDoc(fm.doc(db, "activationRequests", currentUserUID + "_budget"), {
                uid: currentUserUID,
                product: "budget",
                email: currentUserEmail || "",
                utr: utr.slice(0, 64),
                note: (noteEl.value || "").trim().slice(0, 500),
                status: "pending",
                createdAt: fm.serverTimestamp ? fm.serverTimestamp() : new Date().toISOString()
            });
            statusEl.textContent = "✅ Request received! We will verify your payment and activate your account. Then sign in again with this Google account. Please do not pay again.";
            toast("Activation request sent — we will verify and unlock your account.");
        } catch (e) {
            console.warn("Activation request failed:", e);
            statusEl.textContent = "Could not send the request (" + (e.code || e.message || "error") + "). Please use the email backup button below with your UTR and User ID.";
        } finally { btn.disabled = false; }
    };

    async function showExistingActivationRequest(uid) {
        try {
            const fm = window.firebaseModules;
            let snap = await fm.getDoc(fm.doc(db, "activationRequests", uid + "_budget"));
            if (!snap.exists()) snap = await fm.getDoc(fm.doc(db, "activationRequests", uid)); // legacy pre-merge request
            if (!snap.exists()) {
                // Signed-in buyer reached the lock/QR: record intent so the
                // owner sees them even if they pay but never submit a UTR.
                try {
                    await fm.setDoc(fm.doc(db, "activationRequests", uid + "_budget"), {
                        uid: uid, product: "budget", email: currentUserEmail || "",
                        utr: "", note: "Viewed payment QR — awaiting UTR",
                        status: "awaiting_utr",
                        createdAt: fm.serverTimestamp ? fm.serverTimestamp() : new Date().toISOString()
                    });
                } catch (e) { /* rules republish may be pending */ }
                const banner = document.getElementById('awaiting-utr-banner');
                if (banner) banner.style.display = 'block';
                return;
            }
            const d = snap.data() || {};
            const statusEl = document.getElementById('activation-status');
            if (!statusEl) return;
            if (d.status === "awaiting_utr") {
                const banner = document.getElementById('awaiting-utr-banner');
                if (banner) banner.style.display = 'block';
                statusEl.textContent = "⚠️ We have your account on file, but no UTR yet. Already paid? Enter your UTR above — do not pay again.";
            }
            else if (d.status === "pending") statusEl.textContent = "⏳ Your activation request (UTR " + (d.utr || "") + ") is pending verification. Please do not pay again.";
            else if (d.status === "rejected") statusEl.textContent = "Your last activation request could not be verified. Check your UTR and submit again, or email us — please do not pay again until we reply.";
            else if (d.status === "approved") statusEl.textContent = "✅ Approved! Sign out and sign in again to unlock.";
        } catch (e) { /* rules may not be published yet; email backup still works */ }
    }

    window.enterDemoFromLock = function() {
        document.getElementById('premium-lock').style.display = 'none';
        enterDemoMode();
    };

    function hideDemoBanner() {
        const b = document.getElementById('demo-banner');
        if (b) b.style.display = 'none';
    }

    function enterDemoMode() {
        window.isDemoMode = true;
        clearInMemoryData();
        window.accounts = DEFAULT_ACCOUNTS.slice();
        buildSampleData();
        const b = document.getElementById('demo-banner');
        if (b) b.style.display = 'flex';
        updateSyncStatus();
        showApp();
        updateUI();
        if (window.renderBills) window.renderBills();
        if (window.renderAccounts) window.renderAccounts();
        if (window.renderGoals) window.renderGoals();
        toast("DEMO mode — sample data only, nothing is saved. Buy Premium (₹10) for the full tracker.", 7000);
    }

    window.handleGoogleLogin = async function() {
        const provider = new window.firebaseModules.GoogleAuthProvider();
        try {
            await window.firebaseModules.signInWithPopup(auth, provider);
        } catch (error) {
            alert("Login Failed: " + error.message);
        }
    }
    window.handleGuestLogin = async function() {
        try {
            await window.firebaseModules.signInAnonymously(auth);
        } catch (error) {
            alert("Guest Login Failed: " + error.message);
        }
    }

    window.handleLogout = async function() {
        if(await confirmAction("Logout? Your data stays saved under your account; this device keeps only your own cached copy, keyed to your account.", "Logout")) {
            clearInMemoryData();
            try { await window.firebaseModules.signOut(auth); } catch (e) { console.warn(e); }
            location.reload();
        }
    }

    function updateProfileUI(name, photo) {
        const safeName = name || "User";
        const safePhoto = /^https:\/\//.test(String(photo || ""))
            ? photo
            : "https://ui-avatars.com/api/?name=" + encodeURIComponent(safeName) + "&background=2dd4bf&color=0b0e14&bold=true";

        document.getElementById('sidebar-username').innerText = safeName;
        document.getElementById('sidebar-avatar').src = safePhoto;

        document.getElementById('main-profile-name').innerText = safeName;
        document.getElementById('main-profile-avatar').src = safePhoto;
    }

    function showApp() {
        document.getElementById('auth-wrapper').style.display = 'none';
        const app = document.getElementById('app-wrapper');
        app.style.display = 'flex';
        if(window.innerWidth < 768) app.style.flexDirection = 'column';
        initDateControls();
        window.addEventListener('resize', () => { if(currentTab==='dashboard') updateUI(); });
    }

    // ==========================================
    // DATA LOGIC (per-UID local cache + Firestore, tombstone merge)
    // ==========================================
    const DEFAULT_ACCOUNTS = ["Cash", "UPI", "GPay", "PhonePe", "Paytm", "Card", "Credit Card", "NetBanking"];

    // Sample data is opt-in only, only into an empty account, and clearly flagged.
    // Clear it any time with Profile > Clear All Data.
    window.loadSampleData = async function() {
        if ((window.transactions || []).length || (window.goals || []).length || (window.bills || []).length) {
            toast("Sample data is only loaded into an empty account, so nothing was overwritten.");
            return;
        }
        if (!(await confirmAction("Load sample data? It is marked as sample and can be removed with Profile > Clear All Data.", "Load sample"))) return;
        buildSampleData();
        saveData();
        toast("Sample data loaded. Remove it with Profile > Clear All Data.");
    };

    function buildSampleData() {
        const now = Date.now();
        window.goals = [
            {name: "Sample: New Laptop", target: 80000, saved: 25000, sample: true, updatedAt: now},
            {name: "Sample: Goa Trip", target: 20000, saved: 5000, sample: true, updatedAt: now}
        ];
        window.bills = [
            {name: "Sample: Netflix", amount: 649, day: 5, color: "#e50914", icon: "fa-film", logo: "", sample: true, updatedAt: now},
            {name: "Sample: JioFiber", amount: 999, day: 15, color: "#0f62fe", icon: "fa-wifi", logo: "", sample: true, updatedAt: now}
        ];
        const methods = ["Card", "PhonePe", "GPay", "Paytm", "NetBanking", "Cash"];
        const cats = ["Groceries", "Transport", "Dining Out", "Utilities", "Shopping", "Fuel"];
        window.transactions = [];
        let seq = 0;
        for (let i = 60; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
            if (i % 30 === 0) {
                window.transactions.push({id: now + (seq++), date: dateStr, desc: "Salary", amount: 45000, type: "income", method: "NetBanking", note: "Sample data", sample: true, updatedAt: now});
            }
            if (Math.random() > 0.3) {
                window.transactions.push({id: now + (seq++), date: dateStr, desc: cats[Math.floor(Math.random() * cats.length)], amount: Math.floor(Math.random() * 2000) + 50, type: "expense", method: methods[Math.floor(Math.random() * methods.length)], note: "Sample data", sample: true, updatedAt: now});
            }
        }
    }

    function cloudTimeToMs(v) {
        if (!v) return 0;
        if (typeof v.toDate === "function") return v.toDate().getTime();
        if (typeof v.seconds === "number") return v.seconds * 1000;
        const t = new Date(v).getTime();
        return isNaN(t) ? 0 : t;
    }

    async function loadData() {
        if (!currentUserUID || window.isDemoMode) return;
        if (PREMIUM_LOCK && !window.isPremium) return;
        const uid = currentUserUID;

        // Legacy shared cache key: never import it into whichever account signs in
        // next (it may belong to a different person). Remove it and say so.
        if (localStorage.getItem('budget_data_local') !== null) {
            localStorage.removeItem('budget_data_local');
            toast("Old shared on-device data was removed for privacy and was not imported into this account.", 7000);
        }

        clearInMemoryData();
        window.accounts = DEFAULT_ACCOUNTS.slice();
        let localHadAccounts = false;

        const localData = localStorage.getItem(localStorageKey(uid));
        if (localData) {
            try {
                const parsed = JSON.parse(localData);
                window.transactions = Array.isArray(parsed.transactions) ? parsed.transactions : [];
                window.goals = Array.isArray(parsed.goals) ? parsed.goals : [];
                window.bills = Array.isArray(parsed.bills) ? parsed.bills : [];
                window.deletedIds = normalizeDeletedIds(parsed.deletedIds);
                if (Array.isArray(parsed.accounts)) { window.accounts = parsed.accounts; localHadAccounts = true; }
                localLastUpdatedAt = cloudTimeToMs(parsed.lastUpdated);
                localCloudSyncedAt = cloudTimeToMs(parsed.cloudSyncedAt);
                window.transactions = mergeTransactions(window.transactions, [], window.deletedIds.tx);
                window.goals = mergeNamed(window.goals, [], window.deletedIds.goals, true);
                window.bills = mergeNamed(window.bills, [], window.deletedIds.bills, true);
                window.accounts = window.accounts.filter(a => !window.deletedIds.accounts.some(x => String(x) === String(a)));
            } catch(e) { console.error("Local Parse Error", e); }
        }
        updateUI();
        if(window.renderBills) window.renderBills();
        if(window.renderAccounts) window.renderAccounts();
        if(window.renderGoals) window.renderGoals();
        if(window.checkBillAlerts) window.checkBillAlerts();

        const loader = document.getElementById('loader');
        if(loader) loader.style.display = 'inline-block';

        try {
            const docRef = window.firebaseModules.doc(db, "users", uid);
            const docSnap = await window.firebaseModules.getDoc(docRef);
            if (uid !== currentUserUID) return; // signed out / switched while loading

            if (docSnap.exists()) {
                const cloudData = docSnap.data() || {};

                if (!cloudData.unit) {
                    // Pre-schema doc: amounts may come from the old USD-normalized
                    // Budget Tracker Pro. Never auto-convert; warn and offer export.
                    const banner = document.getElementById('legacy-unit-banner');
                    if (banner) banner.style.display = 'flex';
                    toast("If amounts look wrong (old Budget Tracker Pro), export a backup before editing.", 9000);
                }

                const cloudUpdatedAt = cloudTimeToMs(cloudData.lastUpdated);
                const localChangedSinceSync = localCloudSyncedAt > 0 && localLastUpdatedAt > localCloudSyncedAt;
                const cloudChangedSinceSync = localCloudSyncedAt > 0 && cloudUpdatedAt > localCloudSyncedAt;
                if (localChangedSinceSync && cloudChangedSinceSync) {
                    toast("This device and the cloud both changed since the last sync. Your data was merged; newest edits and deletions were kept.", 8000);
                }

                window.deletedIds = unionDeletedIds(window.deletedIds, normalizeDeletedIds(cloudData.deletedIds));
                window.transactions = mergeTransactions(window.transactions, cloudData.transactions || [], window.deletedIds.tx);
                window.goals = mergeNamed(window.goals, cloudData.goals || [], window.deletedIds.goals, localChangedSinceSync);
                window.bills = mergeNamed(window.bills, cloudData.bills || [], window.deletedIds.bills, localChangedSinceSync);

                const accountPool = [];
                if (localHadAccounts) accountPool.push(...window.accounts);
                if (Array.isArray(cloudData.accounts)) accountPool.push(...cloudData.accounts);
                if (!localHadAccounts && !Array.isArray(cloudData.accounts)) accountPool.push(...DEFAULT_ACCOUNTS);
                window.accounts = Array.from(new Set(accountPool))
                    .filter(a => !window.deletedIds.accounts.some(x => String(x) === String(a)));

                await saveData();
            } else {
                // Brand-new account (guest or Google): start empty. No dummy seeding.
                await saveData();
            }
            updateUI();
            if(window.renderBills) window.renderBills();
            if(window.renderAccounts) window.renderAccounts();
            if(window.renderGoals) window.renderGoals();
        } catch (e) {
            console.error("Cloud Load Error", e);
            toast("Couldn't load cloud data — showing data saved on this device.");
        }

        if(loader) loader.style.display = 'none';
        if(typeof initCurrency === 'function') initCurrency();
    }

    async function saveData() {
        if (window.isDemoMode) {
            // Demo changes live in memory only — never persisted.
            try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
            return;
        }
        if (PREMIUM_LOCK && !window.isPremium) {
            toast("Premium required — your changes were not saved. Buy Premium (₹10) to unlock.");
            return;
        }
        if (!currentUserUID) {
            toast("Not signed in — changes were not saved.");
            return;
        }
        const nowIso = new Date().toISOString();
        const payload = {
            transactions: window.transactions || [],
            goals: window.goals || [],
            bills: window.bills || [],
            accounts: window.accounts || [],
            deletedIds: normalizeDeletedIds(window.deletedIds),
            unit: "INR",
            schemaVersion: 2,
            lastUpdated: nowIso
        };
        window.deletedIds = payload.deletedIds;

        const approxBytes = new Blob([JSON.stringify(payload)]).size;
        if (approxBytes > 800 * 1024) {
            toast("Your data is over ~800KB and nearing the cloud document limit. Please export a CSV backup from Profile.", 9000);
        }

        // Persist on-device first, so a render or network failure can't lose the edit.
        const localObj = Object.assign({}, payload, { cloudSyncedAt: localCloudSyncedAt ? new Date(localCloudSyncedAt).toISOString() : null });
        let localSaved = false;
        try {
            localStorage.setItem(localStorageKey(currentUserUID), JSON.stringify(localObj));
            localSaved = true;
            localLastUpdatedAt = Date.parse(nowIso);
        } catch (e) {
            console.error("Local Save Failed:", e);
            toast("Couldn't save on this device (storage full?). Export a backup from Profile.", 8000);
        }

        try {
            await window.firebaseModules.setDoc(
                window.firebaseModules.doc(db, "users", currentUserUID),
                payload,
                { merge: true }
            );
            localCloudSyncedAt = Date.parse(nowIso);
            if (localSaved) {
                try {
                    localObj.cloudSyncedAt = nowIso;
                    localStorage.setItem(localStorageKey(currentUserUID), JSON.stringify(localObj));
                } catch (e) { /* cache timestamp only; data already saved */ }
            }
        } catch(e) {
            console.warn("Cloud Save Failed:", e);
            toast(localSaved ? "Cloud sync failed — saved on this device." : "Cloud sync failed and on-device save failed. Export a backup now.", 8000);
        }

        // Render only after the persist attempt.
        try { if (typeof updateUI === 'function') updateUI(); } catch (e) { console.error("Render after save failed:", e); }
    }
    window.saveData = saveData;

    window.resetData = async function() {
        if(await confirmAction("Are you sure? This deletes ALL data from Cloud & Device.", "Delete all")) {
            // Tombstone everything so another device's copy can't resurrect it on merge.
            (window.transactions || []).forEach(t => addTombstone('tx', t.id));
            (window.goals || []).forEach(g => addTombstone('goals', g.name));
            (window.bills || []).forEach(b => addTombstone('bills', b.name));
            (window.accounts || []).forEach(a => { if (a !== "Cash") addTombstone('accounts', a); });
            clearTombstone('accounts', "Cash");
            window.transactions = [];
            window.goals = [];
            window.bills = [];
            window.accounts = ["Cash"];
            await saveData();
            toast("All data reset.");
            location.reload();
        }
    }

    // --- THEME DATA & HELPERS ---
    const expCategories = ["Groceries", "Dining Out", "Fuel", "Transport", "Utilities", "Shopping", "Entertainment", "Health", "Bills", "Education", "Other"];
    const incCategories = ["Salary", "Bonus", "Investment", "Gift", "Sale", "Lottery", "Other"];
    let currentChartType = 'donut';

    function getCategoryIcon(text) {
        const lower = text.toLowerCase();
        if(lower.includes("fuel")||lower.includes("gas")) return "fa-gas-pump";
        if(lower.includes("car")||lower.includes("uber")||lower.includes("transport")) return "fa-car";
        if(lower.includes("food")||lower.includes("dining")) return "fa-utensils";
        if(lower.includes("coffee")) return "fa-mug-hot";
        if(lower.includes("grocer")||lower.includes("shop")||lower.includes("sale")) return "fa-basket-shopping";
        if(lower.includes("rent")||lower.includes("home")) return "fa-house";
        if(lower.includes("electric")||lower.includes("power")||lower.includes("bill")) return "fa-bolt";
        if(lower.includes("water")) return "fa-faucet";
        if(lower.includes("net")||lower.includes("wifi")) return "fa-wifi";
        if(lower.includes("salary")||lower.includes("income")||lower.includes("lottery")||lower.includes("invest")) return "fa-money-bill-wave";
        if(lower.includes("health")||lower.includes("medic")) return "fa-heart-pulse";
        if(lower.includes("entertain")||lower.includes("movie")) return "fa-film";
        if(lower.includes("educat")) return "fa-graduation-cap";
        if(lower.includes("business")) return "fa-briefcase";
        if(lower.includes("gift")) return "fa-gift";
        return "fa-tag"; 
    }

    // ==========================================
    // 1. CURRENCY LOGIC (Native Mode)
    // ==========================================
    let currentCurrency = "INR"; 
    let currentRate = 1; 

    function initCurrency() {
        const loader = document.getElementById('loader');
        if(loader) loader.style.display = 'none';
        updateUI();
    }

    window.changeCurrency = function() {
        // Kept for backward compatibility, but dropdown removed
        updateUI();
    }

    function formatMoney(amount) {
        // Use "en-IN" locale for comma separation like 1,00,000; negatives as -₹1,234.50
        const val = parseFloat(amount);
        if (!Number.isFinite(val)) return "₹0.00";
        const sign = val < 0 ? "-" : "";
        return sign + "₹" + Math.abs(val).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }
    
    function formatCompactMoney(amount) {
        let val = parseFloat(amount);
        if (!Number.isFinite(val)) val = 0;
        const sign = val < 0 ? "-" : "";
        val = Math.abs(val);
        if(val >= 10000000) return sign + "₹" + (val/10000000).toFixed(1) + "Cr";
        if(val >= 100000) return sign + "₹" + (val/100000).toFixed(1) + "L";
        if(val >= 1000) return sign + "₹" + (val/1000).toFixed(1) + "k";
        return sign + "₹" + val.toFixed(0);
    }

    // --- CORE LOGIC ---
    window.transactions = [];
    let currentTab = 'dashboard';
    let currentManageTab = 'bills';
    let editingId = null;

    function initDateControls() {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        
        const yearSel = document.getElementById('year-select');
        yearSel.innerHTML = "";
        for(let y = yyyy - 2; y <= yyyy + 5; y++) {
            const opt = document.createElement('option');
            opt.value = y;
            opt.innerText = y;
            if(y === yyyy) opt.selected = true;
            yearSel.appendChild(opt);
        }
        document.getElementById('period-select').value = "all_time";
        document.getElementById('custom-start').value = `${yyyy}-${mm}-01`;
        document.getElementById('custom-end').value = today.toLocaleDateString('en-CA');
    }

    window.switchTab = function(tabName, btn) {
        currentTab = tabName;
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        if(btn) btn.classList.add('active');
        document.querySelectorAll('.view-container').forEach(v => v.classList.remove('active'));
        document.getElementById(`view-${tabName}`).classList.add('active');
        if (currentTab === 'goals') renderGoals();
        const titles = { 'dashboard': 'Dashboard', 'income': 'Income Details', 'expenses': 'Expense Details', 'records': 'All Records', 'categories': 'Categories', 'debts': 'Debts (all time)', 'goals': 'Savings Goals (all time)', 'profile': 'My Profile' };
        document.getElementById('page-title').innerText = titles[tabName] || 'Budget Pro';
        updateUI();
    }

    window.deleteTx = async function(id) {
        const idx = window.transactions.findIndex(t => String(t.id) === String(id));
        if (idx === -1) { toast("That entry was already removed."); return; }
        const removed = window.transactions[idx];
        if (!(await confirmAction("Delete entry? " + (removed.desc || "") + " (" + formatMoney(removed.amount) + ")", "Delete"))) return;
        addTombstone('tx', removed.id);
        window.transactions = window.transactions.filter(t => String(t.id) !== String(removed.id));
        await saveData();
        toastUndo("Entry deleted.", function() {
            clearTombstone('tx', removed.id);
            window.transactions.splice(Math.min(idx, window.transactions.length), 0, removed);
            saveData();
            toast("Entry restored.");
        });
    }

    // --- EDIT FUNCTION ---
    window.editTx = function(id) {
        const tx = window.transactions.find(t => String(t.id) === String(id));
        if(!tx) return;
        editingId = tx.id;
        openCalc(true);
        // Restore the original date; only new transactions default to today.
        if (tx.date) document.getElementById('calc-date').value = tx.date;

        if (tx.type === 'debt_lent' || tx.type === 'debt_borrowed') {
            setCalcType('debt');
            document.getElementById('calc-person').value = tx.desc || "";
            document.getElementById('debt-dir').value = tx.type === 'debt_lent' ? 'lent' : 'borrowed';
            document.getElementById('calc-note').value = tx.note || "";
        } else {
            setCalcType(tx.type === 'income' ? 'income' : 'expense');
            let catName = tx.desc || "";
            if (catName.includes('(')) catName = catName.split('(')[0].trim();
            const catSelect = document.getElementById('calc-cat');
            if (!Array.from(catSelect.options).some(o => o.value === catName)) {
                const opt = document.createElement('option');
                opt.value = catName; opt.innerText = catName;
                catSelect.appendChild(opt);
            }
            catSelect.value = catName;
            let note = tx.note || "";
            if (!note && tx.desc && tx.desc.includes('(')) {
                const match = tx.desc.match(/\(([^)]*)\)/);
                if (match && match[1]) note = match[1];
            }
            document.getElementById('calc-note').value = note;
        }

        if (tx.method) {
            const methodSelect = document.getElementById('calc-method');
            if (!Array.from(methodSelect.options).some(o => o.value === tx.method)) {
                const opt = document.createElement('option');
                opt.value = tx.method; opt.innerText = tx.method;
                methodSelect.appendChild(opt);
            }
            methodSelect.value = tx.method;
        }

        calcString = String(tx.amount);
        updateCalcDisplay();
    }

    // --- CALCULATOR ---
    let calcString = "0";
    let calcType = "expense";

    window.openCalc = function(isEdit = false) {
        document.getElementById('calc-modal').style.display = 'flex';
        
        // Populate Method Dropdown
        const methodSelect = document.getElementById('calc-method');
        if(methodSelect) {
            methodSelect.innerHTML = "";
            const list = (window.accounts && window.accounts.length > 0) ? window.accounts : ["Cash", "UPI", "Card"]; 
            list.forEach(acc => {
                const opt = document.createElement('option');
                opt.value = acc;
                opt.innerText = acc;
                methodSelect.appendChild(opt);
            });
        }

        if(!isEdit) {
            document.getElementById('calc-date').value = todayLocalStr();
            editingId = null; 
            setCalcType('expense'); 
            calcString = "0"; 
            document.getElementById('calc-note').value = ""; 
            if(document.getElementById('calc-person')) document.getElementById('calc-person').value = "";
            updateCalcDisplay();
        }
    }

    window.closeCalc = function() { document.getElementById('calc-modal').style.display = 'none'; editingId = null; }

    window.setCalcType = function(type) {
        calcType = type;
        document.getElementById('tab-exp').className = type==='expense'?'calc-tab active expense-tab':'calc-tab';
        document.getElementById('tab-inc').className = type==='income'?'calc-tab active':'calc-tab';
        document.getElementById('tab-debt').className = type==='debt'?'calc-tab active debt-tab':'calc-tab';

        const catSelect = document.getElementById('calc-cat');
        const debtWrapper = document.getElementById('debt-row-wrapper');

        if(type === 'debt') {
            catSelect.style.display = 'none';
            debtWrapper.style.display = 'flex'; 
        } else {
            catSelect.style.display = 'block';
            debtWrapper.style.display = 'none';
            catSelect.innerHTML = "";
            const list = type === 'expense' ? expCategories : incCategories;
            if(list) list.forEach(c => {
                const opt = document.createElement('option'); opt.value = c; opt.innerText = c; catSelect.appendChild(opt);
            });
        }
        updateCalcDisplay();
    }

    window.calcInput = function(val) {
        if(val === 'del') { 
            calcString = calcString.slice(0, -1); 
            if(calcString === "") calcString = "0"; 
        }
        else if(val === 'clear') { 
            calcString = "0"; 
        }
        else if (['+','-','*','/'].includes(val)) {
            const last = calcString.slice(-1);
            if(['+','-','*','/'].includes(last)) {
                calcString = calcString.slice(0, -1) + val; 
            } else {
                calcString += val;
            }
        } else {
            if (calcString.length >= 30) return;
            if (val === '.') {
                const segment = calcString.split(/[+\-*/]/).pop();
                if (segment.includes('.')) return; // reject 1.2.3 at input time too
                if (segment === "") calcString += "0";
            }
            if(calcString === "0" && val !== '.') calcString = val;
            else calcString += val;
        }
        updateCalcDisplay();
    }

    function updateCalcDisplay() {
        document.getElementById('calc-display').innerText = calcString;
        document.getElementById('calc-display').style.color = calcType === 'income' ? 'var(--primary)' : 'var(--secondary)';
    }

    window.saveCalc = function() {
        const amount = evalAmountExpr(calcString);
        if(amount === null) return alert("Invalid Amount. Enter a number or expression like 250+50 (max ₹1,00,00,00,000).");
        calcString = String(amount);

        const dateVal = document.getElementById('calc-date').value || todayLocalStr();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal) || !parseLocalDate(dateVal)) return alert("Invalid Date");
        const method = document.getElementById('calc-method').value;
        const note = document.getElementById('calc-note').value.trim();
        let desc = "", type = calcType;

        if(calcType === 'debt') {
            const person = document.getElementById('calc-person').value.trim();
            if(!person) return alert("Enter Person Name");
            desc = person; 
            const dir = document.getElementById('debt-dir').value;
            type = dir === 'lent' ? 'debt_lent' : 'debt_borrowed';
        } else {
            const cat = document.getElementById('calc-cat').value;
            desc = note ? `${cat} (${note})` : cat;
        }

        const existing = editingId ? window.transactions.find(t => String(t.id) === String(editingId)) : null;
        const txObj = Object.assign({}, existing || {}, { id: editingId || Date.now(), date: dateVal, desc, amount: amount, type, method, note, updatedAt: Date.now() });
        clearTombstone('tx', txObj.id);

        if(editingId) {
            const idx = window.transactions.findIndex(t => String(t.id) === String(editingId));
            if(idx > -1) window.transactions[idx] = txObj;
            else window.transactions.push(txObj);
        } else {
            window.transactions.push(txObj);
        }
        window.saveData();
        closeCalc();
    }

    // --- DEBTS (all time) ---
    function renderDebts(data) {
        const container = document.getElementById('debts-list-container');
        container.innerHTML = "";

        const people = {};
        window.transactions.forEach(t => {
            if(t.type !== 'debt_lent' && t.type !== 'debt_borrowed') return;
            const person = t.desc;
            if(!people[person]) people[person] = { bal: 0, txs: [], lastDate: t.date };
            if(t.type === 'debt_lent') people[person].bal += t.amount;
            else people[person].bal -= t.amount;
            people[person].txs.push(t);
            if(t.date > people[person].lastDate) people[person].lastDate = t.date;
        });

        let totalNet = 0;
        let html = "";
        // Index-based handlers: person names never enter inline onclick strings.
        window._debtPeople = Object.keys(people).map(p => ({ name: p, bal: people[p].bal }));

        Object.keys(people).forEach((p, index) => {
            const personData = people[p];
            const val = personData.bal;
            totalNet += val;
            const isLent = val >= 0;
            const colorClass = isLent ? "lent" : "borrowed";
            const formattedAmt = formatMoney(Math.abs(val));
            // Calendar-day difference (local dates), so "Yesterday" means yesterday.
            const lastTxDate = parseLocalDate(personData.lastDate);
            const todayMidnight = new Date(); todayMidnight.setHours(0,0,0,0);
            const diffDays = lastTxDate ? Math.floor((todayMidnight - lastTxDate) / 86400000) : 0;
            const dayText = diffDays === 0 ? "Today" : diffDays === 1 ? "Yesterday"
                : diffDays > 1 ? `${diffDays} days ago`
                : diffDays === -1 ? "Tomorrow" : `in ${-diffDays} days`;

            let waBtn = "";
            if(isLent && Math.abs(val) > 1) {
                waBtn = `<button class="btn-mini-action btn-wa" data-action="wa-debt" data-index="${index}" aria-label="WhatsApp reminder"><i class="fa-brands fa-whatsapp"></i></button>`;
            }

            let histHtml = '';
            personData.txs.slice().sort((a,b) => (parseLocalDate(b.date)||0) - (parseLocalDate(a.date)||0)).forEach(t => {
                const tColor = t.type === 'debt_lent' ? 'var(--secondary)' : 'var(--danger)';
                const tSign = t.type === 'debt_lent' ? '+' : '-';
                const note = t.note || (t.type==='debt_lent'?'Gave':'Got');
                histHtml += `
                    <div class="debt-hist-item">
                        <div style="flex:1;">
                            <div class="debt-hist-date">${esc(t.date)}</div>
                            <div style="font-size:0.85rem; color:var(--text-main); margin-top:2px;">${esc(note)}</div>
                        </div>
                        <div style="text-align:right; display:flex; align-items:center; gap:12px;">
                            <div style="font-weight:bold; color:${tColor}; font-family:'Consolas'; font-size:0.95rem;">${tSign}${formatMoney(t.amount)}</div>
                            <div style="display:flex; gap:6px;">
                                <button class="hist-action-btn" data-action="edit-tx" data-tx-id="${esc(t.id)}" aria-label="Edit"><i class="fa-solid fa-pen" style="font-size:0.75rem;"></i></button>
                                <button class="hist-action-btn del" data-action="delete-tx" data-tx-id="${esc(t.id)}" aria-label="Delete"><i class="fa-solid fa-trash" style="font-size:0.75rem;"></i></button>
                            </div>
                        </div>
                    </div>`;
            });

            html += `
                <div class="debt-card" id="debt-card-${index}">
                    <div class="debt-header-main" data-action="toggle-debt" data-index="${index}">
                        <div style="display:flex; align-items:center;">
                            <div class="debt-avatar">${esc(String(p).charAt(0).toUpperCase())}</div>
                            <div style="font-weight:700; font-size:1rem;">${esc(p)}</div>
                        </div>
                        <div style="display:flex; align-items:center;">
                            <div class="debt-amt ${colorClass}" style="margin-right:8px;">${formattedAmt}</div>
                            <i class="fa-solid fa-chevron-down debt-chevron"></i>
                        </div>
                    </div>
                    <div class="debt-action-row">
                        <div class="debt-days-badge"><i class="fa-regular fa-clock"></i> ${esc(dayText)}</div>
                        <div class="debt-btn-group">
                            ${waBtn}
                            <button class="btn-mini-action btn-settle" data-action="settle-debt" data-index="${index}">
                                <i class="fa-solid fa-check"></i> Settle
                            </button>
                        </div>
                    </div>
                    <div class="debt-history-container">
                        <div class="debt-hist-header-label">Transaction Log</div>
                        <div class="debt-history-scroll" style="max-height:250px; overflow-y:auto;">${histHtml}</div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html || `<div class="empty-state">No debts yet (all time).</div>`;
        const netEl = document.getElementById('debt-net-bal');
        netEl.innerText = formatMoney(totalNet);
        netEl.className = totalNet >= 0 ? "stat-val pos" : "stat-val neg";
    }

    window.toggleDebt = function(id) { const el = document.getElementById(id); if (el) el.classList.toggle('open'); }

    window.settleDebt = function(person, balance) {
        openCalc(); setCalcType('debt');
        document.getElementById('calc-person').value = person;
        calcString = Math.abs(balance).toFixed(2);
        updateCalcDisplay();
        const dir = balance > 0 ? 'borrowed' : 'lent';
        document.getElementById('debt-dir').value = dir;
        document.getElementById('calc-note').value = "Settlement";
    }

    // --- FILTER ---
    function filterData() {
        const year = parseInt(document.getElementById('year-select').value);
        const period = document.getElementById('period-select').value;
        const customStart = document.getElementById('custom-start').value;
        const customEnd = document.getElementById('custom-end').value;

        const customRow = document.getElementById('custom-date-controls');
        if(period === 'custom') customRow.classList.add('show'); else customRow.classList.remove('show');

        return window.transactions.filter(t => {
            if (period === 'all_time') return true;
            const txDate = parseLocalDate(t.date);
            if (!txDate) return false;
            const txY = txDate.getFullYear();
            const txM = txDate.getMonth();
            
            if(period === 'custom') {
                if(!customStart || !customEnd) return true;
                return t.date >= customStart && t.date <= customEnd;
            }
            if(period === 'week') {
                const now = new Date();
                const day = now.getDay() || 7; 
                if(day !== 1) now.setHours(-24 * (day - 1));
                const startOfWeek = new Date(now); startOfWeek.setHours(0,0,0,0);
                const endOfWeek = new Date(startOfWeek); endOfWeek.setDate(endOfWeek.getDate() + 6); endOfWeek.setHours(23,59,59,999);
                return txDate >= startOfWeek && txDate <= endOfWeek;
            }
            if(txY !== year) return false;
            if(period === 'all') return true;
            if(period === 'q1') return txM >= 0 && txM <= 2;
            if(period === 'q2') return txM >= 3 && txM <= 5;
            if(period === 'q3') return txM >= 6 && txM <= 8;
            if(period === 'q4') return txM >= 9 && txM <= 11;
            const monthIdx = parseInt(period);
            if(!isNaN(monthIdx)) return txM === monthIdx;
            return true;
        });
    }

    window.setDailyReminder = function() {
        const title = "Update Budget Tracker";
        const details = "Time to add your daily expenses and income!";
        const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&recur=RRULE:FREQ=DAILY`;
        window.open(url, '_blank');
    }

   window.updateUI = function() {
        const periodEl = document.getElementById('period-select');
        const yearSelect = document.getElementById('year-select');
        if(periodEl && yearSelect) {
            yearSelect.style.display = (periodEl.value === 'all_time') ? 'none' : 'block';
        }

        const filtered = filterData();
        let realIncome = 0; let realExpense = 0; let cashIn = 0; let cashOut = 0;
        let totalLent = 0; let totalBorrowed = 0;
        
        filtered.forEach(t => {
            if (t.type === 'income') { realIncome += t.amount; cashIn += t.amount; } 
            else if (t.type === 'expense') { realExpense += t.amount; cashOut += t.amount; }
            else if (t.type === 'debt_lent') { cashOut += t.amount; totalLent += t.amount; }
            else if (t.type === 'debt_borrowed') { cashIn += t.amount; totalBorrowed += t.amount; }
        });

        if(document.getElementById('total-inc')) {
            document.getElementById('total-inc').innerText = formatMoney(realIncome);
            document.getElementById('total-exp').innerText = formatMoney(realExpense);
            document.getElementById('balance').innerText = formatMoney(cashIn - cashOut);
            
            const netOutstanding = totalLent - totalBorrowed;
            const outEl = document.getElementById('total-outstanding');
            const prefix = netOutstanding > 0 ? "+" : ""; 
            outEl.innerText = prefix + formatMoney(netOutstanding);
            if (netOutstanding > 0) outEl.style.color = "#10b981"; 
            else if (netOutstanding < 0) outEl.style.color = "#ef4444"; 
            else outEl.style.color = "var(--text-main)"; 

            document.getElementById('profile-total-tx').innerText = filtered.length;

            const savingsEl = document.getElementById('savings-rate');
            if (savingsEl) {
                savingsEl.innerText = realIncome > 0
                    ? "Savings rate: " + (((realIncome - realExpense) / realIncome) * 100).toFixed(1) + "% of income (selected period)"
                    : "Savings rate: — (no income in selected period)";
            }
            const incTotalEl = document.getElementById('income-page-total');
            if (incTotalEl) incTotalEl.innerText = formatMoney(realIncome);
            const expTotalEl = document.getElementById('expense-page-total');
            if (expTotalEl) expTotalEl.innerText = formatMoney(realExpense);
        }

        if(currentTab === 'dashboard') {
            const chartData = filtered.filter(t => t.type === 'income' || t.type === 'expense');
            renderExpenseFlow(chartData);
            if(currentChartType === 'donut') renderSpendingDonut(chartData);
            else if(currentChartType === 'sunburst') renderSpendingSunburst(chartData);
            else if(currentChartType === 'bar') renderSpendingBar(chartData); 
        } 
        else if (currentTab === 'debts') renderDebts(window.transactions); 
        else if (currentTab === 'records') renderRecordsList(filtered);
        else if (currentTab === 'income') renderDetailList(filtered, 'income');
        else if (currentTab === 'expenses') renderDetailList(filtered, 'expense');
        else if (currentTab === 'categories') {
            if (!currentManageTab) currentManageTab = 'cats'; 
            if (currentManageTab === 'cats') renderCategories(filtered);
            else if (currentManageTab === 'bills') renderBills();
            else if (currentManageTab === 'accounts') renderAccounts();
        }
        else if (currentTab === 'goals') renderGoals();
    }

    window.switchChartType = function(type, btn) {
        currentChartType = type;
        document.querySelectorAll('.chart-switch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateUI();
    }

    // --- CHART RENDERERS ---
    function renderSpendingBar(data) {
        const container = document.getElementById('chart-cats');
        const tooltip = document.getElementById('cat-tooltip');
        container.innerHTML = ""; container.appendChild(tooltip);

        const map = {}; 
        data.filter(t => t.type === 'expense').forEach(t => { 
            const val = t.amount; 
            let catName = t.desc.split('(')[0].trim(); 
            map[catName] = (map[catName] || 0) + val; 
        });
        
        const sorted = Object.keys(map).map(k => ({name: k, val: map[k]})).sort((a,b) => b.val - a.val).slice(0, 10);
        if(sorted.length === 0) { container.innerHTML += "<div class='empty-state' style='padding-top:100px;'>No expenses</div>"; return; }

        const isMobile = window.innerWidth < 768;
        const margin = {top: 20, right: 10, bottom: 40, left: isMobile ? 35 : 50}; 
        const width = container.clientWidth - margin.left - margin.right;
        const height = (isMobile ? 300 : ((container.clientHeight || 400) - 20)) - margin.top - margin.bottom;

        const svg = d3.select("#chart-cats").append("svg").attr("width", width + margin.left + margin.right).attr("height", height + margin.top + margin.bottom).append("g").attr("transform", `translate(${margin.left},${margin.top})`);
        const x = d3.scaleBand().range([0, width]).domain(sorted.map(d => d.name)).padding(0.3);
        const y = d3.scaleLinear().domain([0, d3.max(sorted, d => d.val)]).range([height, 0]);
        const colors = d3.scaleOrdinal(d3.schemeSpectral[sorted.length > 2 ? sorted.length : 3]);

        svg.selectAll(".bar").data(sorted).enter().append("rect").attr("class", "bar").attr("x", d => x(d.name)).attr("width", x.bandwidth()).attr("y", d => y(d.val)).attr("height", d => height - y(d.val)).attr("rx", 4).attr("fill", (d, i) => colors(i)).style("opacity", 0.8)
            .on("mouseover", function(event, d) {
                d3.select(this).style("opacity", 1);
                tooltip.style.opacity = 1; tooltip.innerHTML = `<strong>${esc(d.name)}</strong><br>${formatMoney(d.val)}`;
                const [mx, my] = d3.pointer(event, container); tooltip.style.left = `${mx}px`; tooltip.style.top = `${my - 40}px`;
            })
            .on("mouseout", function() { d3.select(this).style("opacity", 0.8); tooltip.style.opacity = 0; });

        if (!isMobile || x.bandwidth() > 20) {
            svg.selectAll(".label").data(sorted).enter().append("text").text(d => formatCompactMoney(d.val)).attr("x", d => x(d.name) + x.bandwidth() / 2).attr("y", d => y(d.val) - 5).attr("text-anchor", "middle").style("fill", "var(--text-main)").style("font-size", isMobile ? "9px" : "10px").style("font-weight", "bold");
        }
        svg.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(x).tickSize(0)).selectAll("text").style("text-anchor", "middle").style("fill", "var(--text-muted)").style("font-size", isMobile ? "9px" : "10px").attr("dy", "1em").text(function(d) { return (isMobile && d.length > 4) ? d.substring(0,4)+".." : d; });
        svg.selectAll(".domain").remove();
    }

    function renderExpenseFlow(data) {
        const container = document.getElementById('chart-flow');
        container.innerHTML = "";
        
        const dateMap = {};
        data.filter(t => t.type === 'expense').forEach(t => {
            dateMap[t.date] = (dateMap[t.date] || 0) + t.amount;
        });

        const sortedDates = Object.keys(dateMap).sort();
        if(sortedDates.length === 0) {
            container.innerHTML = "<div style='text-align:center; color:var(--text-muted); padding-top:80px;'>No expense data</div>";
            document.getElementById('flow-daily-container').innerHTML = "";
            return; 
        }

        const chartData = sortedDates.map(date => ({ date: parseLocalDate(date), val: dateMap[date] })).filter(d => d.date);
        const width = container.clientWidth; const height = container.clientHeight;
        const margin = {top: 10, right: 10, bottom: 20, left: 30};
        const svg = d3.select("#chart-flow").append("svg").attr("width", width).attr("height", height);
        const x = d3.scaleTime().domain(d3.extent(chartData, d => d.date)).range([margin.left, width - margin.right]);
        const y = d3.scaleLinear().domain([0, d3.max(chartData, d => d.val) * 1.1]).range([height - margin.bottom, margin.top]);

        const defs = svg.append("defs");
        const gradient = defs.append("linearGradient").attr("id", "area-gradient").attr("x1", "0%").attr("y1", "0%").attr("x2", "0%").attr("y2", "100%");
        gradient.append("stop").attr("offset", "0%").attr("stop-color", "var(--danger)").attr("stop-opacity", 0.5);
        gradient.append("stop").attr("offset", "100%").attr("stop-color", "var(--danger)").attr("stop-opacity", 0);

        const area = d3.area().curve(d3.curveMonotoneX).x(d => x(d.date)).y0(height - margin.bottom).y1(d => y(d.val));
        const line = d3.line().curve(d3.curveMonotoneX).x(d => x(d.date)).y(d => y(d.val));

        svg.append("path").datum(chartData).attr("fill", "url(#area-gradient)").attr("d", area);
        svg.append("path").datum(chartData).attr("fill", "none").attr("stroke", "var(--danger)").attr("stroke-width", 2).attr("d", line);
        const tooltip = document.getElementById('flow-tooltip');
        svg.selectAll(".dot").data(chartData).enter().append("circle").attr("cx", d => x(d.date)).attr("cy", d => y(d.val)).attr("r", 5).attr("fill", "var(--bg-body)").attr("stroke", "var(--danger)").attr("stroke-width", 2).style("cursor", "pointer")
            .on("mouseover", function(event, d) { d3.select(this).attr("r", 8).attr("fill", "var(--danger)"); tooltip.style.opacity = 1; tooltip.innerHTML = `<strong>${esc(d.date.toLocaleDateString())}</strong><br>${formatMoney(d.val)}`; const [mx, my] = d3.pointer(event, document.querySelector('.flow-container')); tooltip.style.left = `${mx}px`; tooltip.style.top = `${my - 40}px`; })
            .on("mouseout", function() { d3.select(this).attr("r", 5).attr("fill", "var(--bg-body)"); tooltip.style.opacity = 0; });

        const strip = document.getElementById('flow-daily-container'); strip.innerHTML = "";
        [...chartData].reverse().forEach(d => {
            const div = document.createElement('div'); div.className = 'flow-daily-item';
            div.innerHTML = `<div class="flow-day">${d.date.toLocaleDateString('en-US', { weekday: 'short' })}</div><div class="flow-date">${d.date.getDate()}</div><div class="flow-amt">${formatCompactMoney(d.val)}</div>`;
            strip.appendChild(div);
        });
    }

    function relaxLabels(labels, spacing) {
        let right = labels.filter(l => l.pos[0] > 0).sort((a,b) => a.pos[1] - b.pos[1]);
        let left = labels.filter(l => l.pos[0] < 0).sort((a,b) => a.pos[1] - b.pos[1]);
        function relaxSide(group) {
            for(let i=0; i<group.length; i++) {
                if(i > 0) {
                    let prev = group[i-1];
                    if(group[i].pos[1] < prev.pos[1] + spacing) group[i].pos[1] = prev.pos[1] + spacing;
                }
            }
        }
        relaxSide(right); relaxSide(left);
    }

    function getLabelText(name, value, total) {
        const mode = document.getElementById('chart-label-mode').value;
        const percent = ((value / total) * 100).toFixed(1) + "%";
        const valStr = formatCompactMoney(value); 
        if(mode === 'value') return valStr;
        if(mode === 'percent') return percent;
        if(mode === 'all') return `${name}: ${valStr} (${percent})`;
        return name; 
    }

    function renderSpendingDonut(data) {
        const container = document.getElementById('chart-cats');
        const tooltip = document.getElementById('cat-tooltip');
        container.innerHTML = ""; container.appendChild(tooltip);
        const map = {}; data.filter(t => t.type==='expense').forEach(t => { const val = t.amount; let catName = t.desc.split('(')[0].trim(); map[catName] = (map[catName] || 0) + val; });
        const allCats = Object.keys(map).map(k => ({name:k, val:map[k]})).sort((a,b) => b.val - a.val);
        const sorted = allCats.slice(0, 7);
        if(sorted.length===0) { container.innerHTML += "<div class='empty-state' style='padding-top:100px;'>No expenses</div>"; return; }
        // Percentages are of ALL expenses, not just the top 7 shown.
        const total = allCats.reduce((a,b)=>a+b.val,0);
        
        const isMobile = window.innerWidth < 768;
        const w = container.clientWidth; const h = isMobile ? 350 : Math.max(container.clientHeight, 400) - 20; 
        const r = Math.min(w, h)/2; const radius = r * (isMobile ? 0.6 : 0.7);

        const svg = d3.select("#chart-cats").append("svg").attr("width", w).attr("height", h).append("g").attr("transform", `translate(${w/2},${h/2})`);
        const colors = d3.scaleOrdinal([getComputedStyle(document.documentElement).getPropertyValue('--danger').trim(), "var(--secondary)", "#a855f7", "#3b82f6", "var(--primary)", "#f97316", "#10b981"]);
        const pie = d3.pie().value(d => d.val).sort(null);
        const arc = d3.arc().innerRadius(radius*0.6).outerRadius(radius).cornerRadius(5);
        const outerArc = d3.arc().innerRadius(radius * 1.1).outerRadius(radius * 1.1);
        const centerName = svg.append("text").attr("dy", "-0.5em").attr("text-anchor","middle").style("font-size","12px").style("fill", "var(--text-muted)").text("Top categories");
        const centerVal = svg.append("text").attr("dy", "1em").attr("text-anchor","middle").style("font-size", isMobile ? "16px" : "20px").style("fill", "var(--text-main)").style("font-weight","bold").text(formatCompactMoney(total));
        const arcs = svg.selectAll('g.slice').data(pie(sorted)).enter().append('g').attr('class','slice');
        arcs.append('path').attr('d', arc).attr('fill', (d,i) => colors(i)).style("stroke", "var(--bg-body)").style("stroke-width", "2px").on('mouseover', (e, d) => { centerName.text(d.data.name); centerVal.text(formatCompactMoney(d.data.val)); }).on('mouseout', () => { centerName.text("Top categories"); centerVal.text(formatCompactMoney(total)); });

        const pieData = pie(sorted);
        const labelData = pieData.map(d => {
            const pos = outerArc.centroid(d);
            const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
            pos[0] = radius * (isMobile ? 1.3 : 1.2) * (midAngle < Math.PI ? 1 : -1); 
            return { d: d, pos: pos, midAngle: midAngle };
        });
        relaxLabels(labelData, isMobile ? 10 : 14);
        svg.selectAll("polyline").data(labelData).enter().append("polyline").attr("points", item => [arc.centroid(item.d), outerArc.centroid(item.d), item.pos]).style("fill", "none").style("stroke", "var(--text-muted)").style("stroke-width", "1px").style("opacity", 0.3);
        svg.selectAll("text.label").data(labelData).enter().append("text").attr("dy", ".35em").text(item => getLabelText(item.d.data.name, item.d.data.val, total)).attr("transform", item => `translate(${item.pos})`).style("text-anchor", item => item.midAngle < Math.PI ? "start" : "end").style("font-size", isMobile ? "9px" : "11px").style("fill", "var(--text-muted)");
    }

    function renderSpendingSunburst(data) {
        const container = document.getElementById('chart-cats');
        const tooltip = document.getElementById('cat-tooltip');
        container.innerHTML = ""; container.appendChild(tooltip);
        const rootData = { name: "root", children: [] };
        const catMap = {};
        data.filter(t => t.type==='expense').forEach(t => {
            const val = t.amount;
            let catName = t.desc.split('(')[0].trim();
            let subName = t.desc.includes('(') ? t.desc.match(/\(([^)]+)\)/)[1] : t.desc;
            if(subName === catName) subName = "General";
            if(!catMap[catName]) catMap[catName] = [];
            catMap[catName].push({ name: subName, value: val });
        });
        for(const [key, value] of Object.entries(catMap)) {
            const subMap = {}; value.forEach(v => subMap[v.name] = (subMap[v.name] || 0) + v.value);
            const children = Object.keys(subMap).map(k => ({ name: k, value: subMap[k] }));
            rootData.children.push({ name: key, children: children });
        }
        if(rootData.children.length === 0) { container.innerHTML += "<div class='empty-state' style='padding-top:100px;'>No expenses</div>"; return; }

        const isMobile = window.innerWidth < 768;
        const w = container.clientWidth; const h = isMobile ? 350 : Math.max(container.clientHeight, 400) - 20; 
        const maxRadius = Math.min(w, h) / 2;
        const radius = maxRadius - (isMobile ? 50 : 80); 

        const svg = d3.select("#chart-cats").append("svg").attr("width", w).attr("height", h).append("g").attr("transform", `translate(${w/2},${h/2})`);
        const partition = d3.partition().size([2 * Math.PI, radius]);
        const root = d3.hierarchy(rootData).sum(d => d.value).sort((a, b) => b.value - a.value);
        partition(root);

        const arc = d3.arc().startAngle(d => d.x0).endAngle(d => d.x1).padAngle(d => Math.min((d.x1 - d.x0) / 2, 0.005)).padRadius(radius / 2).innerRadius(d => d.depth === 1 ? radius * 0.6 : radius * 0.92).outerRadius(d => d.depth === 1 ? radius * 0.9 : radius);
        const color = d3.scaleOrdinal(d3.schemeSpectral[10]);
        const centerName = svg.append("text").attr("dy", "-0.5em").attr("text-anchor","middle").style("font-size","12px").style("fill", "var(--text-muted)").text("Total");
        const centerVal = svg.append("text").attr("dy", "1em").attr("text-anchor","middle").style("font-size", isMobile?"16px":"18px").style("fill", "var(--text-main)").style("font-weight","bold").text(formatCompactMoney(root.value));

        svg.selectAll("path").data(root.descendants().filter(d => d.depth)).enter().append("path").attr("fill", d => { while (d.depth > 1) d = d.parent; return color(d.data.name); }).attr("d", arc).style("stroke", "var(--bg-body)").style("stroke-width", "1px").on("mouseover", function(e, d) { centerName.text(d.data.name); centerVal.text(formatCompactMoney(d.value)); }).on("mouseout", function() { centerName.text("Total"); centerVal.text(formatCompactMoney(root.value)); });

        const outerNodes = root.descendants().filter(d => d.depth === 2 && (d.x1 - d.x0) > 0.05); 
        const labelData = outerNodes.map(d => {
             const angle = d.x0 + (d.x1 - d.x0) / 2;
             const R = radius * (isMobile ? 1.1 : 1.25); 
             const x = R * Math.sin(angle);
             const y = -R * Math.cos(angle);
             const pos = [x, y];
             pos[0] = R * (x >= 0 ? (isMobile ? 1 : 1.1) : (isMobile ? -1 : -1.1));
             return { d: d, pos: pos, angle: angle };
         });
         relaxLabels(labelData, isMobile ? 12 : 14); 
         svg.selectAll("text.label").data(labelData).enter().append("text").attr("dy", ".35em").style("font-size", isMobile ? "9px" : "11px").style("fill", "var(--text-muted)").text(item => getLabelText(item.d.data.name, item.d.value, root.value)).attr("transform", item => `translate(${item.pos})`).style("text-anchor", item => item.pos[0] > 0 ? "start" : "end");
         svg.selectAll("polyline").data(labelData).enter().append("polyline").style("fill", "none").style("stroke", "var(--text-muted)").style("stroke-width", "1px").style("opacity", 0.3).attr("points", item => { const c = arc.centroid(item.d); const angle = item.angle; const R_mid = radius * (isMobile ? 1.02 : 1.1); const x_mid = R_mid * Math.sin(angle); const y_mid = -R_mid * Math.cos(angle); return [c, [x_mid, y_mid], item.pos]; });
    }

    function renderCategories(data) {
        const catMap = {}; data.forEach(t => { let catName = t.desc.split('(')[0].trim(); if(!catMap[catName]) catMap[catName] = { amount: 0, count: 0 }; catMap[catName].amount += t.amount; });
        const renderList = (cats, divId, color, type) => {
            const container = document.getElementById(divId); let html = '';
            cats.forEach(c => {
                const icon = getCategoryIcon(c);
                const typeSubset = data.filter(t => t.type === type && t.desc.startsWith(c));
                const total = typeSubset.reduce((acc, t) => acc + t.amount, 0);
                const count = typeSubset.length;
                const displayAmt = total > 0 ? formatMoney(total) : "";
                const displayCount = count > 0 ? `${count} txns` : "";
                const valColor = total > 0 ? color : "var(--text-muted)";
                html += `<div class="cat-list-item"><div class="cat-left"><div class="cat-icon-circle" style="background:rgba(255,255,255,0.05); color:${color}"><i class="fa-solid ${icon}"></i></div><div class="cat-name">${esc(c)}</div></div><div class="cat-right"><div class="cat-amount" style="color:${valColor}">${displayAmt || "-"}</div><div class="cat-count">${displayCount}</div></div></div>`;
            });
            container.innerHTML = html;
        };
        renderList(incCategories, 'cat-list-income', 'var(--primary)', 'income');
        renderList(expCategories, 'cat-list-expense', 'var(--secondary)', 'expense');
    }

    function renderRecordsList(data) {
        const container = document.getElementById('records-list-container');
        data = data.slice().sort((a,b) => (parseLocalDate(b.date)||0) - (parseLocalDate(a.date)||0));
        document.getElementById('records-page-total').innerText = data.length + " items";
        if(data.length === 0) {
            container.innerHTML = `<div class="empty-state">No records found.</div>` +
                ((window.transactions || []).length === 0
                    ? `<div style="text-align:center;"><button class="btn-goal-add" onclick="loadSampleData()">Load sample data</button><div style="font-size:0.75rem; color:var(--text-muted); margin-top:6px;">Optional, clearly marked as sample. Remove it any time with Profile &gt; Clear All Data.</div></div>`
                    : "");
            return;
        }

        let html = ''; let lastDate = '';
        data.forEach(t => {
            if(t.date !== lastDate) {
                const d = parseLocalDate(t.date);
                const niceDate = d ? d.toLocaleDateString(undefined, {weekday:'long', month:'short', day:'numeric'}) : t.date;
                html += `<div class="records-date-header">${esc(niceDate)}</div>`;
                lastDate = t.date;
            }
            const icon = getCategoryIcon(String(t.desc || ""));
            const color = t.type === 'income' ? 'var(--primary)' : 'var(--danger)';
            const sign = t.type === 'income' ? '+' : '-';
            const methodDisplay = t.method ? `<span class="method-tag">${esc(t.method)}</span>` : '';
            html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:15px 0; border-bottom:1px solid rgba(255,255,255,0.03);"><div style="display:flex; align-items:center; min-width:0;"><span class="detail-icon" style="color:${color}"><i class="fa-solid ${icon}"></i></span><div style="min-width:0;"><div style="font-weight:600; font-size:0.95rem; overflow-wrap:anywhere;">${esc(t.desc)}</div><div style="display:flex; align-items:center; margin-top:3px;"><div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">${esc(t.type)}</div>${methodDisplay}</div></div></div><div style="text-align:right;"><div style="font-weight:700; color:${color}">${sign}${formatMoney(t.amount)}</div><div style="display:flex; gap:10px; justify-content:flex-end; margin-top:5px;"><button style="background:none; border:none; font-size:0.9rem; color:var(--text-muted); cursor:pointer;" data-action="edit-tx" data-tx-id="${esc(t.id)}" aria-label="Edit"><i class="fa-solid fa-pen"></i></button><button style="background:none; border:none; font-size:0.9rem; color:var(--text-muted); cursor:pointer;" data-action="delete-tx" data-tx-id="${esc(t.id)}" aria-label="Delete"><i class="fa-solid fa-trash"></i></button></div></div></div>`;
        });
        container.innerHTML = html;
    }

    function renderDetailList(data, type) {
        const container = document.getElementById(type === 'income' ? 'income-list-container' : 'expense-list-container');
        const subset = data.filter(t => t.type === type).slice().sort((a,b) => (parseLocalDate(b.date)||0) - (parseLocalDate(a.date)||0));
        if(subset.length === 0) { container.innerHTML = `<div class="empty-state">No ${esc(type)} records.</div>`; return; }

        let html = `<div style="overflow-x:auto;"><table class="detail-table"><thead><tr><th>Date</th><th>Description</th><th style="text-align:right">Amount</th><th style="text-align:right"></th></tr></thead><tbody>`;
        subset.forEach(t => {
            const icon = getCategoryIcon(String(t.desc || ""));
            const methodTxt = t.method ? ` <span style="font-size:0.75rem; color:var(--text-muted)">(${esc(t.method)})</span>` : '';
            html += `<tr><td>${esc(t.date)}</td><td style="overflow-wrap:anywhere;"><span class="detail-icon"><i class="fa-solid ${icon}"></i></span> ${esc(t.desc)}${methodTxt}</td><td style="text-align:right; font-family:'Consolas'; font-weight:700; color: ${type=='income'?'var(--primary)':'var(--secondary)'}">${formatMoney(t.amount)}</td><td style="text-align:right"><button style="background:none; border:none; color:var(--text-muted); cursor:pointer; margin-right:10px;" data-action="edit-tx" data-tx-id="${esc(t.id)}" aria-label="Edit"><i class="fa-solid fa-pen"></i></button><button style="background:none; border:none; color:var(--text-muted); cursor:pointer;" data-action="delete-tx" data-tx-id="${esc(t.id)}" aria-label="Delete"><i class="fa-solid fa-trash"></i></button></td></tr>`;
        });
        html += `</tbody></table></div>`;
        container.innerHTML = html;
    }

    document.addEventListener('keydown', function(event) {
        // Never hijack typing in note/person/date/select fields.
        const target = event.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
        if(document.getElementById('calc-modal').style.display !== 'flex') return;
        const key = event.key;
        if(/[0-9]/.test(key) || ['.','+','-','*','/'].includes(key)) { calcInput(key); }
        else if(key === 'Backspace') { calcInput('del'); }
        else if(key === 'Enter') { event.preventDefault(); saveCalc(); }
        else if(key === 'Escape') { closeCalc(); }
    });
    
    window.exportData = function() {
        if (!window.transactions || window.transactions.length === 0) {
            alert("No data to export!");
            return;
        }
        // Proper CSV: every field quoted, quotes doubled, formula-leading cells
        // neutralised, note included.
        let csvContent = ["Date", "Description", "Amount (INR)", "Type", "Method", "Note"].map(csvCell).join(",") + "\r\n";
        window.transactions.forEach(t => {
            const amt = Number.isFinite(parseFloat(t.amount)) ? parseFloat(t.amount).toFixed(2) : "0.00";
            csvContent += [t.date, t.desc, amt, t.type, t.method || '', t.note || ''].map(csvCell).join(",") + "\r\n";
        });
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "budget_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    window.handleSearch = function() {
        let query = document.getElementById('search-input').value.trim().toLowerCase();
        const currentData = window.filterData();
        let searchResults = [];
        const match = query.match(/^([<>]=?|=)\s*(\d+(\.\d+)?)$/);
        if (match) {
            const operator = match[1]; const searchVal = parseFloat(match[2]);
            searchResults = currentData.filter(t => {
                const val = t.amount; 
                if (operator === '>') return val > searchVal;
                if (operator === '<') return val < searchVal;
                if (operator === '>=') return val >= searchVal;
                if (operator === '<=') return val <= searchVal;
                if (operator === '=') return Math.abs(val - searchVal) < 0.01; 
                return false;
            });
        } else {
            searchResults = currentData.filter(t => {
                const valStr = t.amount.toFixed(2);
                return t.desc.toLowerCase().includes(query) || valStr.includes(query) || (t.method && t.method.toLowerCase().includes(query));
            });
        }
        renderRecordsList(searchResults);
    };

    window.toggleTheme = function() {
        const body = document.body;
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        localStorage.setItem('budget_theme', isLight ? 'light' : 'dark');
        updateThemeUI(isLight);
    }

    function updateThemeUI(isLight) {
        const headerIcon = document.getElementById('header-theme-icon');
        if (headerIcon) {
            headerIcon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
            headerIcon.style.color = isLight ? "#f59e0b" : "var(--text-muted)"; 
        }
        const icon = document.getElementById('theme-icon');
        const text = document.getElementById('theme-text');
        const toggle = document.getElementById('theme-toggle-icon');
        if (icon && text && toggle) {
            if (isLight) {
                icon.className = "fa-solid fa-sun"; icon.style.color = "#f59e0b"; text.innerText = "Light Mode"; toggle.className = "fa-solid fa-toggle-on"; toggle.style.color = "var(--primary)";
            } else {
                icon.className = "fa-solid fa-moon"; icon.style.color = "var(--text-main)"; text.innerText = "Dark Mode"; toggle.className = "fa-solid fa-toggle-off"; toggle.style.color = "var(--text-muted)";
            }
        }
    }

    (function initTheme() {
        const savedTheme = localStorage.getItem('budget_theme');
        if(savedTheme === 'light') {
            document.body.classList.add('light-mode');
            setTimeout(() => updateThemeUI(true), 50); 
        }
    })();

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js?v=5').then(reg => console.log('App Installed!', reg.scope)).catch(err => console.log('App Fail:', err));
        });
    }

    window.goals = []; 
    window.renderGoals = function() {
        const container = document.getElementById('goals-list-container');
        if(!container) return;
        container.innerHTML = "";
        if(!window.goals || window.goals.length === 0) { container.innerHTML = "<div class='empty-state'>No goals yet. Click + to add one!</div>"; return; }
        let html = "";
        window.goals.forEach((g, index) => {
            const saved = parseFloat(g.saved) || 0;
            const target = parseFloat(g.target) || 1;
            const percent = Math.min(100, (saved / target) * 100).toFixed(1);
            html += `
                <div class="goal-card">
                    <div class="goal-header">
                        <div class="goal-title"><div class="goal-icon-box"><i class="fa-solid fa-bullseye"></i></div>${esc(g.name)}</div>
                        <div style="font-size:0.9rem; font-weight:bold; color:var(--primary);">${percent}%</div>
                    </div>
                    <div class="goal-progress-bg"><div class="goal-progress-fill" style="width:${percent}%"></div></div>
                    <div class="goal-stats"><div>Saved: <span class="goal-current">${formatMoney(saved)}</span></div><div>Target: ${formatMoney(target)}</div></div>
                    <button class="btn-goal-add" data-action="add-goal-money" data-index="${index}"><i class="fa-solid fa-circle-plus"></i> Add Money</button>
                    <div style="text-align:center; margin-top:10px;"><button style="background:none; border:none; font-size:0.7rem; color:var(--danger); cursor:pointer;" data-action="delete-goal" data-index="${index}">Delete Goal</button></div>
                </div>`;
        });
        container.innerHTML = html;
    }

    window.toggleGoalForm = function() {
        const f = document.getElementById('add-goal-form');
        f.style.display = f.style.display === 'block' ? 'none' : 'block';
    }

    window.saveNewGoal = function() {
        const name = document.getElementById('goal-name').value.trim();
        const target = validPositiveAmount(document.getElementById('goal-target').value, 1e12);
        if(!name || target === null) return alert("Enter a goal name and a target amount greater than 0.");
        if(!window.goals) window.goals = [];
        if (window.goals.some(g => String(g.name) === name)) return alert("A goal with this name already exists.");
        clearTombstone('goals', name);
        window.goals.push({ name, target: target, saved: 0, updatedAt: Date.now() });
        saveData(); 
        document.getElementById('goal-name').value = "";
        document.getElementById('goal-target').value = "";
        toggleGoalForm();
        renderGoals();
    }

    window.addMoneyToGoal = function(index) {
        const amount = prompt("How much to add?");
        if(amount !== null && amount !== "") {
            const val = validPositiveAmount(amount, 1e12);
            if(val === null) { alert("Enter an amount greater than 0."); return; }
            window.goals[index].saved = (parseFloat(window.goals[index].saved) || 0) + val;
            window.goals[index].updatedAt = Date.now();
            saveData();
            renderGoals();
        }
    }
    
    window.deleteGoal = async function(index) {
        const goal = window.goals[index];
        if (!goal) return;
        if (await confirmAction("Delete this goal? " + (goal.name || ""), "Delete")) {
            addTombstone('goals', goal.name);
            window.goals.splice(index, 1);
            await saveData();
            renderGoals();
            toastUndo("Goal deleted.", function() {
                clearTombstone('goals', goal.name);
                window.goals.splice(Math.min(index, window.goals.length), 0, goal);
                saveData(); renderGoals(); toast("Goal restored.");
            });
        }
    }

    window.autoDetectBillIcon = function() {
        const name = document.getElementById('bill-name').value.toLowerCase();
        const iconSel = document.getElementById('bill-icon');
        const colorSel = document.getElementById('bill-color');
        if(name.includes('netflix') || name.includes('youtube')) { iconSel.value = "fa-film"; colorSel.value = "#e50914"; }
        else if(name.includes('prime') || name.includes('disney') || name.includes('hulu') || name.includes('tv') || name.includes('hotstar')) { iconSel.value = "fa-film"; colorSel.value = "#00a8e8"; }
        else if(name.includes('spotify') || name.includes('music') || name.includes('sound') || name.includes('gaana') || name.includes('jiosaavn')) { iconSel.value = "fa-music"; colorSel.value = "#1db954"; }
        else if(name.includes('apple')) { iconSel.value = "fa-music"; colorSel.value = "#ffffff"; }
        else if(name.includes('wifi') || name.includes('net') || name.includes('fiber') || name.includes('airtel') || name.includes('act') || name.includes('jio')) { iconSel.value = "fa-wifi"; colorSel.value = "#8b5cf6"; }
        else if(name.includes('electric') || name.includes('power') || name.includes('bill') || name.includes('bescom') || name.includes('water') || name.includes('gas')) { iconSel.value = "fa-bolt"; colorSel.value = "#f59e0b"; }
        else if(name.includes('phone') || name.includes('mobile') || name.includes('recharge') || name.includes('prepaid') || name.includes('postpaid')) { iconSel.value = "fa-mobile-screen"; colorSel.value = "#00a8e8"; }
        else if(name.includes('gym') || name.includes('fitness') || name.includes('health') || name.includes('cult') || name.includes('yoga')) { iconSel.value = "fa-dumbbell"; colorSel.value = "#f59e0b"; }
    }

    const presetData = {
        'ott': [
            { name: "Netflix", price: 149, icon: "fa-film", color: "#000000", logo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg" },
            { name: "Prime Video", price: 299, icon: "fa-film", color: "#00A8E1", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Amazon_Prime_Video_logo.svg" },
            { name: "Hotstar", price: 149, icon: "fa-tv", color: "#133ba2", logo: "https://secure-media.hotstarext.com/web-assets/prod/images/brand-logos/disney-hotstar-logo-dark.svg" },
            { name: "YouTube Prem", price: 129, icon: "fa-play", color: "#FF0000", logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" },
            { name: "SonyLiv", price: 299, icon: "fa-play", color: "#f05a28", logo: "https://images.samsung.com/is/image/samsung/assets/in/tvs/smart-tv/apps-on-smart-tv/sonyliv.png?$ORIGIN_PNG$" }
        ],
        'music': [
            { name: "Spotify", price: 119, icon: "fa-music", color: "#1DB954", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" },
            { name: "Apple Music", price: 99, icon: "fa-music", color: "#FA243C", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_Music_icon.svg" }, 
            { name: "JioSaavn", price: 99, icon: "fa-music", color: "#2bc5b4", logo: "" }
        ],
        'internet': [
            { name: "JioFiber", price: 699, icon: "fa-wifi", color: "#0f62fe", logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Jio_Logo.png" },
            { name: "Airtel", price: 499, icon: "fa-wifi", color: "#ed1c24", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Airtel_logo_2010.svg" },
            { name: "Google One", price: 130, icon: "fa-cloud", color: "#4285F4", logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" }
        ],
        'utilities': [
            { name: "Electricity", price: 0, icon: "fa-bolt", color: "#F59E0B", logo: "" },
            { name: "Rent", price: 0, icon: "fa-house", color: "#10B981", logo: "" }
        ]
    };

    window.renderCategoryPresets = function() {
        const cat = document.getElementById('preset-cat-select').value;
        const container = document.getElementById('preset-options');
        container.innerHTML = "";
        if(cat === 'manual' || !presetData[cat]) {
            container.style.display = 'none';
            document.getElementById('bill-name').value = "";
            document.getElementById('bill-amount').value = "";
            document.getElementById('bill-logo-url').value = ""; 
            return;
        }
        container.style.display = 'flex';
        presetData[cat].forEach(sub => {
            const chip = document.createElement('div');
            chip.className = 'preset-chip';
            if(sub.logo) chip.innerHTML = `<img src="${esc(safeLogoUrl(sub.logo))}" alt="" style="width:16px; height:16px; object-fit:contain;"> ${esc(sub.name)}`;
            else chip.innerHTML = `<i class="fa-solid ${safeIcon(sub.icon)}" style="color:${safeColor(sub.color)}"></i> ${esc(sub.name)}`;
            chip.onclick = function() {
                document.getElementById('bill-name').value = sub.name;
                document.getElementById('bill-amount').value = sub.price || "";
                document.getElementById('bill-icon').value = sub.icon;
                document.getElementById('bill-color').value = sub.color;
                document.getElementById('bill-logo-url').value = sub.logo || "";
                document.querySelectorAll('.preset-chip').forEach(c => c.style.borderColor = "var(--glass-border)");
                this.style.borderColor = "var(--primary)";
            };
            container.appendChild(chip);
        });
    }
    
    window.bills = []; 
    
    if (typeof window.billViewDate === 'undefined') {
        window.billViewDate = new Date();
        window.billViewDate.setDate(1); 
    }

    window.getOrdinal = function(n) {
        if (n > 3 && n < 21) return "th"; 
        switch (n % 10) {
            case 1:  return "st";
            case 2:  return "nd";
            case 3:  return "rd";
            default: return "th";
        }
    };

    let currentBillFilter = 'all';

    window.setBillFilter = function(filter, btn) {
        currentBillFilter = filter;
        const parent = btn.parentNode;
        parent.querySelectorAll('.bill-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderBills(); 
    }

    window.changeBillMonth = function(dir) {
        if (!window.billViewDate) {
            window.billViewDate = new Date();
            window.billViewDate.setDate(1);
        }
        window.billViewDate.setDate(1);
        window.billViewDate.setMonth(window.billViewDate.getMonth() + dir);
        renderBills(); 
    };

    window.renderBills = function() {
        const container = document.getElementById('calendar-grid');
        const listContainer = document.getElementById('bills-list-container');
        const title = document.getElementById('cal-month-title');
        const summaryContainer = document.getElementById('cal-summary');
        
        if(!container) return; 
        
        container.innerHTML = ""; 
        listContainer.innerHTML = "";
        
        const year = billViewDate.getFullYear();
        const month = billViewDate.getMonth();
        if(title) title.innerText = billViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;
        const currentDay = today.getDate();

        for(let i=0; i<firstDay; i++) container.innerHTML += `<div class="cal-day empty"></div>`;

        for(let d=1; d<=daysInMonth; d++) {
            let dayHtml = `<div class="cal-day ${isCurrentMonth && d === currentDay ? 'today' : ''}">
                              <div>${d}</div>
                              <div class="cal-dot-container" id="day-dots-${d}"></div>
                           </div>`;
            container.innerHTML += dayHtml;
        }

        const safeBills = window.bills || [];
        let countPaid = 0, countOverdue = 0, countUpcoming = 0;

        const processedBills = safeBills.slice().sort((a,b) => a.day - b.day).map(b => {
            const paidTx = window.transactions.find(t => {
                const txDate = parseLocalDate(t.date);
                return txDate && txDate.getMonth() === month && txDate.getFullYear() === year && t.type === 'expense' && String(t.desc || "").toLowerCase().includes(String(b.name || "").toLowerCase());
            });
            const isPaid = !!paidTx;
            const isOverdue = !isPaid && isCurrentMonth && b.day < currentDay;
            const isUpcoming = !isPaid && !isOverdue;
            if(isPaid) countPaid++; else if(isOverdue) countOverdue++; else countUpcoming++;
            return { ...b, isPaid, isOverdue, isUpcoming, paidBy: paidTx ? paidTx.desc : '' };
        });

        if(summaryContainer) {
            summaryContainer.innerHTML = `
                <div class="cal-sum-item"><div class="cal-icon-dot dot-due"></div> ${countUpcoming} Upcoming</div>
                <div class="cal-sum-item"><div class="cal-icon-dot dot-overdue"></div> ${countOverdue} Overdue</div>
                <div class="cal-sum-item"><div class="cal-icon-dot dot-paid"></div> ${countPaid} Paid</div>
            `;
        }

        let listHtml = "";
        window._renderedBills = processedBills;

        processedBills.forEach((b, billIndex) => {
            const dotContainer = document.getElementById(`day-dots-${b.day}`);
            if(dotContainer) {
                let dotClass = b.isPaid ? 'dot-paid' : (b.isOverdue ? 'dot-overdue' : 'dot-due');
                dotContainer.innerHTML += `<div class="cal-icon-dot ${dotClass}" style="width:5px; height:5px; border-radius:50%;"></div>`;
            }

            let shouldShow = (currentBillFilter === 'all') || (currentBillFilter === 'paid' && b.isPaid) || (currentBillFilter === 'overdue' && b.isOverdue) || (currentBillFilter === 'upcoming' && b.isUpcoming);

            if(shouldShow) {
                const statusText = b.isPaid ? "Paid" : (b.isOverdue ? "Overdue" : "Due");
                const statusClass = b.isPaid ? "status-paid" : (b.isOverdue ? "status-overdue" : "status-due");
                const suffix = getOrdinal(b.day); 

                const billColor = safeColor(b.color);
                const billLogo = safeLogoUrl(b.logo);
                const billDay = Math.min(31, Math.max(1, parseInt(b.day, 10) || 1));
                listHtml += `
                    <div class="bill-card" style="border-left: 4px solid ${billColor};">
                        <div class="bill-left">
                            <div style="width:42px; height:42px; border-radius:12px; background:${billLogo ? 'transparent' : billColor}; display:flex; align-items:center; justify-content:center; color:white; font-size:1.1rem; box-shadow:0 4px 10px rgba(0,0,0,0.1); overflow:hidden; position:relative;">
                                ${billLogo ? `<img src="${esc(billLogo)}" alt="" style="width:100%; height:100%; object-fit:contain;">` : `<i class="fa-solid ${safeIcon(b.icon)}"></i>`}
                            </div>
                            <div>
                                <div style="font-weight:700; font-size:0.95rem; margin-bottom:2px; overflow-wrap:anywhere;">${esc(b.name)}</div>
                                <div class="${statusClass}" style="display:inline-block; padding:2px 8px; border-radius:4px; font-size:0.7rem;">${statusText} • ${billDay}${suffix}</div>
                            </div>
                        </div>
                        <div class="bill-right">
                            <div class="bill-amount">${formatMoney(b.amount)}</div>
                            ${!b.isPaid ? `<button data-action="pay-bill" data-index="${billIndex}" style="margin-top:6px; background:rgba(255,255,255,0.1); border:1px solid var(--glass-border); padding:4px 10px; border-radius:6px; font-size:0.75rem; color:var(--text-main); cursor:pointer;">Pay</button>` : `<div style="margin-top:6px; font-size:0.75rem; color:#10b981;"><i class="fa-solid fa-check"></i> Done<div style="font-size:0.6rem; opacity:0.7; overflow-wrap:anywhere;">via: "${esc(b.paidBy)}"</div></div>`}
                            <div style="margin-top:8px; display:flex; gap:10px; justify-content:flex-end;">
                                <button data-action="edit-bill" data-index="${billIndex}" style="background:none; border:none; font-size:0.65rem; color:var(--text-muted); cursor:pointer; opacity:0.8;">Edit</button>
                                <button data-action="delete-bill" data-index="${billIndex}" style="background:none; border:none; font-size:0.65rem; color:var(--danger); cursor:pointer; opacity:0.8;">Remove</button>
                            </div>
                        </div>
                    </div>`;
            }
        });
        
        if(listHtml === "") listContainer.innerHTML = `<div style="text-align:center; padding:20px; color:var(--text-muted); font-size:0.9rem;">No bills found.</div>`;
        else listContainer.innerHTML = listHtml;
    };

    let editingBillName = null;
    window.editBill = function(index) {
        const bill = (window._renderedBills || [])[index] || (window.bills || [])[index];
        if (!bill) return;
        // Load into the form only; the bill is replaced on save, never deleted first,
        // so cancelling the edit loses nothing.
        editingBillName = bill.name;
        const form = document.getElementById('add-bill-form');
        form.style.display = 'block';
        document.getElementById('bill-name').value = bill.name || "";
        document.getElementById('bill-amount').value = bill.amount;
        document.getElementById('bill-day').value = bill.day;
        document.getElementById('bill-color').value = safeColor(bill.color);
        document.getElementById('bill-icon').value = safeIcon(bill.icon);
        document.getElementById('bill-logo-url').value = bill.logo || "";
        form.scrollIntoView({ behavior: 'smooth' });
    }

    window.switchManageView = function(view, btn) {
        currentManageTab = view;
        if(btn) {
            const parent = btn.parentNode;
            parent.querySelectorAll('.tab-link-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        const cats = document.getElementById('subview-cats');
        const bills = document.getElementById('subview-bills');
        const accts = document.getElementById('subview-accounts');
        if(cats) cats.style.display = 'none';
        if(bills) bills.style.display = 'none';
        if(accts) accts.style.display = 'none';
        if(view === 'cats' && cats) { cats.style.display = 'block'; renderCategories(filterData()); } 
        else if(view === 'bills' && bills) { bills.style.display = 'block'; if(window.renderBills) window.renderBills(); } 
        else if(view === 'accounts' && accts) { accts.style.display = 'block'; if(window.renderAccounts) window.renderAccounts(); }
    };

    window.toggleBillForm = function() {
        const f = document.getElementById('add-bill-form');
        if(f) {
            f.style.display = (f.style.display === 'block') ? 'none' : 'block';
            if (f.style.display === 'none') editingBillName = null; // cancelled edit keeps the bill
        }
    };

    window.saveNewBill = function() {
        const name = document.getElementById('bill-name').value.trim();
        const amount = validPositiveAmount(document.getElementById('bill-amount').value, 1e9);
        const day = parseInt(document.getElementById('bill-day').value, 10);
        const color = safeColor(document.getElementById('bill-color').value);
        const icon = safeIcon(document.getElementById('bill-icon').value);
        const logo = safeLogoUrl(document.getElementById('bill-logo-url').value);
        if(!name || amount === null || !(day >= 1 && day <= 31)) return alert("Enter a name, an amount greater than 0, and a due day (1-31).");
        if(!window.bills) window.bills = [];
        const duplicate = window.bills.some(b => String(b.name) === name && String(b.name) !== String(editingBillName));
        if (duplicate) return alert("A bill with this name already exists.");
        if (editingBillName !== null) {
            window.bills = window.bills.filter(b => String(b.name) !== String(editingBillName));
            if (String(editingBillName) !== name) addTombstone('bills', editingBillName);
            editingBillName = null;
        }
        clearTombstone('bills', name);
        window.bills.push({ name, amount, day, color, icon, logo, updatedAt: Date.now() });
        saveData();
        document.getElementById('bill-name').value = "";
        document.getElementById('bill-amount').value = "";
        document.getElementById('bill-logo-url').value = "";
        document.getElementById('add-bill-form').style.display = 'none';
        renderBills();
    }

    window.payBill = function(name, amount) {
        openCalc(); setCalcType('expense');
        const catEl = document.getElementById('calc-cat'); if(catEl) catEl.value = "Utilities";
        document.getElementById('calc-note').value = name;
        const amt = validPositiveAmount(amount, 1e9);
        calcString = amt !== null ? String(amt) : "0";
        updateCalcDisplay();
    };

    window.deleteBill = async function(name, skipConfirm = false) {
        const idx = window.bills.findIndex(b => String(b.name) === String(name));
        const removed = idx >= 0 ? window.bills[idx] : null;
        if (skipConfirm || await confirmAction("Delete subscription? " + name, "Delete")) {
            addTombstone('bills', name);
            window.bills = window.bills.filter(b => String(b.name) !== String(name));
            await saveData();
            window.renderBills();
            if (removed && !skipConfirm) toastUndo("Subscription deleted.", function() {
                clearTombstone('bills', name);
                window.bills.splice(Math.min(idx, window.bills.length), 0, removed);
                saveData(); window.renderBills(); toast("Subscription restored.");
            });
        }
    };

    window.accounts = ["Cash", "Card", "PhonePe", "GPay", "NetBanking"]; 
    
    window.renderAccounts = function() {
        const container = document.getElementById('accounts-list-container');
        if(!container) return;
        container.innerHTML = "";
        if(!window.accounts) window.accounts = ["Cash"];

        let html = "";

        window.accounts.forEach((acc, accIndex) => {
            const balance = window.transactions.reduce((sum, t) => {
                if (t.method !== acc) return sum;
                if (t.type === 'income' || t.type === 'debt_borrowed') return sum + t.amount;
                if (t.type === 'expense' || t.type === 'debt_lent') return sum - t.amount;
                return sum;
            }, 0);

            let icon = "fa-wallet";
            const lower = String(acc).toLowerCase();
            if(lower.includes("bank")||lower.includes("hdfc")||lower.includes("sbi")) icon="fa-building-columns";
            if(lower.includes("card")||lower.includes("visa")) icon="fa-credit-card";
            if(lower.includes("cash")) icon="fa-money-bill-1";
            if(lower.includes("pay")) icon="fa-mobile-screen-button";

            html += `
                <div class="cat-list-item">
                    <div class="cat-left">
                        <div class="cat-icon-circle" style="background:rgba(251, 191, 36, 0.1); color:var(--secondary);"><i class="fa-solid ${icon}"></i></div>
                        <div class="cat-name">${esc(acc)}</div>
                    </div>
                    <div class="cat-right" style="display:flex; align-items:center; gap:10px;">
                        <div style="font-weight:700; font-family:'Consolas'; font-size:0.95rem; color:${balance >= 0 ? 'var(--text-main)' : 'var(--danger)'}">${formatMoney(balance)}</div>
                        <button data-action="delete-account" data-index="${accIndex}" aria-label="Delete account" style="background:none; border:none; color:var(--text-muted); cursor:pointer; opacity:0.6;"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>`;
        });
        container.innerHTML = html;
    };

    window.toggleAcctForm = function() {
        const f = document.getElementById('add-acct-form');
        if(f) f.style.display = f.style.display === 'block' ? 'none' : 'block';
    };

    window.saveNewAccount = function() {
        const name = document.getElementById('acct-name').value.trim();
        if(!name) return alert("Enter Name");
        if(!window.accounts) window.accounts = [];
        if (window.accounts.some(a => String(a).toLowerCase() === name.toLowerCase())) return alert("This account already exists.");
        clearTombstone('accounts', name);
        window.accounts.push(name);
        saveData();
        toggleAcctForm();
        renderAccounts();
        document.getElementById('acct-name').value = "";
    };

    window.deleteAccount = async function(name) {
        const idx = window.accounts.findIndex(a => String(a) === String(name));
        if (await confirmAction('Delete "' + name + '"?', "Delete")) {
            addTombstone('accounts', name);
            window.accounts = window.accounts.filter(a => String(a) !== String(name));
            await saveData();
            renderAccounts();
            toastUndo("Account deleted.", function() {
                clearTombstone('accounts', name);
                window.accounts.splice(idx >= 0 ? Math.min(idx, window.accounts.length) : window.accounts.length, 0, name);
                saveData(); renderAccounts(); toast("Account restored.");
            });
        }
    };

    ;(function initBillForm() {
        const sel = document.getElementById('bill-day');
        if(sel) {
            sel.innerHTML = "";
            for(let i=1; i<=31; i++) {
                sel.innerHTML += `<option value="${i}">${i}${getOrdinal(i)}</option>`;
            }
        }
    })();
    
    window.toggleNotifications = function() {
        const btnIcon = document.getElementById('notif-toggle-icon');
        let notificationsEnabled = localStorage.getItem('budget_notif_enabled') === 'true';

        if (!notificationsEnabled) {
            if (!("Notification" in window)) { alert("This browser does not support notifications"); return; }
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    notificationsEnabled = true;
                    localStorage.setItem('budget_notif_enabled', 'true');
                    if(btnIcon) { btnIcon.className = "fa-solid fa-toggle-on"; btnIcon.style.color = "var(--primary)"; }
                    new Notification("Budget Pro", { body: "✅ Notifications enabled! We'll remind you about bills.", icon: "https://cdn-icons-png.flaticon.com/512/2344/2344132.png" });
                    startNotificationTimers();
                } else {
                    alert("Permission denied. Please enable in Browser Settings.");
                }
            });
        } else {
            notificationsEnabled = false;
            localStorage.setItem('budget_notif_enabled', 'false');
            if(btnIcon) { btnIcon.className = "fa-solid fa-toggle-off"; btnIcon.style.color = "var(--text-muted)"; }
            alert("🔕 Notifications muted.");
        }
    }

    function startNotificationTimers() {
        let notificationsEnabled = localStorage.getItem('budget_notif_enabled') === 'true';
        if(!notificationsEnabled) return;
        checkBillAlerts();
        setInterval(() => {
            if(!notificationsEnabled) return; 
            const now = new Date();
            if (now.getHours() === 21 && now.getMinutes() === 0) {
                new Notification("📝 Daily Update", { body: "It's 9 PM! Time to log your daily expenses."});
            }
        }, 60000);
    }

    window.checkBillAlerts = function() {
        let notificationsEnabled = localStorage.getItem('budget_notif_enabled') === 'true';
        if (!notificationsEnabled || Notification.permission !== "granted") return;
        const today = new Date();
        const currentDay = today.getDate();
        let overdueCount = 0, upcomingCount = 0;
        (window.bills || []).forEach(b => {
            const isPaid = window.transactions.some(t => { const d = parseLocalDate(t.date); return d && String(t.desc || "").toLowerCase().includes(String(b.name || "").toLowerCase()) && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear(); });
            if(!isPaid) {
                if(b.day < currentDay) overdueCount++;
                else if(b.day >= currentDay && b.day <= currentDay + 3) upcomingCount++;
            }
        });
        if (overdueCount > 0) new Notification("⚠️ Bill Alert", { body: `You have ${overdueCount} overdue bills!` });
        else if (upcomingCount > 0) new Notification("📅 Upcoming Bills", { body: `You have ${upcomingCount} bills due soon.` });
    }

    ;(function initNotifs() {
        const btnIcon = document.getElementById('notif-toggle-icon');
        let notificationsEnabled = localStorage.getItem('budget_notif_enabled') === 'true';
        if(notificationsEnabled) {
            if(btnIcon) { btnIcon.className = "fa-solid fa-toggle-on"; btnIcon.style.color = "var(--primary)"; }
            startNotificationTimers();
        }
    })();
    
    window.reportBug = function() {
        alert("To report a bug, please use the contact options on syedsubhani.in and mention \"Budget Tracker\" plus what happened.");
        window.open("https://syedsubhani.in/", "_blank", "noopener");
    }
