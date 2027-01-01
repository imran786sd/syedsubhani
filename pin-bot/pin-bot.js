// Daily pin bot: renders pin images, releases the next queued pins, rebuilds RSS feeds.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
// --- Never repeat a pin -----------------------------------------------------
// Unique normalized headline + title across the whole queue, unique photo
// URL/id/content-hash across pins, unique rendered-image hash, and feeds
// deduped by guid/headline/image. Duplicates are SKIPPED (recorded in
// state.skippedDuplicates), never released again.
const normText = v => String(v||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const sha256 = v => crypto.createHash('sha256').update(v).digest('hex');
const textKey = v => sha256(normText(v));
state.dedupe = state.dedupe || { headlines:{}, titles:{}, photoUrls:{}, photoHashes:{}, imageHashes:{} };
for (const k of ['headlines','titles','photoUrls','photoHashes','imageHashes']) state.dedupe[k] = state.dedupe[k] || {};
state.skippedDuplicates = state.skippedDuplicates || [];
function claim(map,key,id){ if(!key) return true; const owner=map[key]; if(owner && owner!==id) return false; map[key]=id; return true; }
function releaseClaims(id){ for(const map of Object.values(state.dedupe)) for(const k of Object.keys(map)) if(map[k]===id) delete map[k]; }


// --- Real photos via Openverse (openly licensed only) -----------------------
// Syed asked for real images like his old news pins, but Google News photos/text
// are copyrighted, so we use Openverse-indexed CC0 / Public Domain Mark /
// CC BY / CC BY-SA photos only (commercial use + modification allowed).
// Anonymous Openverse search is tightly rate-limited (about 10 searches/day
// per IP), so searches are per TOPIC (cached pool in photo-cache.json), capped
// per run, and any failure/429 falls back to the illustrated scene. Optional
// registered access: set OPENVERSE_ACCESS_TOKEN in the workflow environment
// (never commit it). Attribution/license/source are stored on the queue item
// and appended to the RSS description; a short credit is printed on the pin.
const OV = Object.assign({ enabled: true, maxSearchesPerRun: 6, pageSize: 20, cacheDays: 30 }, cfg.openverse || {});
const OV_LICENSES = new Set(['cc0', 'pdm', 'by', 'by-sa']); // commercial + modification
const photoCachePath = path.join(__dirname, 'photo-cache.json');
// Cache + attribution also live in state.json, which the existing workflow
// already commits (the GitHub integration cannot edit workflow files, so
// queue.json/photo-cache.json write-backs alone would be lost each run).
state.photoCache = state.photoCache || read(photoCachePath, { queries: {}, used: {} });
state.photoMeta = state.photoMeta || {};
const photoCache = state.photoCache;
for (const pin of queue) if (!pin.photo && state.photoMeta[pin.id]) pin.photo = state.photoMeta[pin.id];
let ovSearches = 0, ovThrottled = false, queueDirty = false;
const FOCUS_BOARDS = ['beauty-nails', 'fitness', 'health-tips', 'stress-relief', 'habits', 'workout-log', 'gym-plans', 'motivation', 'free-tools', 'business-dashboards', 'deals'];

function photoQueryFor(p) {
  const h = (p.headline + ' ' + p.title).toLowerCase(), b = p.board;
  if (b === 'beauty-nails') {
    if (/nail|manicure|pedicure|polish|cuticle/.test(h)) return 'manicure nails polish';
    if (/hair|scalp|beard|grooming|shave/.test(h)) return 'hair grooming salon';
    if (/makeup|lip/.test(h)) return 'makeup beauty portrait';
    return 'woman skincare face cream';
  }
  if (b === 'fitness' || b === 'workout-log' || b === 'gym-plans' || b === 'motivation') {
    if (/leg|squat/.test(h)) return 'squat gym workout';
    if (/chest|push|bench/.test(h)) return 'bench press gym';
    if (/back|pull|deadlift/.test(h)) return 'deadlift gym workout';
    if (/protein|recovery|food|eat/.test(h)) return 'healthy protein food';
    if (/cardio|run|walk|step/.test(h)) return 'running fitness outdoors';
    if (/yoga|stretch|mobility/.test(h)) return 'yoga stretching fitness';
    return 'man gym dumbbell workout';
  }
  if (b === 'health-tips' || b === 'habits') {
    if (/sleep|night|rest/.test(h)) return 'woman sleeping bed';
    if (/walk|step|morning|sunlight/.test(h)) return 'people morning walk park';
    if (/water|drink|hydrat/.test(h)) return 'woman drinking water bottle';
    if (/plate|protein|eat|food|breakfast|diet|vegetable|fruit/.test(h)) return 'healthy food vegetables plate';
    if (/stretch|desk|posture/.test(h)) return 'stretching exercise home';
    return 'healthy lifestyle wellness';
  }
  if (b === 'stress-relief') return /sleep|night/.test(h) ? 'calm night sleep' : 'meditation yoga calm';
  if (b === 'free-tools') return 'computer calculator workspace';
  if (b === 'business-dashboards') return 'small business shop owner';
  if (b === 'deals') return 'online shopping smartphone';
  return 'healthy lifestyle';
}

async function ovSearch(query, page = 1) {
  const cacheKey = page > 1 ? query + '#p' + page : query;
  const hit = photoCache.queries[cacheKey];
  const fresh = hit && (Date.now() - Date.parse(hit.fetchedAt || 0)) < OV.cacheDays * 864e5 && hit.results && hit.results.length;
  if (fresh) return hit.results;
  if (!OV.enabled || ovThrottled || ovSearches >= OV.maxSearchesPerRun) return (hit && hit.results) || [];
  ovSearches++;
  const u = new URL('https://api.openverse.org/v1/images/');
  u.searchParams.set('q', query);
  u.searchParams.set('license', 'cc0,pdm,by,by-sa');
  u.searchParams.set('license_type', 'commercial');
  u.searchParams.set('mature', 'false');
  u.searchParams.set('page_size', String(Math.min(50, Math.max(20, OV.pageSize))));
  if (page > 1) u.searchParams.set('page', String(page));
  u.searchParams.set('fields', 'id,title,url,thumbnail,foreign_landing_url,license,license_version,license_url,creator,creator_url,attribution,width,height,source,provider,filetype');
  try {
    const headers = { 'User-Agent': 'syedsubhani-pin-bot/1.0 (+https://syedsubhani.in)', Accept: 'application/json' };
    if (process.env.OPENVERSE_ACCESS_TOKEN) headers.Authorization = 'Bearer ' + process.env.OPENVERSE_ACCESS_TOKEN;
    const res = await fetch(u, { headers, signal: AbortSignal.timeout(20000) });
    if (res.status === 429) { ovThrottled = true; console.log('openverse: rate limited (429), using cache/illustration fallback'); return (hit && hit.results) || []; }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const results = (data.results || []).filter(r => r && r.url && OV_LICENSES.has(String(r.license || '').toLowerCase())
      && /^https:\/\//.test(r.url) && (r.width || 0) >= 500 && (r.height || 0) >= 600
      && !BANNED_PIN_IMAGE.test(r.url + ' ' + (r.title || ''))
      && !/whitening|logo|advert|packaging|product box|gate|signage/i.test(r.title || ''))
      .map(r => ({ id: r.id, title: r.title || query, url: r.url, thumbnail: r.thumbnail || '', sourceUrl: r.foreign_landing_url || '', license: String(r.license).toLowerCase(), licenseVersion: r.license_version || '', licenseUrl: r.license_url || '', creator: r.creator || '', creatorUrl: r.creator_url || '', attribution: r.attribution || '', width: r.width, height: r.height, source: r.source || r.provider || '' }));
    results.sort((a, b) => ((b.height / Math.max(1, b.width)) - (a.height / Math.max(1, a.width)))); // portrait first: full-bleed 2:3 crop
    photoCache.queries[cacheKey] = { fetchedAt: new Date().toISOString(), results };
    fs.writeFileSync(photoCachePath, JSON.stringify(photoCache, null, 2));
    console.log(`openverse: "${query}" p${page} -> ${results.length} usable photos`);
    await sleep(1200); // polite pacing between searches
    return results;
  } catch (e) { console.log('openverse search failed for "' + query + '":', e.message); return (hit && hit.results) || []; }
}

async function downloadPhoto(meta) {
  for (const url of [meta.url, meta.thumbnail].filter(Boolean)) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'syedsubhani-pin-bot/1.0 (+https://syedsubhani.in)' }, signal: AbortSignal.timeout(25000) });
      if (!res.ok) continue;
      const type = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!['image/jpeg', 'image/png'].includes(type)) continue; // resvg-safe formats only
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 20000 || buf.length > 8 * 1024 * 1024) continue;
      await sleep(250);
      return `data:${type};base64,${buf.toString('base64')}`;
    } catch (e) { /* try thumbnail / fall back */ }
  }
  return null;
}

// Assign a UNIQUE photo for a pin; returns data-URI or null (illustration).
// A photo URL/id/content-hash already used by another pin is never reused:
// the next unused candidate is tried, and if the pool is exhausted the pin
// falls back to its unique illustrated scene instead of repeating a photo.
async function photoFor(p) {
  if (!OV.enabled || p.board === 'instagram-reels') return null; // reels: generated cover graphic only
  const primary = photoQueryFor(p);
  const alternates = {
    'beauty-nails': ['woman beauty skincare portrait', 'manicure nail polish hands'],
    'fitness': ['gym exercise workout', 'weightlifting gym man'],
    'health-tips': ['healthy lifestyle woman', 'healthy food plate vegetables'],
    'stress-relief': ['meditation calm woman'],
    'free-tools': ['person computer workspace'],
    'business-dashboards': ['small shop owner counter'],
    'deals': ['woman online shopping phone']
  }[p.board] || ['healthy lifestyle woman'];
  // Try primary query pages 1-2, then alternate queries: a cached pool that
  // is exhausted (all photos already used by other pins) must not condemn
  // this pin to an illustration when more licensed photos exist.
  const sources = [[primary, 1], [primary, 2], ...alternates.map(q => [q, 1])];
  const tried = new Set();
  for (const [query, page] of sources) {
    const pool = await ovSearch(query, page);
    const candidates = [];
    if (p.photo && p.photo.url && !tried.has(p.photo.url)) candidates.push(p.photo);
    for (const r of pool) if (!tried.has(r.url) && !candidates.some(c => c.url === r.url)) candidates.push(Object.assign({ query, via: 'Openverse' }, r));
    for (const meta of candidates) {
      tried.add(meta.url);
      const urlKey = sha256(String(meta.url).split('?')[0]);
      const idKey = meta.id ? 'ov:' + meta.id : '';
      const urlOwner = state.dedupe.photoUrls[urlKey], idOwner = idKey && state.dedupe.photoUrls[idKey];
      if ((urlOwner && urlOwner !== p.id) || (idOwner && idOwner !== p.id)) continue;
      const data = await downloadPhoto(meta);
      if (!data) continue;
      const hash = sha256(Buffer.from(data.split(',')[1] || '', 'base64'));
      const hashOwner = state.dedupe.photoHashes[hash];
      if (hashOwner && hashOwner !== p.id) { console.log(p.id + ': duplicate photo content, trying next'); continue; }
      releaseClaims(p.id); claimHeadline(p);
      state.dedupe.photoUrls[urlKey] = p.id; if (idKey) state.dedupe.photoUrls[idKey] = p.id;
      state.dedupe.photoHashes[hash] = p.id;
      meta.hash = hash;
      if (!p.photo || p.photo.url !== meta.url) { p.photo = meta; queueDirty = true; }
      state.photoMeta[p.id] = meta;
      photoCache.used[meta.id] = (photoCache.used[meta.id] || 0) + 1;
      try { fs.writeFileSync(photoCachePath, JSON.stringify(photoCache, null, 2)); } catch(e) {}
      return data;
    }
    if (ovThrottled) break;
  }
  if (p.photo) { delete p.photo; delete state.photoMeta[p.id]; queueDirty = true; }
  console.log(p.id + ': no unique photo available, unique illustration fallback');
  return null;
}
function photoCredit(p) {
  if (!p.photo) return '';
  const lic = (p.photo.license || '').toUpperCase() + (p.photo.licenseVersion ? ' ' + p.photo.licenseVersion : '');
  return `Photo: ${p.photo.creator || 'Openverse'} · ${lic} · via Openverse`;
}

// --- 3 readable tips on every pin (Syed's example pin) ----------------------
// Full photo + huge headline stays; below it a glass strip carries 3 short
// numbered tips, and the same tips + guide link go in the RSS description.
// Tips are original, gentle and safe: no cures, no fairness/whitening
// promises, no guaranteed results. A queue item may override with p.tips.
const TIP_POOLS = {
  nails: ['Moisturise cuticles every night','File nails in one direction','Wear gloves for wet work','Do not use nails as tools','Take polish-free breaks weekly','Trim straight, soften corners','Clean under nails gently','Eat protein-rich meals daily','Avoid biting or picking cuticles'],
  skin: ['Cleanse gently, do not scrub hard','Moisturise on slightly damp skin','Use sunscreen every morning','Patch-test new products first','Remove makeup before bed','Do not layer too many actives','Wash pillowcases weekly','Keep hands off your face','Go fragrance-free if sensitive'],
  hair: ['Wash scalp, not just hair','Condition ends, not roots','Use heat protection always','Trim split ends regularly','Do not brush wet hair hard','Massage scalp with fingertips','Rinse with lukewarm water','Clean your brush weekly','Sleep on a smooth pillowcase'],
  beauty: ['Start with clean, dry skin','Blend in thin layers','Match shade to your jawline','Clean brushes every week','Remove makeup before bed','Moisturise before makeup','Patch-test new products first','Less product, better finish','Check expiry dates monthly'],
  gym: ['Warm up for 5 minutes first','Add weight only with good form','Track every workout and reps','Rest 48 hours after hard days','Eat protein after training','Sleep 7-9 hours for recovery','Stop if sharp pain starts','Progress a little each week','Brace your core on big lifts'],
  fitness: ['Start easy, build up slowly','Warm up for 5 minutes first','Move a little every day','Stretch after your workout','Track steps or minutes daily','Wear shoes that fit well','Drink water before you thirst','Rest when your body asks','Make it fun, keep it regular'],
  healthy: ['Fill half your plate with veg','Walk 10 minutes after meals','Keep water where you see it','Sleep and wake at fixed times','Add protein to every meal','Take stairs when you can','Eat slowly, stop when full','Plan tomorrow meals tonight','Get morning daylight daily'],
  stress: ['Breathe out slower than in','Put phone away 10 minutes','Write worries on paper first','Walk outside in daylight','Stretch neck and shoulders','Keep caffeine earlier in day','Dim lights before bedtime','Talk to someone you trust','Do one small task at a time'],
  sleep: ['Dim lights one hour before bed','Keep phone outside reach','Same wake time every day','Cool, dark, quiet room','No heavy meals late night','Write tomorrow list early','Warm shower before bed','Caffeine only in morning','Wind down, do not scroll'],
  tools: ['Bookmark it for daily use','Try the free tool first','Check result before sharing','Save your work as PDF','Share with someone who needs it','Use on phone or computer','No sign-up needed to try','Double-check important numbers','Explore 122+ free tools'],
  business: ['Track dues every single day','Send reminders before due date','Record every payment same day','Review reports every week','Keep customer list updated','Back up your data weekly','Follow up enquiries fast','Know your best services','Try the free demo first'],
  deals: ['Compare price before buying','Check rating and reviews','Look for bank offers too','Confirm delivery charges','Check return policy first','Compare new vs refurbished','Watch price for a few days','Buy from trusted stores','Save this for sale days'],
  reels: ['Watch parts in order 1 to 5','Use headphones for full effect','Watch at night for best feel','Follow for the next part','Share with a horror fan','Comment your prediction','Save to watch again later','New parts coming soon','Follow @equinoxstorytime']
};
function tipTopicFor(p) {
  const h = (p.headline + ' ' + p.title).toLowerCase(), b = p.board;
  if (b === 'instagram-reels') return 'reels';
  if (b === 'free-tools') return 'tools';
  if (b === 'business-dashboards') return 'business';
  if (b === 'deals') return 'deals';
  if (/sleep|night|insomnia|wake/.test(h) && (b === 'stress-relief' || b === 'health-tips' || b === 'habits')) return 'sleep';
  if (b === 'beauty-nails') {
    if (/nail|manicure|pedicure|polish|cuticle/.test(h)) return 'nails';
    if (/hair|scalp|beard|grooming|shave/.test(h)) return 'hair';
    if (/makeup|lip|foundation|brush/.test(h)) return 'beauty';
    return 'skin'; // clean / glowing skin, no fairness claims
  }
  if (b === 'fitness' || b === 'workout-log' || b === 'gym-plans' || b === 'motivation')
    return /gym|muscle|bench|deadlift|squat|protein|lift|weight|strength/.test(h) ? 'gym' : 'fitness';
  if (b === 'stress-relief') return 'stress';
  return 'healthy';
}
function tipsFor(p) {
  const own = Array.isArray(p.tips) ? p.tips.map(t => String(t).trim()).filter(Boolean).slice(0, 3) : [];
  if (own.length === 3) return own;
  const pool = TIP_POOLS[tipTopicFor(p)] || TIP_POOLS.healthy;
  // Deterministic rotation per pin so neighbouring pins do not repeat tips.
  const off = parseInt(sha256(String(p.id)).slice(0, 8), 16) % pool.length;
  const picked = [pool[off], pool[(off + 3) % pool.length], pool[(off + 6) % pool.length]];
  return [...own, ...picked.filter(t => !own.includes(t))].slice(0, 3);
}
function tipsStrip(p, y) {
  const tips = tipsFor(p), H = 218;
  let out = `<rect x="48" y="${y}" width="904" height="${H}" rx="30" fill="#000000" opacity="0.58"/><rect x="48" y="${y}" width="904" height="${H}" rx="30" fill="none" stroke="#ffffff" stroke-opacity="0.38" stroke-width="2"/><rect x="72" y="${y + 8}" width="856" height="3" rx="2" fill="#ffffff" opacity="0.35"/>`;
  tips.forEach((tip, i) => {
    const cy = y + 52 + i * 62;
    const size = tip.length > 36 ? 32 : 36;
    out += `<circle cx="104" cy="${cy - 12}" r="24" fill="#fde047"/><text x="104" y="${cy - 2}" font-size="30" font-weight="900" text-anchor="middle" fill="#111827">${i + 1}</text><text x="150" y="${cy}" font-size="${size}" font-weight="700" fill="#ffffff" filter="url(#hshadow)">${esc(tip)}</text>`;
  });
  return out;
}

function feedDescription(p) {
  // Tips first (never truncated), then guide link, description, photo credit.
  const tips = tipsFor(p);
  const core = `3 quick tips: 1) ${tips[0]} 2) ${tips[1]} 3) ${tips[2]} Full guide: ${cfg.siteUrl}${p.path}`;
  const credit = p.photo ? ` ${p.photo.attribution || photoCredit(p)}${p.photo.sourceUrl ? ' Source: ' + p.photo.sourceUrl : ''}` : '';
  const room = 500 - core.length - credit.length;
  const desc = room > 24 ? ' ' + (p.description.length > room - 1 ? p.description.slice(0, room - 2).trimEnd() + '…' : p.description) : '';
  return core + desc + credit;
}

function claimHeadline(p){
  claim(state.dedupe.headlines, textKey(p.headline), p.id);
  claim(state.dedupe.titles, textKey(p.title), p.id);
}
const ids = new Set(), seenHeadline = new Map(), seenTitle = new Map(), duplicateIds = new Set();
for (const p of queue) {
  if (ids.has(p.id)) { duplicateIds.add(p.id); continue; }
  ids.add(p.id);
  if (!cfg.boards[p.board]) throw new Error(`${p.id}: unknown board "${p.board}"`);
  if (!p.path || p.path[0] !== '/') throw new Error(`${p.id}: path must start with /`);
  for (const k of ['title', 'description', 'headline']) if (!p[k]) throw new Error(`${p.id}: missing ${k}`);
  for (const k of ['image','imageUrl','img','ogImage']) if (p[k]) assertPinImage(String(p[k]), p.id);
  if (p.title.length > 100 || p.description.length > 500) throw new Error(`${p.id}: title/description too long`);
  const hk = textKey(p.headline), tk = textKey(p.title);
  if (seenHeadline.has(hk) || seenTitle.has(tk)) {
    duplicateIds.add(p.id);
    if (!state.skippedDuplicates.some(x => x.id === p.id))
      state.skippedDuplicates.push({ id:p.id, reason:'duplicate headline/title of ' + (seenHeadline.get(hk)||seenTitle.get(tk)), date:new Date().toISOString() });
    console.log('skip duplicate pin', p.id);
    continue;
  }
  seenHeadline.set(hk, p.id); seenTitle.set(tk, p.id); claimHeadline(p);
}
// Dedupe released history (keep earliest) and pre-claim photos of released
// pins first, so a re-render never steals another pin's photo.
{
  const seen = new Set();
  state.released = state.released.filter(r => !seen.has(r.id) && seen.add(r.id) && !duplicateIds.has(r.id));
  const byId0 = Object.fromEntries(queue.map(p=>[p.id,p]));
  for (const r of state.released) { const p = byId0[r.id]; if (p && p.photo && p.photo.url) {
    claim(state.dedupe.photoUrls, sha256(String(p.photo.url).split('?')[0]), p.id);
    if (p.photo.id) claim(state.dedupe.photoUrls, 'ov:'+p.photo.id, p.id);
    if (p.photo.hash) claim(state.dedupe.photoHashes, p.photo.hash, p.id);
  }}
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
  } else if(board==='instagram-reels'){
    // Original reel cover-style graphic: haunted beach, moon, stickman, play button.
    g+=`<circle cx="650" cy="120" r="72" fill="#fef9c3"/><circle cx="682" cy="98" r="62" fill="${t.bg2}"/>${sparkles(r,18,'#fff')}<path d="M0 430 Q140 380 280 430 T560 430 T840 430 L840 560 L0 560Z" fill="#0ea5e9" opacity=".9"/><path d="M0 470 Q140 425 280 470 T560 470 T840 470" stroke="#e0f2fe" stroke-width="14" fill="none"/><path d="M90 430 L150 250 L210 430Z" fill="#14532d"/><path d="M640 430 L705 235 L770 430Z" fill="#14532d"/><circle cx="420" cy="215" r="46" fill="none" stroke="#fff" stroke-width="17"/><path d="M420 262 L420 385 M420 300 L330 355 M420 300 L512 250 M420 385 L345 485 M420 385 L500 480" stroke="#fff" stroke-width="17" fill="none" stroke-linecap="round"/><circle cx="420" cy="215" r="8" fill="#ef4444"/><circle cx="150" cy="150" r="62" fill="#ef4444"/><path d="M132 112 L188 150 L132 188Z" fill="#fff"/><text x="420" y="545" font-size="30" font-weight="800" text-anchor="middle" fill="#fff">@equinoxstorytime</text>`;
  } else { // deals + fallback
    g+=`${ground}<path d="M190 235 h300 l-28 265 q-4 35-42 35 h-160 q-38 0-42-35Z" fill="#f59e0b"/><path d="M275 235 q65-105 130 0" stroke="#fff" stroke-width="24" fill="none"/><circle cx="300" cy="365" r="58" fill="#fff"/><text x="300" y="385" font-size="54" font-weight="800" text-anchor="middle" fill="#b45309">%</text><g transform="rotate(14 620 300)"><path d="M520 205 h185 l95 95-185 185-95-95Z" fill="#ef4444"/><circle cx="575" cy="260" r="24" fill="#fff"/><text x="620" y="385" font-size="58" font-weight="800" text-anchor="middle" fill="#fff">₹</text></g><rect x="120" y="105" width="250" height="62" rx="31" fill="#22c55e"/><text x="245" y="147" font-size="34" font-weight="800" text-anchor="middle" fill="#fff">BEST PRICE</text>${sparkles(r,12,'#fff')}`;
  }
  return `<g transform="translate(80 650)"><clipPath id="sceneClip"><rect width="840" height="560" rx="44"/></clipPath><g clip-path="url(#sceneClip)">${g}</g><rect width="840" height="560" rx="44" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="3"/></g>`;
}

// Viral news-pin style (Syed's example pin): the REAL PHOTO is the pin —
// full-bleed 1000x1500, huge bold headline over a dark gradient with heavy
// shadow, one small badge, a glass strip with 3 numbered tips, tiny credit.
// No split panel, no illustration look. Headline sits bottom (news style) or top, alternating
// deterministically so the feed does not look stamped out.
const HOOK_WORDS = /\b(stop|never|secret|mistake|mistakes|why|how|best|easy|simple|daily|morning|night|before|after|without|free|save|glow|strong|healthy|clean|fast|quick|\d+)\b/i;
function viralLines(headline) {
  // Short, punchy, curiosity-first: cap at ~7 words on the image (full
  // headline stays in the pin title/description), uppercase for news impact.
  let words = String(headline || '').replace(/\s+/g, ' ').trim().split(' ');
  if (words.length > 8) words = words.slice(0, 8);
  const text = words.join(' ').toUpperCase();
  // Wrap to max 3 lines so the huge headline + 3-tip glass strip both fit.
  for (const per of [11, 13, 15, 17, 19, 21]) {
    const lines = wrap(text, per);
    if (lines.length <= 3) return lines;
  }
  return wrap(text, 21).slice(0, 3);
}
function headlineLayout(p, top) {
  const lines = viralLines(p.headline);
  const longest = Math.max(...lines.map(l => l.length), 1);
  const size = longest <= 11 ? 112 : longest <= 13 ? 100 : longest <= 15 ? 90 : longest <= 17 ? 80 : longest <= 19 ? 72 : 66;
  const lh = Math.round(size * 1.04);
  const blockH = lines.length * lh;
  // Bottom headline sits above the tip strip (1162-1380); top headline
  // starts under the badge and the tip strip follows it.
  const startY = top ? 185 + size : 1135 - blockH + size;
  let out = '';
  lines.forEach((line, idx) => {
    const y = startY + idx * lh;
    // Highlight hook/number words in yellow, rest white — classic news pin.
    const tspans = line.split(' ').map(w =>
      `<tspan fill="${HOOK_WORDS.test(w) ? '#fde047' : '#ffffff'}">${esc(w)}</tspan>`).join('<tspan> </tspan>');
    out += `<text x="56" y="${y}" font-size="${size}" font-weight="900" letter-spacing="-1" filter="url(#hshadow)">${tspans}</text>`;
  });
  return { svg: out, bottom: startY + (lines.length - 1) * lh + Math.round(size * 0.28) };
}
function headlineBlock(p, top) { return headlineLayout(p, top).svg; }
function svgFor(p, i, photoData) {
  const t = cfg.themes[i % cfg.themes.length];
  const badge = String(p.badge || 'SAVE THIS').toUpperCase().slice(0, 22);
  const bw = Math.min(460, 64 + badge.length * 21);
  const topHeadline = (seedOf(p.id)() > 0.72); // mostly bottom, sometimes top
  const badgeSvg = `<rect x="48" y="48" width="${bw}" height="64" rx="14" fill="#dc2626"/><text x="${48 + bw / 2}" y="92" font-size="30" font-weight="900" letter-spacing="1" text-anchor="middle" fill="#ffffff">${esc(badge)}</text>`;
  const defs = `<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient>
<linearGradient id="shadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient>
<linearGradient id="shadeT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".9"/><stop offset=".55" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<filter id="hshadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#000000" flood-opacity="0.85"/></filter>
</defs>`;
  const head = headlineLayout(p, topHeadline);
  const tipsY = topHeadline ? Math.min(head.bottom + 30, 1162) : 1162;
  const foot = `<text x="56" y="1462" font-size="30" font-weight="800" fill="#ffffff" opacity=".95" filter="url(#hshadow)">${esc(cfg.siteName)}</text><text x="944" y="1452" font-size="28" font-weight="800" text-anchor="end" fill="#fde047" filter="url(#hshadow)">SAVE THIS ↗</text>`;
  if (photoData) {
    const credit = photoCredit(p);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif">
${defs}
<image href="${photoData}" x="0" y="0" width="1000" height="1500" preserveAspectRatio="xMidYMid slice"/>
<rect width="1000" height="1500" fill="url(#${topHeadline ? 'shadeT' : 'shadeB'})"/>
<rect y="700" width="1000" height="800" fill="url(#shadeB)"/>
${badgeSvg}
${head.svg}
${tipsStrip(p, tipsY)}
${credit ? `<text x="944" y="1422" font-size="17" text-anchor="end" fill="#ffffff" opacity=".72">${esc(credit.slice(0, 72))}</text>` : ''}
${foot}
</svg>`;
  }
  // Emergency fallback only (photo fetch/rate-limit failed): same viral layout,
  // scene scaled to fill the whole canvas under the shade — never a split panel.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif">
${defs}
<rect width="1000" height="1500" fill="url(#g)"/>
<g transform="translate(-260 330) scale(1.82)">${sceneFor(p, t).replace('translate(80 650)', 'translate(0 0)')}</g>
<rect width="1000" height="1500" fill="url(#${topHeadline ? 'shadeT' : 'shadeB'})"/>
${badgeSvg}
${head.svg}
${tipsStrip(p, tipsY)}
${foot}
</svg>`;
}

// Pins Pinterest already ingested in the OLD style (or as illustrations)
// are reissued once with a -v2 image file + GUID, because Pinterest never
// updates an existing pin when the feed image changes in place.
const REISSUE = new Set(state.reissueIds || []);
const imgNameFor = p => `${p.id}${REISSUE.has(p.id) ? '-v2' : ''}.${ext}`;
const guidFor = p => `pin-${p.id}${REISSUE.has(p.id) ? '-v2' : ''}`;

// 1. release the next pins (focus boards first so the limited Openverse
// search budget is spent on gym/fitness/beauty/health before other boards)
async function main() {
const done = new Set(state.released.map(r => r.id));
const focusRank = b => { const i = FOCUS_BOARDS.indexOf(b); return i < 0 ? 99 : i; };
const unreleased = queue.filter(p => !done.has(p.id) && !duplicateIds.has(p.id));
// Instagram reel pins release first so the reels feed/board never starves
// behind the much larger beauty/health/fitness queue.
const batch = [...unreleased.filter(p => p.board === 'instagram-reels'),
               ...unreleased.filter(p => p.board !== 'instagram-reels')].slice(0, cfg.pinsPerRun);
const imgDir = path.join(ROOT, 'pins', 'img');
fs.mkdirSync(imgDir, { recursive: true });
async function renderPin(p) {
  const photoData = await photoFor(p).catch(() => null);
  const svg = svgFor(p, queue.indexOf(p), photoData);
  const file = path.join(imgDir, imgNameFor(p));
  if (SVG_ONLY) fs.writeFileSync(file, svg);
  else {
    const { Resvg } = require('@resvg/resvg-js');
    fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: 1000 }, font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' } }).render().asPng());
  }
  const imgHash = sha256(fs.readFileSync(file));
  const prevOwner = state.dedupe.imageHashes[imgHash];
  if (prevOwner && prevOwner !== p.id) console.log(p.id + ': WARNING rendered image duplicates ' + prevOwner);
  else state.dedupe.imageHashes[imgHash] = p.id;
  return !!photoData;
}
// Re-render already-released pins too, so feed images pick up renderer upgrades
// (real photos / illustrated scenes) instead of staying text-only forever.
let photoCount = 0;
// NEW pins first: re-rendering every old pin first used to exhaust the
// Openverse search budget, leaving the new batch as illustrations.
for (const p of [...batch].sort((a, b) => focusRank(a.board) - focusRank(b.board))) {
  if (await renderPin(p)) photoCount++;
  state.released.push({ id: p.id, date: new Date().toISOString() });
  console.log('released', p.id);
}
// Then re-render only reissue pins (new -v2 file/GUID for Pinterest) and
// released pins whose image file is missing. Other old pins are already
// ingested; re-rendering them in place changes nothing on Pinterest.
const batchIds = new Set(batch.map(p => p.id));
const releasedPins = state.released.map(r => queue.find(q => q.id === r.id)).filter(Boolean)
  .filter(p => !batchIds.has(p.id) && (REISSUE.has(p.id) || !fs.existsSync(path.join(imgDir, imgNameFor(p)))))
  .sort((a, b) => focusRank(a.board) - focusRank(b.board));
for (const p of releasedPins) if (await renderPin(p)) photoCount++;
console.log(`pin images: ${photoCount} with real Openverse photos, rest illustrated fallback`);
if (!batch.length) console.log('Queue empty: add more pins to pin-bot/queue.json');
if (queueDirty) fs.writeFileSync(path.join(__dirname, 'queue.json'), JSON.stringify(queue, null, 2));

// 2. rebuild one RSS feed per board
const byId = Object.fromEntries(queue.map(p => [p.id, p]));
fs.mkdirSync(path.join(ROOT, 'feed'), { recursive: true });
for (const board of Object.keys(cfg.boards)) {
  const seenFeed = new Set();
  const rel = state.released.filter(r => byId[r.id] && byId[r.id].board === board && !duplicateIds.has(r.id))
    .filter(r => { const p=byId[r.id], k=textKey(p.headline)+'|'+p.id; if(seenFeed.has(k)) return false; seenFeed.add(k); return true; })
    .slice(-cfg.feedLimit).reverse();
  // Always write the feed file for every configured board (even before its
  // first release) so Pinterest can connect it; empty channel is valid RSS.
  const items = rel.map(r => {
    const p = byId[r.id];
    const img = `${cfg.siteUrl}/pins/img/${imgNameFor(p)}`;
    assertPinImage(img, p.id);
    const f = path.join(imgDir, imgNameFor(p));
    const len = fs.existsSync(f) ? fs.statSync(f).size : 0;
    const link = `${cfg.siteUrl}${p.path}${p.path.includes('?') ? '&' : '?'}utm_source=pinterest&utm_medium=rss&utm_campaign=${p.id}`;
    const mime = ext === 'png' ? 'image/png' : 'image/svg+xml';
    return `<item><title>${esc(p.title)}</title><link>${esc(link)}</link><guid isPermaLink="false">${esc(guidFor(p))}</guid><pubDate>${new Date(r.date).toUTCString()}</pubDate><description>${esc(feedDescription(p))}</description><enclosure url="${esc(img)}" length="${len}" type="${mime}"/><media:content url="${esc(img)}" medium="image" type="${mime}" width="1000" height="1500"/></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${esc(cfg.boards[board])}</title><link>${esc(cfg.siteUrl)}</link><description>${esc(cfg.boards[board])}</description><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${items.join('\n')}\n</channel></rss>\n`;
  if (BANNED_PIN_IMAGE.test(xml)) throw new Error(`${board}: feed contains a banned profile/OG/welcome image`);
  fs.writeFileSync(path.join(ROOT, 'feed', `${board}.xml`), xml);
  console.log(`feed: ${cfg.siteUrl}/feed/${board}.xml (${rel.length} items)`);
}
fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { svgFor, viralLines, headlineBlock, headlineLayout, tipsFor, tipTopicFor, tipsStrip, photoQueryFor, feedDescription, photoCredit, normText, textKey, duplicateIds };
