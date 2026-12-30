import { app, auth, db, provider, signInWithPopup, signOut, onAuthStateChanged, collection, addDoc, query, onSnapshot, orderBy, doc, deleteDoc, updateDoc, where, getDocs,setDoc } from "./firebase-init.js";
import { getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// --- GLOBAL VARIABLES ---
let currentUser = null;
let members = [];
let transactions = [];
let leads = [];
let editingTxId = null;
let editingMemberId = null;
let financeChartInstance = null;
let memberChartInstance = null;
let ageCategoryChartInstance = null;
let ageStatusChartInstance = null;
let memberFilterState = 'active';
let currentTheme = localStorage.getItem('gymTheme') || 'red';
let selectedFitnessMember = null;
const DEFAULT_GYM_SETTINGS = { name:"", phone:"", address:"", city:"", email:"", timings:"", currency:"INR", taxId:"", signature:"Sign.jpeg", logo:"", plans:[], theme:"violet", profileSetupComplete:false };
let gymSettings = { ...DEFAULT_GYM_SETTINGS };
let unsubscribeHandles = [];
let clockInterval = null;
// Pagination State
let memberPage = 1;
let financePage = 1;
const itemsPerPage = 10; // Number of rows per page
window.isDemoMode = false;

// --- SECURITY / VALIDATION HELPERS ---
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PLACEHOLDER_IMG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzMzMyIvPjwvc3ZnPg==";
const safeImgSrc = (v, fallback=PLACEHOLDER_IMG) => {
    if (typeof v !== 'string') return fallback;
    const t = v.trim();
    if (/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(t)) return t;
    if (/^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/.test(t)) return t;
    if (/^https:\/\/[^\s"'<>]+$/.test(t)) return t;
    if (t === 'Sign.jpeg' || t === 'logo.png') return t;
    return fallback;
};
const LOGO_MAX_CHARS = 260*1024;
const safeLogoSrc = (v) => {
    if (typeof v !== 'string') return '';
    const t = v.trim();
    if (t.length > LOGO_MAX_CHARS) return '';
    return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(t) ? t : '';
};
const validAmount = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : null; };
const validPhone = (v) => { const d = String(v||'').replace(/\D/g,''); return d.length >= 7 && d.length <= 15; };
const validEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
const parseDateOnly = (v) => { if(!/^\d{4}-\d{2}-\d{2}$/.test(String(v||''))) return null; const d=new Date(v+'T00:00:00'); return isNaN(d) ? null : d; };
const computeRevenue = (txs) => (txs||[]).filter(t=>t.type==='income').reduce((a,t)=>a+(Number(t.amount)||0),0);
const curSym = () => ({INR:'₹',USD:'$',EUR:'€',GBP:'£',AED:'د.إ '}[gymSettings.currency] || ((gymSettings.currency||'INR')+' '));
const gymConfigKey = () => currentUser && currentUser.uid ? `gymConfig:${currentUser.uid}` : null;
function persistSettingsLocal(){ const k=gymConfigKey(); if(k && !window.isDemoMode){ try{localStorage.setItem(k, JSON.stringify(gymSettings));}catch(e){} } localStorage.removeItem('gymConfig'); }
function applyGymProfileToUI(){
    const h=document.getElementById('gym-header-name'); if(h) h.textContent = gymSettings.name || 'Your Gym';
    const sub=document.getElementById('gym-header-sub'); if(sub) sub.textContent = [gymSettings.city, gymSettings.timings].filter(Boolean).join(' • ') || 'Dashboard & Analytics';
    const logoImg=document.getElementById('gym-header-logo');
    if(logoImg){ const lg=safeLogoSrc(gymSettings.logo); logoImg.src=lg||'logo.png'; logoImg.alt=(gymSettings.name||'Gym')+' logo'; }
    const banner=document.getElementById('demo-banner'); if(banner) banner.style.display = window.isDemoMode ? 'flex' : 'none';
    renderDashboardPlans(); if(window.renderActionCenter)window.renderActionCenter(); if(window.renderMonthlyReport)window.renderMonthlyReport(); if(window.renderLeads)window.renderLeads();
}

function planDurationText(d){ const m=/^(\d+)([dmy])$/.exec(d||''); if(!m) return String(d||''); const n=+m[1];
    if(m[2]==='d') return n+(n===1?' Day':' Days'); if(m[2]==='y') return n+(n===1?' Year':' Years'); return n+(n===1?' Month':' Months'); }
function renderDashboardPlans(){
    const list=document.getElementById('dash-plans-list'); if(!list) return;
    const title=document.getElementById('dash-plans-title');
    if(title) title.textContent=(gymSettings.name?gymSettings.name+' — ':'')+'Membership Plans & Prices';
    const plans=Array.isArray(gymSettings.plans)?gymSettings.plans:[];
    list.innerHTML='';
    if(!plans.length){ const p=document.createElement('p'); p.style.cssText='color:#888;margin:4px 0;';
        p.textContent='No plans yet — add your plans & prices in Settings.'; list.appendChild(p); return; }
    plans.forEach(pl=>{ const card=document.createElement('div');
        card.style.cssText='border:1px solid var(--border,#333);border-radius:12px;padding:12px 16px;min-width:140px;';
        const n=document.createElement('div'); n.style.cssText='font-weight:bold;'; n.textContent=pl.name;
        const pr=document.createElement('div'); pr.style.cssText='color:#22c55e;font-size:1.15rem;font-weight:bold;margin:4px 0;';
        pr.textContent=curSym()+Number(pl.price).toLocaleString('en-IN');
        const du=document.createElement('div'); du.style.cssText='color:#aaa;font-size:0.85rem;'; du.textContent=planDurationText(pl.duration);
        card.append(n,pr,du); list.appendChild(card); });
}
function clearSessionState(){
    unsubscribeHandles.forEach(u=>{try{u();}catch(e){}}); unsubscribeHandles=[];
    if(clockInterval){clearInterval(clockInterval); clockInterval=null;}
    members=[]; transactions=[]; editingTxId=null; editingMemberId=null; selectedFitnessMember=null;
    gymSettings={...DEFAULT_GYM_SETTINGS};
    [financeChartInstance,memberChartInstance,ageCategoryChartInstance,ageStatusChartInstance].forEach(c=>{try{c&&c.destroy();}catch(e){}});
    financeChartInstance=memberChartInstance=ageCategoryChartInstance=ageStatusChartInstance=null;
    const wiz=document.getElementById('modal-setup-wizard'); if(wiz) wiz.style.display='none';
    localStorage.removeItem('gymConfig');
    applyGymProfileToUI();
}
// CSV helpers (quoted fields, formula-injection safe export)
const csvCell = (v) => { let t=String(v ?? ''); if(/^[=+\-@\t\r]/.test(t)) t="'"+t; return '"'+t.replace(/"/g,'""')+'"'; };
function parseCSV(text){
    const rows=[]; let row=[], cur='', inQ=false;
    for(let i=0;i<text.length;i++){ const c=text[i];
        if(inQ){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else inQ=false; } else cur+=c; }
        else if(c==='"') inQ=true;
        else if(c===','){ row.push(cur); cur=''; }
        else if(c==='\n'){ row.push(cur); rows.push(row); row=[]; cur=''; }
        else if(c!=='\r') cur+=c;
    }
    if(cur!==''||row.length){ row.push(cur); rows.push(row); }
    return rows.filter(r=>r.some(c=>String(c).trim()!==''));
}
// Delegated actions for generated HTML (no inline onclick / JSON in attributes)
document.addEventListener('click', (e)=>{
    const el=e.target.closest('[data-action]'); if(!el) return;
    const id=el.dataset.id; const m=members.find(x=>String(x.id)===String(id));
    const actions={
        'fitness':()=>window.openFitnessModal(id), 'toggle-row':()=>window.toggleRowAction(id),
        'edit-member':()=>window.editMember(id), 'attendance':()=>window.markAttendance(id),
        'history':()=>window.toggleHistory(id), 'renew':()=>window.renewMember(id),
        'whatsapp':()=>{ if(m){ const days=Math.ceil((new Date(m.expiryDate)-new Date())/86400000); window.sendWhatsApp(m.phone,m.name,days<0?'expired':'reminder',days<0?m.expiryDate:days);} },
        'id-card':()=>{ if(m) window.generateIDCard(m); }, 'invoice':()=>{ if(m) window.generateInvoice(m); },
        'delete-member':()=>window.deleteMember(id), 'freeze':()=>window.toggleFreeze(id), 'delete-lead':()=>window.deleteLead(id),
        'collect-due':()=>window.collectDue(id), 'convert-lead':()=>window.convertLead(id), 'edit-tx':()=>window.editTransaction(id),
        'delete-tx':()=>window.deleteTransaction(id), 'delete-plan':()=>window.deletePlan(id),
        'print-history':()=>{ const t=transactions.find(x=>String(x.id)===String(el.dataset.txid)); if(t) window.printHistoryInvoice(id,t.amount,t.date,t.mode,t.category,t.snapshotPlan||'',t.snapshotExpiry||'',el.dataset.time||'-'); },
    };
    if(actions[el.dataset.action]) actions[el.dataset.action]();
});

// --- DEMO MODE LOGIC ---
window.startDemoMode = () => {
    hidePremiumLock();
    clearSessionState();
    window.isDemoMode = true;
    currentUser = { uid: "demo-user", displayName: "Demo Gym Owner" };
    gymSettings = { ...DEFAULT_GYM_SETTINGS, name:"Demo Gym (Sample)", phone:"+91 90000 00000", address:"Sample Address", city:"Sample City", email:"demo@example.com", timings:"6 AM - 10 PM", currency:"INR", logo:"", profileSetupComplete:true, plans:[{id:'demo-plan-1',name:'Monthly (Sample)',duration:'1m',price:1000},{id:'demo-plan-2',name:'Quarterly (Sample)',duration:'3m',price:2500},{id:'demo-plan-3',name:'Yearly (Sample)',duration:'1y',price:8000}] };
    
    document.getElementById("auth-wrapper").style.display = "none";
    document.getElementById("app-wrapper").style.display = "flex";
    
    // Inject sample data with dates relative to today, so dashboard
    // Action Center / Monthly Report always show real figures in demo.
    const dOff=(n)=>{ const d=new Date(); d.setDate(d.getDate()+n);
        return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
    const bday=(()=>{ const d=new Date(); d.setDate(d.getDate()+2); d.setFullYear(d.getFullYear()-30);
        return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); })();
    members = [
        { id: '1', name: 'Rahul Sharma (Sample)', phone: '9876543210', gender: 'Male', planDuration: '1m', joinDate: dOff(-27), expiryDate: dOff(3), lastPaidAmount: 1000, dueAmount: 500, dob: bday, trainer: 'Coach Arjun', memberId: 'GYMRAHU001', attendance: [dOff(-2), dOff(-1), dOff(0)], photo: null, fitnessStats: { currentWeight: 75, startHeight: 175 } },
        { id: '2', name: 'Priya Singh (Sample)', phone: '9988776655', gender: 'Female', planDuration: '3m', joinDate: dOff(-5), expiryDate: dOff(85), lastPaidAmount: 2500, dueAmount: 0, memberId: 'GYMPRIY002', attendance: [dOff(-1)], photo: null, fitnessStats: { currentWeight: 60, startHeight: 165 } }
    ];
    leads=[{id:'l1',name:'Arjun (Sample)',phone:'9000000001',interest:'Yearly',createdAt:dOff(-1)},
           {id:'l2',name:'Sneha (Sample)',phone:'9000000002',interest:'Monthly',createdAt:dOff(0)}];
    const dMonth=(n)=>{ const first=new Date(); first.setDate(1);
        const d=new Date(); d.setDate(d.getDate()+n); const use=d<first?first:d;
        return use.getFullYear()+'-'+String(use.getMonth()+1).padStart(2,'0')+'-'+String(use.getDate()).padStart(2,'0'); };
    transactions = [
        { id: 't1', type: 'income', category: 'Membership Fees', amount: 2500, date: dMonth(-5), mode: 'UPI' },
        { id: 't2', type: 'income', category: 'Renewal', amount: 1000, date: dMonth(-2), mode: 'Cash' },
        { id: 't3', type: 'expense', category: 'Rent', amount: 1500, date: dMonth(-1), mode: 'Cash' }
    ];

    initApp(); applyGymProfileToUI();
    // Manually render views since Firebase listeners are off
    renderDashboard();
    renderOverview(); 
    renderMembersList();
    renderAgeCharts();
    renderFitnessList();
    renderFinanceList();

    alert("🔹 Demo Mode Active\nSample profile shown. Changes here will NOT be saved.");
};
window.exitDemoMode = () => { window.isDemoMode=false; clearSessionState(); currentUser=null;
    document.getElementById("app-wrapper").style.display="none";
    document.getElementById("auth-wrapper").style.display="flex"; };

// --- HELPER FUNCTIONS ---
const compressImage = (file, maxWidth=300) => new Promise((resolve, reject) => {
    if(!file || !/^image\//.test(file.type||'')) return reject(new Error('Please choose an image file.'));
    if(file.size > 8*1024*1024) return reject(new Error('Image is too large (max 8 MB).'));
    const reader = new FileReader();
    reader.onload = (event) => { const img = new Image(); img.src = event.target.result;
        img.onload = () => { let w=Math.min(maxWidth,img.width||maxWidth), q=0.7, out='';
            for(let i=0;i<4;i++){ const canvas=document.createElement('canvas'); const scale=w/(img.width||w);
                canvas.width=w; canvas.height=Math.max(1,Math.round(img.height*scale));
                canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
                out=canvas.toDataURL('image/jpeg',q);
                if(out.length <= 700*1024) break; q-=0.15; w=Math.round(w*0.75); }
            if(out.length > 700*1024) alert('Warning: image is still over ~700 KB after compression and may approach Firestore document limits.');
            resolve(out); };
        img.onerror = reject; };
    reader.onerror = reject; reader.readAsDataURL(file);
});

// Gym logo: resize to max 256x256, keep PNG transparency when small enough.
const compressLogo = (file) => new Promise((resolve, reject) => {
    if(!file || !/^image\/(png|jpe?g|webp|gif)$/.test(file.type||'')) return reject(new Error('Please choose a PNG, JPG, WebP or GIF logo.'));
    if(file.size > 8*1024*1024) return reject(new Error('Logo is too large (max 8 MB).'));
    const reader = new FileReader();
    reader.onload = (event) => { const img = new Image(); img.src = event.target.result;
        img.onload = () => {
            for(const maxDim of [256,192,128]){
                const scale=Math.min(1,maxDim/Math.max(img.width||maxDim,img.height||maxDim));
                const canvas=document.createElement('canvas');
                canvas.width=Math.max(1,Math.round((img.width||maxDim)*scale));
                canvas.height=Math.max(1,Math.round((img.height||maxDim)*scale));
                canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
                let out=canvas.toDataURL('image/png');
                if(out.length > LOGO_MAX_CHARS) out=canvas.toDataURL('image/jpeg',0.85);
                if(out.length <= LOGO_MAX_CHARS && safeLogoSrc(out)) return resolve(out);
            }
            reject(new Error('Logo is still too large after compression. Try a simpler/smaller image.'));
        };
        img.onerror = () => reject(new Error('Could not read that logo image.'));
    };
    reader.onerror = () => reject(new Error('Could not read that logo file.'));
    reader.readAsDataURL(file);
});
function setLogoPreview(previewId, removeBtnId, value){
    const img=document.getElementById(previewId); if(!img) return;
    const lg=safeLogoSrc(value);
    img.src=lg||'logo.png'; img.dataset.logoValue=lg;
    const btn=document.getElementById(removeBtnId); if(btn) btn.style.display=lg?'inline-flex':'none';
}
window.previewLogo = async (input, previewId, removeBtnId) => {
    if(!input.files || !input.files[0]) return;
    try{ setLogoPreview(previewId, removeBtnId, await compressLogo(input.files[0])); }
    catch(e){ alert(e.message); }
    input.value='';
};
window.removeLogo = (previewId, removeBtnId) => setLogoPreview(previewId, removeBtnId, '');
const logoFromPreview = (previewId) => safeLogoSrc(document.getElementById(previewId)?.dataset.logoValue || '');

// --- CHART PLUGIN ---
const dataLabelPlugin = {
    id: 'dataLabels',
    afterDatasetsDraw(chart) {
        const ctx = chart.ctx;
        const isHorizontal = chart.config.options.indexAxis === 'y';
        chart.data.datasets.forEach((dataset, i) => {
            const meta = chart.getDatasetMeta(i);
            if (!meta.hidden) {
                meta.data.forEach((element, index) => {
                    const data = dataset.data[index];
                    if (data > 0) {
                        const isLight = document.body.classList.contains('light-mode');
                        const textColor = isLight ? '#000' : '#fff';
                        ctx.fillStyle = textColor;
                        const fontSize = 10;
                        const fontStyle = 'bold';
                        const fontFamily = 'Inter';
                        ctx.font = Chart.helpers.fontString(fontSize, fontStyle, fontFamily);
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        const position = element.tooltipPosition();
                        let x = position.x;
                        let y = position.y;
                        if (isHorizontal) {
                            x = position.x + (dataset.stack ? -10 : 15);
                            if(dataset.stack) ctx.fillStyle = isLight ? '#000' : '#fff';
                        } else {
                            y = position.y + (dataset.stack ? 0 : -10);
                        }
                        ctx.fillText(data.toString(), x, y);
                    }
                });
            }
        });
    }
};

// --- NAVIGATION ---
window.switchTab = (tab) => {
    // 1. Hide all views
    document.querySelectorAll('.view-section').forEach(e => e.style.display = 'none');
    
    // 2. Remove 'active' class from all nav items (spans)
    document.querySelectorAll('.nav-item').forEach(e => e.classList.remove('active'));
    
    // 3. Show the selected view
    const viewEl = document.getElementById(`view-${tab}`);
    if(viewEl) viewEl.style.display = 'block';
    
    // 4. Highlight the current nav item
    const dTab = document.getElementById(`tab-${tab}`);
    if(dTab) dTab.classList.add('active');

    // 5. MOBILE: If you have mobile buttons, highlight them too
    document.querySelectorAll('.nav-btn').forEach(e => e.classList.remove('active'));
    const mTab = document.getElementById(`mob-${tab}`);
    if(mTab) mTab.classList.add('active');

    // --- IMPORTANT: TRIGGER THE RECORDS LOGIC ---
    if(tab === 'dashboard') renderDashboard();
    if(tab === 'members'){ renderOverview(); renderMembersList(); renderAgeCharts(); }
    if(tab === 'fitness') renderFitnessList();
    if(tab === 'settings') populateSettingsUI();
    if(tab === 'records') {
        if(window.renderRecordsTab) window.renderRecordsTab();
        if(window.initRecordsDates) window.initRecordsDates();
    }
};

window.toggleMobileMenu = () => { console.log("Mobile menu toggled"); };


// --- PREMIUM LOCK (mirrors Budget Tracker) ---
// Hosted: lock ON. Self-host buyers set window.PREMIUM_LOCK=false in config.js.
const PREMIUM_LOCK = window.PREMIUM_LOCK !== false;
const GYM_PRICE = "₹499";
const GYM_UPI_ID = "9533357614@ybl";
const GYM_OWNER_EMAILS = ["subhanisyed440@gmail.com","projectaclassification@gmail.com"];
let premiumUnlocked = !PREMIUM_LOCK;

function hidePremiumLock(){ const o=document.getElementById("premium-lock"); if(o) o.style.display="none"; }
function showPremiumLock(user, statusText){
    let o=document.getElementById("premium-lock");
    if(!o){
        o=document.createElement("div"); o.id="premium-lock";
        o.style.cssText="position:fixed;inset:0;z-index:9999;overflow:auto;background:rgba(7,7,20,.97);color:#f4f4fb;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;font-family:system-ui,sans-serif";
        o.innerHTML = `
        <div style="max-width:560px;width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:28px 24px;text-align:center">
          <div style="font-size:2.4rem">🏋️</div>
          <h2 style="margin:8px 0">Gym Dashboard Premium</h2>
          <p style="color:#c7c7e0;line-height:1.6">The demo is free with sample data (nothing saved). Full use with your own gym data is <strong>${GYM_PRICE} one-time</strong>.</p>
          <p id="lock-status" style="color:#fbbf24;line-height:1.6"></p>
          <ol style="text-align:left;color:#d6d6ee;line-height:1.7;margin:16px auto;max-width:460px">
            <li>You are signed in with Google — good, this connects payment to your account.</li>
            <li>Scan the QR with PhonePe / any UPI app and <strong>enter ${GYM_PRICE} yourself</strong>. Verify the name shown before paying. Same phone? Screenshot the QR and upload it from your UPI app's Scan gallery.</li>
            <li>Enter your UTR / transaction ID below and tap “I have paid — request activation”.</li>
            <li>After we verify, sign in again with the same Google account — full dashboard unlocks. Already paid? Do not pay again.</li>
          </ol>
          <button type="button" id="lock-razorpay" style="width:100%;max-width:460px;padding:14px;border-radius:12px;border:0;cursor:pointer;font-weight:700;background:linear-gradient(120deg,#6366f1,#d946ef);color:#fff;margin:10px auto">Pay ${GYM_PRICE} with Razorpay — instant unlock</button>
          <p id="lock-razorpay-status" role="status" aria-live="polite" style="color:#a5f3fc;line-height:1.6"></p>
          <p style="color:#aab4d4">Or pay by UPI QR below and submit UTR:</p>
          <div id="lock-qr" style="background:#fff;border-radius:16px;padding:16px;width:fit-content;margin:10px auto;line-height:0" role="img" aria-label="UPI QR code for Gym Dashboard Premium payment"></div>
          <p>UPI ID: <code id="lock-upi" style="background:rgba(255,255,255,.1);padding:6px 10px;border-radius:8px">${GYM_UPI_ID}</code>
             <button type="button" id="lock-copy-upi" style="padding:8px 12px;border-radius:8px;border:0;cursor:pointer">Copy</button></p>
          <p style="color:#aab4d4;font-size:.9rem">Your User ID: <code id="lock-uid" style="word-break:break-all"></code></p>
          <div style="text-align:left;max-width:460px;margin:14px auto">
            <label for="lock-utr">UTR / transaction ID (required)</label>
            <input id="lock-utr" type="text" autocomplete="off" placeholder="e.g. 123456789012" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#fff;margin:6px 0 10px">
            <label for="lock-note">Note (optional)</label>
            <input id="lock-note" type="text" autocomplete="off" placeholder="Anything we should know" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#fff;margin:6px 0 12px">
            <button type="button" id="lock-request" style="width:100%;padding:14px;border-radius:12px;border:0;cursor:pointer;font-weight:700;background:linear-gradient(120deg,#6366f1,#d946ef);color:#fff">I have paid — request activation</button>
            <p id="lock-msg" role="status" aria-live="polite" style="color:#a5f3fc;line-height:1.6"></p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px">
            <a href="../premium/gym-dashboard/" style="padding:12px 18px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;text-decoration:none;font-weight:600">Buy / Premium page</a>
            <button type="button" id="lock-demo" style="padding:12px 18px;border-radius:12px;border:0;cursor:pointer;font-weight:600">Continue Demo</button>
            <button type="button" id="lock-signout" style="padding:12px 18px;border-radius:12px;border:0;cursor:pointer;font-weight:600;background:#334155;color:#fff">Sign out</button>
          </div>
          <p style="color:#8b93b8;font-size:.85rem;margin-top:14px">Backup: email screenshot/UTR + User ID to projectaclassification@gmail.com</p>
        </div>`;
        document.body.appendChild(o);
        const qrEl=o.querySelector("#lock-qr");
        if(window.QRCode){ new QRCode(qrEl,{text:"upi://pay?pa="+GYM_UPI_ID,width:220,height:220,correctLevel:QRCode.CorrectLevel.M}); }
        else qrEl.innerHTML='<p style="color:#111;line-height:1.5;padding:12px">QR could not load — pay to the UPI ID below, entering '+GYM_PRICE+' manually.</p>';
        o.querySelector("#lock-razorpay").onclick=async()=>{
            const st=o.querySelector("#lock-razorpay-status");
            try{
                const m=await import("../payments/razorpay-checkout.js");
                await m.startRazorpayCheckout({app:app,user:currentUser,product:"gym",onStatus:t=>st.textContent=t});
                setTimeout(()=>location.reload(),1200);
            }catch(e){ if(e.message!=="dismissed" && !st.textContent) st.textContent=e.message; }
        };
        o.querySelector("#lock-copy-upi").onclick=()=>{ if(navigator.clipboard) navigator.clipboard.writeText(GYM_UPI_ID); o.querySelector("#lock-msg").textContent="UPI ID copied."; };
        o.querySelector("#lock-signout").onclick=()=>window.handleLogout();
        o.querySelector("#lock-demo").onclick=()=>{ hidePremiumLock(); window.startDemoMode(); };
        o.querySelector("#lock-request").onclick=async()=>{
            const msg=o.querySelector("#lock-msg"); const utr=o.querySelector("#lock-utr").value.trim();
            const note=o.querySelector("#lock-note").value.trim();
            if(!currentUser){ msg.textContent="Please sign in with Google first."; return; }
            if(utr.length<6){ msg.textContent="Please enter your UTR / transaction ID (at least 6 characters) from your UPI app."; return; }
            try{
                await setDoc(doc(db,"activationRequests",currentUser.uid+"_gym"),
                    {uid:currentUser.uid,product:"gym",email:currentUser.email||"",utr:utr,note:note,status:"pending",createdAt:serverTimestamp()});
                msg.textContent="✅ Request sent. After we verify your "+GYM_PRICE+" payment, sign in again with the same Google account to unlock.";
            }catch(e){ msg.textContent="Could not send request ("+(e.code||e.message)+"). Email your UTR + User ID to projectaclassification@gmail.com as a backup."; }
        };
    }
    o.style.display="flex";
    const st=o.querySelector("#lock-status"); if(st) st.textContent=statusText||"";
    const uidEl=o.querySelector("#lock-uid"); if(uidEl) uidEl.textContent=user?user.uid:"";
}
async function checkPremiumEntitlement(user){
    if(!PREMIUM_LOCK) return true;
    if(user && GYM_OWNER_EMAILS.includes(String(user.email||"").toLowerCase())) return true; // owner never locked out of UI; rules still gate data
    try{
        const snap=await getDoc(doc(db,"entitlements",user.uid));
        // One shared Mahira database: only gymPremium unlocks Gym.
        // Legacy premium=true was Budget Tracker only and does NOT count.
        const d=snap.exists()?(snap.data()||{}):{};
        return d.gymPremium===true;
    }catch(e){ return false; }
}
async function activationStatusText(user){
    try{
        const snap=await getDoc(doc(db,"activationRequests",user.uid+"_gym"));
        if(!snap.exists()){
            // Record intent: owner sees buyer even if UTR never submitted.
            try{ await setDoc(doc(db,"activationRequests",user.uid+"_gym"),
                {uid:user.uid,product:"gym",email:user.email||"",utr:"",note:"Viewed payment QR — awaiting UTR",status:"awaiting_utr",createdAt:serverTimestamp()}); }catch(e){}
            return "⚠️ Already paid? We can see your account — enter your UTR below to activate. Do not pay again.";
        }
        const s=snap.data().status;
        if(s==="awaiting_utr") return "⚠️ We have your account on file, but no UTR yet. Already paid? Enter your UTR below — do not pay again. Emailed a screenshot instead? We can approve you manually from your email.";
        if(s==="pending") return "⏳ Your activation request is pending verification. No need to pay again — sign in again after approval.";
        if(s==="rejected") return "Your last request was not approved. Check your UTR and submit again, or email us as a backup. Do not pay again until we reply.";
        if(s==="approved") return "Approved — sign out and sign in again to unlock.";
    }catch(e){}
    return "Premium required — follow the steps below.";
}

// --- AUTH ---
window.handleGoogleLogin = async () => { try { await signInWithPopup(auth, provider); } catch (e) { alert("Login Failed: " + e.message); } };
window.handleLogout = () => { if(window.isDemoMode) return window.exitDemoMode(); clearSessionState(); return signOut(auth); };

onAuthStateChanged(auth, async (user) => {
    // CRITICAL FIX: Ignore Firebase Auth updates if in Demo Mode
    if (window.isDemoMode) return;

    if (user) {
        if(!currentUser || currentUser.uid !== user.uid) clearSessionState();
        currentUser = user;
        premiumUnlocked = await checkPremiumEntitlement(user);
        if(!currentUser || currentUser.uid !== user.uid || window.isDemoMode) return; // signed out / demo meanwhile
        if(!premiumUnlocked){
            document.getElementById("auth-wrapper").style.display = "none";
            document.getElementById("app-wrapper").style.display = "none";
            showPremiumLock(user, await activationStatusText(user));
            return;
        }
        hidePremiumLock();
        document.getElementById("auth-wrapper").style.display = "none";
        document.getElementById("app-wrapper").style.display = "flex";
        initApp();
    } else {
        clearSessionState();
        currentUser = null;
        premiumUnlocked = !PREMIUM_LOCK;
        hidePremiumLock();
        document.getElementById("auth-wrapper").style.display = "flex";
        document.getElementById("app-wrapper").style.display = "none";
    }
});

function initApp() {
    const savedMode = localStorage.getItem('gymLightMode');
    if (savedMode === 'enabled') {
        document.body.classList.add('light-mode');
        const toggle = document.getElementById('mode-toggle');
        if(toggle) toggle.checked = true;
    }
    setTheme(currentTheme);
    updateClock();
    if(clockInterval) clearInterval(clockInterval);
    clockInterval = setInterval(updateClock, 1000);
    setupListeners();
    if(window.loadGymSettings) window.loadGymSettings();
}

function updateClock() {
    const el = document.getElementById("clock-display");
    if(el) el.innerText = new Date().toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'});
}

window.toggleLightMode = () => {
    const body = document.body;
    const isLight = body.classList.toggle('light-mode');
    localStorage.setItem('gymLightMode', isLight ? 'enabled' : 'disabled');
    renderDashboard();
    renderAgeCharts();
};

const GYM_THEMES={
 red:{label:'Classic Red',accent:'#ef4444',rgb:'239,68,68',bg:'#0a0a0a',card:'#141414',light:'#1f1f1f',text:'#ffffff',muted:'#a1a1aa',border:'#27272a'},
 blue:{label:'Blue',accent:'#3b82f6',rgb:'59,130,246',bg:'#070d1a',card:'#0e1729',light:'#16233c',text:'#f8fafc',muted:'#a8bdd6',border:'#24365a'},
 green:{label:'Green',accent:'#22c55e',rgb:'34,197,94',bg:'#06120b',card:'#0d2014',light:'#14301e',text:'#f0fdf4',muted:'#a7c4b0',border:'#1f4630'},
 orange:{label:'Orange',accent:'#f97316',rgb:'249,115,22',bg:'#140b05',card:'#211307',light:'#301c0b',text:'#fff7ed',muted:'#d6bda8',border:'#4a2c14'},
 violet:{label:'Midnight Violet',accent:'#a855f7',rgb:'168,85,247',bg:'#0d0718',card:'#1a1030',light:'#251744',text:'#faf5ff',muted:'#c4b5e0',border:'#3b2766'},
 emerald:{label:'Emerald',accent:'#10b981',rgb:'16,185,129',bg:'#04120e',card:'#0a211a',light:'#103128',text:'#ecfdf5',muted:'#9fc9bb',border:'#1c4a3c'},
 ocean:{label:'Ocean',accent:'#06b6d4',rgb:'6,182,212',bg:'#04121a',card:'#082231',light:'#0d3247',text:'#ecfeff',muted:'#9fc6d6',border:'#174a63'},
 sunset:{label:'Sunset',accent:'#fb7185',rgb:'251,113,133',bg:'#180812',card:'#2a1020',light:'#3c1830',text:'#fff1f2',muted:'#e0b7c2',border:'#57263f'},
 light:{label:'Light',accent:'#7c3aed',rgb:'124,58,237',bg:'#f3f4f6',card:'#ffffff',light:'#eef2ff',text:'#111827',muted:'#4b5563',border:'#d1d5db'}
};
window.setTheme = (color, save=true) => {
    if(!GYM_THEMES[color]) color='violet';
    currentTheme=color; const t=GYM_THEMES[color], root=document.documentElement;
    localStorage.setItem('gymTheme',color);
    if(currentUser&&currentUser.uid) localStorage.setItem('gymTheme:'+currentUser.uid,color);
    root.style.setProperty('--accent',t.accent); root.style.setProperty('--accent-rgb',t.rgb);
    root.style.setProperty('--bg',t.bg); root.style.setProperty('--card-bg',t.card);
    root.style.setProperty('--card-light',t.light); root.style.setProperty('--text',t.text);
    root.style.setProperty('--text-muted',t.muted); root.style.setProperty('--border',t.border);
    document.body.classList.toggle('light-mode',color==='light');
    const meta=document.getElementById('meta-theme-color'); if(meta) meta.content=t.accent;
    document.querySelectorAll('.theme-btn').forEach(b=>b.classList.toggle('active',b.classList.contains('theme-'+color)));
    document.querySelectorAll('.theme-tile').forEach(b=>b.classList.toggle('active',b.dataset.theme===color));
    const wz=document.getElementById('wiz-theme'); if(wz) wz.value=color;
    gymSettings.theme=color;
    if(save&&!window.isDemoMode&&currentUser&&currentUser.uid!=='demo-user'){
        persistSettingsLocal();
        setDoc(doc(db,`gyms/${currentUser.uid}/settings`,'config'),{theme:color},{merge:true}).catch(()=>{});
    }
    if(members.length>0){ renderDashboard(); }
};
window.renderThemePicker=()=>{
    const wrap=document.getElementById('theme-picker'); if(!wrap||wrap.children.length) return;
    Object.entries(GYM_THEMES).forEach(([key,t])=>{
        const b=document.createElement('button'); b.type='button'; b.className='theme-tile'; b.dataset.theme=key;
        b.innerHTML='<span class="theme-swatch" style="background:linear-gradient(135deg,'+t.accent+','+t.card+')"></span>'+esc(t.label);
        b.onclick=()=>window.setTheme(key); wrap.appendChild(b);
    });
};

function setupListeners() {
    // START FIX: Disable listeners in Demo Mode
    if (window.isDemoMode) {
        console.log("Demo Mode: Firebase listeners disabled.");
        return; 
    }
    // END FIX

    unsubscribeHandles.forEach(u=>{try{u();}catch(e){}}); unsubscribeHandles=[];
    const memRef = collection(db, `gyms/${currentUser.uid}/members`);
    unsubscribeHandles.push(onSnapshot(query(memRef, orderBy("joinDate", "desc")), (snap) => {
        members = snap.docs.map(d => ({id:d.id, ...d.data()}));
        renderDashboard();
        renderOverview(); 
        renderMembersList();
        renderAgeCharts();
        renderFitnessList();
    }));
    try{ unsubscribeHandles.push(onSnapshot(collection(db, `gyms/${currentUser.uid}/leads`), (snap) => {
        leads = snap.docs.map(d => ({id:d.id, ...d.data()})); if(window.renderLeads)window.renderLeads();
    }, ()=>{})); }catch(e){}
    const txRef = collection(db, `gyms/${currentUser.uid}/transactions`);
    unsubscribeHandles.push(onSnapshot(query(txRef, orderBy("date", "desc")), (snap) => {
        transactions = snap.docs.map(d => ({id:d.id, ...d.data()}));
        renderDashboard();
        renderOverview();
        renderFinanceList();
    }));
}

// --- NEW FEATURES IMPLEMENTATION ---

// 1. WhatsApp Logic (Enhanced)
window.sendWhatsApp = (phone, name, type, extraData) => {
    let p = phone ? phone.replace(/\D/g,'') : ''; 
    if(p.length===10) p="91"+p;
    if(!p) return alert("Invalid phone number");

    let msg = "";
    
    if (type === 'welcome') {
        msg = `Hi ${name}, Welcome to ${gymSettings.name || 'our gym'}! We are thrilled to have you. Let's start your fitness journey! 💪`;
    } 
    else if (type === 'reminder') {
        // extraData is "Days Remaining" (e.g. 5)
        msg = `Hello ${name}, your gym membership is expiring in ${extraData} days. Please renew to continue your workouts! 🏋️‍♂️`;
    } 
    else if (type === 'expired') {
        // extraData is "Expiry Date" (e.g. 2023-12-01)
        msg = `Hi ${name}, your gym membership expired on ${extraData}. Please renew it to reactivate your access.`;
    } 
    else {
        msg = `Hello ${name}, regarding your gym membership.`;
    }

    window.open(`https://wa.me/${p}?text=${encodeURIComponent(msg)}`, '_blank');
}

// 2. Attendance Logic (Updated: Toggle/Revoke)
window.markAttendance = async (id) => {
    if (window.isDemoMode) return alert("Feature disabled in Demo Mode."); // Demo Check

    const m = members.find(x => x.id === id);
    if(!m) return;
    
    const today = new Date().toISOString().split('T')[0];
    let currentAttendance = m.attendance || [];

    // TOGGLE LOGIC:
    if(currentAttendance.includes(today)) {
        // Revoke (Remove)
        currentAttendance = currentAttendance.filter(d => d !== today);
    } else {
        // Mark (Add)
        currentAttendance.push(today);
    }

    try {
        await updateDoc(doc(db, `gyms/${currentUser.uid}/members`, id), {
            attendance: currentAttendance
        });
        // Feedback is handled by UI update
    } catch(e) {
        console.error("Attendance failed", e);
        alert("Failed to update attendance");
    }
};

// --- FITNESS / BMI LOGIC (Updated for Workout Plans & No Height Update) ---

window.calculateQuickBMI = () => {
    const w = parseFloat(document.getElementById('calc-weight').value);
    const h = parseFloat(document.getElementById('calc-height').value);
    if(!w || !h) return alert("Please enter weight (kg) and height (cm)");
    
    const bmi = (w / ((h/100) * (h/100))).toFixed(1);
    const el = document.getElementById('quick-bmi-result');
    el.innerText = `Result: ${bmi}`;
    
    if(bmi < 18.5) el.style.color = "#facc15"; 
    else if(bmi < 25) el.style.color = "#22c55e"; 
    else el.style.color = "#ef4444"; 
}

function renderFitnessList() {
    const list = document.getElementById('fitness-list-grid');
    if(!list) return;
    list.innerHTML = "";
    if(!members.length){ list.innerHTML='<div style="text-align:center;padding:30px;color:var(--text-muted);">No members yet — add a member to track fitness & BMI here.</div>'; return; }
    members.forEach(m => {
        const photoUrl = safeImgSrc(m.photo);
        
        let bmiDisplay = "No Data";
        // Calculate BMI based on stored stats
        if(m.fitnessStats && m.fitnessStats.currentWeight && m.fitnessStats.startHeight) {
            const w = m.fitnessStats.currentWeight;
            const h = m.fitnessStats.startHeight / 100; // Use startHeight as constant height
            bmiDisplay = "BMI: " + (w / (h*h)).toFixed(1);
        }

        list.innerHTML += `
            <div class="stat-card" style="cursor:pointer;" data-action="fitness" data-id="${esc(m.id)}">
                <img src="${esc(photoUrl)}" style="width:60px; height:60px; border-radius:50%; object-fit:cover; border:2px solid var(--border); margin-bottom:10px;">
                <div class="stat-number" style="font-size:1.1rem;">${esc(m.name)}</div>
                <div class="stat-label" style="margin-bottom:5px;">${esc(m.memberId)}</div>
                <div class="stat-label" style="color:var(--accent); font-weight:bold;">${esc(bmiDisplay)}</div>
            </div>
        `;
    });
}

window.openFitnessModal = (id) => {
    const m = members.find(x => x.id === id);
    if(!m) return;
    selectedFitnessMember = m;

    document.getElementById('fit-id').value = id;
    document.getElementById('fit-name').innerText = m.name;
    document.getElementById('fit-plan').innerText = window.formatPlanDisplay(m.planDuration);
    
    document.getElementById('fit-img').src = safeImgSrc(m.photo);

    const stats = m.fitnessStats || {};
    document.getElementById('fit-start-w').value = stats.startWeight || "";
    document.getElementById('fit-start-h').value = stats.startHeight || "";
    document.getElementById('fit-curr-w').value = stats.currentWeight || "";
    // Note: 'fit-curr-h' is no longer needed/updated, we rely on startHeight

    // LOAD WORKOUT PLAN
    const workoutInput = document.getElementById('fit-workout');
    if(workoutInput) {
        workoutInput.value = m.workoutPlan || ""; 
    }

    calculateFitnessDiff();
    document.getElementById('modal-fitness').style.display = 'flex';
};

window.closeFitnessModal = () => {
    document.getElementById('modal-fitness').style.display = 'none';
};

window.saveFitnessData = async () => {
    if(!selectedFitnessMember) return;
    if (window.isDemoMode) return alert("Saving disabled in Demo Mode.");
    
    // BIOLOGY CHECK: We only track weight changes. Height is static.
    const sw = parseFloat(document.getElementById('fit-start-w').value);
    const sh = parseFloat(document.getElementById('fit-start-h').value); // Acts as the constant height
    const cw = parseFloat(document.getElementById('fit-curr-w').value);

    // SAVE WORKOUT PLAN
    const workoutInput = document.getElementById('fit-workout');
    const workoutPlan = workoutInput ? workoutInput.value : "";

    const newStats = {
        startWeight: sw || null,
        startHeight: sh || null, // Height remains constant
        currentWeight: cw || null,
        currentHeight: sh || null, // Keep current height same as start height
        lastUpdated: new Date()
    };

    try {
        await updateDoc(doc(db, `gyms/${currentUser.uid}/members`, selectedFitnessMember.id), {
            fitnessStats: newStats,
            workoutPlan: workoutPlan
        });
        alert("Fitness profile & Workout plan updated!");
        window.closeFitnessModal();
    } catch(e) {
        console.error("Error saving fitness", e);
        alert("Save failed");
    }
};

window.calculateFitnessDiff = () => {
    const sw = parseFloat(document.getElementById('fit-start-w').value);
    const sh = parseFloat(document.getElementById('fit-start-h').value); // Constant Height
    const cw = parseFloat(document.getElementById('fit-curr-w').value);

    let startBMI = "--";
    if(sw && sh) startBMI = (sw / ((sh/100)**2)).toFixed(1);
    document.getElementById('fit-start-bmi').innerText = `BMI: ${startBMI}`;

    let currBMI = "--";
    // Use Start Height for Current BMI too (since adults don't grow taller)
    if(cw && sh) currBMI = (cw / ((sh/100)**2)).toFixed(1);
    document.getElementById('fit-curr-bmi').innerText = `BMI: ${currBMI}`;

    const resDiv = document.getElementById('fit-diff');
    if(sw && cw) {
        const diff = (cw - sw).toFixed(1);
        const sign = diff > 0 ? "+" : "";
        const color = diff > 0 ? "#ef4444" : "#22c55e"; 
        resDiv.innerHTML = `Weight Change: <span style="color:${color}">${sign}${diff} kg</span>`;
    } else {
        resDiv.innerHTML = "";
    }
};

window.filterFitnessGrid = () => {
    const q = document.getElementById('fitness-search').value.toLowerCase();
    const cards = document.getElementById('fitness-list-grid').children;
    for(let card of cards) {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(q) ? 'flex' : 'none';
    }
};

// --- EXISTING HELPER FUNCTIONS ---
window.formatPlanDisplay = (plan) => {
    if(!plan || typeof plan!=='string') return '';
    if(plan.includes('d')) return plan.replace('d', ' Days');
    if(plan.includes('m')) return plan.replace('m', ' Month' + (parseInt(plan)>1?'s':''));
    if(plan.includes('y')) return plan.replace('y', ' Year' + (parseInt(plan)>1?'s':''));
    return plan + ' Months';
};

window.generateMemberID = (name, phone) => {
    const n = name ? name.replace(/\s/g, '').substring(0, 4).toUpperCase() : 'USER';
    const pStr = phone ? phone.toString().replace(/\D/g, '') : '0000';
    const p = pStr.length >= 4 ? pStr.slice(-4) : pStr.padEnd(4, '0');
    return `GYM${n}${p}`;
};

window.previewImage = async (input) => { if(input.files && input.files[0]){ try{ document.getElementById('preview-img').src = await compressImage(input.files[0],300); }catch(e){ alert(e.message); } } };

window.toggleRowAction = (id) => {
    const row = document.getElementById(`actions-${id}`);
    if (row) {
        if (row.classList.contains('show')) row.classList.remove('show');
        else row.classList.add('show');
    }
};

window.calcExpiry = () => {
    const j = document.getElementById('inp-join').value;
    const plan = document.getElementById('inp-plan').value;
    if(j && plan) {
        const d = new Date(j);
        const val = parseInt(plan);
        if(plan.includes('d')) d.setDate(d.getDate() + val);
        else if(plan.includes('y')) d.setFullYear(d.getFullYear() + val);
        else d.setMonth(d.getMonth() + val);
        document.getElementById('inp-expiry').value = d.toISOString().split('T')[0];
    }
};

window.exportData = (type) => {
    if(window.isDemoMode) return alert('Export is disabled in Demo Mode.');
    let dataToExport = [];
    let filename = '';

    if(type === 'members') {
        if(members.length === 0) return alert("No members to export");
        dataToExport = members.map(m => ({
            MemberID: m.memberId,
            Name: m.name,
            Phone: m.phone,
            Gender: m.gender,
            DOB: m.dob || '',
            Plan: m.planDuration,
            JoinDate: m.joinDate,
            ExpiryDate: m.expiryDate,
            LastPaid: m.lastPaidAmount,
            Status: new Date(m.expiryDate) > new Date() ? 'Active' : 'Expired',
            Attendance: m.attendance ? m.attendance.length : 0
        }));
        filename = 'Gym_Members.csv';
    } else if (type === 'finance') {
        if(transactions.length === 0) return alert("No finance data to export");
        dataToExport = transactions.map(t => ({
            Date: t.date,
            Type: t.type,
            Category: t.category,
            Amount: t.amount,
            Mode: t.mode
        }));
        filename = 'Gym_Finance.csv';
    }

    const headers = Object.keys(dataToExport[0]);
    const csvRows = [headers.map(csvCell).join(',')];
    for (const row of dataToExport) csvRows.push(headers.map(h=>csvCell(row[h])).join(','));

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

window.importMembers = () => {
    if(window.isDemoMode) return alert('Import is disabled in Demo Mode.');
    const input=document.getElementById('import-file'), statusDiv=document.getElementById('import-status');
    if(!input.files || !input.files[0]) return alert("Please select a CSV file first.");
    const reader=new FileReader();
    reader.onload=async function(e){
        const rows=parseCSV(String(e.target.result||''));
        if(rows.length<1) return alert("CSV file appears empty.");
        let start=0;
        if(rows[0].join(',').toLowerCase().includes('name') && rows[0].join(',').toLowerCase().includes('phone')) start=1;
        const fixDate=(d)=>{ d=String(d||'').trim(); if(/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
            const parts=d.split(/[-/]/); return parts.length===3 ? `${parts[2]}-${parts[1].padStart(2,'0')}-${parts[0].padStart(2,'0')}` : ''; };
        const seen=new Set(members.map(m=>`${String(m.phone||'').replace(/\D/g,'')}|${m.dob||''}`));
        const seenIds=new Set(members.map(m=>m.memberId).filter(Boolean));
        let ok=0, skipped=0; statusDiv.innerText="Processing..."; statusDiv.style.color="orange";
        for(let i=start;i<rows.length;i++){
            const cols=rows[i].map(c=>String(c).trim());
            const [name,phone,genderRaw,dobRaw,joinRaw,planRaw,amountRaw,modeRaw]=cols;
            const gender=['Male','Female','Other'].includes(genderRaw)?genderRaw:'Male';
            const dob=fixDate(dobRaw), joinDate=fixDate(joinRaw);
            const plan=/^\d+[dmy]$/.test(planRaw||'')?planRaw:'';
            const amount=validAmount(amountRaw);
            if(!name||!validPhone(phone)||!parseDateOnly(dob)||parseDateOnly(dob)>new Date()||!parseDateOnly(joinDate)||!plan||!amount){skipped++;continue;}
            const dupKey=`${phone.replace(/\D/g,'')}|${dob}`;
            let memberId=window.generateMemberID(name,phone);
            if(seen.has(dupKey)){skipped++;continue;}
            if(seenIds.has(memberId)) memberId=memberId+'-'+Math.floor(Math.random()*900+100);
            try{
                const d=parseDateOnly(joinDate), val=parseInt(plan);
                if(plan.includes('d')) d.setDate(d.getDate()+val);
                else if(plan.includes('y')) d.setFullYear(d.getFullYear()+val);
                else d.setMonth(d.getMonth()+val);
                const expiryDate=d.toISOString().split('T')[0];
                const ref=await addDoc(collection(db,`gyms/${currentUser.uid}/members`),{name,phone,gender,dob,joinDate,planDuration:plan,expiryDate,lastPaidAmount:amount,memberId,createdAt:new Date(),photo:null,attendance:[]});
                await addFinanceEntry(`Imported - ${name}`,amount,modeRaw||'Cash',joinDate,ref.id,plan,expiryDate);
                seen.add(dupKey); seenIds.add(memberId); ok++;
            }catch(err){ console.error('Import row',i,err); skipped++; }
        }
        statusDiv.innerText=`Imported ${ok} members. Skipped ${skipped} invalid/duplicate rows.`;
        statusDiv.style.color=skipped?'orange':'#22c55e'; input.value="";
    };
    reader.readAsText(input.files[0]);
};

// --- REPLACE YOUR EXISTING addFinanceEntry FUNCTION WITH THIS ---
async function addFinanceEntry(category, amount, mode, date, memberId, plan, expiry) {
    if (window.isDemoMode) return;

    // 1. Validate Data
    const safeAmount = parseFloat(amount);
    if (isNaN(safeAmount) || safeAmount <= 0) {
        console.warn("Skipping finance entry: Invalid amount", amount);
        return; 
    }

    console.log("Saving Transaction:", { category, safeAmount, mode, date });

    try {
        await addDoc(collection(db, `gyms/${currentUser.uid}/transactions`), {
            type: 'income',
            category: category,
            amount: safeAmount,
            date: date,
            mode: mode || 'Cash', // Default to Cash if undefined
            memberId: memberId || null,
            snapshotPlan: plan || null,
            snapshotExpiry: expiry || null,
            createdAt: new Date()
        });
        console.log("Transaction saved successfully.");
    } catch(e) {
        console.error("FINANCE SAVE FAILED:", e);
        // This alert will tell you EXACTLY why it's not saving
        alert("⚠️ Member Saved, but Finance Entry Failed!\n\nError: " + e.message);
    }
}

function renderDashboard() {
    renderDashboardPlans();
    if(window.renderActionCenter)window.renderActionCenter();
    if(window.renderMonthlyReport)window.renderMonthlyReport();
    if(window.renderLeads)window.renderLeads();
    const now = new Date().getTime();
    
    const totalRev = computeRevenue(transactions);
    const txExpense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + (Number(b.amount)||0), 0);
    const formatNum = (n) => n >= 1000 ? (n/1000).toFixed(1)+'k' : n;
    
    if(document.getElementById("hero-clients")) {
        document.getElementById("hero-clients").innerText = members.length;
        document.getElementById("hero-revenue").innerText = curSym() + formatNum(totalRev);
        document.getElementById("hero-expense").innerText = curSym() + formatNum(txExpense);
    }

    const getStats = (minMo, maxMo) => {
        const planMembers = members.filter(m => {
            let dur = m.planDuration || "1m";
            let months = 0;
            if(dur.includes('d')) months = 0.5;
            else if(dur.includes('y')) months = parseInt(dur) * 12;
            else months = parseInt(dur);
            return months >= minMo && months < maxMo;
        });
        const total = planMembers.length;
        const active = planMembers.filter(m => new Date(m.expiryDate).getTime() > now).length;
        const pct = total === 0 ? 0 : (active / total) * 100;
        return { active, inactive: total - active, pct };
    };
    
    const updatePlanUI = (id, label, stats) => {
        const container = document.getElementById(`row-${id}`);
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
        const strokeDash = (stats.pct / 100) * 100;
        if(container) {
            container.innerHTML = `
                <div class="plan-left">
                    <div class="donut-svg-wrapper">
                        <svg width="44" height="44" viewBox="0 0 40 40">
                            <circle cx="20" cy="20" r="16" fill="none" stroke="#333" stroke-width="4" />
                            <circle cx="20" cy="20" r="16" fill="none" stroke="${esc(accent)}" stroke-width="4" stroke-dasharray="${strokeDash} 100" transform="rotate(-90 20 20)" style="transition: stroke-dasharray 0.5s ease;" />
                        </svg>
                    </div>
                    <div class="plan-name">${label}</div>
                </div>
                <div class="stat-stack">
                    <div class="stat-pill"><span style="color:#fff">${stats.active}</span></div>
                    <div class="stat-pill"><span style="color:#666">${stats.inactive}</span></div>
                </div>`;
        }
    };
    
    updatePlanUI('platinum', 'Platinum<br>Membership', getStats(12, 99));
    updatePlanUI('gold', 'Gold<br>Membership', getStats(6, 12));
    updatePlanUI('silver', 'Silver<br>Membership', getStats(0, 6));

    updateFinanceChart(totalRev, txExpense);
    renderFilteredDashboardList();
    updateMemberChart();
}

function renderOverview() {
    const gridContainer = document.getElementById("stats-grid-container");
    if(!gridContainer) return;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const formatNum = (n) => n >= 1000 ? (n/1000).toFixed(1)+'k' : n;

    const totalMembers = members.length;
    const activeMembers = members.filter(m => new Date(m.expiryDate) >= now).length;
    const inactiveMembers = totalMembers - activeMembers;

    const newMembers = members.filter(m => {
        const j = new Date(m.joinDate);
        return j.getMonth() === currentMonth && j.getFullYear() === currentYear;
    }).length;

    const pendingMembers = members.filter(m => {
        const d = new Date(m.expiryDate);
        const diffDays = (d - now) / (1000 * 60 * 60 * 24);
        return diffDays >= 0 && diffDays <= 7;
    }).length;

    const overdueMembers = members.filter(m => {
        const d = new Date(m.expiryDate);
        const diffDays = (now - d) / (1000 * 60 * 60 * 24);
        return diffDays > 0 && diffDays <= 30;
    }).length;

    const totalRev = computeRevenue(transactions);
    const totalExp = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + (Number(b.amount)||0), 0);
    const netIncome = totalRev - totalExp;

    gridContainer.innerHTML = `
        <div class="stat-card"><div class="stat-icon-circle icon-blue"><i class="fa-solid fa-users"></i></div><div class="stat-number">${totalMembers}</div><div class="stat-label">Total Members</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-green"><i class="fa-solid fa-user-check"></i></div><div class="stat-number">${activeMembers}</div><div class="stat-label">Active Members</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-red"><i class="fa-solid fa-user-slash"></i></div><div class="stat-number">${inactiveMembers}</div><div class="stat-label">Inactive Members</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-purple"><i class="fa-solid fa-user-plus"></i></div><div class="stat-number">${newMembers}</div><div class="stat-label">New This Month</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-orange"><i class="fa-solid fa-hourglass-half"></i></div><div class="stat-number">${pendingMembers}</div><div class="stat-label">Pending / Follow-up</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-red"><i class="fa-solid fa-bell"></i></div><div class="stat-number">${overdueMembers}</div><div class="stat-label">Recently Overdue</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-green"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="stat-number">${curSym()}${formatNum(totalRev)}</div><div class="stat-label">Total Revenue</div></div>
        <div class="stat-card"><div class="stat-icon-circle icon-teal"><i class="fa-solid fa-scale-balanced"></i></div><div class="stat-number">${curSym()}${formatNum(netIncome)}</div><div class="stat-label">Net Income</div></div>
    `;
}

window.setMemberFilter = (filter) => {
    memberFilterState = filter;
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    if(document.getElementById(`btn-filter-${filter}`)) {
        document.getElementById(`btn-filter-${filter}`).classList.add('active');
    }
    renderFilteredDashboardList();
}

function renderFilteredDashboardList() {
    const list = document.getElementById("dash-member-list");
    if(!list) return;
    list.innerHTML = "";
    
    const now = new Date().getTime();
    
    const sortedMembers = [...members].sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

    const filtered = sortedMembers.filter(m => {
        const isExpired = now > new Date(m.expiryDate).getTime();
        return memberFilterState === 'active' ? !isExpired : isExpired;
    });

    if(filtered.length === 0) {
        list.innerHTML = '<div style="padding:10px; color:#888; text-align:center;">No members found.</div>';
        return;
    }

    filtered.slice(0, 10).forEach(m => {
        const start = new Date(m.joinDate).getTime();
        const end = new Date(m.expiryDate).getTime();
        let pct = ((now - start) / (end - start)) * 100;
        pct = Math.min(Math.max(pct, 0), 100);
        const isExpired = now > end;
        const color = isExpired ? '#ef4444' : getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
        
        list.innerHTML += `
            <div class="dash-row">
                <span>${esc(m.name)}</span>
                <span style="color:${isExpired?'#ef4444':'#22c55e'}">${isExpired?'Expired':'Active'}</span>
                <div class="progress-container"><div class="progress-track"><div class="progress-bar" style="width:${pct}%; background:${color}"></div></div><span class="progress-pct">${Math.floor(pct)}%</span></div>
            </div>`;
    });
}

function updateFinanceChart(rev, exp) {
    const ctx = document.getElementById('financeChart').getContext('2d');
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    
    const isLight = document.body.classList.contains('light-mode');
    const expColor = isLight ? '#333' : '#fff';

    if(financeChartInstance) financeChartInstance.destroy();
    
    financeChartInstance = new Chart(ctx, {
        type: 'bar',
        data: { 
            labels: ['Rev', 'Exp'], 
            datasets: [{ 
                data: [rev, exp], 
                backgroundColor: [accent, expColor], 
                borderRadius: 6, 
                barThickness: 30 
            }] 
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } }, 
            scales: { x: { display: false }, y: { display: false } }, 
            layout: { padding: { top: 20 } } 
        }
    });
}

function updateMemberChart() {
    const ctx = document.getElementById('memberChart').getContext('2d');
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const today = new Date();
    const labels = [], data = [];
    for(let i=5; i>=0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth()-i, 1);
        labels.push(d.toLocaleString('default', { month: 'short' }));
        data.push(members.filter(m => { const j=new Date(m.joinDate); return j.getMonth()===d.getMonth() && j.getFullYear()===d.getFullYear(); }).length);
    }
    if(memberChartInstance) memberChartInstance.destroy();
    memberChartInstance = new Chart(ctx, {
        type: 'bar',
        data: { labels: labels, datasets: [{ data: data, backgroundColor: accent, borderRadius: 4, barThickness: 10 }] },
        options: { responsive: true, maintainAspectRatio: false, layout: { padding: { top: 25 } }, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#888' } }, y: { display: false } } },
        plugins: [dataLabelPlugin] 
    });
}

function renderAgeCharts() {
    const today = new Date();
    
    const isLight = document.body.classList.contains('light-mode');
    const textColor = isLight ? '#000' : '#fff';

    const ageBuckets = ['18-25', '25-40', '40-60', '60+'];
    const genderData = { 'Male': [0, 0, 0, 0], 'Female': [0, 0, 0, 0], 'Other': [0, 0, 0, 0] };
    const statusData = { 'Active': [0, 0, 0, 0], 'Expired': [0, 0, 0, 0] };

    members.forEach(m => {
        if(m.dob) {
            const birthDate = new Date(m.dob);
            let age = today.getFullYear() - birthDate.getFullYear();
            let bucketIndex = 3; 
            if (age >= 18 && age <= 25) bucketIndex = 0;
            else if (age > 25 && age <= 40) bucketIndex = 1;
            else if (age > 40 && age <= 60) bucketIndex = 2;

            const g = m.gender || 'Male'; 
            if(genderData[g] !== undefined) genderData[g][bucketIndex]++;
            else genderData['Other'][bucketIndex]++;

            const isActive = new Date(m.expiryDate) > today;
            if(isActive) statusData['Active'][bucketIndex]++; 
            else statusData['Expired'][bucketIndex]++;
        }
    });

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    
    const ctx1 = document.getElementById('ageCategoryChart');
    if(ctx1) {
        if(ageCategoryChartInstance) ageCategoryChartInstance.destroy();
        ageCategoryChartInstance = new Chart(ctx1.getContext('2d'), {
            type: 'bar',
            data: { 
                labels: ageBuckets, 
                datasets: [
                    { label: 'Male', data: genderData['Male'], backgroundColor: '#60a5fa', stack: 'Stack 0', borderRadius: 4 },
                    { label: 'Female', data: genderData['Female'], backgroundColor: '#f472b6', stack: 'Stack 0', borderRadius: 4 },
                    { label: 'Other', data: genderData['Other'], backgroundColor: '#9ca3af', stack: 'Stack 0', borderRadius: 4 }
                ] 
            },
            options: { 
                indexAxis: 'y', 
                responsive: true, 
                maintainAspectRatio: false, 
                plugins: { legend: {display:true, labels:{color: textColor, boxWidth:10}} }, 
                scales: { 
                    x: { display: false, grid: {display:false} }, 
                    y: { grid: {display:false}, ticks: {color: textColor} } 
                } 
            },
            plugins: [dataLabelPlugin] 
        });
    }

    const ctx2 = document.getElementById('ageStatusChart');
    if(ctx2) {
        if(ageStatusChartInstance) ageStatusChartInstance.destroy();
        ageStatusChartInstance = new Chart(ctx2.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ageBuckets,
                datasets: [
                    { label: 'Active', data: statusData['Active'], backgroundColor: accent, borderRadius: 4, barThickness: 15 },
                    { label: 'Expired', data: statusData['Expired'], backgroundColor: '#333', borderRadius: 4, barThickness: 15 }
                ]
            },
            options: { 
                indexAxis: 'y',
                responsive: true, 
                maintainAspectRatio: false, 
                plugins: { legend: {display:true, labels:{color: textColor, boxWidth:10}} }, 
                scales: { 
                    x: { display: false, grid: {display:false} }, 
                    y: { grid: {display:false}, ticks: {color: textColor} }
                } 
            },
            plugins: [dataLabelPlugin]
        });
    }
}

window.saveMember = async () => {
    // --- DEMO MODE CHECK ---
    if (window.isDemoMode) return alert("Saving is disabled in Demo Mode.");

    const name = document.getElementById('inp-name').value.trim();
    const gender = document.getElementById('inp-gender').value;
    const phone = document.getElementById('inp-phone').value.trim();
    const amount = document.getElementById('inp-amount').value;
    const dob = document.getElementById('inp-dob').value;
    const joinDate = document.getElementById('inp-join').value;
    const payMode = document.getElementById('inp-paymode').value;
    const planDuration = document.getElementById('inp-plan').value;
    const expiryDate = document.getElementById('inp-expiry').value;
    
    const fileInput = document.getElementById('inp-file');
    const file = fileInput.files ? fileInput.files[0] : null;
    
    const amtNum = validAmount(amount);
    if(!name || !dob || !joinDate || !phone) return alert("Please fill Name, Phone, Fees, Join Date and DOB");
    if(!amtNum) return alert("Fees must be a number greater than 0.");
    if(!validPhone(phone)) return alert("Please enter a valid phone number (7-15 digits).");
    if(!parseDateOnly(dob) || parseDateOnly(dob) > new Date()) return alert("Date of birth cannot be in the future.");
    if(!parseDateOnly(joinDate)) return alert("Please enter a valid join date.");
    if(!planDuration || !/^\d+[dmy]$/.test(planDuration)) return alert("Please select a valid plan.");
    if(!parseDateOnly(expiryDate) || parseDateOnly(expiryDate) <= parseDateOnly(joinDate)) return alert("Expiry date must be after the join date.");

    // 1. DUPLICATE CHECKS
    let finalMemberId = window.generateMemberID(name, phone);

    if (!editingMemberId) {
        const qId = query(collection(db, `gyms/${currentUser.uid}/members`), where("memberId", "==", finalMemberId));
        const snapId = await getDocs(qId);
        
        if (!snapId.empty) {
            let isExactDuplicate = false;
            snapId.forEach(doc => {
                const m = doc.data();
                if (m.phone === phone && m.dob === dob) isExactDuplicate = true;
            });

            if (isExactDuplicate) {
                return alert(`STOP: This member already exists!\n(Same Name, Phone, and DOB found)`);
            } else {
                // ID Collision - fix automatically
                finalMemberId = finalMemberId + "-" + Math.floor(Math.random() * 100);
            }
        }
        
        const qPhone = query(collection(db, `gyms/${currentUser.uid}/members`), where("phone", "==", phone));
        const snapPhone = await getDocs(qPhone);
        if (!snapPhone.empty) {
             const existing = snapPhone.docs[0].data();
             if (existing.dob === dob) {
                 return alert(`STOP: Phone number ${phone} is already registered to ${existing.name}!`);
             }
        }
    }

    if (editingMemberId && members.some(m=>m.id!==editingMemberId && String(m.phone||'').replace(/\D/g,'')===phone.replace(/\D/g,'') && m.dob===dob))
        return alert('STOP: Another member with this phone and DOB already exists.');
    // 2. IMAGE PROCESSING
    let photoUrl = null;
    try {
        if (file) {
            photoUrl = await compressImage(file);
        } else {
            const imgPreview = document.getElementById('preview-img');
            const candidate = safeImgSrc(imgPreview.src, null);
            if (candidate && candidate !== PLACEHOLDER_IMG) photoUrl = candidate;
            if (photoUrl && photoUrl.length > 700*1024) alert('Warning: photo is over ~700 KB and may approach Firestore document limits.');
        }
    } catch (uploadError) {
        console.error("Compression failed", uploadError);
    }

    // 3. PREPARE DATA
    const trainer=document.getElementById('inp-trainer')?.value.trim().slice(0,120)||'';
    const dueRaw=Number(document.getElementById('inp-due')?.value||0);
    if(!Number.isFinite(dueRaw)||dueRaw<0) return alert('Balance due cannot be negative.');
    const data = {
        name, gender, phone, dob, joinDate, trainer, dueAmount:dueRaw,
        expiryDate: expiryDate,
        planDuration: planDuration,
        lastPaidAmount: amtNum,
        photo: photoUrl 
    };

    // 4. SAVE TO DATABASE
    try {
        if(editingMemberId) {
            await updateDoc(doc(db, `gyms/${currentUser.uid}/members`, editingMemberId), data);
            editingMemberId = null;
            alert("Member updated successfully!");
        } else {
            data.createdAt = new Date();
            data.memberId = finalMemberId;
            data.attendance = []; 
            
            const docRef = await addDoc(collection(db, `gyms/${currentUser.uid}/members`), data);
            
            // --- CRITICAL FIX: Ensure Transaction is saved ---
            // We await this explicitly to ensure the payment mode is recorded
            await addFinanceEntry(`New Membership - ${data.name}`, amtNum, payMode, joinDate, docRef.id, planDuration, expiryDate);
            
            // --- FIX: CLOSE MODAL NOW (Don't wait for invoice) ---
            window.toggleMemberModal();
            fileInput.value = ""; 

            // 5. INVOICE GENERATION (Safety Block)
            // If this crashes offline, it won't break the app because modal is already closed
            if (window.jspdf) {
                if(confirm("Member Added! Generate Invoice?")) {
                    try {
                        window.generateInvoice(data);
                    } catch(err) {
                        console.error(err);
                        alert("Could not generate PDF. You might be offline and the PDF library isn't cached.");
                    }
                }
            } else {
                alert("Member added! (Invoice skipped - Offline mode)");
            }
            return; // Exit function
        }
        
        // Close modal for Edit case
        window.toggleMemberModal();
        fileInput.value = ""; 

    } catch (e) {
        console.error(e);
        alert("Error saving member: " + e.message);
    }
};

window.renewMember = (id) => {
    const m = members.find(x => x.id === id);
    if(!m) return;

    // 1. Set ID
    const idEl = document.getElementById('renew-id');
    if(idEl) idEl.value = id;

    // 2. Set Name
    const nameEl = document.getElementById('renew-name');
    if(nameEl) nameEl.innerText = m.name;

    // 3. Clear Amount (This is where your error likely was)
    const amountEl = document.getElementById('renew-amount');
    if(amountEl) amountEl.value = ""; 

    // 4. Show Modal
    const modal = document.getElementById('modal-renew');
    if(modal) modal.style.display = 'flex';
    
    // 5. Refresh Dropdown (To ensure plans are loaded)
    if(window.updatePlanDropdowns) window.updatePlanDropdowns();
};

window.closeRenewModal = () => { 
    document.getElementById('modal-renew').style.display = 'none'; 
};

window.confirmRenewal = async () => {
    if (window.isDemoMode) return alert("Disabled in Demo Mode.");

    const id = document.getElementById('renew-id').value;
    const select = document.getElementById('renew-plan');
    const amount = document.getElementById('renew-amount').value;
    const mode = document.getElementById('renew-paymode').value;
    
    if(!validAmount(amount)) return alert("Paid amount must be a number greater than 0.");
    if(!select.value) return alert("Please select a plan.");

    // Extract duration from the selected plan JSON
    let duration = "1m"; // default
    try {
        const data = JSON.parse(select.value);
        duration = data.dur;
    } catch(e) { return alert("Invalid Plan Selected"); }

    const m = members.find(x => x.id === id);
    if(!m) return alert("Member not found.");

    // --- DATE LOGIC START ---
    const today = new Date();
    // Normalize today to midnight to avoid time glitches
    today.setHours(0,0,0,0);

    let currentExpiry = new Date(m.expiryDate);
    // Validate current expiry
    if (isNaN(currentExpiry.getTime())) {
        currentExpiry = new Date(); // Fallback if invalid
        currentExpiry.setDate(currentExpiry.getDate() - 1); // Treat as expired
    } else {
        currentExpiry.setHours(0,0,0,0);
    }

    // Smart Start Date: If active, start after expiry. If expired, start today.
    const startDate = (currentExpiry > today) ? currentExpiry : today;
    
    const d = new Date(startDate);
    const val = parseInt(duration);
    
    // Add Duration
    if(duration.includes('d')) d.setDate(d.getDate() + val);
    else if(duration.includes('y')) d.setFullYear(d.getFullYear() + val);
    else d.setMonth(d.getMonth() + val);
    
    const newExpiry = d.toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    // --- DATE LOGIC END ---

    const discPct=Math.min(90,Math.max(0,Number(document.getElementById('renew-discount')?.value||0)||0));
    const payable=Math.round(parseFloat(amount)*(1-discPct/100)*100)/100;
    if(!validAmount(payable)) return alert('Payable amount after discount must be greater than 0.');
    await updateDoc(doc(db, `gyms/${currentUser.uid}/members`, id), {
        expiryDate: newExpiry, lastPaidAmount: payable, planDuration: duration, dueAmount:0
    });
    await addFinanceEntry(`Renewal - ${m.name}${discPct?` (${discPct}% discount)`:''}`, payable, mode, todayStr, id, duration, newExpiry);

    window.closeRenewModal();
    alert(`Membership Renewed!\nOld Expiry: ${m.expiryDate}\nNew Expiry: ${newExpiry}`);
    
    // Refresh lists
    window.renderMembersList();
};

// --- UPDATED HISTORY LOGIC (DATES + PAYMENTS) ---
window.toggleHistory = async (id) => {
    const panel = document.getElementById(`history-${id}`);
    if(panel.style.display === 'block') { panel.style.display = 'none'; return; }

    panel.style.display = 'block';
    
    // 1. GET ATTENDANCE DATA
    const m = members.find(x => x.id === id);
    const attendanceList = m.attendance || [];
    attendanceList.sort((a, b) => new Date(b) - new Date(a));

    let attendanceHTML = "";
    if(attendanceList.length > 0) {
        attendanceHTML = `
            <div style="margin-bottom:20px; border-bottom:1px solid #333; padding-bottom:15px;">
                <h4 style="color:var(--accent); margin:0 0 10px 0; font-size:1rem; display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-calendar-check"></i> Attendance Log <span style="font-size:0.8rem; color:#888; font-weight:normal;">(${attendanceList.length} Days • 🔥 ${attendanceStreak(attendanceList)}-day streak • ${attendanceList.filter(d=>{const t=new Date();t.setDate(t.getDate()-30);return d>=t.toISOString().split('T')[0];}).length} in last 30 days)</span>
                </h4>
                <div style="max-height:100px; overflow-y:auto; display:flex; flex-wrap:wrap; gap:6px;">
                    ${attendanceList.map(date => `<span style="background:rgba(255,255,255,0.1); color:#fff; padding:4px 8px; border-radius:4px; font-size:0.8rem; border:1px solid #444;">${esc(date)}</span>`).join('')}
                </div>
            </div>`;
    } else {
        attendanceHTML = `<div style="margin-bottom:15px; color:#666; font-size:0.9rem;">No attendance records found.</div>`;
    }

    if (window.isDemoMode) {
        panel.innerHTML = attendanceHTML + '<div style="color:#888;">Transactions hidden in demo.</div>';
        return;
    }

    panel.innerHTML = attendanceHTML + '<div style="color:#aaa; font-size:0.9rem;"><i class="fa-solid fa-spinner fa-spin"></i> Loading Payments...</div>';

    // 2. GET PAYMENT DATA
    const q = query(
        collection(db, `gyms/${currentUser.uid}/transactions`),
        where("memberId", "==", id),
        orderBy("date", "desc")
    );

    try {
        const snap = await getDocs(q);
        
        let paymentHTML = "";
        if(snap.empty) {
            paymentHTML = '<div style="color:#888; font-size:0.9rem;">No payment history found.</div>';
        } else {
            paymentHTML = `
                <h4 style="color:var(--accent); margin:0 0 10px 0; font-size:1rem; display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-money-bill-wave"></i> Payment History
                </h4>
                <table class="history-table" style="width:100%; text-align:left; font-size:0.9rem; border-collapse:collapse;">
                    <thead style="background:rgba(255,255,255,0.05); color:#fff;">
                        <tr><th style="padding:8px;">Date</th><th style="padding:8px;">Category</th><th style="padding:8px;">Amount</th><th style="padding:8px;">Print</th></tr>
                    </thead>
                    <tbody>
            `;
            
            snap.forEach(docSnap => {
                const t = { id: docSnap.id, ...docSnap.data() };
                const safePlan = t.snapshotPlan || '';
                const safeExpiry = t.snapshotExpiry || '';
                let timeStr = "-";
                if(t.createdAt && t.createdAt.seconds) {
                    const dateObj = new Date(t.createdAt.seconds * 1000);
                    timeStr = dateObj.toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'});
                }

                paymentHTML += `
                    <tr style="border-bottom:1px solid #333;">
                        <td style="padding:8px; color:#ccc;">${esc(t.date)}</td>
                        <td style="padding:8px; color:#ccc;">${esc(t.category)}</td>
                        <td style="padding:8px; color:${t.type==='income'?'#22c55e':'#ef4444'}; font-weight:bold;">${esc(curSym())}${esc(t.amount)}</td>
                        <td style="padding:8px;"><i class="fa-solid fa-print" style="cursor:pointer; color:var(--accent);" data-action="print-history" data-id="${esc(id)}" data-txid="${esc(t.id)}" data-time="${esc(timeStr)}"></i></td>
                    </tr>`;
            });
            paymentHTML += `</tbody></table>`;
        }
        
        panel.innerHTML = attendanceHTML + paymentHTML;

    } catch (e) {
        console.error(e);
        panel.innerHTML = attendanceHTML + '<div style="color:#ef4444;">Error loading payments.</div>';
    }
};

window.printHistoryInvoice = (memberId, amount, date, mode, category, plan, expiry, timeStr) => {
    const m = members.find(x => x.id === memberId);
    if (!m) return alert("Member data missing.");

    const tempTransaction = {
        amount: amount,
        date: date,
        mode: mode,
        category: category,
        snapshotPlan: plan,
        snapshotExpiry: expiry,
        timeStr: timeStr 
    };

    window.generateInvoice(m, tempTransaction);
};

window.generateInvoice = async (m, specificTransaction = null) => {
    if (!window.jspdf) return alert("PDF Library not loaded. Please wait or refresh.");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // --- 1. PREPARE DATA ---
    const isHistory = !!specificTransaction;
    const amt = isHistory ? specificTransaction.amount : m.lastPaidAmount;
    const date = isHistory ? specificTransaction.date : new Date().toISOString().split('T')[0];
    const time = isHistory ? (specificTransaction.timeStr || '') : new Date().toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'});
    const mode = isHistory ? specificTransaction.mode : 'Cash';
    const category = isHistory ? specificTransaction.category : 'Membership Fees';
    const rawPlan = (isHistory && specificTransaction.snapshotPlan) ? specificTransaction.snapshotPlan : m.planDuration;
    const rawExpiry = (isHistory && specificTransaction.snapshotExpiry) ? specificTransaction.snapshotExpiry : m.expiryDate;
    
    const planText = window.formatPlanDisplay ? window.formatPlanDisplay(rawPlan) : rawPlan;

    // --- 2. HEADER DESIGN ---
    doc.setFillColor(20, 20, 20); // Dark Header
    doc.rect(0, 0, 210, 25, 'F');
    
    doc.setFontSize(20);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    // USE DYNAMIC GYM NAME
    doc.text(String(gymSettings.name||'GYM').toUpperCase(), 14, 16);

    // Gym logo (uploaded logo wins; bundled logo.png is the fallback)
    try {
        const lg=safeLogoSrc(gymSettings.logo);
        if(lg){
            const fmt=/^data:image\/png/.test(lg)?'PNG':/^data:image\/webp/.test(lg)?'WEBP':'JPEG';
            let w=22,h=22;
            try{ const p=doc.getImageProperties(lg); const r=Math.min(22/p.width,22/p.height); w=p.width*r; h=p.height*r; }catch(e){}
            doc.addImage(lg, fmt, 175+(22-w)/2, 1.5+(22-h)/2, w, h);
        } else {
            const logoImg = new Image(); logoImg.src = 'logo.png';
            doc.addImage(logoImg, 'PNG', 175, 1.5, 22, 22);
        }
    } catch(e) { /* Ignore if no logo */ }

    // --- 3. RECEIPT INFO ---
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Payment Receipt", 14, 35);
    doc.setLineWidth(0.5);
    doc.line(14, 37, 196, 37);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const receiptNo = `REC-${m.memberId}-${Math.floor(Math.random()*1000)}`;
    doc.text(`Receipt #: ${receiptNo}`, 14, 45);
    doc.text(`Date: ${date}  ${time}`, 140, 45);

    // --- 4. DYNAMIC ADDRESS BLOCK ---
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    
    // Auto-split long addresses
    const splitAddress = doc.splitTextToSize([gymSettings.address,gymSettings.city].filter(Boolean).join(', ')||'', 120);
    doc.text(splitAddress, 14, 52);
    
    let currentY = 52 + (splitAddress.length * 4);
    
    doc.text(`Contact: ${gymSettings.phone||''}${gymSettings.email?' | '+gymSettings.email:''}`, 14, currentY);
    currentY += 5;
    if(gymSettings.timings){ currentY+=5; doc.text(`Timings: ${gymSettings.timings}`,14,currentY); }
    currentY+=5; doc.text(`GST/Tax ID: ${gymSettings.taxId||''}`, 14, currentY);

    // --- 5. MEMBER TABLE ---
    doc.autoTable({
        startY: currentY + 10,
        theme: 'grid',
        head: [],
        body: [
            ['Member ID', m.memberId || 'N/A', 'Name', m.name],
            ['Gender', m.gender || 'N/A', 'Phone', m.phone],
            ['Plan', planText, 'Valid Until', rawExpiry],
            ['Payment Mode', mode, 'Amount Paid', `${gymSettings.currency||'INR'} ${amt}`]
        ],
        styles: { fontSize: 10, cellPadding: 3, lineColor: [200, 200, 200], lineWidth: 0.1 },
        columnStyles: {
            0: { fontStyle: 'bold', fillColor: [245, 245, 245], width: 35 },
            1: { width: 60 },
            2: { fontStyle: 'bold', fillColor: [245, 245, 245], width: 35 },
            3: { width: 60 }
        }
    });

    // --- 6. TRANSACTION DETAILS ---
    let finalY = doc.lastAutoTable.finalY + 10;

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Payment Details", 14, finalY);
    
    doc.autoTable({
        startY: finalY + 5,
        head: [['Description', 'Date', 'Mode', 'Amount']],
        body: [[category, `${date}`, mode, `${gymSettings.currency||'INR'} ${amt}`]],
        theme: 'striped',
        headStyles: { fillColor: [20, 20, 20] },
        styles: { fontSize: 9, cellPadding: 3 }
    });

    finalY = doc.lastAutoTable.finalY + 25;

    // --- 7. FOOTER & SIGNATURE ---
    doc.setFontSize(10);
    doc.text("Receiver Sign:", 14, finalY);
    doc.text("Authorized Signature", 150, finalY);
    
    // Add Dynamic Signature Image
    if (gymSettings.signature && safeImgSrc(gymSettings.signature,null) && gymSettings.signature.length > 50) {
        try {
            doc.addImage(gymSettings.signature, 'JPEG', 150, finalY - 15, 40, 15);
        } catch(e) { console.log("Sign render error", e); }
    }

    doc.line(14, finalY + 10, 60, finalY + 10);
    doc.line(150, finalY + 10, 196, finalY + 10);
   
    finalY += 20;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("Note: Fees once paid are not refundable.", 14, finalY);
    doc.text("Computer Generated Receipt.", 14, finalY + 5);

    doc.save(`${m.name}_Receipt.pdf`);
};

window.editMember = (id) => {
    const m = members.find(x => x.id === id); if(!m) return;
    editingMemberId = id;
    document.getElementById('inp-name').value = m.name; 
    document.getElementById('inp-gender').value = m.gender || 'Male'; 
    document.getElementById('inp-phone').value = m.phone; 
    document.getElementById('inp-amount').value = m.lastPaidAmount; 
    document.getElementById('inp-dob').value = m.dob;
    document.getElementById('inp-join').value = m.joinDate; 
    document.getElementById('inp-expiry').value = m.expiryDate; 
    document.getElementById('inp-plan').value = m.planDuration || "1m";
    const tr=document.getElementById('inp-trainer'); if(tr)tr.value=m.trainer||'';
    const du=document.getElementById('inp-due'); if(du)du.value=m.dueAmount||'';
    document.getElementById('preview-img').src = safeImgSrc(m.photo);
    document.getElementById('modal-member').style.display = 'flex';
};

window.deleteMember = async (id) => { 
    if(window.isDemoMode) return alert("Deleting is disabled in Demo Mode.");
    if(confirm("Delete member?")) await deleteDoc(doc(db, `gyms/${currentUser.uid}/members`, id)); 
};

window.saveTransaction = async () => {
    if(window.isDemoMode) return alert("Saving is disabled in Demo Mode.");

    // 1. Get Values
    const type = document.getElementById('tx-type').value; 
    const cat = document.getElementById('tx-category').value; 
    const mode = document.getElementById('tx-paymode').value;
    const amt = parseFloat(document.getElementById('tx-amount').value); 
    const date = document.getElementById('tx-date').value; 

    // 2. Validation
    if(!String(cat||'').trim() || !date) return alert("Please fill all details");
    if(!validAmount(amt)) return alert("Amount must be a number greater than 0.");
    if(!parseDateOnly(date)) return alert("Please enter a valid date.");

    const data = { type, category: cat, amount: amt, date, mode }; 

    try {
        // 3. Check if Editing or New
        if(editingTxId) { 
            // UPDATE Existing
            await updateDoc(doc(db, `gyms/${currentUser.uid}/transactions`, editingTxId), data); 
            alert("Transaction Updated!");
            editingTxId = null; // Reset ID after save
        } else { 
            // CREATE New
            data.createdAt = new Date(); 
            await addDoc(collection(db, `gyms/${currentUser.uid}/transactions`), data); 
            alert("Transaction Saved!");
        } 

        // 4. Close Modal
        window.toggleTxModal(); 
        
        // 5. REFRESH THE UI (Important!)
        // If we are currently on the Records tab, reload it
        if(document.getElementById('view-records').style.display === 'block') {
            window.renderRecordsTab();
        }

    } catch(e) {
        console.error("Save Error:", e);
        alert("Error saving: " + e.message);
    }
};

window.editTransaction = (id) => {
    // 1. Find the transaction in the list
    const t = transactions.find(x => x.id === id); 
    if(!t) return alert("Transaction not found!");

    // 2. Set the global variable so saveTransaction knows what to update
    editingTxId = id; 

    // 3. Fill the Modal Inputs
    document.getElementById('tx-type').value = t.type; 
    document.getElementById('tx-category').value = t.category; 
    document.getElementById('tx-amount').value = t.amount; 
    document.getElementById('tx-date').value = t.date;
    
    // Fill Payment Mode (handle older data that might not have it)
    const modeEl = document.getElementById('tx-paymode');
    if(modeEl) modeEl.value = t.mode || 'Cash';

    // 4. Open the Modal
    const modal = document.getElementById('modal-transaction');
    modal.style.display = 'flex';
};

window.deleteTransaction = async (id) => { 
    if(window.isDemoMode) return alert("Deleting is disabled in Demo Mode.");
    if(confirm("Delete transaction?")) await deleteDoc(doc(db, `gyms/${currentUser.uid}/transactions`, id)); 
};

// --- RENDER MEMBERS (With Blue Badge & Revoke Logic) ---
window.renderMembersList = () => {
    const list = document.getElementById('members-list');
    if(!list) return;
    list.innerHTML = "";

    // 1. Get Search & Filter Values
    const searchQ = document.getElementById('member-search') ? document.getElementById('member-search').value.toLowerCase() : "";
    const filterType = document.getElementById('member-filter-status') ? document.getElementById('member-filter-status').value : "all";
    
    // Date Helpers
    const today = new Date();
    today.setHours(0,0,0,0);
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // 2. FILTER LOGIC (The Core Magic)
    let filteredMembers = members.filter(m => {
        // A. Text Search Check
        const matchesSearch = 
            m.name.toLowerCase().includes(searchQ) || 
            (m.memberId && m.memberId.toLowerCase().includes(searchQ)) || 
            m.phone.includes(searchQ) || (m.trainer&&m.trainer.toLowerCase().includes(searchQ));

        // B. Status Filter Check
        let matchesStatus = true;
        const expDate = new Date(m.expiryDate);
        const joinDate = new Date(m.joinDate);
        
        // Reset hours for accurate date comparison
        expDate.setHours(0,0,0,0);

        if (filterType === 'active') {
            matchesStatus = expDate >= today;
        } 
        else if (filterType === 'expired') {
            matchesStatus = expDate < today;
        } 
        else if (filterType === 'new_month') {
            // Joined in current Month & Year
            matchesStatus = (joinDate.getMonth() === currentMonth && joinDate.getFullYear() === currentYear);
        }
        else if (filterType === 'exp_month') {
            // Expires in current Month & Year
            matchesStatus = (expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear);
        }
        else if (filterType === 'exp_soon') {
            // Expires within next 7 days (including today)
            const diffTime = expDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            matchesStatus = (diffDays >= 0 && diffDays <= 7);
        }

        // Return TRUE only if BOTH match
        return matchesSearch && matchesStatus;
    });

    // 3. Pagination Logic
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage) || 1;
    if (memberPage > totalPages) memberPage = totalPages;
    if (memberPage < 1) memberPage = 1;

    const indicator = document.getElementById('page-indicator-members');
    if(indicator) indicator.innerText = `Page ${memberPage} of ${totalPages}`;

    const start = (memberPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedData = filteredMembers.slice(start, end);

    if (paginatedData.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding:30px; color:#666;">No members found matching filters.</div>`;
        return;
    }

    // 4. Render List Rows
    paginatedData.forEach(m => {
        const expDate = new Date(m.expiryDate);
        const now = new Date();
        now.setHours(0,0,0,0); // Normalize today
        
        const diffTime = expDate - now;
        const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let statusClass = daysLeft < 0 ? 'status-due' : (daysLeft < 5 ? 'status-pending' : 'status-paid');
        let statusText = daysLeft < 0 ? 'Expired' : (daysLeft < 5 ? `Due: ${daysLeft}` : 'Paid');
        
        // Whatsapp Helper
        let waType = daysLeft < 0 ? 'expired' : 'reminder';
        let waData = daysLeft < 0 ? m.expiryDate : daysLeft;

        // Attendance Check
        const todayStr = new Date().toISOString().split('T')[0];
        const isPresentToday = m.attendance && m.attendance.includes(todayStr);
        const attendanceColor = isPresentToday ? '#22c55e' : 'inherit'; 
        
        const photo = safeImgSrc(m.photo);

        list.innerHTML += `
        <div class="member-row" style="flex-wrap: wrap;">
            
            <i class="fa-solid fa-ellipsis-vertical mobile-kebab-btn" data-action="toggle-row" data-id="${esc(m.id)}"></i>
            
            <div class="profile-img-container">
                <img src="${esc(photo)}" class="profile-circle" data-action="edit-member" data-id="${esc(m.id)}">
            </div>
            
            <div class="info-block">
                <div class="member-id-tag">${esc(m.memberId)}</div>
                <div class="name-phone-row"><span class="info-main">${esc(m.name)}</span></div>${m.trainer?`<div class="info-sub">🏋️ Trainer: ${esc(m.trainer)}</div>`:``}${Number(m.dueAmount)>0?`<div class="info-sub" style="color:#f97316;">Balance due: ${esc(curSym())}${esc(m.dueAmount)}</div>`:``}${m.frozenFrom?`<div class="info-sub" style="color:#38bdf8;">❄️ Frozen since ${esc(m.frozenFrom)}</div>`:``}
            </div>
            
            <div class="info-block">
                <div class="info-main" style="color:${daysLeft < 0 ? '#ef4444' : 'inherit'}">Exp: ${esc(m.expiryDate)}</div>
            </div>
            
            <div style="display:flex;flex-direction:column;gap:5px;">
                <span class="status-badge ${statusClass}">${statusText}</span>
                <span style="font-size:0.75rem;color:#fff;background:#3b82f6;padding:2px 6px;border-radius:4px;text-align:center;">
                    ${(m.attendance || []).length} Days
                </span>
            </div>

            <div class="row-actions" id="actions-${esc(m.id)}">
                <div class="icon-btn" data-action="attendance" data-id="${esc(m.id)}" title="Mark Attendance" style="color:${esc(attendanceColor)}">
                    <i class="fa-solid fa-clipboard-check"></i>
                </div>
                <div class="icon-btn" data-action="history" data-id="${esc(m.id)}" title="View History" style="color:var(--accent)">
                    <i class="fa-solid fa-clock-rotate-left"></i>
                </div>
                <div class="icon-btn" data-action="renew" data-id="${esc(m.id)}" title="Renew Membership">
                    <i class="fa-solid fa-arrows-rotate"></i>
                </div>
                <div class="icon-btn" data-action="edit-member" data-id="${esc(m.id)}" title="Edit Details">
                    <i class="fa-solid fa-pen"></i>
                </div>
                <div class="icon-btn" data-action="whatsapp" data-id="${esc(m.id)}" title="Send WhatsApp">
                    <i class="fa-brands fa-whatsapp"></i>
                </div>
                <div class="icon-btn" data-action="id-card" data-id="${esc(m.id)}" title="Download ID Card" style="color:#facc15;">
                    <i class="fa-solid fa-id-card"></i>
                </div>
                <div class="icon-btn" data-action="invoice" data-id="${esc(m.id)}" title="Download Invoice">
                    <i class="fa-solid fa-file-invoice"></i>
                </div>
                ${Number(m.dueAmount)>0?`<div class="icon-btn" data-action="collect-due" data-id="${esc(m.id)}" title="Collect balance due" style="color:#22c55e;"><i class="fa-solid fa-indian-rupee-sign"></i></div>`:``}
                <div class="icon-btn" data-action="freeze" data-id="${esc(m.id)}" title="${m.frozenFrom?'Unfreeze (extends expiry)':'Freeze / pause membership'}">
                    <i class="fa-solid fa-snowflake"></i>
                </div>
                <div class="icon-btn" data-action="delete-member" data-id="${esc(m.id)}" title="Delete Member" style="color:#ef4444;">
                    <i class="fa-solid fa-trash"></i>
                </div>
            </div>

            <div id="history-${esc(m.id)}" class="history-panel" style="display:none; width:100%; flex-basis: 100%; background:#1e293b; padding:20px; border-radius:8px; margin-top:15px; border-top: 1px solid #333; border-left: 5px solid var(--accent); box-shadow: inset 0 0 10px rgba(0,0,0,0.2);"></div>
        </div>
        `;
    });
};

window.renderFinanceList = () => { 
    const list = document.getElementById('finance-list'); 
    
    // Safety Check
    if (!list) {
        /* finance list lives in Records tab; nothing to render here */
        return; 
    }
    
    list.innerHTML = ""; 

    // 1. Sort by Date Descending (Latest First)
    // We use a safe copy [...transactions]
    const sortedData = [...transactions].sort((a, b) => {
        const dateA = new Date(a.date || 0);
        const dateB = new Date(b.date || 0);
        return dateB - dateA; 
    });

    // 2. Pagination Logic
    const totalPages = Math.ceil(sortedData.length / itemsPerPage) || 1;
    if (financePage > totalPages) financePage = totalPages;
    if (financePage < 1) financePage = 1;

    // Update Indicator
    const indicator = document.getElementById('page-indicator-finance');
    if (indicator) indicator.innerText = `Page ${financePage} of ${totalPages}`;

    // Slice Data
    const start = (financePage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedData = sortedData.slice(start, end);

    // Calculate Total Profit (On ALL data)
    let totalProfit = 0;
    sortedData.forEach(t => { totalProfit += (t.type==='income'?1:-1)*(Number(t.amount)||0); });

    // 3. Render
    if (paginatedData.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding:30px; color:#666;">No transactions found.</div>`;
    } else {
        paginatedData.forEach(t => { 
            const modeBadge = t.mode ? `<span style="font-size:0.7rem; background:#333; padding:2px 6px; border-radius:4px; margin-left:5px;">${esc(t.mode)}</span>` : '';
            
            list.innerHTML += `
            <div class="member-card" style="display:flex; justify-content:space-between; align-items:center; border-left: 4px solid ${t.type === 'income' ? '#22c55e' : '#ef4444'}; margin-bottom:10px; padding:15px; background:var(--bg-card); border-radius:8px; border:1px solid var(--border);">
                <div>
                    <span style="font-weight:600; display:block; font-size:1rem;">${esc(t.category)}</span>
                    <small style="color:#888; display:flex; align-items:center; margin-top:4px;">
                        <i class="fa-regular fa-calendar" style="margin-right:5px;"></i> ${esc(t.date)} ${modeBadge}
                    </small>
                </div>
                <div style="display:flex; gap:15px; align-items:center;">
                    <span style="color:${t.type==='income'?'#22c55e':'#ef4444'}; font-weight:bold; font-size:1.1rem;">
                        ${t.type==='income'?'+':'-'} ${esc(curSym())}${esc(t.amount)}
                    </span>
                    <div style="display:flex; gap:10px;">
                        <i class="fa-solid fa-pen" style="cursor:pointer; color:#888" data-action="edit-tx" data-id="${esc(t.id)}"></i>
                        <i class="fa-solid fa-trash" style="cursor:pointer; color:#ef4444" data-action="delete-tx" data-id="${esc(t.id)}"></i>
                    </div>
                </div>
            </div>`; 
        });
    }

    const profitEl = document.getElementById('total-profit');
    if(profitEl) profitEl.innerText = curSym() + totalProfit.toLocaleString(); 
};
window.filterMembers = () => { 
    memberPage = 1; // Reset to first page on search
    renderMembersList(); 
};
window.toggleMemberModal = () => { 
    const el = document.getElementById('modal-member'); 
    if(el.style.display !== 'flex') {
        if(!editingMemberId) {
            document.getElementById('inp-name').value = ""; document.getElementById('inp-phone').value = "";
            document.getElementById('inp-amount').value = ""; document.getElementById('inp-dob').value = "";
            document.getElementById('inp-join').valueAsDate = new Date();
            const img = document.getElementById('preview-img');
            if(img) img.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iIzMzMyIvPjwvc3ZnPg==";
            window.calcExpiry();
        }
    } else { editingMemberId = null; }
    el.style.display = el.style.display==='flex'?'none':'flex'; 
};
window.calcExpiry = () => { const j = document.getElementById('inp-join').value; const plan = document.getElementById('inp-plan').value; if(j && plan) { const d = new Date(j); const val = parseInt(plan); if(plan.includes('d')) d.setDate(d.getDate() + val); else if(plan.includes('y')) d.setFullYear(d.getFullYear() + val); else d.setMonth(d.getMonth() + val); document.getElementById('inp-expiry').value = d.toISOString().split('T')[0]; } };

window.toggleTxModal = () => { 
    const el = document.getElementById('modal-transaction');
    
    // Check if we are opening or closing
    if(el.style.display === 'flex') {
        // CLOSING: Clear the editing ID and form
        el.style.display = 'none';
        editingTxId = null; // <--- CRITICAL FIX
        
        // Clear inputs
        document.getElementById('tx-amount').value = "";
        document.getElementById('tx-category').value = "";
        document.getElementById('tx-date').value = "";
    } else {
        // OPENING
        el.style.display = 'flex';
        // Set default date to today if empty
        if(!document.getElementById('tx-date').value) {
            document.getElementById('tx-date').valueAsDate = new Date();
        }
    }
};

window.changePage = (type, direction) => {
    if (type === 'members') {
        memberPage += direction;
        // Safety check: prevent going below page 1
        if (memberPage < 1) memberPage = 1; 
        renderMembersList();
    } else if (type === 'finance') {
        financePage += direction;
        if (financePage < 1) financePage = 1;
        renderFinanceList();
    }
};
// --- ID CARD GENERATOR ---
window.generateIDCard = (m) => {
    if (!window.jspdf) return alert("PDF Library not loaded.");
    const { jsPDF } = window.jspdf;
    
    // 1. Create PDF with Credit Card Dimensions (Landscape)
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [85.6, 53.98] // Standard ID-1 Card Size
    });

    // --- COLORS ---
    const primaryColor = [20, 20, 20];   // Dark Background
    const accentColor = [249, 115, 22];  // ORANGE Accent (Changed from Red)
    const textColor = [255, 255, 255];   // White Text

    // 2. Draw Background
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 85.6, 53.98, 'F');

    // 3. Draw Header Strip (Orange)
    doc.setFillColor(...accentColor);
    doc.rect(0, 0, 85.6, 10, 'F');

    // 4. Add Dynamic Gym Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    // Center the gym name
    doc.text(String(gymSettings.name||'GYM').toUpperCase(), 42.8, 7, { align: "center" });

    // Gym logo in header strip (uploaded only; keeps card clean otherwise)
    const cardLogo=safeLogoSrc(gymSettings.logo);
    if(cardLogo){
        try{
            const fmt=/^data:image\/png/.test(cardLogo)?'PNG':/^data:image\/webp/.test(cardLogo)?'WEBP':'JPEG';
            let w=8,h=8;
            try{ const p=doc.getImageProperties(cardLogo); const r=Math.min(8/p.width,8/p.height); w=p.width*r; h=p.height*r; }catch(e){}
            doc.addImage(cardLogo, fmt, 2+(8-w)/2, 1+(8-h)/2, w, h);
        }catch(e){}
    }

    // 5. Member Photo (Left Side)
    if (m.photo && safeImgSrc(m.photo,null) && m.photo.length > 100) {
        try {
            doc.addImage(m.photo, 'JPEG', 5, 15, 25, 25);
        } catch (e) {
            doc.setFillColor(50, 50, 50);
            doc.rect(5, 15, 25, 25, 'F');
        }
    } else {
        doc.setFillColor(50, 50, 50);
        doc.rect(5, 15, 25, 25, 'F');
    }

    // 6. Member Details (Right Side) - REORGANIZED FOR PHONE NUMBER
    doc.setTextColor(255, 255, 255);
    const labelX = 35;
    
    // NAME
    doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.text("Name:", labelX, 17);
    doc.setFontSize(9); doc.setFont("helvetica", "bold");
    doc.text(String(m.name||"").toUpperCase(), labelX, 21);

    // ID
    doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.text("Member ID:", labelX, 26);
    doc.setFontSize(9); doc.setFont("helvetica", "bold");
    doc.text(String(m.memberId||""), labelX, 30);

    // PHONE (New Added Field)
    doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.text("Phone:", labelX, 35);
    doc.setFontSize(9); doc.setFont("helvetica", "bold");
    doc.text(m.phone || "", labelX, 39);

    // EXPIRY (Orange Highlight)
    doc.setFontSize(7); doc.setFont("helvetica", "normal");
    doc.setTextColor(200, 200, 200); // Light gray label
    doc.text("Valid Until:", labelX, 44);
    
    doc.setTextColor(...accentColor); // Orange Text
    doc.setFontSize(10); doc.setFont("helvetica", "bold");
    doc.text(String(m.expiryDate||""), labelX + 15, 44);

    // 7. Footer line
    doc.setDrawColor(...accentColor);
    doc.setLineWidth(0.5);
    doc.line(5, 47, 80, 47); 

    // 8. Footer Sign (Gym Phone Removed)
    doc.setFontSize(6);
    doc.setTextColor(150, 150, 150);
    doc.text("Authorized Signature", 75, 52, { align: "right" });

    // Add Signature Image
    if (gymSettings.signature && safeImgSrc(gymSettings.signature,null) && gymSettings.signature.length > 50) {
        try {
            doc.addImage(gymSettings.signature, 'JPEG', 60, 47, 20, 6);
        } catch(e) {}
    }

    doc.save(`${m.name}_ID_Card.pdf`);
};
// ======================================================
// 9. SETTINGS & CONFIGURATION
// ======================================================



// 1. Load Settings on Init


// 2. Update UI inputs with current settings
const str=(v,max=500)=>typeof v==='string'?v.slice(0,max):(v==null?'':String(v).slice(0,max));
function sanitizeSettings(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw)) return null;
    const out={...DEFAULT_GYM_SETTINGS};
    ['name','phone','address','city','email','timings','taxId'].forEach(k=>out[k]=str(raw[k],300).trim());
    out.currency=/^[A-Z]{3}$/.test(raw.currency||'')?raw.currency:'INR';
    out.signature=safeImgSrc(raw.signature,'Sign.jpeg');
    out.logo=safeLogoSrc(raw.logo);
    out.profileSetupComplete=raw.profileSetupComplete===true;
    out.theme=['red','blue','green','orange','violet','emerald','ocean','sunset','light'].includes(raw.theme)?raw.theme:'violet';
    out.plans=Array.isArray(raw.plans)?raw.plans.filter(pl=>pl&&typeof pl==='object'&&str(pl.name).trim()&&/^\d+[dmy]$/.test(pl.duration||'')&&validAmount(pl.price))
        .map(pl=>({id:str(pl.id,64)||String(Date.now()),name:str(pl.name,120).trim(),duration:pl.duration,price:Number(pl.price)})):[];
    return out;
}
function renderGymProfileSummary(){
    const el=document.getElementById('gym-profile-summary'); if(!el) return;
    el.innerHTML='';
    const lg=safeLogoSrc(gymSettings.logo);
    const img=document.createElement('img'); img.src=lg||'logo.png'; img.alt='Gym logo';
    img.style.cssText='width:72px;height:72px;object-fit:contain;border-radius:14px;flex:0 0 auto;';
    const box=document.createElement('div'); box.style.cssText='min-width:0;';
    const name=document.createElement('div'); name.style.cssText='font-size:1.25rem;font-weight:800;';
    name.textContent=gymSettings.name||'Your Gym';
    const lines=[
        [gymSettings.address,gymSettings.city].filter(Boolean).join(', '),
        [gymSettings.phone,gymSettings.email].filter(Boolean).join(' • '),
        gymSettings.timings?('Timings: '+gymSettings.timings):'',
        'Currency: '+(gymSettings.currency||'INR')+' • Plans: '+((gymSettings.plans||[]).length||0)+' • Theme: '+((GYM_THEMES[gymSettings.theme]||{}).label||gymSettings.theme||'')
    ].filter(Boolean);
    box.appendChild(name);
    lines.forEach(t=>{ const d=document.createElement('div');
        d.style.cssText='color:var(--text-muted);margin-top:3px;overflow-wrap:anywhere;'; d.textContent=t; box.appendChild(d); });
    const note=document.createElement('div');
    note.style.cssText='color:var(--text-muted);margin-top:8px;font-size:.88rem;';
    note.textContent='Change anything below — name, logo, address, location, phone, email, timings, currency, plans & prices, theme — then tap Save Changes. Setup is asked only the first time.';
    box.appendChild(note);
    el.append(img,box);
}
function populateSettingsUI(){
    const set=(id,v)=>{const e=document.getElementById(id); if(e)e.value=v||'';};
    set('set-gym-name',gymSettings.name); set('set-gym-phone',gymSettings.phone);
    set('set-gym-address',gymSettings.address); set('set-gym-city',gymSettings.city);
    set('set-gym-email',gymSettings.email); set('set-gym-timings',gymSettings.timings);
    set('set-gym-currency',gymSettings.currency||'INR'); set('set-gym-tax',gymSettings.taxId);
    setLogoPreview('set-logo-preview','set-logo-remove',gymSettings.logo);
    const sig=document.getElementById('set-sign-preview');
    if(sig) sig.src=safeImgSrc(gymSettings.signature,'Sign.jpeg');
    applyGymProfileToUI(); renderGymProfileSummary(); if(window.renderThemePicker)window.renderThemePicker(); if(gymSettings.theme)window.setTheme(gymSettings.theme,false);
}
function updateSettingsUI(){ populateSettingsUI(); }
async function saveSettingsToCloud(){
    persistSettingsLocal(); populateSettingsUI();
    if(window.isDemoMode||!currentUser) return;
    await setDoc(doc(db,`gyms/${currentUser.uid}/settings`,'config'),gymSettings,{merge:true});
}
window.saveGymSettings = async () => {
    if(window.isDemoMode) return alert('Settings are not saved in Demo Mode.');
    const get=id=>document.getElementById(id)?.value.trim()||'';
    const name=get('set-gym-name'), phone=get('set-gym-phone'), email=get('set-gym-email');
    if(!name) return alert('Gym Name is required!');
    if(!validPhone(phone)) return alert('Please enter a valid gym phone number.');
    if(!validEmail(email)) return alert('Please enter a valid email address.');
    const sig=document.getElementById('set-sign-preview')?.src||'Sign.jpeg';
    gymSettings={...gymSettings,name,phone,address:get('set-gym-address'),city:get('set-gym-city'),email,
        timings:get('set-gym-timings'),currency:get('set-gym-currency')||'INR',taxId:get('set-gym-tax'),
        signature:safeImgSrc(sig,'Sign.jpeg'),logo:logoFromPreview('set-logo-preview'),profileSetupComplete:true};
    try{ await saveSettingsToCloud(); alert('✅ Settings Saved! Header, invoices & ID cards will use these details.'); }
    catch(e){ alert('Settings saved on this device, but cloud sync failed: '+e.message); }
};
window.previewSignature = async (input) => {
    if(input.files && input.files[0]){ try{ document.getElementById('set-sign-preview').src=await compressImage(input.files[0],600); }
        catch(e){ alert(e.message); } }
};
// --- FIRST-RUN SETUP WIZARD ---
// Wizard shows ONLY until profileSetupComplete is saved (cloud + local).
// Skip hides it for this browser session only, so it returns next sign-in.
function needsSetupWizard(){
    if(window.isDemoMode||!currentUser||gymSettings.profileSetupComplete) return false;
    const n=String(gymSettings.name||'').trim();
    return !n || n.toUpperCase()==='THE ULTIMATE GYM 2.0';
}
window.maybeShowSetupWizard = () => {
    const modal=document.getElementById('modal-setup-wizard'); if(!modal) return;
    if(!needsSetupWizard() || sessionStorage.getItem('gymWizardSkipped:'+currentUser.uid)){ modal.style.display='none'; return; }
    const set=(id,v)=>{const e=document.getElementById(id); if(e)e.value=v||'';};
    set('wiz-name',gymSettings.name); set('wiz-address',gymSettings.address); set('wiz-city',gymSettings.city);
    set('wiz-phone',gymSettings.phone); set('wiz-email',gymSettings.email||currentUser.email||'');
    set('wiz-timings',gymSettings.timings); set('wiz-currency',gymSettings.currency||'INR');
    setLogoPreview('wiz-logo-preview','wiz-logo-remove',gymSettings.logo);
    if(window.wizardBack) window.wizardBack();
    modal.style.display='flex';
};
window.skipSetupWizard = () => { // skip for this session only; shown again next sign-in until saved
    if(currentUser) sessionStorage.setItem('gymWizardSkipped:'+currentUser.uid,'1');
    document.getElementById('modal-setup-wizard').style.display='none';
};

window.addWizardPlanRow = (plan) => {
    const wrap=document.getElementById('wiz-plans-rows'); if(!wrap) return;
    const row=document.createElement('div'); row.className='wiz-plan-row';
    row.style.cssText='display:grid;grid-template-columns:2fr 1fr 1fr 34px;gap:8px;margin-bottom:8px;align-items:center;';
    const months=plan?(/^(\d+)y$/.test(plan.duration||'')?parseInt(plan.duration)*12:parseInt(plan.duration)||1):'';
    const mk=(type,val,ph,cls)=>{ const i=document.createElement('input'); i.type=type; i.value=val??''; i.placeholder=ph; i.className=cls; i.style.width='100%'; return i; };
    const del=document.createElement('button'); del.type='button'; del.textContent='✕'; del.title='Remove plan';
    del.style.cssText='background:transparent;border:1px solid #555;color:#f87171;border-radius:8px;height:38px;cursor:pointer;';
    del.onclick=()=>row.remove();
    row.append(mk('text',plan?plan.name:'','e.g. Monthly','wiz-plan-name'),
               mk('number',plan?plan.price:'','1000','wiz-plan-price'),
               mk('number',months,'1','wiz-plan-months'), del);
    wrap.appendChild(row);
};
function buildWizardPlanRows(){
    const wrap=document.getElementById('wiz-plans-rows'); if(!wrap) return; wrap.innerHTML='';
    const existing=Array.isArray(gymSettings.plans)?gymSettings.plans:[];
    if(existing.length) existing.forEach(p=>window.addWizardPlanRow(p));
    else [{name:'Monthly',duration:'1m',price:''},{name:'Quarterly',duration:'3m',price:''},{name:'Yearly',duration:'1y',price:''}]
        .forEach(p=>window.addWizardPlanRow(p));
}
function readWizardPlans(){
    const rows=[...document.querySelectorAll('.wiz-plan-row')]; const plans=[];
    for(const r of rows){
        const name=r.querySelector('.wiz-plan-name').value.trim();
        const priceRaw=r.querySelector('.wiz-plan-price').value.trim();
        const monthsRaw=r.querySelector('.wiz-plan-months').value.trim();
        if(!name&&!priceRaw&&!monthsRaw) continue; // blank row ignored
        if(!name) return {error:'Every plan needs a name (or clear the row).'};
        if(!validAmount(priceRaw)) return {error:'Plan "'+name+'": price must be greater than 0.'};
        const months=Number(monthsRaw);
        if(!Number.isInteger(months)||months<1||months>60) return {error:'Plan "'+name+'": duration must be 1–60 months.'};
        plans.push({id:'plan-'+Date.now().toString(36)+'-'+plans.length,name:name.slice(0,120),
            duration:months===12?'1y':months+'m',price:Number(priceRaw)});
    }
    return {plans};
}
window.wizardNext = () => {
    const get=id=>document.getElementById(id)?.value.trim()||'';
    if(!get('wiz-name')) return alert('Gym name is required.');
    if(!validPhone(get('wiz-phone'))) return alert('A valid gym phone number is required.');
    if(!validEmail(get('wiz-email'))) return alert('Please enter a valid email address, or leave it blank.');
    buildWizardPlanRows();
    document.getElementById('wiz-step2').style.display='block';
    document.getElementById('wiz-next-btn').style.display='none';
    document.getElementById('wiz-back-btn').style.display='block';
    document.getElementById('wiz-save-btn').style.display='block';
};
window.wizardBack = () => {
    document.getElementById('wiz-step2').style.display='none';
    document.getElementById('wiz-next-btn').style.display='block';
    document.getElementById('wiz-back-btn').style.display='none';
    document.getElementById('wiz-save-btn').style.display='none';
};
window.saveSetupWizard = async () => {
    if(window.isDemoMode) return alert('Nothing is saved in Demo Mode.');
    const get=id=>document.getElementById(id)?.value.trim()||'';
    const name=get('wiz-name'), phone=get('wiz-phone'), email=get('wiz-email');
    if(!name) return alert('Gym name is required.');
    if(!validPhone(phone)) return alert('A valid gym phone number is required.');
    if(!validEmail(email)) return alert('Please enter a valid email address, or leave it blank.');
    const wp=readWizardPlans(); if(wp.error) return alert(wp.error);
    gymSettings={...gymSettings,name,phone,address:get('wiz-address'),city:get('wiz-city'),email,
        timings:get('wiz-timings'),currency:get('wiz-currency')||'INR',theme:get('wiz-theme')||currentTheme,logo:logoFromPreview('wiz-logo-preview'),plans:wp.plans,profileSetupComplete:true};
    try{ await saveSettingsToCloud(); document.getElementById('modal-setup-wizard').style.display='none';
        if(window.renderSettingsPlans)window.renderSettingsPlans(); if(window.updatePlanDropdowns)window.updatePlanDropdowns();
        alert('🎉 Gym profile saved! You can edit it anytime in Settings.');
    }catch(e){ alert('Profile saved on this device, but cloud sync failed: '+e.message); }
};
// --- BACKUP & RESTORE ---
window.backupDatabase = () => {
    if(window.isDemoMode) return alert('Backup is disabled in Demo Mode.');
    if(members.length===0 && transactions.length===0) return alert('Database is empty!');
    const fullBackup={version:'2.1',timestamp:new Date().toISOString(),gymSettings,members,transactions};
    const blob=new Blob([JSON.stringify(fullBackup,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url; a.download=`GymBackup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    alert('Backup Downloaded! Keep this file safe.');
};
function sanitizeMember(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw)) return null;
    const name=str(raw.name,200).trim(), phone=str(raw.phone,30).trim();
    if(!name||!validPhone(phone)) return null;
    const amt=Number(raw.lastPaidAmount);
    const out={name,phone,gender:['Male','Female','Other'].includes(raw.gender)?raw.gender:'Male',
        dob:parseDateOnly(raw.dob)?raw.dob:'',joinDate:parseDateOnly(raw.joinDate)?raw.joinDate:'',
        expiryDate:parseDateOnly(raw.expiryDate)?raw.expiryDate:'',
        planDuration:/^\d+[dmy]$/.test(raw.planDuration||'')?raw.planDuration:'1m',
        lastPaidAmount:Number.isFinite(amt)&&amt>=0?amt:0,
        memberId:str(raw.memberId,64).trim()||window.generateMemberID(name,phone),
        photo:safeImgSrc(raw.photo,null),
        attendance:Array.isArray(raw.attendance)?raw.attendance.filter(d=>parseDateOnly(d)).slice(0,5000):[],
        createdAt:new Date()};
    if(raw.fitnessStats&&typeof raw.fitnessStats==='object') out.fitnessStats=raw.fitnessStats;
    if(typeof raw.workoutPlan==='string') out.workoutPlan=raw.workoutPlan.slice(0,5000);
    return out; // note: original document id intentionally stripped
}
function sanitizeTransaction(raw,idMap){
    if(!raw||typeof raw!=='object'||Array.isArray(raw)) return null;
    const amount=validAmount(raw.amount);
    if(!amount||!['income','expense'].includes(raw.type)||!parseDateOnly(raw.date)) return null;
    return {type:raw.type,category:str(raw.category,300).trim()||'General',amount,date:raw.date,
        mode:str(raw.mode,50).trim()||'Cash',
        memberId:(raw.memberId&&idMap[raw.memberId])||null,
        snapshotPlan:/^\d+[dmy]$/.test(raw.snapshotPlan||'')?raw.snapshotPlan:null,
        snapshotExpiry:parseDateOnly(raw.snapshotExpiry)?raw.snapshotExpiry:null,createdAt:new Date()};
}
async function runBatched(items,fn){
    let ok=0; const failures=[];
    for(let i=0;i<items.length;i+=50){
        const results=await Promise.allSettled(items.slice(i,i+50).map(fn));
        results.forEach((r,j)=>{ if(r.status==='fulfilled') ok++; else failures.push(r.reason?.message||'unknown error'); });
    }
    return {ok,failures};
}
window.restoreDatabase = () => {
    if(window.isDemoMode) return alert('Restore is disabled in Demo Mode.');
    const input=document.getElementById('restore-file'), status=document.getElementById('restore-status');
    if(!input.files||!input.files[0]) return alert('Please select a .json backup file.');
    if(!confirm('⚠️ DANGER: This will DELETE all current members and transactions and replace them with the backup. Are you sure?')) return;
    const reader=new FileReader();
    reader.onload=async function(e){
        try{
            status.textContent='Reading and validating backup...';
            const backup=JSON.parse(e.target.result);
            if(!backup||!Array.isArray(backup.members)||!Array.isArray(backup.transactions))
                throw new Error('Invalid backup: members and transactions arrays are required.');
            const cleanMembers=backup.members.map(m=>({oldId:m&&m.id,data:sanitizeMember(m)})).filter(x=>x.data);
            const invalidMembers=backup.members.length-cleanMembers.length;
            const cleanSettings=backup.gymSettings?sanitizeSettings(backup.gymSettings):null;
            // 1) Actually delete existing data first
            status.textContent='Deleting current members and transactions...';
            const [memSnap,txSnap]=await Promise.all([
                getDocs(collection(db,`gyms/${currentUser.uid}/members`)),
                getDocs(collection(db,`gyms/${currentUser.uid}/transactions`))]);
            const del=await runBatched([...memSnap.docs,...txSnap.docs],d=>deleteDoc(d.ref));
            // 2) Write backup (new ids; old id fields stripped, tx member links remapped)
            status.textContent=`Restoring ${cleanMembers.length} members...`;
            const idMap={};
            const mRes=await runBatched(cleanMembers,async x=>{
                const ref=await addDoc(collection(db,`gyms/${currentUser.uid}/members`),x.data);
                if(x.oldId) idMap[x.oldId]=ref.id; });
            const cleanTx=backup.transactions.map(t=>sanitizeTransaction(t,idMap)).filter(Boolean);
            const invalidTx=backup.transactions.length-cleanTx.length;
            status.textContent=`Restoring ${cleanTx.length} transactions...`;
            const tRes=await runBatched(cleanTx,t=>addDoc(collection(db,`gyms/${currentUser.uid}/transactions`),t));
            if(cleanSettings){ gymSettings={...gymSettings,...cleanSettings}; await saveSettingsToCloud(); }
            const failures=[...del.failures,...mRes.failures,...tRes.failures];
            const summary=`Restored ${mRes.ok}/${cleanMembers.length} members and ${tRes.ok}/${cleanTx.length} transactions; deleted ${del.ok} old records.`+
                (invalidMembers||invalidTx?` Skipped ${invalidMembers} invalid members and ${invalidTx} invalid transactions.`:'');
            if(failures.length){
                status.textContent=`⚠️ Partial restore: ${summary} ${failures.length} operation(s) failed (first: ${failures[0]}). Your data may be incomplete — check before continuing.`;
                status.style.color='#ef4444';
            }else{
                status.textContent='✅ '+summary; status.style.color='#22c55e';
            }
            populateSettingsUI(); if(window.renderSettingsPlans)window.renderSettingsPlans(); if(window.updatePlanDropdowns)window.updatePlanDropdowns();
        }catch(err){ console.error(err); status.textContent='Error: '+err.message; status.style.color='#ef4444'; }
    };
    reader.readAsText(input.files[0]);
};
// --- LOAD SETTINGS (per-UID cache, then cloud) ---
window.loadGymSettings = async () => {
    localStorage.removeItem('gymConfig'); // legacy un-keyed cache: never reuse across accounts
    if(window.isDemoMode){ populateSettingsUI(); if(window.renderSettingsPlans)window.renderSettingsPlans(); if(window.updatePlanDropdowns)window.updatePlanDropdowns(); return; }
    if(!currentUser) return;
    const uid=currentUser.uid, key=gymConfigKey();
    try{ const saved=key&&localStorage.getItem(key); if(saved){ const parsed=sanitizeSettings(JSON.parse(saved)); if(parsed) gymSettings=parsed; } }catch(e){}
    try{
        const snap=await getDocs(collection(db,`gyms/${uid}/settings`));
        const cfg=snap.docs.find(d=>d.id==='config')||snap.docs[0];
        if(cfg){ const parsed=sanitizeSettings(cfg.data()); if(parsed) gymSettings={...gymSettings,...parsed}; }
        if(currentUser && currentUser.uid===uid) persistSettingsLocal();
    }catch(e){ console.warn('Cloud settings sync failed, using local.',e); }
    if(!currentUser||currentUser.uid!==uid) return; // account changed mid-load
    populateSettingsUI();
    if(window.renderSettingsPlans)window.renderSettingsPlans();
    if(window.updatePlanDropdowns)window.updatePlanDropdowns();
    window.maybeShowSetupWizard();
};

// ======================================================
// 13. RECORDS TAB (Detailed History)
// ======================================================

// Initialize Dates on Load (Default to Current Month)
window.initRecordsDates = () => {
    // 1. Populate Years
    window.initYearDropdown();

    // 2. Set Default Period
    const dropdown = document.getElementById('period-select');
    if(dropdown) {
        dropdown.value = "this_month";
        window.applyRecordPeriod();
    }
};

window.renderRecordsTab = () => {
    const list = document.getElementById('records-list-container');
    if(!list) return;
    list.innerHTML = "";

    // 1. Get Input Values (Including New Type Filter)
    const fromDate = document.getElementById('rec-date-from').value;
    const toDate = document.getElementById('rec-date-to').value;
    const searchQ = document.getElementById('rec-search').value.toLowerCase();
    
    // NEW: Get Type Filter Value ('all', 'income', 'expense')
    const typeFilter = document.getElementById('rec-type-filter') ? document.getElementById('rec-type-filter').value : 'all';

    // 2. Filter Logic
    let filtered = transactions.filter(t => {
        const tDate = t.date; 
        
        // Date Check
        const isAfterStart = !fromDate || tDate >= fromDate;
        const isBeforeEnd = !toDate || tDate <= toDate;
        
        // Search Check
        const matchesSearch = 
            (t.category && t.category.toLowerCase().includes(searchQ)) || 
            (t.amount && t.amount.toString().includes(searchQ)) ||
            (t.mode && t.mode.toLowerCase().includes(searchQ));

        // NEW: Type Check
        const matchesType = (typeFilter === 'all') || (t.type === typeFilter);

        // Return TRUE only if ALL conditions match
        return isAfterStart && isBeforeEnd && matchesSearch && matchesType;
    });

    // 3. Sort (Strict Newest First)
    filtered.sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA; 
    });

    // 4. Calculate Totals (Based on filtered view)
    let inc = 0, exp = 0;
    filtered.forEach(t => {
        if(t.type === 'income') inc += Number(t.amount)||0; else exp += Number(t.amount)||0;
    });

    // Update Top Cards
    document.getElementById('rec-total-inc').innerText = `${curSym()}${inc.toLocaleString()}`;
    document.getElementById('rec-total-exp').innerText = `${curSym()}${exp.toLocaleString()}`;
    const bal = inc - exp;
    const balEl = document.getElementById('rec-total-bal');
    balEl.innerText = `${curSym()}${bal.toLocaleString()}`;
    balEl.style.color = bal >= 0 ? '#22c55e' : '#ef4444';

    // 5. Render List
    if(filtered.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding:40px; color:#666; font-style:italic;">No records found.</div>`;
        return;
    }

    filtered.forEach(t => {
        const isInc = t.type === 'income';
        const color = isInc ? '#22c55e' : '#ef4444';
        const sign = isInc ? '+' : '-';
        const modeBadge = t.mode ? `<span style="font-size:0.7rem; background:#333; color:#ccc; padding:2px 6px; border-radius:4px; margin-left:8px;">${esc(t.mode)}</span>` : '';
        
        const dateObj = new Date(t.date);

        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:15px; border-bottom:1px solid #333; background:var(--bg-card);">
                
                <div style="display:flex; align-items:center; gap:15px; flex:1;">
                    <div style="background:var(--bg-body); border:1px solid var(--border); padding:5px 10px; border-radius:6px; text-align:center; min-width:50px;">
                        <div style="font-size:0.7rem; color:#888; text-transform:uppercase;">${dateObj.toLocaleDateString('en-US', {weekday:'short'})}</div>
                        <div style="font-size:0.9rem; font-weight:bold; color:var(--text-main);">${dateObj.getDate()}</div>
                    </div>

                    <div>
                        <div style="font-size:1rem; color:var(--text-main); font-weight:500;">
                            ${esc(t.category)} ${modeBadge}
                        </div>
                        <div style="font-size:0.8rem; color:#666; margin-top:3px;">
                            ${esc(t.date)}
                        </div>
                    </div>
                </div>

                <div style="text-align:right;">
                    <div style="font-weight:bold; color:${color}; font-size:1.1rem;">
                        ${sign} ${esc(curSym())}${esc(t.amount)}
                    </div>
                    <div style="display:flex; gap:12px; justify-content:flex-end; margin-top:5px;">
                        <i class="fa-solid fa-pen" style="font-size:0.8rem; color:#888; cursor:pointer;" data-action="edit-tx" data-id="${esc(t.id)}"></i>
                        <i class="fa-solid fa-trash" style="font-size:0.8rem; color:#ef4444; cursor:pointer;" data-action="delete-tx" data-id="${esc(t.id)}"></i>
                    </div>
                </div>

            </div>
        `;
    });
};

// Auto-Run Init
setTimeout(() => {
    window.initRecordsDates();
}, 1000);
// ======================================================
// 14. PERIOD SELECTOR LOGIC
// ======================================================

window.applyRecordPeriod = () => {
    const dropdown = document.getElementById('period-select');
    const yearDropdown = document.getElementById('year-select'); // Get Year Dropdown
    const fromEl = document.getElementById('rec-date-from');
    const toEl = document.getElementById('rec-date-to');

    if (!dropdown || !fromEl || !toEl || !yearDropdown) return;

    const period = dropdown.value;
    
    // USE SELECTED YEAR (Fallback to current year if something fails)
    const selectedYear = parseInt(yearDropdown.value) || new Date().getFullYear();
    const today = new Date();

    // Helper for formatting
    const formatDate = (date) => {
        const offset = date.getTimezoneOffset();
        const adjusted = new Date(date.getTime() - (offset * 60 * 1000));
        return adjusted.toISOString().split('T')[0];
    };

    let start, end;

    if (period === 'all_time') {
        fromEl.value = "";
        toEl.value = "";
        window.renderRecordsTab();
        return;
    } 
    else if (period === 'this_month') {
        // Special Case: "This Month" usually implies the *current actual month*,
        // but if user changed the Year to 2023, maybe they want "Current Month of 2023"?
        // Let's keep it simple: "This Month" means current calendar month.
        // If they want Jan 2023, they should pick "January" + "2023".
        start = new Date(today.getFullYear(), today.getMonth(), 1);
        end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    } 
    else if (period === 'week') {
        start = new Date(today);
        start.setDate(today.getDate() - today.getDay());
        end = new Date(today);
    }
    // QUARTERS
    else if (period === 'q1') { start = new Date(selectedYear, 0, 1); end = new Date(selectedYear, 3, 0); }
    else if (period === 'q2') { start = new Date(selectedYear, 3, 1); end = new Date(selectedYear, 6, 0); }
    else if (period === 'q3') { start = new Date(selectedYear, 6, 1); end = new Date(selectedYear, 9, 0); }
    else if (period === 'q4') { start = new Date(selectedYear, 9, 1); end = new Date(selectedYear, 12, 0); }
    
    // SPECIFIC MONTHS (0 = Jan, 1 = Feb, etc.)
    else if (!isNaN(parseInt(period))) {
        const month = parseInt(period);
        start = new Date(selectedYear, month, 1);
        end = new Date(selectedYear, month + 1, 0);
    }

    if (start && end) {
        fromEl.value = formatDate(start);
        toEl.value = formatDate(end);
        window.renderRecordsTab();
    }
};
window.initYearDropdown = () => {
    const sel = document.getElementById('year-select');
    if(!sel) return;
    
    sel.innerHTML = "";
    const currentYear = new Date().getFullYear();
    
    // Add years: Current Year - 5  to  Current Year + 1
    for(let y = currentYear - 4; y <= currentYear + 1; y++) {
        const opt = document.createElement('option');
        opt.value = y;
        opt.innerText = y;
        if(y === currentYear) opt.selected = true; // Auto-select current year
        sel.appendChild(opt);
    }
};

// ======================================================
// PLAN MANAGEMENT & SNAPSHOT LOGIC
// ======================================================

// 1. ADD PLAN: Saves to Firestore
window.addPlan = async () => {
    if(window.isDemoMode) return alert('Plans are not saved in Demo Mode.');
    const name = document.getElementById('new-plan-name').value.trim();
    const dur = document.getElementById('new-plan-dur').value;
    const price = document.getElementById('new-plan-price').value;

    if (!name) return alert("Please enter a Plan Name");
    if (!validAmount(price)) return alert("Plan price must be a number greater than 0.");
    if (!/^\d+[dmy]$/.test(dur||'')) return alert("Please select a valid plan duration.");

    const newPlan = { id: Date.now().toString(), name, duration: dur, price: parseFloat(price) };

    // Get current settings, add new plan, save back
    if (!gymSettings.plans) gymSettings.plans = [];
    gymSettings.plans.push(newPlan);

    try {
        await setDoc(doc(db, `gyms/${currentUser.uid}/settings`, 'config'), gymSettings, {merge:true}); persistSettingsLocal();
        
        // Clear inputs
        document.getElementById('new-plan-name').value = "";
        document.getElementById('new-plan-price').value = "";
        
        // Refresh UI
        window.renderSettingsPlans(); 
        window.updatePlanDropdowns(); // Update the Member Modal list too
        alert("Plan Added Successfully!");
    } catch (e) {
        console.error(e);
        alert("Error saving plan");
    }
};

// 2. RENDER PLANS: Shows them in Settings Table
window.renderSettingsPlans = () => {
    renderDashboardPlans();
    const list = document.getElementById('settings-plan-list');
    if (!list) return;
    list.innerHTML = "";

    const plans = gymSettings.plans || [];

    if (plans.length === 0) {
        list.innerHTML = `<tr><td colspan="4" style="padding:20px; text-align:center; color:#666;">No plans added yet.</td></tr>`;
        return;
    }

    plans.forEach(p => {
        // Format duration text (e.g., "1m" -> "1 Month")
        const durText = planDurationText(p.duration);
        
        list.innerHTML += `
            <tr style="border-bottom:1px solid #333;">
                <td style="padding:12px; font-weight:bold;">${esc(p.name)}</td>
                <td style="padding:12px; color:#aaa;">${esc(durText)}</td>
                <td style="padding:12px; color:#22c55e;">${esc(curSym())}${esc(p.price)}</td>
                <td style="padding:12px; text-align:right;">
                    <button data-action="delete-plan" data-id="${esc(p.id)}" style="background:#ef4444; border:none; color:white; padding:5px 10px; border-radius:5px; cursor:pointer;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
};

// 3. DELETE PLAN
window.deletePlan = async (id) => {
    if(window.isDemoMode) return alert('Plans are not saved in Demo Mode.');
    if (!confirm("Delete this plan?")) return;
    gymSettings.plans = gymSettings.plans.filter(p => p.id !== id);
    await setDoc(doc(db, `gyms/${currentUser.uid}/settings`, 'config'), gymSettings, {merge:true}); persistSettingsLocal();
    window.renderSettingsPlans();
    window.updatePlanDropdowns();
};

// 4. UPDATE DROPDOWN: Populates "Quick Select" in Member Modal
window.updatePlanDropdowns = () => {
    // 1. Target BOTH dropdowns
    const targets = ['quick-plan-select', 'renew-plan'];
    const plans = gymSettings.plans || [];

    targets.forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;

        // Reset with default option
        const defaultText = id === 'renew-plan' ? '-- Select Plan --' : '-- Quick Select (Optional) --';
        select.innerHTML = `<option value="">${defaultText}</option>`;

        plans.forEach(p => {
            const opt=document.createElement('option');
            opt.value=JSON.stringify({ dur: p.duration, price: p.price });
            opt.textContent=`${p.name} - ${curSym()}${p.price}`;
            select.appendChild(opt);
        });
    });
};

// 5. APPLY PLAN (THE SNAPSHOT LOGIC)
// This runs when you select a plan in the Member Modal
window.applyQuickPlan = () => {
    const select = document.getElementById('quick-plan-select');
    const val = select.value;

    if (!val) return; // If they selected "Select Plan", do nothing

    const data = JSON.parse(val); // Get {dur: "1m", price: 3000}

    // A. Auto-fill Duration
    const planEl = document.getElementById('inp-plan');
    if (planEl) {
        if(![...planEl.options].some(o=>o.value===data.dur)){ const o=document.createElement('option');
            o.value=data.dur; o.textContent=planDurationText(data.dur); planEl.appendChild(o); }
        planEl.value = data.dur;
        // Trigger calculation of expiry date
        if (window.calcExpiry) window.calcExpiry(); 
    }

    // B. Auto-fill Price (CRITICAL STEP)
    // We COPY the price value into the input field.
    // When you click "Save Member", the system saves THIS number.
    // It does NOT link back to the plan settings.
    const amtEl = document.getElementById('inp-amount');
    if (amtEl) amtEl.value = data.price;
};

// Add this to app.js if missing
window.applyRenewPlan = () => {
    const select = document.getElementById('renew-plan');
    const val = select.value;
    
    if (!val) return; 

    try {
        // The value is stored as a JSON string like: {"dur":"1m","price":3000}
        const data = JSON.parse(val); 
        
        // Target the "Amount to Pay" input
        const amtEl = document.getElementById('renew-amount');
        if (amtEl) { amtEl.value = data.price; if(window.applyRenewDiscount)window.applyRenewDiscount(); }
    } catch(e) {
        console.error("Error parsing plan data", e);
    }
};

// ======================================================
// ACTION CENTER / REPORT / LEADS / FREEZE / DISCOUNT
// ======================================================
const waLink=(phone,msg)=>{ let p=String(phone||'').replace(/\D/g,''); if(p.length===10)p='91'+p;
    return p?`https://wa.me/${p}?text=${encodeURIComponent(msg)}`:null; };
function attendanceStreak(list){
    const set=new Set(list||[]); let streak=0; const d=new Date(); d.setHours(0,0,0,0);
    if(!set.has(d.toISOString().split('T')[0])) d.setDate(d.getDate()-1);
    while(set.has(d.toISOString().split('T')[0])){ streak++; d.setDate(d.getDate()-1); }
    return streak;
}
window.renderActionCenter=()=>{
    const wrap=document.getElementById('action-center-list'); if(!wrap) return; wrap.innerHTML='';
    const today=new Date(); today.setHours(0,0,0,0);
    const rows=[];
    members.forEach(m=>{
        const exp=parseDateOnly(m.expiryDate); const days=exp?Math.round((exp-today)/86400000):null;
        if(days!==null&&days>=0&&days<=7) rows.push({icon:'⏰',text:`${m.name} — expires in ${days} day${days===1?'':'s'} (${m.expiryDate})`,
            link:waLink(m.phone,`Hello ${m.name}, your ${gymSettings.name||'gym'} membership expires in ${days} days (${m.expiryDate}). Please renew to continue! 🏋️`)});
        if(Number(m.dueAmount)>0) rows.push({icon:'💰',text:`${m.name} — balance due ${curSym()}${Number(m.dueAmount).toLocaleString('en-IN')}`,
            link:waLink(m.phone,`Hello ${m.name}, a balance of ${curSym()}${m.dueAmount} is pending at ${gymSettings.name||'our gym'}. Please clear it at your convenience. Thank you!`)});
        const dob=parseDateOnly(m.dob);
        if(dob){ const next=new Date(today.getFullYear(),dob.getMonth(),dob.getDate());
            if(next<today) next.setFullYear(next.getFullYear()+1);
            const bd=Math.round((next-today)/86400000);
            if(bd<=7) rows.push({icon:'🎂',text:`${m.name} — birthday ${bd===0?'today':bd===1?'tomorrow':'in '+bd+' days'}`,
                link:waLink(m.phone,`Happy Birthday ${m.name}! 🎂 Wishing you a strong and healthy year from ${gymSettings.name||'our gym'}!`)}); }
    });
    if(!rows.length){ wrap.innerHTML='<p style="color:#888;margin:4px 0;">All clear — nothing expiring, no birthdays, no dues this week. ✅</p>'; return; }
    rows.slice(0,20).forEach(r=>{
        const div=document.createElement('div'); div.className='action-row';
        const span=document.createElement('span'); span.textContent=r.icon+' '+r.text; div.appendChild(span);
        if(r.link){ const a=document.createElement('a'); a.href=r.link; a.target='_blank'; a.rel='noopener';
            a.className='btn-sm wa-btn'; a.textContent='WhatsApp'; div.appendChild(a); }
        wrap.appendChild(div);
    });
};
function monthlyReportData(){
    const el=document.getElementById('report-month');
    const now=new Date(); const ym=(el&&el.value)||`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
    if(el&&!el.value) el.value=ym;
    const txs=transactions.filter(t=>String(t.date||'').startsWith(ym));
    const income=txs.filter(t=>t.type==='income').reduce((s,t)=>s+(Number(t.amount)||0),0);
    const expense=txs.filter(t=>t.type==='expense').reduce((s,t)=>s+(Number(t.amount)||0),0);
    const newMembers=members.filter(m=>String(m.joinDate||'').startsWith(ym)).length;
    const renewals=txs.filter(t=>String(t.category||'').startsWith('Renewal')).length;
    return {ym,income,expense,net:income-expense,newMembers,renewals,txCount:txs.length};
}
window.renderMonthlyReport=()=>{
    const body=document.getElementById('monthly-report-body'); if(!body) return;
    const r=monthlyReportData();
    const items=[['Revenue',curSym()+r.income.toLocaleString('en-IN')],['Expenses',curSym()+r.expense.toLocaleString('en-IN')],
        ['Net',curSym()+r.net.toLocaleString('en-IN')],['New members',r.newMembers],['Renewals',r.renewals],['Transactions',r.txCount]];
    body.innerHTML=items.map(([k,v])=>`<div class="report-tile"><div class="report-val">${esc(v)}</div><div class="report-key">${esc(k)}</div></div>`).join('')
        +(r.txCount?'':'<p style="color:var(--text-muted);margin:6px 0;width:100%;">No transactions in '+esc(r.ym)+' yet — figures above are zero for this month. Pick another month or add entries in Records.</p>');
};
window.downloadMonthlyReport=()=>{
    if(window.isDemoMode) return alert('Report download is disabled in Demo Mode.');
    const r=monthlyReportData();
    const rows=[['Gym',gymSettings.name||''],['Month',r.ym],['Revenue',r.income],['Expenses',r.expense],['Net',r.net],
        ['New members',r.newMembers],['Renewals',r.renewals],['Transactions',r.txCount],[],
        ['Date','Type','Category','Amount','Mode'],
        ...transactions.filter(t=>String(t.date||'').startsWith(r.ym)).map(t=>[t.date,t.type,t.category,t.amount,t.mode||''])];
    const csv=rows.map(row=>row.map(csvCell).join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
    const a=document.createElement('a'); a.href=url; a.download=`GymReport_${r.ym}.csv`; a.click(); URL.revokeObjectURL(url);
};
window.renderLeads=()=>{
    const wrap=document.getElementById('leads-list'); if(!wrap) return; wrap.innerHTML='';
    if(!leads.length){ wrap.innerHTML='<p style="color:#888;margin:4px 0;">No enquiries yet — add walk-ins and calls here so nobody is forgotten.</p>'; return; }
    leads.forEach(l=>{
        const div=document.createElement('div'); div.className='action-row';
        const span=document.createElement('span');
        span.textContent=`${l.name||''} • ${l.phone||''}${l.interest?' • '+l.interest:''}`;
        div.appendChild(span);
        const link=waLink(l.phone,`Hello ${l.name||''}, thanks for enquiring at ${gymSettings.name||'our gym'}! Would you like a free trial session? 🏋️`);
        if(link){ const a=document.createElement('a'); a.href=link; a.target='_blank'; a.rel='noopener';
            a.className='btn-sm wa-btn'; a.textContent='WhatsApp'; div.appendChild(a); }
        const conv=document.createElement('button'); conv.className='btn-sm'; conv.textContent='➕ Member';
        conv.title='Convert lead to member'; conv.dataset.action='convert-lead'; conv.dataset.id=l.id; div.appendChild(conv);
        const del=document.createElement('button'); del.className='btn-sm'; del.textContent='✕'; del.title='Remove lead';
        del.dataset.action='delete-lead'; del.dataset.id=l.id; div.appendChild(del);
        wrap.appendChild(div);
    });
};
window.addLead=async()=>{
    const name=document.getElementById('lead-name').value.trim().slice(0,120);
    const phone=document.getElementById('lead-phone').value.trim();
    const interest=document.getElementById('lead-interest').value.trim().slice(0,120);
    if(!name||!validPhone(phone)) return alert('Enter lead name and a valid phone number.');
    const lead={name,phone,interest,createdAt:new Date().toISOString().split('T')[0]};
    if(window.isDemoMode){ leads=[{id:'demo-'+Date.now(),...lead},...leads]; window.renderLeads(); return alert('Demo lead added (not saved).'); }
    await addDoc(collection(db,`gyms/${currentUser.uid}/leads`),lead);
    document.getElementById('lead-name').value=''; document.getElementById('lead-phone').value=''; document.getElementById('lead-interest').value='';
};
window.deleteLead=async(id)=>{
    if(window.isDemoMode){ leads=leads.filter(l=>l.id!==id); window.renderLeads(); return; }
    if(confirm('Remove this lead?')) await deleteDoc(doc(db,`gyms/${currentUser.uid}/leads`,id));
};
window.toggleFreeze=async(id)=>{
    if(window.isDemoMode) return alert('Freeze is disabled in Demo Mode.');
    const m=members.find(x=>String(x.id)===String(id)); if(!m) return;
    const todayStr=new Date().toISOString().split('T')[0];
    if(m.frozenFrom){
        const frozenDays=Math.max(0,Math.round((parseDateOnly(todayStr)-parseDateOnly(m.frozenFrom))/86400000));
        const exp=parseDateOnly(m.expiryDate); if(exp) exp.setDate(exp.getDate()+frozenDays);
        const newExpiry=exp?exp.toISOString().split('T')[0]:m.expiryDate;
        await updateDoc(doc(db,`gyms/${currentUser.uid}/members`,id),{frozenFrom:null,expiryDate:newExpiry});
        alert(`❄️ ${m.name} unfrozen. Expiry extended by ${frozenDays} days to ${newExpiry}.`);
    }else{
        if(!confirm(`Freeze ${m.name}'s membership from today? Expiry will extend by the frozen days when unfrozen.`)) return;
        await updateDoc(doc(db,`gyms/${currentUser.uid}/members`,id),{frozenFrom:todayStr});
        alert(`❄️ ${m.name} frozen from ${todayStr}.`);
    }
};
window.applyRenewDiscount=()=>{
    const amt=Number(document.getElementById('renew-amount')?.value||0);
    const pct=Math.min(90,Math.max(0,Number(document.getElementById('renew-discount')?.value||0)||0));
    const out=document.getElementById('renew-payable');
    if(out) out.value=amt>0?Math.round(amt*(1-pct/100)*100)/100:'';
};

// Collect balance due: record income + clear/reduce dueAmount
window.collectDue = async (id) => {
    if(window.isDemoMode) return alert('Collecting dues is disabled in Demo Mode.');
    const m=members.find(x=>String(x.id)===String(id)); if(!m||!(Number(m.dueAmount)>0)) return;
    const amt=Number(prompt(`Collect balance from ${m.name} (${curSym()}${m.dueAmount} due). Amount received:`, m.dueAmount));
    if(!validAmount(amt)) return alert('Enter an amount greater than 0.');
    const today=new Date().toISOString().split('T')[0];
    try{
        await addDoc(collection(db,`gyms/${currentUser.uid}/transactions`),
            {type:'income',category:'Balance Due - '+m.name,amount:amt,date:today,mode:'Cash',memberId:m.id,createdAt:new Date()});
        await updateDoc(doc(db,`gyms/${currentUser.uid}/members`,id),
            {dueAmount:Math.max(0,Math.round((Number(m.dueAmount)-amt)*100)/100)});
        alert(`✅ ${curSym()}${amt} collected from ${m.name}.`);
    }catch(e){ alert('Could not collect due: '+e.message); }
};
// Convert enquiry lead into a new member (prefills the member form)
window.convertLead = (id) => {
    const l=leads.find(x=>String(x.id)===String(id)); if(!l) return;
    editingMemberId=null;
    switchTab('members');
    const modal=document.getElementById('modal-member'); if(modal) modal.style.display='flex';
    const set=(i,v)=>{const e=document.getElementById(i); if(e)e.value=v||'';};
    set('inp-name',l.name); set('inp-phone',l.phone);
    const join=document.getElementById('inp-join'); if(join) join.valueAsDate=new Date();
    if(window.calcExpiry) window.calcExpiry();
    alert('Lead details filled in — complete DOB, plan and fees, then Save Member. Remove the lead afterwards if converted.');
};
