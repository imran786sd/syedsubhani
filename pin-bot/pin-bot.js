// Daily pin bot: renders pin images, releases the next queued pins, rebuilds RSS feeds.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const cfg = read(path.join(__dirname, 'config.json'));
const queue = read(path.join(__dirname, 'queue.json'));
const statePath = path.join(__dirname, 'state.json');
const state = read(statePath, { released: [] });
const SVG_ONLY = process.argv.includes('--svg'); // test mode: skip PNG rendering
const ext = SVG_ONLY ? 'svg' : 'png';
// Never use Syed's personal/profile or OG image in a pin. Pinterest once imported
// welcome items that used the site profile image; every pin image must be a
// generated graphic under /pins/img/ only.
const BANNED_PIN_IMAGE = /(syed-profile|og-image|profile-images|user-profile|welcome)/i;
function assertPinImage(url, id) {
  if (BANNED_PIN_IMAGE.test(url) || !url.startsWith(cfg.siteUrl + '/pins/img/'))
    throw new Error(`${id}: pin image must be a generated /pins/img/ graphic, got ${url}`);
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ids = new Set();
for (const p of queue) {
  if (ids.has(p.id)) throw new Error('Duplicate id: ' + p.id);
  ids.add(p.id);
  if (!cfg.boards[p.board]) throw new Error(`${p.id}: unknown board "${p.board}"`);
  if (!p.path || p.path[0] !== '/') throw new Error(`${p.id}: path must start with /`);
  for (const k of ['title', 'description', 'headline']) if (!p[k]) throw new Error(`${p.id}: missing ${k}`);
  for (const k of ['image','imageUrl','img','ogImage']) if (p[k]) assertPinImage(String(p[k]), p.id);
  if (p.title.length > 100 || p.description.length > 500) throw new Error(`${p.id}: title/description too long`);
}

function wrap(text, max) {
  const lines = []; let cur = '';
  for (const w of String(text).split(/\s+/).filter(Boolean)) {
    if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
}


// Original illustrated scenes (drawn shapes only — no photos, no copied/news images,
// never Syed's picture). Scene is chosen by board + headline keywords, with a
// deterministic variation from the pin id so repeats do not look identical.
function seedOf(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return(h>>>0)/4294967296}}
const R=(r,a,b)=>a+(b-a)*r();
function sparkles(r,n,col){let o='';for(let i=0;i<n;i++){const x=R(r,40,800),y=R(r,30,500),s=R(r,8,20);o+=`<path d="M${x} ${y-s} L${x+s*.28} ${y-s*.28} L${x+s} ${y} L${x+s*.28} ${y+s*.28} L${x} ${y+s} L${x-s*.28} ${y+s*.28} L${x-s} ${y} L${x-s*.28} ${y-s*.28}Z" fill="${col}" opacity="${R(r,.35,.9).toFixed(2)}"/>`}return o}
function dots(r,n,col){let o='';for(let i=0;i<n;i++)o+=`<circle cx="${R(r,20,820)}" cy="${R(r,20,540)}" r="${R(r,3,9)}" fill="${col}" opacity="${R(r,.15,.55).toFixed(2)}"/>`;return o}
function sceneFor(p,t){
  const r=seedOf(p.id), h=(p.headline+' '+p.title).toLowerCase(), A=t.accent;
  const board={'workout-log':'fitness','gym-plans':'fitness','habits':'health-tips','motivation':'fitness'}[p.board]||p.board;
  let g=`<rect width="840" height="560" rx="44" fill="#ffffff" opacity="0.14"/><circle cx="720" cy="70" r="190" fill="#ffffff" opacity="0.10"/><circle cx="90" cy="520" r="170" fill="#000000" opacity="0.12"/>${dots(r,26,'#ffffff')}`;
  const ground=`<ellipse cx="420" cy="505" rx="330" ry="34" fill="#000" opacity="0.18"/>`;
  if(board==='health-tips'){
    if(/sleep|night|rest/.test(h)) g+=`<circle cx="610" cy="150" r="86" fill="#fde68a"/><circle cx="648" cy="126" r="76" fill="${t.bg2}"/>${sparkles(r,14,'#fff')}<rect x="130" y="360" width="580" height="92" rx="42" fill="#fff"/><rect x="150" y="318" width="210" height="78" rx="36" fill="#e0e7ff"/><path d="M130 405 Q420 330 710 405 L710 452 L130 452Z" fill="${A}"/>${ground}`;
    else if(/plate|protein|eat|food|breakfast|diet/.test(h)) g+=`${ground}<circle cx="420" cy="300" r="205" fill="#fff"/><circle cx="420" cy="300" r="158" fill="#fef3c7"/><circle cx="350" cy="255" r="62" fill="#f97316"/><circle cx="485" cy="245" r="52" fill="#22c55e"/><circle cx="455" cy="365" r="58" fill="#ef4444"/><circle cx="330" cy="370" r="42" fill="#84cc16"/><path d="M300 190 q40-55 95-35 q-25 55-95 35Z" fill="#16a34a"/><rect x="660" y="150" width="18" height="300" rx="9" fill="#e5e7eb"/><rect x="130" y="150" width="18" height="300" rx="9" fill="#e5e7eb"/>${sparkles(r,8,A)}`;
    else if(/walk|step|posture|stretch|desk|daylight|morning/.test(h)) g+=`<circle cx="665" cy="125" r="72" fill="#fde68a"/>${sparkles(r,8,'#fff')}<path d="M60 520 C260 390 360 470 500 340 C610 240 700 300 800 210 L800 560 L60 560Z" fill="#22c55e" opacity=".85"/><path d="M150 560 C300 430 430 430 560 320" stroke="#fff" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="4 46"/><circle cx="390" cy="205" r="42" fill="#fbbf24"/><path d="M390 250 L350 350 L285 445 M390 250 L455 330 L540 390 M365 285 L275 330 M410 285 L505 245" stroke="#fff" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    else g+=`${ground}<rect x="335" y="92" width="170" height="58" rx="20" fill="${A}"/><path d="M365 150 L475 150 L520 245 L520 470 Q520 515 470 515 L370 515 Q320 515 320 470 L320 245Z" fill="#e0f2fe" opacity=".92"/><path d="M320 300 Q420 255 520 300 L520 470 Q520 515 470 515 L370 515 Q320 515 320 470Z" fill="#38bdf8"/><path d="M355 360 q35-28 70 0 q35 28 70 0 q30-24 55-6" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M640 150 q62 82 62 128 a62 62 0 1 1-124 0 q0-46 62-128Z" fill="#7dd3fc"/><path d="M205 250 q42 56 42 88 a42 42 0 1 1-84 0 q0-32 42-88Z" fill="#bae6fd"/>${sparkles(r,10,'#fff')}`;
  } else if(board==='beauty-nails' && /skin|glow|face|sunscreen|cleans|moistur|serum|mask|lip|makeup|grooming|beard|hair|scalp|fresh/.test(h)){
    // clean / glowing skin scene: illustrated profile, cleanser + sunscreen, sparkles (no whitening claims)
    g+=`${ground}<circle cx="390" cy="255" r="155" fill="#fde68a"/><path d="M255 190 Q390 55 545 175 Q500 95 390 92 Q285 95 255 190Z" fill="#292524"/><circle cx="345" cy="245" r="13" fill="#292524"/><circle cx="440" cy="245" r="13" fill="#292524"/><path d="M330 325 Q390 365 455 320" stroke="#b45309" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="295" cy="305" r="28" fill="#f9a8d4" opacity=".75"/><circle cx="490" cy="305" r="28" fill="#f9a8d4" opacity=".75"/><path d="M300 405 Q390 465 485 405 L540 520 L245 520Z" fill="${A}"/><rect x="610" y="285" width="105" height="190" rx="28" fill="#fff"/><rect x="640" y="225" width="45" height="68" rx="12" fill="#111827"/><circle cx="662" cy="360" r="34" fill="#fde68a"/><text x="662" y="438" font-size="25" font-weight="800" text-anchor="middle" fill="#374151">SPF</text><path d="M150 330 q38 50 38 78 a38 38 0 1 1-76 0 q0-28 38-78Z" fill="#7dd3fc"/>${sparkles(r,16,'#fff')}`;
  } else if(board==='beauty-nails'){
    const cols=['#f472b6','#fb7185','#c084fc','#fbbf24','#38bdf8'];
    g+=ground;
    for(let i=0;i<5;i++){const x=170+i*125,y=300-Math.sin(i/4*Math.PI)*95;g+=`<path d="M${x-48} 520 L${x-48} ${y+70} Q${x-48} ${y-55} ${x} ${y-55} Q${x+48} ${y-55} ${x+48} ${y+70} L${x+48} 520Z" fill="#fde68a"/><ellipse cx="${x}" cy="${y+18}" rx="34" ry="62" fill="${cols[i]}"/><ellipse cx="${x-11}" cy="${y-2}" rx="9" ry="30" fill="#fff" opacity=".55"/>`}
    g+=`<rect x="665" y="300" width="92" height="150" rx="24" fill="#ec4899"/><rect x="690" y="235" width="42" height="72" rx="10" fill="#111827"/><rect x="682" y="205" width="58" height="38" rx="12" fill="${A}"/>${sparkles(r,16,'#fff')}`;
  } else if(board==='fitness'){
    if(/protein|recovery|rest/.test(h)) g+=`${ground}<path d="M300 180 h240 l-28 300 q-4 42-48 42 h-88 q-44 0-48-42Z" fill="#fff"/><rect x="285" y="130" width="270" height="62" rx="28" fill="${A}"/><path d="M345 300 q75-55 150 0" stroke="#38bdf8" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="420" cy="385" r="48" fill="#f97316"/><path d="M420 340 q25-45 72-38 q-12 48-72 38Z" fill="#22c55e"/>${sparkles(r,10,'#fff')}`;
    else g+=`${ground}<rect x="150" y="278" width="540" height="44" rx="22" fill="#e5e7eb"/>${[0,1,2].map(i=>`<rect x="${118+i*48}" y="${205+i*28}" width="42" height="${190-i*56}" rx="18" fill="${['#111827','#374151',A][i]}"/><rect x="${680-i*48}" y="${205+i*28}" width="42" height="${190-i*56}" rx="18" fill="${['#111827','#374151',A][i]}"/>`).join('')}<path d="M120 485 L300 410 L455 440 L700 300" stroke="${A}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M640 292 L705 292 L705 357" stroke="${A}" stroke-width="16" fill="none" stroke-linecap="round"/>${sparkles(r,9,'#fff')}`;
  } else if(board==='stress-relief'){
    if(/sleep|night|evening/.test(h)) g+=`<circle cx="420" cy="235" r="120" fill="#fde68a"/><circle cx="472" cy="198" r="108" fill="${t.bg2}"/>${sparkles(r,20,'#fff')}<path d="M60 500 Q250 410 430 485 T800 470 L800 560 L60 560Z" fill="#312e81"/>`;
    else g+=`${[150,112,76].map((rad,i)=>`<circle cx="420" cy="285" r="${rad}" fill="none" stroke="#fff" stroke-width="5" opacity="${.25+i*.22}"/>`).join('')}<path d="M420 390 C350 300 360 205 420 140 C480 205 490 300 420 390Z" fill="#f9a8d4"/><path d="M405 405 C300 360 235 285 240 195 C335 215 400 300 405 405Z" fill="#f472b6"/><path d="M435 405 C540 360 605 285 600 195 C505 215 440 300 435 405Z" fill="#fb7185"/><path d="M250 445 Q420 520 590 445 Q540 535 420 535 Q300 535 250 445Z" fill="#34d399"/>${sparkles(r,12,'#fff')}`;
  } else if(board==='free-tools'){
    g+=`${ground}<rect x="120" y="105" width="600" height="390" rx="36" fill="#fff"/><rect x="120" y="105" width="600" height="66" rx="36" fill="#111827"/><circle cx="168" cy="138" r="13" fill="#ef4444"/><circle cx="208" cy="138" r="13" fill="#f59e0b"/><circle cx="248" cy="138" r="13" fill="#22c55e"/><rect x="300" y="120" width="330" height="36" rx="18" fill="#374151"/>`;
    const icons=['▦','₹','%','PDF','QR','Aa'];icons.forEach((ic,i)=>{const x=185+(i%3)*190,y=245+Math.floor(i/3)*135;g+=`<rect x="${x-62}" y="${y-48}" width="124" height="96" rx="24" fill="${['#dbeafe','#dcfce7','#fef3c7','#fee2e2','#ede9fe','#cffafe'][i]}"/><text x="${x}" y="${y+16}" font-size="42" font-weight="800" text-anchor="middle" fill="#111827">${ic}</text>`});
    g+=sparkles(r,8,A);
  } else if(board==='business-dashboards'){
    g+=`${ground}<path d="M130 250 L420 120 L710 250 L675 250 L675 500 L165 500 L165 250Z" fill="#fff"/><path d="M105 255 L420 105 L735 255 L690 255 L420 150 L150 255Z" fill="${A}"/><rect x="205" y="300" width="190" height="150" rx="18" fill="#dbeafe"/><path d="M230 415 L285 360 L330 385 L380 320" stroke="#2563eb" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="440" y="300" width="190" height="42" rx="16" fill="#dcfce7"/><rect x="440" y="365" width="190" height="42" rx="16" fill="#fef3c7"/><rect x="440" y="430" width="130" height="42" rx="16" fill="#fee2e2"/><circle cx="420" cy="245" r="34" fill="#111827"/><text x="420" y="260" font-size="38" font-weight="800" text-anchor="middle" fill="#fff">₹</text>${sparkles(r,8,'#fff')}`;
  } else { // deals + fallback
    g+=`${ground}<path d="M190 235 h300 l-28 265 q-4 35-42 35 h-160 q-38 0-42-35Z" fill="#f59e0b"/><path d="M275 235 q65-105 130 0" stroke="#fff" stroke-width="24" fill="none"/><circle cx="300" cy="365" r="58" fill="#fff"/><text x="300" y="385" font-size="54" font-weight="800" text-anchor="middle" fill="#b45309">%</text><g transform="rotate(14 620 300)"><path d="M520 205 h185 l95 95-185 185-95-95Z" fill="#ef4444"/><circle cx="575" cy="260" r="24" fill="#fff"/><text x="620" y="385" font-size="58" font-weight="800" text-anchor="middle" fill="#fff">₹</text></g><rect x="120" y="105" width="250" height="62" rx="31" fill="#22c55e"/><text x="245" y="147" font-size="34" font-weight="800" text-anchor="middle" fill="#fff">BEST PRICE</text>${sparkles(r,12,'#fff')}`;
  }
  return `<g transform="translate(80 650)"><clipPath id="sceneClip"><rect width="840" height="560" rx="44"/></clipPath><g clip-path="url(#sceneClip)">${g}</g><rect width="840" height="560" rx="44" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="3"/></g>`;
}

function svgFor(p, i) {
  const t = cfg.themes[i % cfg.themes.length];
  const n = p.headline.length, size = n <= 24 ? 92 : n <= 44 ? 76 : 62;
  const lines = wrap(p.headline, Math.floor(840 / (size * 0.60))).slice(0, 4);
  const lh = Math.round(size * 1.08);
  let y = 285, body = '';
  for (const l of lines) { body += `<text x="80" y="${y}" font-size="${size}" font-weight="800" fill="${t.text}">${esc(l)}</text>`; y += lh; }
  const sub = wrap(p.subline || 'Save this for later', 34).slice(0,1)[0] || '';
  body += `<text x="80" y="${Math.min(612,y+28)}" font-size="40" fill="${t.sub}">${esc(sub)}</text>`;
  const badge = String(p.badge || 'FREE TOOL');
  const bw = Math.min(520, 90 + badge.length * 24);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient></defs>
<rect width="1000" height="1500" fill="url(#g)"/>
<circle cx="930" cy="60" r="260" fill="#ffffff" opacity="0.08"/><circle cx="20" cy="620" r="180" fill="#ffffff" opacity="0.06"/>
<rect x="80" y="92" width="${bw}" height="72" rx="36" fill="${t.accent}"/>
<text x="${80+bw/2}" y="140" font-size="32" font-weight="800" text-anchor="middle" fill="${t.bg1}">${esc(badge)}</text>
${body}
${sceneFor(p,t)}
<rect x="80" y="1290" width="840" height="4" rx="2" fill="${t.accent}"/>
<text x="80" y="1370" font-size="44" font-weight="800" fill="${t.text}">${esc(cfg.siteName)}</text>
<text x="920" y="1370" font-size="34" font-weight="700" text-anchor="end" fill="${t.sub}">Save ↗</text>
</svg>`;
}

// 1. release the next pins
const done = new Set(state.released.map(r => r.id));
const batch = queue.filter(p => !done.has(p.id)).slice(0, cfg.pinsPerRun);
const imgDir = path.join(ROOT, 'pins', 'img');
fs.mkdirSync(imgDir, { recursive: true });
function renderPin(p) {
  const svg = svgFor(p, queue.indexOf(p));
  const file = path.join(imgDir, `${p.id}.${ext}`);
  if (SVG_ONLY) fs.writeFileSync(file, svg);
  else {
    const { Resvg } = require('@resvg/resvg-js');
    fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: 1000 }, font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' } }).render().asPng());
  }
}
// Re-render already-released pins too, so feed images pick up renderer upgrades
// (illustrated scenes) instead of staying text-only forever.
for (const r of state.released) { const p = queue.find(q => q.id === r.id); if (p) renderPin(p); }
for (const p of batch) {
  renderPin(p);
  state.released.push({ id: p.id, date: new Date().toISOString() });
  console.log('released', p.id);
}
if (!batch.length) console.log('Queue empty: add more pins to pin-bot/queue.json');

// 2. rebuild one RSS feed per board
const byId = Object.fromEntries(queue.map(p => [p.id, p]));
fs.mkdirSync(path.join(ROOT, 'feed'), { recursive: true });
for (const board of Object.keys(cfg.boards)) {
  const rel = state.released.filter(r => byId[r.id] && byId[r.id].board === board).slice(-cfg.feedLimit).reverse();
  if (!rel.length) continue;
  const items = rel.map(r => {
    const p = byId[r.id];
    const img = `${cfg.siteUrl}/pins/img/${p.id}.${ext}`;
    assertPinImage(img, p.id);
    const f = path.join(imgDir, `${p.id}.${ext}`);
    const len = fs.existsSync(f) ? fs.statSync(f).size : 0;
    const link = `${cfg.siteUrl}${p.path}${p.path.includes('?') ? '&' : '?'}utm_source=pinterest&utm_medium=rss&utm_campaign=${p.id}`;
    const mime = ext === 'png' ? 'image/png' : 'image/svg+xml';
    return `<item><title>${esc(p.title)}</title><link>${esc(link)}</link><guid isPermaLink="false">pin-${esc(p.id)}</guid><pubDate>${new Date(r.date).toUTCString()}</pubDate><description>${esc(p.description)}</description><enclosure url="${esc(img)}" length="${len}" type="${mime}"/><media:content url="${esc(img)}" medium="image" type="${mime}" width="1000" height="1500"/></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${esc(cfg.boards[board])}</title><link>${esc(cfg.siteUrl)}</link><description>${esc(cfg.boards[board])}</description><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${items.join('\n')}\n</channel></rss>\n`;
  if (BANNED_PIN_IMAGE.test(xml)) throw new Error(`${board}: feed contains a banned profile/OG/welcome image`);
  fs.writeFileSync(path.join(ROOT, 'feed', `${board}.xml`), xml);
  console.log(`feed: ${cfg.siteUrl}/feed/${board}.xml (${rel.length} items)`);
}
fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
