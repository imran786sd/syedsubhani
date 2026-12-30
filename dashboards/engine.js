// Shared full dashboard engine for 97 sector dashboards (syedsubhani.in).
// Per-sector config in ./config.js. Data: dashboards/{product}/users/{uid}/{collection}
// Entitlement: entitlements/{uid}[product + "Premium"]. ₹499 one-time.
import { PRODUCTS } from "./config.js?v=1";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, addDoc, onSnapshot, serverTimestamp, writeBatch } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const slug = document.body.dataset.product;
const P = PRODUCTS.find(x => x.slug === slug) || PRODUCTS[0];
const OWNERS = ["subhanisyed440@gmail.com", "projectaclassification@gmail.com"];
const UPI_ID = "9533357614@ybl", MOBILE_NUMBER = "9533357614";
const COLLS = ["customers","bookings","items","staff","bills","inventory","expenses","leads"];
const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dstr = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
const todayStr = () => dstr(new Date());
const addDays = (s,n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate()+n); return dstr(d); };
const fmtDate = s => { if (!s) return ""; const d = new Date(s + "T00:00:00"); return isNaN(d) ? s : d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); };
const fmtTime = t => { if (!t) return ""; let [h,m] = t.split(":").map(Number); const ap = h>=12?"PM":"AM"; h = h%12||12; return h+":"+String(m||0).padStart(2,"0")+" "+ap; };
const money = n => "₹" + Number(n||0).toLocaleString("en-IN");
const digits = s => String(s||"").replace(/\D/g,"");
const waNum = s => { let d = digits(s); if (d.length===10) d = "91"+d; return d; };
const waLink = (phone,text,label) => waNum(phone).length>=12 ? `<a class="btn btn-small" target="_blank" rel="noopener noreferrer" href="https://wa.me/${waNum(phone)}?text=${encodeURIComponent(text)}">💬 ${esc(label||"WhatsApp")}</a>` : "";
const callLink = phone => digits(phone).length>=10 ? `<a class="btn btn-small" href="tel:${esc(digits(phone))}">📞 Call</a>` : "";
const bizName = () => (profile && profile.name) || ("our " + P.name.replace(/ Dashboard$/,"").toLowerCase());
const billTotal = b => Math.max(0, Number(b.amount||0) - Number(b.discount||0));
const billDue = b => Math.max(0, billTotal(b) - Number(b.paid||0));

const SCHEMAS = {
  customers:{label:()=>P.customer, singular:()=>P.customer.replace(/s$/,""), fields:[
    ["name","Name","text",1],["phone","Mobile","tel",1],["email","Email","email"],["address","Address","text"],
    ["followup","Follow-up date","date"],["notes","Notes","textarea"]]},
  bookings:{label:()=>P.booking, singular:()=>P.booking.replace(/s$/,""), fields:[
    ["customer",()=>P.customer.replace(/s$/,"")+" name","text",1],["phone","Mobile","tel"],
    ["item",()=>P.item.replace(/s$/,""),"itemselect"],["staff","Staff","staffselect"],
    ["date","Date","date",1],["time","Time","time"],["amount","Amount (₹)","number"],
    ["status","Status","statusselect"],["followup","Follow-up date","date"],["notes","Notes","textarea"]]},
  items:{label:()=>P.item, singular:()=>P.item.replace(/s$/,""), fields:[
    ["name","Name","text",1],["price","Price (₹)","number",1],["category","Category","text"],
    ["duration","Duration / unit","text"],["notes","Notes","textarea"]]},
  staff:{label:()=>"Staff", singular:()=>"Staff member", fields:[
    ["name","Name","text",1],["role","Role","text"],["phone","Mobile","tel"],
    ["salary","Monthly salary (₹)","number"],["commission","Commission %","number"],["notes","Notes","textarea"]]},
  bills:{label:()=>"Billing", singular:()=>"Bill", fields:[
    ["customer",()=>P.customer.replace(/s$/,"")+" name","text",1],["phone","Mobile","tel"],
    ["item",()=>P.item.replace(/s$/,"")+" / details","text"],["date","Date","date",1],
    ["amount","Amount (₹)","number",1],["discount","Discount (₹)","number"],["paid","Paid (₹)","number"],["notes","Notes","textarea"]]},
  inventory:{label:()=>"Inventory", singular:()=>"Stock item", fields:[
    ["name","Item name","text",1],["qty","Quantity","number"],["unit","Unit","text"],
    ["price","Price (₹)","number"],["lowAt","Low-stock alert at","number"],["expiry","Expiry date","date"],
    ["supplier","Supplier","text"],["notes","Notes","textarea"]]},
  expenses:{label:()=>"Expenses", singular:()=>"Expense", fields:[
    ["title","Title","text",1],["category","Category","text"],["amount","Amount (₹)","number",1],
    ["date","Date","date",1],["notes","Notes","textarea"]]},
  leads:{label:()=>"Enquiries", singular:()=>"Enquiry", fields:[
    ["name","Name","text",1],["phone","Mobile","tel",1],["interest","Interested in","text"],
    ["status","Status","leadstatus"],["followup","Follow-up date","date"],["notes","Notes","textarea"]]},
};
const BOOKING_STATUSES = ["Booked","In progress","Done","Cancelled","No-show"];
const LEAD_STATUSES = ["New","Contacted","Converted","Lost"];
const TABS = [["dashboard","🏠","Home"],["bookings","📅",()=>P.booking],["customers","👥",()=>P.customer],
  ["items","🏷️",()=>P.item],["billing","🧾","Billing"],["inventory","📦","Inventory"],
  ["staff","🧑","Staff"],["expenses","💸","Expenses"],["leads","📥","Enquiries"],
  ["reports","📊","Reports"],["settings","⚙️","Settings"]];
const tabLabel = t => typeof t[2] === "function" ? t[2]() : t[2];

let mode = "landing", user = null, db = null, auth = null, app = null, profile = null, pendingLogo = undefined;
let state = {}; COLLS.forEach(c => state[c] = []);
let unsubs = [], activeTab = "dashboard";
const cfg = window.firebaseConfig || (typeof firebaseConfig !== "undefined" ? firebaseConfig : null);
if (cfg) { app = initializeApp(cfg); auth = getAuth(app); db = getFirestore(app); }
const basePath = () => ["dashboards", P.id, "users", user.uid];

function demoData() {
  const names = ["Aarav Sharma","Priya Patel","Rohit Kumar","Sneha Reddy","Imran Khan","Kavya Nair","Arjun Singh","Meera Joshi"];
  const t = todayStr();
  const svc = P.services;
  state.customers = names.map((n,i)=>({id:"dc"+i,name:n,phone:"98765"+String(43210+i*137).slice(0,5),address:"MG Road, Hyderabad",followup:addDays(t,i%5-1),notes:i%3?"Regular customer":""}));
  state.items = svc.map((s,i)=>({id:"di"+i,name:s[0],price:s[1],category:"Popular",duration:""}));
  state.staff = [{id:"ds0",name:"Ramesh Yadav",role:"Senior staff",phone:"9812345678",salary:22000,commission:10},
                 {id:"ds1",name:"Anita Verma",role:"Staff",phone:"9898765432",salary:18000,commission:8}];
  state.bookings = names.slice(0,7).map((n,i)=>({id:"db"+i,customer:n,phone:state.customers[i].phone,
    item:svc[i%svc.length][0],staff:state.staff[i%2].name,date:addDays(t,(i%4)-1),time:["10:00","11:30","13:00","16:00","17:30","18:30","19:00"][i],
    amount:svc[i%svc.length][1],status:["Done","Booked","In progress","Booked","Done","Booked","No-show"][i],followup:addDays(t,7+i)}));
  state.bills = names.slice(0,6).map((n,i)=>({id:"dbl"+i,customer:n,phone:state.customers[i].phone,item:svc[i%svc.length][0],
    date:addDays(t,-(i%6)),amount:svc[i%svc.length][1],discount:i%3?0:100,paid:i%3?svc[i%svc.length][1]:Math.round(svc[i%svc.length][1]/2)}));
  state.inventory = svc.slice(0,4).map((s,i)=>({id:"din"+i,name:s[0]+" supplies",qty:[24,3,60,8][i],unit:"pcs",price:Math.round(s[1]/3),lowAt:5,expiry:addDays(t,[90,12,180,25][i]),supplier:"City Suppliers"}));
  state.expenses = [{id:"de0",title:"Shop rent",category:"Rent",amount:15000,date:t.slice(0,8)+"01"},
    {id:"de1",title:"Electricity bill",category:"Utilities",amount:2400,date:addDays(t,-3)},
    {id:"de2",title:"Stock purchase",category:"Stock",amount:8600,date:addDays(t,-5)}];
  state.leads = [{id:"dl0",name:"Vikram Rao",phone:"9700011223",interest:svc[0][0],status:"New",followup:t},
    {id:"dl1",name:"Divya Menon",phone:"9700044556",interest:svc[1][0],status:"Contacted",followup:addDays(t,1)}];
  profile = {name:"Demo " + P.name.replace(/ Dashboard$/,""), owner:"Demo Owner", phone:"9876543210",
    address:"MG Road, Hyderabad", timings:"10 AM – 9 PM", theme:"teal"};
}

function shellHTML() {
  const tabs = TABS.filter(t => t[0] !== "inventory" || P.inventory);
  return `
  <div class="wrap">
    <div class="topbar"><div class="brand"><a href="../">Syed Subhani</a> · <a href="../premium/">Premium Software</a></div>
    <div><span id="who" class="sub"></span> <button type="button" id="signout" class="btn btn-small hidden">Sign out</button></div></div>

    <section id="view-landing">
      <div class="hero"><span class="badge">★ Premium Software — Full ${esc(P.name)}</span>
      <h1>${esc(P.name)} <span class="grad">Premium</span></h1>
      <p>${esc(P.tagline)} Run everything from one dashboard: ${esc(P.booking.toLowerCase())}, ${esc(P.customer.toLowerCase())}, ${esc(P.item.toLowerCase())}, staff, billing and dues${P.inventory ? ", inventory" : ""}, expenses, enquiries, WhatsApp reminders and reports — synced safely to your Google account.</p>
      <div class="cta"><button type="button" id="btn-demo" class="btn">▶ Try Demo (sample data)</button>
      <button type="button" id="btn-signin" class="btn btn-primary">Sign in with Google</button></div>
      <p class="status-msg" id="landing-status" role="status" aria-live="polite"></p>
      <p class="sub">Full use ₹499 one-time. Sign in first, then pay — so your payment unlocks your account.</p></div>
      <div class="grid">
        <div class="card"><h2>📅 ${esc(P.booking)}</h2><p class="sub">Schedule, status tracking, follow-ups and WhatsApp reminders.</p></div>
        <div class="card"><h2>👥 ${esc(P.customer)}</h2><p class="sub">Directory with history, dues, notes and call/WhatsApp links.</p></div>
        <div class="card"><h2>🧾 Billing</h2><p class="sub">Invoices with your logo, discounts, balance collection and printable receipts.</p></div>
        <div class="card"><h2>🔔 Action center</h2><p class="sub">Dues, today's ${esc(P.booking.toLowerCase())}${P.inventory ? ", low stock" : ""} and follow-ups needing attention.</p></div>
        <div class="card"><h2>📊 Reports</h2><p class="sub">Monthly collections, dues and expenses with CSV export and backup/restore.</p></div>
        <div class="card"><h2>🎨 Themes &amp; logo</h2><p class="sub">8 glossy themes, logo upload, wide desktop and phone-friendly layout.</p></div>
      </div>
    </section>

    <section id="view-lock" class="hidden">
      <div class="hero"><span class="badge">🔒 Premium required</span>
      <h1>Unlock ${esc(P.name)}</h1>
      <p>You're signed in as <strong id="lock-email"></strong>. Full use is <strong>₹499 one-time</strong>. Pay online for instant unlock, or pay by UPI QR and submit your UTR for approval.</p></div>
      <div class="card center"><h2>Pay ₹499 online — instant unlock</h2>
      <p class="sub">Secure payment with Razorpay (UPI, cards, netbanking). Your account unlocks automatically after payment.</p>
      <button type="button" id="razorpay-pay" class="btn btn-primary">Pay ₹499 with Razorpay</button>
      <p class="status-msg" id="razorpay-status" role="status" aria-live="polite"></p></div>
      <div class="card center"><h2>Or pay ₹499 with PhonePe / any UPI app</h2>
      <p class="sub">Scan the QR, <strong>enter ₹499 yourself</strong> and check the name shown in your app before paying. On the same phone, screenshot the QR and upload it from your gallery in the app's Scan option.</p>
      <div class="qr-box" id="upi-qr" role="img" aria-label="UPI QR code for ${esc(P.name)} Premium payment"></div>
      <div class="upi-id"><code>${UPI_ID}</code><button type="button" class="btn btn-small" id="copy-upi">Copy UPI ID</button></div>
      <div class="upi-id"><code>${MOBILE_NUMBER}</code><button type="button" class="btn btn-small" id="copy-mobile">Copy Mobile Number</button></div>
      <p class="status-msg" id="copy-status" aria-live="polite"></p>
      <div style="max-width:520px;margin:0 auto;text-align:left"><label for="utr">UTR / transaction ID from your UPI app</label>
      <input id="utr" placeholder="e.g. 412345678901" autocomplete="off"></div>
      <p style="margin-top:14px"><button type="button" id="btn-utr" class="btn btn-primary">I have paid — request activation</button></p>
      <p class="status-msg" id="lock-status" role="status" aria-live="polite"></p>
      <p class="sub">Already paid? Do <strong>not</strong> pay again — submit your UTR above, or email
      <a href="mailto:projectaclassification@gmail.com?subject=${encodeURIComponent("I paid ₹499 for " + P.name + " Premium")}&body=${encodeURIComponent("I paid ₹499 for " + P.name + " Premium. My User ID is: ")}" style="color:var(--accent)">projectaclassification@gmail.com</a>
      with your screenshot and User ID: <code id="lock-uid"></code></p>
      <p><button type="button" id="btn-lock-demo" class="btn">Continue with Demo</button></p></div>
    </section>

    <section id="view-app" class="hidden">
      <div class="banner hidden" id="demo-banner">Demo mode — rich sample data only. Nothing you do here is saved.
      <button type="button" id="btn-exit-demo" class="btn btn-small" style="margin-left:8px">Exit demo</button></div>
      <div class="hero" style="padding:16px 0 8px"><div class="head-row">
        <img id="biz-logo" class="logo hidden" alt="Business logo">
        <div><h1 id="biz-title" style="font-size:clamp(1.7rem,5vw,2.7rem);margin-bottom:4px">${esc(P.name)}</h1>
        <p id="biz-subtitle" style="margin:0"></p></div></div>
        <div style="max-width:640px;margin:16px auto 0;text-align:left">
          <label for="global-search">🔎 Search everything</label>
          <input id="global-search" placeholder="Name, phone, bill, enquiry…"><div id="global-results"></div>
        </div></div>
      <div class="layout">
        <aside class="sidebar" id="sidebar">
          ${tabs.map(t=>`<button type="button" data-tab="${t[0]}" class="${t[0]==="dashboard"?"active":""}">${t[1]} ${esc(tabLabel(t))}</button>`).join("")}
          <div class="theme-dots" id="theme-dots" aria-label="Theme picker"></div>
        </aside>
        <main id="main"></main>
      </div>
    </section>
    <footer><p><a href="../">Home</a> · <a href="../premium/">All Premium Dashboards</a> · <a href="../privacy.html">Privacy</a> · <a href="../contact.html">Contact</a></p>
    <p>© Syed Subhani · syedsubhani.in</p></footer>
  </div>
  <nav class="bottomnav" id="bottomnav" aria-label="Dashboard">
    ${[["dashboard","🏠","Home"],["bookings","📅",P.booking],["customers","👥",P.customer],["billing","🧾","Billing"],["more","☰","More"]]
      .map(t=>`<button type="button" data-tab="${t[0]}" class="${t[0]==="dashboard"?"active":""}"><span class="ic">${t[1]}</span>${esc(t[2])}</button>`).join("")}
  </nav>
  <div id="print-area"></div>`;
}

function show(view) {
  mode = view;
  $("view-landing").classList.toggle("hidden", view !== "landing");
  $("view-lock").classList.toggle("hidden", view !== "lock");
  $("view-app").classList.toggle("hidden", !(view === "app" || view === "demo"));
  $("demo-banner").classList.toggle("hidden", view !== "demo");
  $("bottomnav").classList.toggle("hidden", !(view === "app" || view === "demo"));
  $("signout").classList.toggle("hidden", !user);
  $("who").textContent = user ? (user.email || "") : "";
}
const THEMES = [["teal","#2dd4bf"],["violet","#a78bfa"],["ocean","#38bdf8"],["emerald","#34d399"],["sunset","#fb923c"],["rose","#fb7185"],["gold","#fbbf24"],["light","#e2e8f0"]];
function setTheme(t) { document.documentElement.dataset.theme = t || "teal"; }

function fieldInput(coll, f, val) {
  const [key, label, type, req] = f;
  const lab = typeof label === "function" ? label() : label;
  const v = esc(val ?? "");
  let input;
  if (type === "textarea") input = `<textarea name="${key}" maxlength="300">${v}</textarea>`;
  else if (type === "itemselect") input = `<select name="${key}"><option value="">— Select —</option>${state.items.map(i=>`<option ${i.name===val?"selected":""}>${esc(i.name)}</option>`).join("")}</select>`;
  else if (type === "staffselect") input = `<select name="${key}"><option value="">— Any —</option>${state.staff.map(i=>`<option ${i.name===val?"selected":""}>${esc(i.name)}</option>`).join("")}</select>`;
  else if (type === "statusselect") input = `<select name="${key}">${BOOKING_STATUSES.map(s=>`<option ${s===val?"selected":""}>${s}</option>`).join("")}</select>`;
  else if (type === "leadstatus") input = `<select name="${key}">${LEAD_STATUSES.map(s=>`<option ${s===val?"selected":""}>${s}</option>`).join("")}</select>`;
  else input = `<input name="${key}" type="${type}" value="${v}" ${req?"required":""} ${type==="number"?'min="0" step="any"':""} maxlength="160">`;
  return `<div><label>${esc(lab)}${req?" *":""}</label>${input}</div>`;
}
function addForm(coll, item) {
  const s = SCHEMAS[coll];
  return `<details class="addbox" ${item?"open":""}><summary>${item?"✏️ Edit":"➕ Add"} ${esc(s.singular())}</summary>
  <form data-form="${coll}"><input type="hidden" name="id" value="${esc(item?.id||"")}">
  <div class="form-grid">${s.fields.map(f=>fieldInput(coll,f,item?item[f[0]]:(f[0]==="date"?todayStr():""))).join("")}</div>
  <p style="margin-top:14px"><button class="btn btn-primary" type="submit">Save ${esc(s.singular())}</button></p>
  <p class="status-msg" data-form-status></p></form></details>`;
}
function rowMeta(coll, x) {
  if (coll==="customers") return [x.phone, x.address, x.followup?("Follow-up "+fmtDate(x.followup)):""].filter(Boolean).join(" · ");
  if (coll==="bookings") return [fmtDate(x.date)+" "+fmtTime(x.time), x.item, x.staff, x.amount?money(x.amount):""].filter(Boolean).join(" · ");
  if (coll==="items") return [money(x.price), x.category, x.duration].filter(Boolean).join(" · ");
  if (coll==="staff") return [x.role, x.phone, x.salary?money(x.salary)+"/mo":"", x.commission?x.commission+"% commission":""].filter(Boolean).join(" · ");
  if (coll==="bills") return [fmtDate(x.date), x.item, "Total "+money(billTotal(x)), billDue(x)?"Due "+money(billDue(x)):"Paid"].filter(Boolean).join(" · ");
  if (coll==="inventory") return ["Qty "+(x.qty??0)+" "+(x.unit||""), x.price?money(x.price):"", x.expiry?("Expiry "+fmtDate(x.expiry)):"", x.supplier].filter(Boolean).join(" · ");
  if (coll==="expenses") return [fmtDate(x.date), x.category, money(x.amount)].filter(Boolean).join(" · ");
  if (coll==="leads") return [x.phone, x.interest, x.followup?("Follow-up "+fmtDate(x.followup)):""].filter(Boolean).join(" · ");
  return "";
}
function rowTitle(coll, x) { return x.name || x.customer || x.title || "—"; }
function statusPill(coll, x) {
  const s = x.status; if (!s) return "";
  const cls = ["Done","Converted"].includes(s) ? "ok" : ["Cancelled","No-show","Lost"].includes(s) ? "bad" : "warn";
  return ` <span class="pill ${cls}">${esc(s)}</span>`;
}
function rowActions(coll, x) {
  const phone = x.phone || "";
  let primary = "";
  if (coll==="bookings" && x.status!=="Done" && x.status!=="Cancelled")
    primary += `<button type="button" class="btn btn-small" data-act="advance" data-coll="${coll}" data-id="${esc(x.id)}">✓ Done</button>`;
  if (coll==="bills" && billDue(x)>0)
    primary += `<button type="button" class="btn btn-small" data-act="collect" data-coll="${coll}" data-id="${esc(x.id)}">Collect ${money(billDue(x))}</button>`;
  if (phone) primary += waLink(phone, `Hello ${rowTitle(coll,x)}, this is ${bizName()}.`, "WhatsApp");
  const menu = `<details class="menu"><summary aria-label="More actions">⋯</summary><div class="menu-items">
    ${callLink(phone)}
    ${coll==="bookings" ? `<button type="button" class="btn btn-small" data-act="bill" data-coll="${coll}" data-id="${esc(x.id)}">🧾 Make bill</button>` : ""}
    ${coll==="bills" ? `<button type="button" class="btn btn-small" data-act="print" data-coll="${coll}" data-id="${esc(x.id)}">🖨️ Print invoice</button>` : ""}
    ${coll==="leads" ? `<button type="button" class="btn btn-small" data-act="convert" data-coll="${coll}" data-id="${esc(x.id)}">Convert to ${esc(P.booking.replace(/s$/,""))}</button>` : ""}
    ${coll==="inventory" ? `<button type="button" class="btn btn-small" data-act="stock" data-coll="${coll}" data-id="${esc(x.id)}">+10 stock</button>` : ""}
    <button type="button" class="btn btn-small" data-act="edit" data-coll="${coll}" data-id="${esc(x.id)}">✏️ Edit</button>
    <button type="button" class="btn btn-small btn-danger" data-act="delete" data-coll="${coll}" data-id="${esc(x.id)}">🗑️ Delete</button>
  </div></details>`;
  return `<div class="acts">${primary}${menu}</div>`;
}
function listHTML(coll, items) {
  if (!items.length) return `<div class="empty">No ${esc(SCHEMAS[coll].label().toLowerCase())} yet. Add the first one above.</div>`;
  return `<div class="rows">${items.map(x=>`<div class="row"><div class="main">
    <div class="t">${esc(rowTitle(coll,x))}${statusPill(coll,x)}</div>
    <div class="m">${esc(rowMeta(coll,x))}</div>${x.notes?`<div class="m">${esc(x.notes)}</div>`:""}
    </div>${rowActions(coll,x)}</div>`).join("")}</div>`;
}
function sorted(coll) {
  const arr = [...state[coll]];
  if (coll==="bookings"||coll==="bills"||coll==="expenses")
    arr.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||String(b.time||"").localeCompare(String(a.time||"")));
  else arr.sort((a,b)=>String(rowTitle(coll,a)).localeCompare(String(rowTitle(coll,b))));
  return arr;
}
function statsHTML() {
  const t = todayStr(), month = t.slice(0,7);
  const todayBookings = state.bookings.filter(b=>b.date===t && b.status!=="Cancelled").length;
  const collectedMonth = state.bills.filter(b=>(b.date||"").startsWith(month)).reduce((s,b)=>s+Number(b.paid||0),0);
  const dues = state.bills.reduce((s,b)=>s+billDue(b),0);
  const expMonth = state.expenses.filter(e=>(e.date||"").startsWith(month)).reduce((s,e)=>s+Number(e.amount||0),0);
  const low = state.inventory.filter(i=>Number(i.qty||0) <= Number(i.lowAt||5)).length;
  const cards = [[todayBookings, "Today's "+P.booking.toLowerCase()],[state.customers.length, P.customer],
    [money(collectedMonth),"Collected this month"],[money(dues),"Total dues"],
    [money(expMonth),"Expenses this month"],[state.leads.filter(l=>l.status==="New").length,"New enquiries"]];
  if (P.inventory) cards.push([low,"Low-stock items"]);
  return `<div class="stats">${cards.map(c=>`<div class="stat"><div class="n">${esc(c[0])}</div><div class="l">${esc(c[1])}</div></div>`).join("")}</div>`;
}
function actionCenterHTML() {
  const t = todayStr(), out = [];
  state.bills.filter(b=>billDue(b)>0).slice(0,5).forEach(b=>out.push(
    `<div class="row"><div class="main"><div class="t">💰 Due ${money(billDue(b))} — ${esc(b.customer)}</div><div class="m">${esc(b.item||"")} · ${fmtDate(b.date)}</div></div>
     <div class="acts">${waLink(b.phone,`Hello ${b.customer}, ${money(billDue(b))} is pending at ${bizName()}. Please pay at your convenience. Thank you!`,"Remind")}
     <button type="button" class="btn btn-small" data-act="collect" data-coll="bills" data-id="${esc(b.id)}">Collect</button></div></div>`));
  state.bookings.filter(b=>b.date===t && ["Booked","In progress"].includes(b.status)).slice(0,5).forEach(b=>out.push(
    `<div class="row"><div class="main"><div class="t">📅 Today ${fmtTime(b.time)} — ${esc(b.customer)}</div><div class="m">${esc(b.item||"")}</div></div>
     <div class="acts">${waLink(b.phone,`Hello ${b.customer}, reminder from ${bizName()} for today ${fmtTime(b.time)}.`,"Remind")}</div></div>`));
  [...state.customers, ...state.leads].filter(x=>x.followup && x.followup<=t).slice(0,4).forEach(x=>out.push(
    `<div class="row"><div class="main"><div class="t">🔔 Follow-up — ${esc(x.name)}</div><div class="m">${fmtDate(x.followup)}</div></div>
     <div class="acts">${waLink(x.phone,`Hello ${x.name}, this is ${bizName()} following up.`,"WhatsApp")}</div></div>`));
  if (P.inventory) state.inventory.filter(i=>Number(i.qty||0)<=Number(i.lowAt||5)).slice(0,4).forEach(i=>out.push(
    `<div class="row"><div class="main"><div class="t">📦 Low stock — ${esc(i.name)}</div><div class="m">Only ${esc(i.qty)} ${esc(i.unit||"")} left</div></div></div>`));
  state.leads.filter(l=>l.status==="New").slice(0,3).forEach(l=>out.push(
    `<div class="row"><div class="main"><div class="t">📥 New enquiry — ${esc(l.name)}</div><div class="m">${esc(l.interest||"")}</div></div>
     <div class="acts">${waLink(l.phone,`Hello ${l.name}, thanks for enquiring at ${bizName()}.`,"Reply")}</div></div>`));
  return out.length ? `<div class="rows">${out.join("")}</div>` : `<div class="empty">All clear — nothing needs attention right now. 🎉</div>`;
}
function barsHTML(values, labels, fmt) {
  const max = Math.max(1, ...values);
  return `<div class="bars">${values.map((v,i)=>`<div class="bar"><span>${esc(fmt?fmt(v):v)}</span><i style="height:${Math.max(4,Math.round(v/max*72))}px"></i><span>${esc(labels[i])}</span></div>`).join("")}</div>`;
}
function dashboardHTML() {
  const t = todayStr();
  const days = [...Array(7)].map((_,i)=>addDays(t,i-6));
  const labels = days.map(d=>new Date(d+"T00:00:00").toLocaleDateString("en-IN",{weekday:"narrow"}));
  const bVals = days.map(d=>state.bookings.filter(b=>b.date===d).length);
  const mVals = days.map(d=>state.bills.filter(b=>b.date===d).reduce((s,b)=>s+Number(b.paid||0),0));
  const todayList = state.bookings.filter(b=>b.date===t).sort((a,b)=>String(a.time).localeCompare(String(b.time)));
  return `${statsHTML()}
  <div class="grid2">
    <div class="card"><h2>🔔 Action center</h2><p class="sub">Dues, today, follow-ups${P.inventory?", low stock":""} and enquiries.</p>${actionCenterHTML()}</div>
    <div class="card"><h2>📈 Last 7 days</h2><p class="sub">${esc(P.booking)} per day</p>${barsHTML(bVals,labels)}
    <h3>Collections</h3>${barsHTML(mVals,labels,v=>v?"₹"+Math.round(v/100)/10+"k":"")}</div>
  </div>
  <div class="card"><h2>📅 Today's ${esc(P.booking.toLowerCase())}</h2>${listHTML("bookings",todayList)}</div>`;
}

function reportsHTML() {
  const month = todayStr().slice(0,7);
  const bills = state.bills.filter(b=>(b.date||"").startsWith(month));
  const collected = bills.reduce((s,b)=>s+Number(b.paid||0),0);
  const billed = bills.reduce((s,b)=>s+billTotal(b),0);
  const dues = state.bills.reduce((s,b)=>s+billDue(b),0);
  const exp = state.expenses.filter(e=>(e.date||"").startsWith(month)).reduce((s,e)=>s+Number(e.amount||0),0);
  const staffRows = state.staff.map(s=>{
    const jobs = state.bookings.filter(b=>b.staff===s.name && b.status==="Done");
    const rev = jobs.reduce((a,b)=>a+Number(b.amount||0),0);
    return `<tr><td>${esc(s.name)}</td><td>${jobs.length}</td><td>${money(rev)}</td><td>${money(rev*Number(s.commission||0)/100)}</td></tr>`;
  }).join("");
  return `<div class="card"><h2>📊 Monthly report</h2><p class="sub">${esc(month)}</p>
  ${statsHTML()}
  <div class="tablewrap"><table><tr><th>Measure</th><th>Amount</th></tr>
  <tr><td>Billed this month</td><td>${money(billed)}</td></tr>
  <tr><td>Collected this month</td><td>${money(collected)}</td></tr>
  <tr><td>Total dues pending</td><td>${money(dues)}</td></tr>
  <tr><td>Expenses this month</td><td>${money(exp)}</td></tr>
  <tr><td><strong>Net (collected − expenses)</strong></td><td><strong>${money(collected-exp)}</strong></td></tr></table></div>
  ${state.staff.length?`<h3>Staff performance &amp; commission</h3><div class="tablewrap"><table><tr><th>Staff</th><th>Done</th><th>Revenue</th><th>Commission</th></tr>${staffRows}</table></div>`:""}
  <p style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
  ${COLLS.filter(c=>c!=="inventory"||P.inventory).map(c=>`<button type="button" class="btn btn-small" data-csv="${c}">⬇ ${esc(SCHEMAS[c].label())} CSV</button>`).join("")}
  <button type="button" class="btn btn-small" id="btn-print-report">🖨️ Print report</button></p></div>`;
}
function settingsHTML() {
  const p = profile || {};
  return `<div class="card"><h2>⚙️ Business profile</h2><p class="sub">Shown on invoices and reminders. Saved to your account${mode==="demo"?" (demo: not saved)":""}.</p>
  <form id="profile-form"><div class="form-grid">
    <div><label>Business name *</label><input name="name" required maxlength="80" value="${esc(p.name||"")}"></div>
    <div><label>Owner name</label><input name="owner" maxlength="80" value="${esc(p.owner||"")}"></div>
    <div><label>Phone</label><input name="phone" maxlength="15" inputmode="tel" value="${esc(p.phone||"")}"></div>
    <div><label>Address</label><input name="address" maxlength="160" value="${esc(p.address||"")}"></div>
    <div><label>Timings</label><input name="timings" maxlength="60" value="${esc(p.timings||"")}" placeholder="10 AM – 9 PM"></div>
    <div><label>Theme</label><select name="theme">${THEMES.map(t=>`<option value="${t[0]}" ${(p.theme||"teal")===t[0]?"selected":""}>${t[0]}</option>`).join("")}</select></div>
  </div>
  <label>Business logo</label>
  <div class="upload"><input type="file" id="logo-file" accept="image/png,image/jpeg,image/webp">
  ${p.logo?`<img class="logo" src="${esc(p.logo)}" alt="Current logo">`:""}<span class="sub">PNG/JPG/WebP, resized automatically.</span></div>
  <p style="margin-top:16px"><button class="btn btn-primary" type="submit">Save profile</button></p>
  <p class="status-msg" id="profile-status"></p></form></div>
  <div class="card"><h2>💾 Backup &amp; restore</h2><p class="sub">Download all your data as JSON, or restore from a backup file.</p>
  <p style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
  <button type="button" class="btn" id="btn-backup">⬇ Download backup</button>
  <span class="upload"><input type="file" id="restore-file" accept="application/json"></span></p>
  <p class="status-msg" id="backup-status"></p></div>`;
}
function moreHTML() {
  const tabs = TABS.filter(t=>!["dashboard","bookings","customers","billing"].includes(t[0]) && (t[0]!=="inventory"||P.inventory));
  return `<div class="card"><h2>☰ More</h2><div class="rows">${tabs.map(t=>
    `<button type="button" class="btn" data-tab="${t[0]}" style="justify-content:flex-start">${t[1]} ${esc(tabLabel(t))}</button>`).join("")}</div>
  <h3>Theme</h3><div class="theme-dots" id="theme-dots-more"></div></div>`;
}
let editing = null;
function renderMain() {
  const main = $("main"); if (!main) return;
  if (activeTab === "dashboard") main.innerHTML = dashboardHTML();
  else if (activeTab === "reports") main.innerHTML = reportsHTML();
  else if (activeTab === "settings") main.innerHTML = settingsHTML();
  else if (activeTab === "more") { main.innerHTML = moreHTML(); fillThemeDots($("theme-dots-more")); }
  else {
    const coll = activeTab === "billing" ? "bills" : activeTab;
    const editItem = editing && editing.coll === coll ? state[coll].find(x=>x.id===editing.id) : null;
    main.innerHTML = `<div class="card"><h2>${esc(SCHEMAS[coll].label())}</h2>
      ${addForm(coll, editItem)}${listHTML(coll, sorted(coll))}</div>`;
  }
  document.querySelectorAll("#sidebar [data-tab]").forEach(b=>b.classList.toggle("active", b.dataset.tab===activeTab));
  document.querySelectorAll("#bottomnav [data-tab]").forEach(b=>b.classList.toggle("active",
    b.dataset.tab===activeTab || (b.dataset.tab==="more" && !["dashboard","bookings","customers","billing"].includes(activeTab))));
  syncProfileUI();
}
function syncProfileUI() {
  if (!$("biz-title")) return;
  $("biz-title").textContent = (profile && profile.name) || P.name;
  $("biz-subtitle").textContent = profile ? [profile.timings, profile.phone, profile.address].filter(Boolean).join(" · ") : P.tagline;
  const img = $("biz-logo");
  if (profile && profile.logo) { img.src = profile.logo; img.classList.remove("hidden"); } else img.classList.add("hidden");
  setTheme((profile && profile.theme) || "teal");
}
function fillThemeDots(el) {
  if (!el) return;
  el.innerHTML = THEMES.map(([t,c])=>`<button type="button" data-theme-pick="${t}" title="${t} theme" aria-label="${t} theme" style="background:${c}"></button>`).join("");
}
async function saveItem(coll, item) {
  if (mode === "demo") {
    if (!item.id) item.id = "demo"+Date.now()+Math.floor(Math.random()*999);
    const i = state[coll].findIndex(x=>x.id===item.id);
    if (i>=0) state[coll][i] = {...state[coll][i], ...item}; else state[coll].push(item);
    renderMain(); return item;
  }
  const {id, ...data} = item;
  if (id) { await setDoc(doc(db, ...basePath(), coll, id), data, {merge:true}); return item; }
  const ref = await addDoc(collection(db, ...basePath(), coll), {...data, createdAt: serverTimestamp()});
  return {...item, id: ref.id};
}
async function deleteItem(coll, id) {
  if (mode === "demo") { state[coll] = state[coll].filter(x=>x.id!==id); renderMain(); return; }
  await deleteDoc(doc(db, ...basePath(), coll, id));
}
function printHTML(title, body) {
  $("print-area").innerHTML = `<h1 style="font-size:24px">${esc(bizName())}</h1>
  <p>${esc([profile?.address, profile?.phone].filter(Boolean).join(" · "))}</p><h2>${esc(title)}</h2>${body}
  <p style="margin-top:24px">Thank you! · ${esc(P.name)} by syedsubhani.in</p>`;
  window.print();
}
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], {type: type||"text/plain"}));
  a.download = name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}
function toCSV(coll) {
  const keys = SCHEMAS[coll].fields.map(f=>f[0]);
  const q = v => `"${String(v??"").replace(/"/g,'""')}"`;
  return [keys.join(","), ...state[coll].map(x=>keys.map(k=>q(x[k])).join(","))].join("\n");
}

function bindEvents() {
  document.addEventListener("click", async e => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) { activeTab = tabBtn.dataset.tab; editing = null; renderMain(); window.scrollTo({top:0,behavior:"smooth"}); return; }
    const themeBtn = e.target.closest("[data-theme-pick]");
    if (themeBtn) {
      setTheme(themeBtn.dataset.themePick);
      if (profile) profile.theme = themeBtn.dataset.themePick;
      if (mode==="app" && user) setDoc(doc(db,...basePath(),"settings","profile"),{theme:themeBtn.dataset.themePick},{merge:true}).catch(()=>{});
      return;
    }
    const csvBtn = e.target.closest("[data-csv]");
    if (csvBtn) { download(P.slug+"-"+csvBtn.dataset.csv+".csv", toCSV(csvBtn.dataset.csv), "text/csv"); return; }
    if (e.target.id === "btn-print-report") { printHTML("Monthly report", $("main").innerHTML.replace(/<button[\s\S]*?<\/button>/g,"")); return; }
    if (e.target.id === "btn-backup") {
      download(P.slug+"-backup.json", JSON.stringify({product:P.id, profile, data:state}, null, 2), "application/json");
      $("backup-status").textContent = "✅ Backup downloaded."; return;
    }
    const act = e.target.closest("[data-act]");
    if (!act) return;
    const {act:action, coll, id} = act.dataset;
    const item = state[coll].find(x=>x.id===id); if (!item) return;
    try {
      if (action==="advance") await saveItem(coll, {...item, status:"Done"});
      else if (action==="collect") await saveItem(coll, {...item, paid: billTotal(item)});
      else if (action==="stock") await saveItem(coll, {...item, qty: Number(item.qty||0)+10});
      else if (action==="edit") { editing = {coll, id}; activeTab = coll==="bills"?"billing":coll; renderMain(); window.scrollTo({top:0,behavior:"smooth"}); }
      else if (action==="delete") { if (confirm("Delete this " + SCHEMAS[coll].singular().toLowerCase() + "?")) await deleteItem(coll, id); }
      else if (action==="bill") {
        await saveItem("bills", {customer:item.customer, phone:item.phone||"", item:item.item||"",
          date:todayStr(), amount:Number(item.amount||0), discount:0, paid:0});
        activeTab = "billing"; renderMain();
      }
      else if (action==="convert") {
        await saveItem("bookings", {customer:item.name, phone:item.phone, item:item.interest||"",
          date:todayStr(), time:"10:00", amount:0, status:"Booked"});
        await saveItem("leads", {...item, status:"Converted"});
        activeTab = "bookings"; renderMain();
      }
      else if (action==="print") {
        printHTML("Invoice", `<p><strong>${esc(item.customer)}</strong> · ${fmtDate(item.date)}</p>
        <table><tr><th>Details</th><th>Amount</th></tr>
        <tr><td>${esc(item.item||"")}</td><td>${money(item.amount)}</td></tr>
        <tr><td>Discount</td><td>− ${money(item.discount)}</td></tr>
        <tr><td><strong>Total</strong></td><td><strong>${money(billTotal(item))}</strong></td></tr>
        <tr><td>Paid</td><td>${money(item.paid)}</td></tr>
        <tr><td>Due</td><td>${money(billDue(item))}</td></tr></table>`);
      }
    } catch (err) { alert("Could not save (" + (err.code||err.message) + ")."); }
  });
  document.addEventListener("submit", async e => {
    const form = e.target;
    if (form.dataset.form) {
      e.preventDefault();
      const coll = form.dataset.form, fd = new FormData(form), item = {};
      SCHEMAS[coll].fields.forEach(([key,,type])=>{
        let v = fd.get(key);
        if (type==="number") v = v===""||v===null ? 0 : Number(v);
        item[key] = v ?? "";
      });
      if (fd.get("id")) item.id = fd.get("id");
      const st = form.querySelector("[data-form-status]");
      try { await saveItem(coll, item); editing = null; renderMain(); }
      catch (err) { if (st) st.textContent = "Could not save (" + (err.code||err.message) + ")."; }
    }
    if (form.id === "profile-form") {
      e.preventDefault();
      const fd = new FormData(form);
      profile = {...(profile||{}), name:fd.get("name"), owner:fd.get("owner"), phone:fd.get("phone"),
        address:fd.get("address"), timings:fd.get("timings"), theme:fd.get("theme")};
      if (pendingLogo !== undefined) profile.logo = pendingLogo;
      try {
        if (mode==="app" && user) await setDoc(doc(db,...basePath(),"settings","profile"), profile, {merge:true});
        $("profile-status").textContent = mode==="demo" ? "✅ Saved in demo (not stored)." : "✅ Profile saved.";
        syncProfileUI();
      } catch (err) { $("profile-status").textContent = "Could not save (" + (err.code||err.message) + ")."; }
    }
  });
  document.addEventListener("change", e => {
    if (e.target.id === "logo-file" && e.target.files[0]) {
      const file = e.target.files[0];
      if (!["image/png","image/jpeg","image/webp"].includes(file.type)) return alert("Please choose a PNG, JPG or WebP image.");
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 256/Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width*scale); c.height = Math.round(img.height*scale);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        pendingLogo = c.toDataURL("image/png");
        URL.revokeObjectURL(img.src);
        alert("Logo ready — tap Save profile.");
      };
      img.src = URL.createObjectURL(file);
    }
    if (e.target.id === "restore-file" && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          const data = parsed.data || parsed;
          if (!COLLS.some(c=>Array.isArray(data[c]))) throw new Error("Not a dashboard backup");
          if (!confirm("Restore this backup? Current data will be replaced.")) return;
          if (mode === "demo") {
            COLLS.forEach(c=>{ if (Array.isArray(data[c])) state[c] = data[c]; });
            if (parsed.profile) profile = parsed.profile;
            renderMain(); $("backup-status").textContent = "✅ Restored in demo (nothing saved)."; return;
          }
          for (const coll of COLLS) {
            if (!Array.isArray(data[coll])) continue;
            const batch = writeBatch(db);
            state[coll].forEach(x=>batch.delete(doc(db,...basePath(),coll,x.id)));
            data[coll].slice(0,400).forEach(x=>{ const {id,...rest} = x;
              batch.set(doc(collection(db,...basePath(),coll)), rest); });
            await batch.commit();
          }
          $("backup-status").textContent = "✅ Restore complete.";
        } catch (err) { $("backup-status").textContent = "Restore failed: " + err.message; }
      };
      reader.readAsText(e.target.files[0]);
    }
  });
  document.addEventListener("input", e => {
    if (e.target.id !== "global-search") return;
    const q = e.target.value.trim().toLowerCase(), box = $("global-results");
    if (q.length < 2) { box.innerHTML = ""; return; }
    const hits = [];
    COLLS.forEach(coll=>state[coll].forEach(x=>{
      if (JSON.stringify(x).toLowerCase().includes(q)) hits.push({coll,x});
    }));
    box.innerHTML = hits.length ? `<div class="rows">${hits.slice(0,12).map(h=>
      `<div class="row"><div class="main"><div class="t">${esc(rowTitle(h.coll,h.x))}</div>
       <div class="m">${esc(SCHEMAS[h.coll].label())} · ${esc(rowMeta(h.coll,h.x))}</div></div>
       <button type="button" class="btn btn-small" data-tab="${h.coll==="bills"?"billing":h.coll}">Open</button></div>`).join("")}</div>`
      : `<div class="empty">No matches for “${esc(e.target.value)}”.</div>`;
  });
}

function startDemo() { demoData(); activeTab = "dashboard"; show("demo"); renderMain(); }
async function signIn() {
  if (!auth) return $("landing-status").textContent = "Sign-in could not load. Please refresh and try again.";
  $("landing-status").textContent = "Opening Google sign-in…";
  try { await signInWithPopup(auth, new GoogleAuthProvider()); }
  catch (e) { $("landing-status").textContent = "Sign-in did not complete (" + (e.code||e.message) + "). Please try again."; }
}
function drawQR() {
  const el = $("upi-qr"); if (!el || el.dataset.done) return; el.dataset.done = "1";
  if (window.QRCode) new QRCode(el, {text:"upi://pay?pa="+UPI_ID, width:220, height:220, correctLevel:QRCode.CorrectLevel.M});
  else el.innerHTML = "<p style='color:#111;padding:12px'>QR could not load — please pay to the UPI ID below.</p>";
}
async function markAwaitingUtr() {
  try {
    const ref = doc(db, "activationRequests", user.uid + "_" + P.id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      if (snap.data().status === "pending")
        $("lock-status").textContent = "⏳ Your activation request is pending verification. You will unlock after approval — please do not pay again.";
      if (snap.data().status !== "rejected") return;
    }
    await setDoc(ref, {uid:user.uid, product:P.id, email:user.email, utr:"", note:"Viewed payment QR — awaiting UTR", status:"awaiting_utr", createdAt:serverTimestamp()});
  } catch (e) { /* UTR/email backup still work */ }
}
function enterLock() { $("lock-email").textContent = user.email||""; $("lock-uid").textContent = user.uid; show("lock"); drawQR(); markAwaitingUtr(); }
async function enterApp() {
  show("app");
  try { const snap = await getDoc(doc(db,...basePath(),"settings","profile")); profile = snap.exists() ? snap.data() : null; }
  catch (e) { profile = null; }
  if (!profile) profile = {name:"My " + P.name.replace(/ Dashboard$/,""), theme:"teal"};
  if (!state.items.length && mode==="app") { /* seed services once for new accounts */
    try { const s = await getDoc(doc(db,...basePath(),"settings","seeded"));
      if (!s.exists()) {
        for (const [name,price] of P.services) await addDoc(collection(db,...basePath(),"items"), {name, price, category:"Popular", createdAt:serverTimestamp()});
        await setDoc(doc(db,...basePath(),"settings","seeded"), {done:true});
      } } catch (e) {}
  }
  renderMain();
  unsubs.forEach(u=>u());
  unsubs = COLLS.map(coll => onSnapshot(collection(db,...basePath(),coll),
    qs => { state[coll] = qs.docs.map(d=>({id:d.id, ...d.data()})); if (mode==="app") renderMain(); },
    () => {}));
}

document.body.insertAdjacentHTML("afterbegin", shellHTML());
document.documentElement.style.setProperty("--accent", P.color);
fillThemeDots($("theme-dots"));
bindEvents();
$("btn-demo").addEventListener("click", startDemo);
$("btn-lock-demo").addEventListener("click", startDemo);
$("btn-exit-demo").addEventListener("click", () => {
  COLLS.forEach(c=>state[c]=[]); profile = null;
  if (user) enterLock(); else show("landing");
});
$("btn-signin").addEventListener("click", signIn);
$("signout").addEventListener("click", async () => { unsubs.forEach(u=>u()); unsubs=[]; await signOut(auth); });
const copyText = (value,label) => {
  const done = () => $("copy-status").textContent = label + " copied: " + value;
  if (navigator.clipboard) navigator.clipboard.writeText(value).then(done, ()=>$("copy-status").textContent = label+": "+value);
  else $("copy-status").textContent = label + ": " + value;
};
$("copy-upi").addEventListener("click", ()=>copyText(UPI_ID,"UPI ID"));
$("copy-mobile").addEventListener("click", ()=>copyText(MOBILE_NUMBER,"Mobile number"));
$("btn-utr").addEventListener("click", async () => {
  const utr = $("utr").value.trim();
  if (utr.length < 6) return $("lock-status").textContent = "Please enter your UTR / transaction ID (at least 6 characters).";
  $("lock-status").textContent = "Sending request…";
  try {
    await setDoc(doc(db,"activationRequests",user.uid+"_"+P.id),
      {uid:user.uid, product:P.id, email:user.email, utr, note:P.name+" Premium ₹499", status:"pending", createdAt:serverTimestamp()});
    $("lock-status").textContent = "✅ Request sent. After verification, sign in again and the full dashboard unlocks. Please do not pay again.";
  } catch (e) { $("lock-status").textContent = "Could not send ("+(e.code||e.message)+"). Email your screenshot + User ID as backup."; }
});
$("razorpay-pay").addEventListener("click", async () => {
  const st = $("razorpay-status");
  try {
    const m = await import("../payments/razorpay-checkout.js?v=4");
    const r = await m.startRazorpayCheckout({app, user, product:P.id, onStatus:t=>st.textContent=t});
    if (r && r.unlocked) setTimeout(()=>location.reload(), 1200);
  } catch (e) { if (e.message !== "dismissed") st.textContent = e.message; }
});
if (new URLSearchParams(location.search).get("demo") === "1") startDemo();
if (auth) onAuthStateChanged(auth, async u => {
  user = u;
  if (!u) { show(mode==="demo" ? "demo" : "landing"); return; }
  const owner = OWNERS.includes((u.email||"").toLowerCase());
  let premium = owner || window.PREMIUM_LOCK === false;
  if (!premium) {
    try { const s = await getDoc(doc(db,"entitlements",u.uid));
      premium = s.exists() && s.data()[P.id+"Premium"] === true; }
    catch (e) { premium = false; }
  }
  if (premium) enterApp(); else if (mode!=="demo") enterLock();
});
else show("landing");

/* scene gallery animations */
(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/scene.css?v=3';document.head.appendChild(l);var sc=document.createElement('script');sc.src='/assets/scene.js?v=3';sc.defer=true;document.body.appendChild(sc);})();
