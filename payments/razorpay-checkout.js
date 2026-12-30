// Shared Razorpay Checkout (Budget ₹10 / Gym ₹499).
// Public Key ID only — the secret stays in Firebase Secret Manager.
// Sign-in first is enforced by callers + the callable (auth required).
// If Cloud Functions are not deployed yet, this fails gracefully and
// the existing UPI QR + UTR flow remains the fallback.
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-functions.js";

export const RAZORPAY_KEY_ID = "rzp_live_UIC9pvGsiFMmFs";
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

// app: Firebase app (Mahira). user: signed-in Firebase user.
// onStatus(text): progress messages. Resolves {unlocked:true} on success.
export async function startRazorpayCheckout({ app, user, product, onStatus }) {
  const say = (t) => { try { onStatus && onStatus(t); } catch (e) {} };
  if (!user || user.isAnonymous) throw new Error("Please sign in with Google first.");
  if (!LABELS[product]) throw new Error("Unknown product.");
  say("Preparing secure payment…");
  const functions = getFunctions(app, "asia-south1");
  const createOrder = httpsCallable(functions, "createRazorpayOrder");
  const verifyPayment = httpsCallable(functions, "verifyRazorpayPayment");
  let order;
  try {
    order = (await createOrder({ product })).data;
  } catch (e) {
    throw new Error("Online payment is not active yet — please use the UPI QR below instead. (" + (e.code || e.message || "unavailable") + ")");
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
          await verifyPayment({ product,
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
