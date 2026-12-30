// Shared Razorpay Checkout (Budget ₹10 / Gym ₹499).
// Backend: FREE Cloudflare Worker (worker/SETUP.md) — no Firebase Blaze.
// Public Key ID only; secrets live in Cloudflare via `wrangler secret put`.
// Sign-in first enforced here + Worker verifies the Firebase ID token.
// Until WORKER_URL is set to the real deployed URL, this fails gracefully
// and the UPI QR + UTR flow remains the fallback.
export const RAZORPAY_KEY_ID = "rzp_live_UIC9pvGsiFMmFs";
// TODO Syed: replace YOUR-SUBDOMAIN with your workers.dev subdomain
// after `wrangler deploy` (see worker/SETUP.md step 4). URL is public.
export const WORKER_URL = "https://syedsubhani-razorpay.YOUR-SUBDOMAIN.workers.dev";
const LABELS = { budget: "Budget Tracker Premium — ₹10", gym: "Gym Dashboard Premium — ₹499" };

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = resolve;
    s.onerror = () => reject(new Error("Razorpay Checkout could not load."));
    document.head.appendChild(s);
  });
}
async function workerPost(path, user, body) {
  const token = await user.getIdToken();
  const r = await fetch(WORKER_URL + path, { method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || ("payment server " + r.status));
  return data;
}

// user: signed-in Firebase user. onStatus(text): progress messages.
// Resolves {unlocked:true} on success. `app` kept for caller compatibility.
export async function startRazorpayCheckout({ user, product, onStatus }) {
  const say = (t) => { try { onStatus && onStatus(t); } catch (e) {} };
  if (!user || user.isAnonymous) throw new Error("Please sign in with Google first.");
  if (!LABELS[product]) throw new Error("Unknown product.");
  if (WORKER_URL.includes("YOUR-SUBDOMAIN"))
    throw new Error("Online payment is not active yet — please use the UPI QR below instead.");
  say("Preparing secure payment…");
  let order;
  try {
    order = await workerPost("/create-order", user, { product });
  } catch (e) {
    throw new Error("Online payment is not active yet — please use the UPI QR below instead. (" + e.message + ")");
  }
  if (order.alreadyPremium) { say("✅ This account is already Premium — sign in again to unlock."); return { unlocked: true, alreadyPremium: true }; }
  await loadCheckout();
  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.keyId || RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency || "INR",
      name: "Syed Subhani",
      description: LABELS[product],
      order_id: order.orderId,
      prefill: { email: user.email || "" },
      theme: { color: "#6366f1" },
      modal: { ondismiss: () => { say("Payment window closed — no charge made. You can retry, or use the UPI QR below."); reject(new Error("dismissed")); } },
      handler: async (resp) => {
        try {
          say("Payment received — verifying and unlocking…");
          await workerPost("/verify", user, { product,
            razorpay_order_id: resp.razorpay_order_id,
            razorpay_payment_id: resp.razorpay_payment_id,
            razorpay_signature: resp.razorpay_signature });
          say("✅ Payment verified — Premium unlocked for this account. Sign in again / reload to enter.");
          resolve({ unlocked: true });
        } catch (e) {
          say("Payment done but unlock verification failed — do NOT pay again. Email us your payment ID: " + resp.razorpay_payment_id);
          reject(e);
        }
      },
    });
    rzp.on("payment.failed", (resp) => {
      say("Payment failed — no access charged. Retry, or use the UPI QR below.");
      reject(new Error((resp.error && resp.error.description) || "payment failed"));
    });
    rzp.open();
  });
}
