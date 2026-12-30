// FREE Razorpay backend on Cloudflare Workers (no card, no Firebase Blaze).
// Budget Tracker ₹10 / Gym Dashboard ₹499 / Clinic Appointments ₹499,
// Mahira Firestore entitlements (grant logic is generic per product).
//
// Secrets ONLY via `wrangler secret put` (never in repo/chat):
//   RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
//   FIREBASE_SERVICE_ACCOUNT_JSON  (whole service-account JSON, one line)
// Public Key ID below is safe in code/browser.
const RAZORPAY_KEY_ID = "rzp_live_UIC9pvGsiFMmFs";
const FIREBASE_PROJECT = "mahira-d7381";
const PRODUCTS = {
  budget: { amountPaise: 1000, field: "budgetPremium", name: "Budget Tracker Premium" },
  gym: { amountPaise: 49900, field: "gymPremium", name: "Gym Dashboard Premium" },
  clinic: { amountPaise: 49900, field: "clinicPremium", name: "Clinic Appointments Premium" },
};
const ALLOWED_ORIGINS = new Set([
  "https://syedsubhani.in", "https://www.syedsubhani.in",
  "http://localhost:8000", "http://127.0.0.1:8000",
]);

const enc = new TextEncoder();
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlJson = (o) => b64url(enc.encode(JSON.stringify(o)));
function b64urlDecode(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
function timingSafeEqual(a, b) {
  a = String(a || ""); b = String(b || "");
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function hmacHex(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = typeof data === "string" ? enc.encode(data) : data;
  return hex(await crypto.subtle.sign("HMAC", key, bytes));
}
function cors(req) {
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(o) ? o : "https://syedsubhani.in",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Vary": "Origin",
  };
}
const json = (req, obj, status = 200) => new Response(JSON.stringify(obj),
  { status, headers: { "Content-Type": "application/json", ...cors(req) } });
// Every upstream call gets a hard timeout so a slow dependency surfaces as a
// clear error instead of hanging the buyer on "Preparing secure payment…".
function stageError(code, message) { const e = new Error(message); e.code = code; return e; }
async function fetchTimeout(url, options = {}, ms = 12000, label = "upstream") {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } catch (e) {
    if (e && e.name === "AbortError") throw stageError(label.toLowerCase().replace(/[^a-z]+/g, "_") + "_timeout", label + " timed out — please retry or use UPI QR.");
    throw stageError(label.toLowerCase().replace(/[^a-z]+/g, "_") + "_unreachable", label + " unreachable: " + (e.message || e));
  } finally { clearTimeout(timer); }
}

// ---- Firebase ID token verification (RS256 via Google JWKS) ----
let jwksCache = { at: 0, keys: null };
async function verifyFirebaseToken(token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) throw new Error("bad token");
  const header = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[0])));
  const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[1])));
  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== FIREBASE_PROJECT ||
      payload.iss !== "https://securetoken.google.com/" + FIREBASE_PROJECT ||
      !payload.sub || payload.exp < now || payload.iat > now + 300) throw new Error("bad token claims");
  if (!jwksCache.keys || Date.now() - jwksCache.at > 3600e3) {
    const r = await fetchTimeout("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com", {}, 10000, "Google sign-in keys");
    if (!r.ok) throw new Error("jwks fetch failed");
    jwksCache = { at: Date.now(), keys: (await r.json()).keys };
  }
  const jwk = jwksCache.keys.find((k) => k.kid === header.kid);
  if (!jwk) throw new Error("unknown kid");
  const key = await crypto.subtle.importKey("jwk", jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key,
    b64urlDecode(parts[2]), enc.encode(parts[0] + "." + parts[1]));
  if (!ok) throw new Error("bad signature");
  return { uid: payload.sub, email: payload.email || "" };
}
async function requireUser(req) {
  const m = (req.headers.get("Authorization") || "").match(/^Bearer (.+)$/);
  if (!m) throw stageError("auth_missing", "Sign in with Google first.");
  try { return await verifyFirebaseToken(m[1]); }
  catch (e) { if (e.code) throw e; throw stageError("auth_verify", "Sign-in verification failed: " + e.message); }
}

// ---- Firestore REST via service-account OAuth (JWT -> access token) ----
let tokenCache = { at: 0, token: null };
async function googleAccessToken(env) {
  if (tokenCache.token && Date.now() - tokenCache.at < 50 * 60e3) return tokenCache.token;
  if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) throw stageError("firebase_json_missing", "Server setup incomplete: Firebase key missing.");
  let sa;
  try { sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON); }
  catch (e) { throw stageError("firebase_json_parse", "Server setup error: Firebase key is not valid JSON."); }
  if (!sa.client_email || !sa.private_key) throw stageError("firebase_json_fields", "Server setup error: Firebase key missing fields.");
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64urlJson({ alg: "RS256", typ: "JWT" }) + "." + b64urlJson({
    iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 });
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const jwt = unsigned + "." + b64url(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, enc.encode(unsigned)));
  const r = await fetchTimeout("https://oauth2.googleapis.com/token", { method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=" + jwt }, 12000, "Google token");
  if (!r.ok) throw stageError("google_token_http_" + r.status, "Google token failed (" + r.status + ") — check Firebase service account key.");
  tokenCache = { at: Date.now(), token: (await r.json()).access_token };
  return tokenCache.token;
}
const fsBase = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents`;
async function fs(env, method, path, body) {
  const r = await fetchTimeout(fsBase + path, { method,
    headers: { Authorization: "Bearer " + await googleAccessToken(env), "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined }, 12000, "Database");
  if (r.status === 404) return null;
  if (!r.ok) throw stageError("firestore_http_" + r.status, "Database request failed (" + r.status + ").");
  return r.json();
}
const S = (v) => ({ stringValue: String(v) });
const B = (v) => ({ booleanValue: !!v });
const I = (v) => ({ integerValue: String(v) });
const T = () => ({ timestampValue: new Date().toISOString() });
async function fsPatch(env, docPath, fields) {
  const mask = Object.keys(fields).map((k) => "updateMask.fieldPaths=" + encodeURIComponent(k)).join("&");
  return fs(env, "PATCH", "/" + docPath + "?" + mask, { fields });
}
// Idempotent grant: verify + webhook may both fire safely.
async function grant(env, { uid, product, paymentId, orderId, email }) {
  const p = PRODUCTS[product];
  const existing = await fs(env, "GET", "/razorpayPayments/" + encodeURIComponent(paymentId));
  if (existing && existing.fields && existing.fields.processed &&
      existing.fields.processed.booleanValue === true) return;
  await fsPatch(env, "razorpayPayments/" + paymentId, { uid: S(uid), product: S(product),
    orderId: S(orderId), paymentId: S(paymentId), amountPaise: I(p.amountPaise),
    processed: B(true), processedAt: T() });
  await fsPatch(env, "entitlements/" + uid, { [p.field]: B(true), email: S(email || ""),
    razorpayPaymentId: S(paymentId), razorpayOrderId: S(orderId),
    razorpayProduct: S(product), updatedAt: T() });
  await fsPatch(env, "activationRequests/" + uid + "_" + product, { uid: S(uid),
    product: S(product), email: S(email || ""), utr: S(paymentId),
    note: S("Paid via Razorpay — auto-approved"), status: S("approved"), createdAt: T() });
  await fsPatch(env, "razorpayOrders/" + orderId,
    { status: S("paid"), paymentId: S(paymentId), paidAt: T() });
}
async function razorpay(env, path, options = {}) {
  if (!env.RAZORPAY_KEY_SECRET) throw stageError("razorpay_secret_missing", "Server setup incomplete: Razorpay secret missing.");
  const r = await fetchTimeout("https://api.razorpay.com/v1" + path, { ...options,
    headers: { "Content-Type": "application/json",
      Authorization: "Basic " + btoa((env.RAZORPAY_KEY_ID || RAZORPAY_KEY_ID) + ":" + env.RAZORPAY_KEY_SECRET) } },
    15000, "Razorpay");
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw stageError("razorpay_http_" + r.status, "Razorpay request failed (" + r.status + ")" + ((data.error && data.error.description) ? ": " + data.error.description : "") + " — check Razorpay key/KYC.");
  return data;
}
function productOrThrow(product) {
  const p = PRODUCTS[product];
  if (!p) throw new Error("Unknown product.");
  return p;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
      if (url.pathname === "/" || url.pathname === "/health")
        return json(req, { ok: true, service: "syedsubhani-razorpay",
          has_key_id: !!(env.RAZORPAY_KEY_ID || RAZORPAY_KEY_ID),
          has_key_secret: !!env.RAZORPAY_KEY_SECRET,
          has_webhook_secret: !!env.RAZORPAY_WEBHOOK_SECRET,
          has_firebase_json: !!env.FIREBASE_SERVICE_ACCOUNT_JSON });

      if (url.pathname === "/create-order" && req.method === "POST") {
        const user = await requireUser(req);
        const { product } = await req.json().catch(() => ({}));
        const p = productOrThrow(product);
        const ent = await fs(env, "GET", "/entitlements/" + encodeURIComponent(user.uid));
        const f = (ent && ent.fields) || {};
        if ((f[p.field] && f[p.field].booleanValue) ||
            (product === "budget" && f.premium && f.premium.booleanValue))
          return json(req, { alreadyPremium: true, product });
        const receipt = (user.uid + "_" + product + "_" + Date.now()).slice(0, 40);
        const order = await razorpay(env, "/orders", { method: "POST",
          body: JSON.stringify({ amount: p.amountPaise, currency: "INR", receipt,
            notes: { uid: user.uid, product, email: user.email } }) });
        await fsPatch(env, "razorpayOrders/" + order.id, { uid: S(user.uid),
          product: S(product), amountPaise: I(p.amountPaise), status: S("created"),
          email: S(user.email), createdAt: T() });
        return json(req, { orderId: order.id, amount: p.amountPaise, currency: "INR",
          keyId: RAZORPAY_KEY_ID, product, name: p.name });
      }

      if (url.pathname === "/verify" && req.method === "POST") {
        const user = await requireUser(req);
        const { product, razorpay_order_id, razorpay_payment_id, razorpay_signature } =
          await req.json().catch(() => ({}));
        const p = productOrThrow(product);
        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
          return json(req, { error: "Missing payment details." }, 400);
        const expected = await hmacHex(env.RAZORPAY_KEY_SECRET,
          razorpay_order_id + "|" + razorpay_payment_id);
        if (!timingSafeEqual(expected, razorpay_signature))
          return json(req, { error: "Payment signature verification failed." }, 403);
        const payment = await razorpay(env, "/payments/" + encodeURIComponent(razorpay_payment_id));
        const order = await razorpay(env, "/orders/" + encodeURIComponent(razorpay_order_id));
        const notes = order.notes || {};
        if (payment.order_id !== razorpay_order_id || payment.amount !== p.amountPaise ||
            payment.currency !== "INR" || !["captured", "authorized"].includes(payment.status) ||
            notes.uid !== user.uid || notes.product !== product || order.amount !== p.amountPaise)
          return json(req, { error: "Payment does not match this account/product." }, 403);
        try { await grant(env, { uid: user.uid, product, paymentId: razorpay_payment_id,
          orderId: razorpay_order_id, email: user.email }); }
        catch (e) { if (e.code) throw e; throw stageError("grant_failed", "Unlock failed: " + e.message); }
        return json(req, { ok: true, product, unlocked: true });
      }

      if (url.pathname === "/webhook" && req.method === "POST") {
        const raw = await req.arrayBuffer();
        const expected = await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw);
        if (!timingSafeEqual(expected, req.headers.get("x-razorpay-signature") || ""))
          return new Response("bad signature", { status: 400 });
        const body = JSON.parse(new TextDecoder().decode(raw));
        if (body.event === "payment.captured" || body.event === "order.paid") {
          const entity = (((body.payload || {}).payment || {}).entity) || {};
          const notes = entity.notes || {};
          const p = PRODUCTS[notes.product];
          if (p && notes.uid && entity.id && entity.order_id &&
              entity.amount === p.amountPaise && entity.currency === "INR")
            await grant(env, { uid: notes.uid, product: notes.product,
              paymentId: entity.id, orderId: entity.order_id,
              email: notes.email || entity.email || "" });
        }
        return new Response("ok");
      }
      return json(req, { error: "not found" }, 404);
    } catch (e) {
      console.error(e);
      return json(req, { error: e.message || "error", code: e.code || "worker_error" }, 500);
    }
  },
};
