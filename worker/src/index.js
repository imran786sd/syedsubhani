// FREE Razorpay backend on Cloudflare Workers (no card, no Firebase Blaze).
// Budget Tracker ₹10 / Gym Dashboard ₹499 / Clinic Appointments ₹499,
// Mahira Firestore entitlements (grant logic is generic per product).
//
// Secrets ONLY via `wrangler secret put` (never in repo/chat):
//   RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
//   FIREBASE_SERVICE_ACCOUNT_JSON  (whole service-account JSON, one line)
// Public Key ID below is safe in code/browser.
import { TEMPLATES } from "./template-data.js";
import { buildPrompt, previewPrompt, buildTemplateHTML } from "./template-prompt.js";
const TEMPLATE_OWNERS = ["subhanisyed440@gmail.com", "projectaclassification@gmail.com"];
const RAZORPAY_KEY_ID = "rzp_live_UIC9pvGsiFMmFs";
const FIREBASE_PROJECT = "mahira-d7381";
const PRODUCTS = {
  templates: { amountPaise: 10000, field: "templatesPremium", name: "Templates Premium — All 500" },
  budget: { amountPaise: 1000, field: "budgetPremium", name: "Budget Tracker Premium" },
  gym: { amountPaise: 49900, field: "gymPremium", name: "Gym Dashboard Premium" },
  clinic: { amountPaise: 49900, field: "clinicPremium", name: "Clinic Dashboard Premium" },
  salon: { amountPaise: 49900, field: "salonPremium", name: "Salon Dashboard Premium" },
  tuition: { amountPaise: 49900, field: "tuitionPremium", name: "Tuition Dashboard Premium" },
  kirana: { amountPaise: 49900, field: "kiranaPremium", name: "Kirana Dashboard Premium" },
  rental: { amountPaise: 49900, field: "rentalPremium", name: "Rental Dashboard Premium" },
  restaurant: { amountPaise: 49900, field: "restaurantPremium", name: "Restaurant Dashboard Premium" },
  cafe: { amountPaise: 49900, field: "cafePremium", name: "Cafe Dashboard Premium" },
  bakery: { amountPaise: 49900, field: "bakeryPremium", name: "Bakery Dashboard Premium" },
  pharmacy: { amountPaise: 49900, field: "pharmacyPremium", name: "Pharmacy Dashboard Premium" },
  dentalClinic: { amountPaise: 49900, field: "dentalClinicPremium", name: "Dental Clinic Dashboard Premium" },
  physiotherapy: { amountPaise: 49900, field: "physiotherapyPremium", name: "Physiotherapy Dashboard Premium" },
  veterinary: { amountPaise: 49900, field: "veterinaryPremium", name: "Veterinary Dashboard Premium" },
  petGrooming: { amountPaise: 49900, field: "petGroomingPremium", name: "Pet Grooming Dashboard Premium" },
  hotel: { amountPaise: 49900, field: "hotelPremium", name: "Hotel Dashboard Premium" },
  lodge: { amountPaise: 49900, field: "lodgePremium", name: "Lodge Dashboard Premium" },
  travelAgency: { amountPaise: 49900, field: "travelAgencyPremium", name: "Travel Agency Dashboard Premium" },
  taxiFleet: { amountPaise: 49900, field: "taxiFleetPremium", name: "Taxi Fleet Dashboard Premium" },
  drivingSchool: { amountPaise: 49900, field: "drivingSchoolPremium", name: "Driving School Dashboard Premium" },
  coachingInstitute: { amountPaise: 49900, field: "coachingInstitutePremium", name: "Coaching Institute Dashboard Premium" },
  school: { amountPaise: 49900, field: "schoolPremium", name: "School Dashboard Premium" },
  preschool: { amountPaise: 49900, field: "preschoolPremium", name: "Preschool Dashboard Premium" },
  library: { amountPaise: 49900, field: "libraryPremium", name: "Library Dashboard Premium" },
  bookstore: { amountPaise: 49900, field: "bookstorePremium", name: "Bookstore Dashboard Premium" },
  mobileRepair: { amountPaise: 49900, field: "mobileRepairPremium", name: "Mobile Repair Dashboard Premium" },
  electronicsRepair: { amountPaise: 49900, field: "electronicsRepairPremium", name: "Electronics Repair Dashboard Premium" },
  computerService: { amountPaise: 49900, field: "computerServicePremium", name: "Computer Service Dashboard Premium" },
  cctvService: { amountPaise: 49900, field: "cctvServicePremium", name: "CCTV Service Dashboard Premium" },
  plumbing: { amountPaise: 49900, field: "plumbingPremium", name: "Plumbing Dashboard Premium" },
  electrician: { amountPaise: 49900, field: "electricianPremium", name: "Electrician Dashboard Premium" },
  carpentry: { amountPaise: 49900, field: "carpentryPremium", name: "Carpentry Dashboard Premium" },
  paintingService: { amountPaise: 49900, field: "paintingServicePremium", name: "Painting Service Dashboard Premium" },
  interiorDesign: { amountPaise: 49900, field: "interiorDesignPremium", name: "Interior Design Dashboard Premium" },
  construction: { amountPaise: 49900, field: "constructionPremium", name: "Construction Dashboard Premium" },
  realEstate: { amountPaise: 49900, field: "realEstatePremium", name: "Real Estate Dashboard Premium" },
  lawyer: { amountPaise: 49900, field: "lawyerPremium", name: "Lawyer Dashboard Premium" },
  accounting: { amountPaise: 49900, field: "accountingPremium", name: "Accounting Dashboard Premium" },
  insuranceAgent: { amountPaise: 49900, field: "insuranceAgentPremium", name: "Insurance Agent Dashboard Premium" },
  loanAgent: { amountPaise: 49900, field: "loanAgentPremium", name: "Loan Agent Dashboard Premium" },
  photography: { amountPaise: 49900, field: "photographyPremium", name: "Photography Dashboard Premium" },
  weddingPlanner: { amountPaise: 49900, field: "weddingPlannerPremium", name: "Wedding Planner Dashboard Premium" },
  eventManagement: { amountPaise: 49900, field: "eventManagementPremium", name: "Event Management Dashboard Premium" },
  catering: { amountPaise: 49900, field: "cateringPremium", name: "Catering Dashboard Premium" },
  laundry: { amountPaise: 49900, field: "laundryPremium", name: "Laundry Dashboard Premium" },
  dryCleaning: { amountPaise: 49900, field: "dryCleaningPremium", name: "Dry Cleaning Dashboard Premium" },
  tailoringBoutique: { amountPaise: 49900, field: "tailoringBoutiquePremium", name: "Tailoring & Boutique Dashboard Premium" },
  jewelleryShop: { amountPaise: 49900, field: "jewelleryShopPremium", name: "Jewellery Shop Dashboard Premium" },
  opticalShop: { amountPaise: 49900, field: "opticalShopPremium", name: "Optical Shop Dashboard Premium" },
  footwearShop: { amountPaise: 49900, field: "footwearShopPremium", name: "Footwear Shop Dashboard Premium" },
  clothingStore: { amountPaise: 49900, field: "clothingStorePremium", name: "Clothing Store Dashboard Premium" },
  furnitureShop: { amountPaise: 49900, field: "furnitureShopPremium", name: "Furniture Shop Dashboard Premium" },
  hardwareShop: { amountPaise: 49900, field: "hardwareShopPremium", name: "Hardware Shop Dashboard Premium" },
  paintShop: { amountPaise: 49900, field: "paintShopPremium", name: "Paint Shop Dashboard Premium" },
  electricalShop: { amountPaise: 49900, field: "electricalShopPremium", name: "Electrical Shop Dashboard Premium" },
  farmAgriculture: { amountPaise: 49900, field: "farmAgriculturePremium", name: "Farm & Agriculture Dashboard Premium" },
  dairy: { amountPaise: 49900, field: "dairyPremium", name: "Dairy Dashboard Premium" },
  poultryFarm: { amountPaise: 49900, field: "poultryFarmPremium", name: "Poultry Farm Dashboard Premium" },
  fishery: { amountPaise: 49900, field: "fisheryPremium", name: "Fishery Dashboard Premium" },
  nurseryGarden: { amountPaise: 49900, field: "nurseryGardenPremium", name: "Nursery & Garden Dashboard Premium" },
  florist: { amountPaise: 49900, field: "floristPremium", name: "Florist Dashboard Premium" },
  giftShop: { amountPaise: 49900, field: "giftShopPremium", name: "Gift Shop Dashboard Premium" },
  toyShop: { amountPaise: 49900, field: "toyShopPremium", name: "Toy Shop Dashboard Premium" },
  sportsShop: { amountPaise: 49900, field: "sportsShopPremium", name: "Sports Shop Dashboard Premium" },
  cycleShop: { amountPaise: 49900, field: "cycleShopPremium", name: "Cycle Shop Dashboard Premium" },
  bikeService: { amountPaise: 49900, field: "bikeServicePremium", name: "Bike Service Dashboard Premium" },
  carService: { amountPaise: 49900, field: "carServicePremium", name: "Car Service Dashboard Premium" },
  carWash: { amountPaise: 49900, field: "carWashPremium", name: "Car Wash Dashboard Premium" },
  garageWorkshop: { amountPaise: 49900, field: "garageWorkshopPremium", name: "Garage & Workshop Dashboard Premium" },
  tyreShop: { amountPaise: 49900, field: "tyreShopPremium", name: "Tyre Shop Dashboard Premium" },
  petrolPump: { amountPaise: 49900, field: "petrolPumpPremium", name: "Petrol Pump Dashboard Premium" },
  gasAgency: { amountPaise: 49900, field: "gasAgencyPremium", name: "Gas Agency Dashboard Premium" },
  waterSupply: { amountPaise: 49900, field: "waterSupplyPremium", name: "Water Supply Dashboard Premium" },
  courier: { amountPaise: 49900, field: "courierPremium", name: "Courier Dashboard Premium" },
  logistics: { amountPaise: 49900, field: "logisticsPremium", name: "Logistics Dashboard Premium" },
  warehouse: { amountPaise: 49900, field: "warehousePremium", name: "Warehouse Dashboard Premium" },
  printingPress: { amountPaise: 49900, field: "printingPressPremium", name: "Printing Press Dashboard Premium" },
  cyberCafe: { amountPaise: 49900, field: "cyberCafePremium", name: "Cyber Cafe Dashboard Premium" },
  makeupArtist: { amountPaise: 49900, field: "makeupArtistPremium", name: "Makeup Artist Dashboard Premium" },
  spa: { amountPaise: 49900, field: "spaPremium", name: "Spa Dashboard Premium" },
  yogaStudio: { amountPaise: 49900, field: "yogaStudioPremium", name: "Yoga Studio Dashboard Premium" },
  danceAcademy: { amountPaise: 49900, field: "danceAcademyPremium", name: "Dance Academy Dashboard Premium" },
  musicAcademy: { amountPaise: 49900, field: "musicAcademyPremium", name: "Music Academy Dashboard Premium" },
  martialArts: { amountPaise: 49900, field: "martialArtsPremium", name: "Martial Arts Dashboard Premium" },
  swimmingPool: { amountPaise: 49900, field: "swimmingPoolPremium", name: "Swimming Pool Dashboard Premium" },
  hostel: { amountPaise: 49900, field: "hostelPremium", name: "Hostel Dashboard Premium" },
  pgAccommodation: { amountPaise: 49900, field: "pgAccommodationPremium", name: "PG Accommodation Dashboard Premium" },
  marriageHall: { amountPaise: 49900, field: "marriageHallPremium", name: "Marriage Hall Dashboard Premium" },
  ngoTrust: { amountPaise: 49900, field: "ngoTrustPremium", name: "NGO / Trust Dashboard Premium" },
  apartmentSociety: { amountPaise: 49900, field: "apartmentSocietyPremium", name: "Apartment Society Dashboard Premium" },
  parking: { amountPaise: 49900, field: "parkingPremium", name: "Parking Dashboard Premium" },
  securityAgency: { amountPaise: 49900, field: "securityAgencyPremium", name: "Security Agency Dashboard Premium" },
  housekeeping: { amountPaise: 49900, field: "housekeepingPremium", name: "Housekeeping Dashboard Premium" },
  pestControl: { amountPaise: 49900, field: "pestControlPremium", name: "Pest Control Dashboard Premium" },
  packersMovers: { amountPaise: 49900, field: "packersMoversPremium", name: "Packers & Movers Dashboard Premium" },
  sweetShop: { amountPaise: 49900, field: "sweetShopPremium", name: "Sweet Shop Dashboard Premium" },
  juiceShop: { amountPaise: 49900, field: "juiceShopPremium", name: "Juice Shop Dashboard Premium" },
  cloudKitchen: { amountPaise: 49900, field: "cloudKitchenPremium", name: "Cloud Kitchen Dashboard Premium" },
  wholesaleGrocery: { amountPaise: 49900, field: "wholesaleGroceryPremium", name: "Wholesale Grocery Dashboard Premium" },
  medicalLab: { amountPaise: 49900, field: "medicalLabPremium", name: "Medical Lab Dashboard Premium" },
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
function stageError(code, message, status) { const e = new Error(message); e.code = code; e.status = status || 500; return e; }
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
  if (!m) throw stageError("auth_missing", "Sign in with Google first.", 401);
  try { return await verifyFirebaseToken(m[1]); }
  catch (e) { if (e.code) throw e; throw stageError("auth_verify", "Sign-in verification failed: " + e.message, 401); }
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
      
      if (url.pathname === "/affiliate" && req.method === "GET") {
        const target = url.searchParams.get("url") || "";
        let u; try { u = new URL(target); } catch { return json(req, { affiliate:false, url: target }); }
        const allowed = ["flipkart.com","amazon.in","myntra.com","ajio.com","jiomart.com","meesho.com","croma.com","reliancedigital.in","vijaysales.com","tatacliq.com"];
        if (!allowed.some(d => u.hostname === d || u.hostname.endsWith("." + d)))
          return json(req, { affiliate:false, url: target });
        if (!env.CUELINKS_API_KEY) return json(req, { affiliate:false, url: target, needs:"cuelinks_signup" });
        try {
          const r = await fetch("https://developers.cuelinks.com/pub_api/v3/links/convert", {
            method:"POST", headers:{ "Authorization":"Token " + env.CUELINKS_API_KEY, "Content-Type":"application/json" },
            body: JSON.stringify({ url: target }) });
          const d = await r.json().catch(()=>({}));
          const link = d.short_url || d.url || (d.data && (d.data.short_url || d.data.url));
          if (r.ok && link) return json(req, { affiliate:true, url: link, via:"cuelinks" });
        } catch(e) {}
        return json(req, { affiliate:false, url: target });
      }

      if (url.pathname === "/" || url.pathname === "/health")
        return json(req, { ok: true, service: "syedsubhani-razorpay",
          has_key_id: !!(env.RAZORPAY_KEY_ID || RAZORPAY_KEY_ID),
          has_key_secret: !!env.RAZORPAY_KEY_SECRET,
          has_webhook_secret: !!env.RAZORPAY_WEBHOOK_SECRET,
          has_firebase_json: !!env.FIREBASE_SERVICE_ACCOUNT_JSON, template_gate: true });

      // ---- Template downloads: premium content is served ONLY here, after
      // Firebase sign-in + templatesPremium entitlement (or owner email).
      // Free templates (100 + 5 Business 3D samples) need no sign-in.
      // The prompt generator no longer ships to the browser.
      if (url.pathname === "/template-content" && req.method === "POST") {
        const { id, kind } = await req.json().catch(() => ({}));
        const t = TEMPLATES.find((x) => x.id === Number(id));
        if (!t) return json(req, { error: "Template not found." }, 404);
        if (!["preview", "prompt", "html"].includes(kind))
          return json(req, { error: "Unknown kind." }, 400);
        const full = buildPrompt(t);
        if (kind === "preview")
          return json(req, { preview: previewPrompt(t), lines: full.split("\n").length,
            chars: full.length, free: !!t.free });
        if (!t.free) {
          const user = await requireUser(req); // 401 for guests
          if (!TEMPLATE_OWNERS.includes((user.email || "").toLowerCase())) {
            const ent = await fs(env, "GET", "/entitlements/" + encodeURIComponent(user.uid));
            const f = (ent && ent.fields) || {};
            if (!(f.templatesPremium && f.templatesPremium.booleanValue === true))
              throw stageError("premium_required",
                "Premium unlock required — sign in and unlock for ₹100.", 403);
          }
        }
        if (kind === "html")
          return json(req, { content: buildTemplateHTML(t), filename: t.slug + ".html",
            contentType: "text/html", free: !!t.free });
        return json(req, { content: full, filename: t.slug + "-prompt.txt",
          contentType: "text/plain", lines: full.split("\n").length,
          chars: full.length, free: !!t.free });
      }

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
      return json(req, { error: e.message || "error", code: e.code || "worker_error" }, e.status || 500);
    }
  },
};
