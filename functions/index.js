// Razorpay -> automatic Premium unlock for Budget Tracker (₹10) and
// Gym Dashboard (₹499), sharing the Mahira Firebase project.
// Secrets live ONLY in Firebase Secret Manager (never in this repo):
//   firebase functions:secrets:set RAZORPAY_KEY_SECRET
//   firebase functions:secrets:set RAZORPAY_WEBHOOK_SECRET
const crypto = require("crypto");
const { onCall, onRequest, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();
const REGION = "asia-south1";
// Public Key ID — safe in code/browser. The secret is NOT here.
const RAZORPAY_KEY_ID = "rzp_live_UIC9pvGsiFMmFs";
const keySecret = defineSecret("RAZORPAY_KEY_SECRET");
const webhookSecret = defineSecret("RAZORPAY_WEBHOOK_SECRET");
// Server-fixed prices. The browser can never choose an amount.
const PRODUCTS = {
  budget: { amountPaise: 1000, field: "budgetPremium", name: "Budget Tracker Premium" },
  gym: { amountPaise: 49900, field: "gymPremium", name: "Gym Dashboard Premium" },
};

function productOrThrow(product) {
  const p = PRODUCTS[product];
  if (!p) throw new HttpsError("invalid-argument", "Unknown product.");
  return p;
}
function safeEqualHex(a, b) {
  const ba = Buffer.from(String(a || ""), "utf8");
  const bb = Buffer.from(String(b || ""), "utf8");
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}
async function razorpay(path, secret, options = {}) {
  const res = await fetch("https://api.razorpay.com/v1" + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(RAZORPAY_KEY_ID + ":" + secret).toString("base64"),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new HttpsError("internal", "Razorpay request failed (" + res.status + ").");
  return data;
}
// Idempotent entitlement grant: safe to call from verify + webhook, twice.
async function grantEntitlement({ uid, product, paymentId, orderId, email }) {
  const p = productOrThrow(product);
  const payRef = db.collection("razorpayPayments").doc(paymentId);
  const entRef = db.collection("entitlements").doc(uid);
  const reqRef = db.collection("activationRequests").doc(uid + "_" + product);
  await db.runTransaction(async (tx) => {
    const paySnap = await tx.get(payRef);
    if (paySnap.exists && paySnap.data().processed === true) return; // already done
    tx.set(payRef, { uid, product, orderId, paymentId, amountPaise: p.amountPaise,
      processed: true, processedAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(entRef, { [p.field]: true, email: email || "",
      razorpayPaymentId: paymentId, razorpayOrderId: orderId,
      razorpayProduct: product, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(reqRef, { uid, product, email: email || "", utr: paymentId,
      note: "Paid via Razorpay — auto-approved", status: "approved",
      createdAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(db.collection("razorpayOrders").doc(orderId),
      { status: "paid", paymentId, paidAt: FieldValue.serverTimestamp() }, { merge: true });
  });
}

exports.createRazorpayOrder = onCall(
  { region: REGION, secrets: [keySecret] },
  async (request) => {
    if (!request.auth) throw new HttpsError("unauthenticated", "Sign in with Google first.");
    const product = request.data && request.data.product;
    const p = productOrThrow(product);
    const uid = request.auth.uid;
    const ent = await db.collection("entitlements").doc(uid).get();
    const d = ent.exists ? ent.data() : {};
    if (d[p.field] === true || (product === "budget" && d.premium === true)) {
      return { alreadyPremium: true, product };
    }
    const receipt = (uid + "_" + product + "_" + Date.now()).slice(0, 40);
    const order = await razorpay("/orders", keySecret.value(), {
      method: "POST",
      body: JSON.stringify({ amount: p.amountPaise, currency: "INR", receipt,
        notes: { uid, product, email: request.auth.token.email || "" } }),
    });
    await db.collection("razorpayOrders").doc(order.id).set({
      uid, product, amountPaise: p.amountPaise, status: "created",
      email: request.auth.token.email || "",
      createdAt: FieldValue.serverTimestamp(),
    });
    return { orderId: order.id, amount: p.amountPaise, currency: "INR",
      keyId: RAZORPAY_KEY_ID, product, name: p.name };
  }
);

exports.verifyRazorpayPayment = onCall(
  { region: REGION, secrets: [keySecret] },
  async (request) => {
    if (!request.auth) throw new HttpsError("unauthenticated", "Sign in with Google first.");
    const { product, razorpay_order_id, razorpay_payment_id, razorpay_signature } = request.data || {};
    const p = productOrThrow(product);
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      throw new HttpsError("invalid-argument", "Missing payment details.");
    }
    const expected = crypto.createHmac("sha256", keySecret.value())
      .update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex");
    if (!safeEqualHex(expected, razorpay_signature)) {
      throw new HttpsError("permission-denied", "Payment signature verification failed.");
    }
    // Defence in depth: confirm with Razorpay itself (amount, order, status, owner).
    const payment = await razorpay("/payments/" + encodeURIComponent(razorpay_payment_id), keySecret.value());
    const order = await razorpay("/orders/" + encodeURIComponent(razorpay_order_id), keySecret.value());
    const notes = order.notes || {};
    if (payment.order_id !== razorpay_order_id || payment.amount !== p.amountPaise ||
        payment.currency !== "INR" || !["captured", "authorized"].includes(payment.status) ||
        notes.uid !== request.auth.uid || notes.product !== product ||
        order.amount !== p.amountPaise) {
      throw new HttpsError("permission-denied", "Payment does not match this account/product.");
    }
    await grantEntitlement({ uid: request.auth.uid, product,
      paymentId: razorpay_payment_id, orderId: razorpay_order_id,
      email: request.auth.token.email || "" });
    return { ok: true, product, unlocked: true };
  }
);

exports.razorpayWebhook = onRequest(
  { region: REGION, secrets: [webhookSecret] },
  async (req, res) => {
    try {
      const signature = req.get("x-razorpay-signature") || "";
      const raw = req.rawBody; // Buffer, required for exact HMAC
      if (!raw) return res.status(400).send("missing body");
      const expected = crypto.createHmac("sha256", webhookSecret.value())
        .update(raw).digest("hex");
      if (!safeEqualHex(expected, signature)) return res.status(400).send("bad signature");
      const event = req.body && req.body.event;
      if (event === "payment.captured" || event === "order.paid") {
        const entity = (((req.body.payload || {}).payment || {}).entity) || {};
        const notes = entity.notes || {};
        const p = PRODUCTS[notes.product];
        // Only grant when notes + exact server price match; otherwise ack & ignore.
        if (p && notes.uid && entity.id && entity.order_id &&
            entity.amount === p.amountPaise && entity.currency === "INR") {
          await grantEntitlement({ uid: notes.uid, product: notes.product,
            paymentId: entity.id, orderId: entity.order_id, email: notes.email || entity.email || "" });
        }
      }
      return res.status(200).send("ok");
    } catch (e) {
      console.error("razorpayWebhook", e);
      return res.status(500).send("error"); // Razorpay will retry; grant is idempotent
    }
  }
);
