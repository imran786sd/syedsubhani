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

function svgFor(p, i) {
  const t = cfg.themes[i % cfg.themes.length];
  const n = p.headline.length, size = n <= 24 ? 104 : n <= 44 ? 88 : 72;
  const lines = wrap(p.headline, Math.floor(840 / (size * 0.62))).slice(0, 6);
  const lh = Math.round(size * 1.15);
  let y = 430, body = '';
  for (const l of lines) { body += `<text x="80" y="${y}" font-size="${size}" font-weight="700" fill="${t.text}">${esc(l)}</text>`; y += lh; }
  y += 30;
  for (const l of wrap(p.subline || '', 28).slice(0, 4)) { body += `<text x="80" y="${y}" font-size="46" fill="${t.sub}">${esc(l)}</text>`; y += 62; }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient></defs>
<rect width="1000" height="1500" fill="url(#g)"/>
<rect x="80" y="150" width="260" height="70" rx="35" fill="${t.accent}"/>
<text x="210" y="197" font-size="32" font-weight="700" text-anchor="middle" fill="${t.bg1}">${esc(p.badge || 'FREE TOOL')}</text>
${body}
<rect x="80" y="1290" width="840" height="4" rx="2" fill="${t.accent}"/>
<text x="80" y="1370" font-size="44" font-weight="700" fill="${t.text}">${esc(cfg.siteName)}</text>
</svg>`;
}

// 1. release the next pins
const done = new Set(state.released.map(r => r.id));
const batch = queue.filter(p => !done.has(p.id)).slice(0, cfg.pinsPerRun);
const imgDir = path.join(ROOT, 'pins', 'img');
fs.mkdirSync(imgDir, { recursive: true });
for (const p of batch) {
  const svg = svgFor(p, queue.indexOf(p));
  const file = path.join(imgDir, `${p.id}.${ext}`);
  if (SVG_ONLY) fs.writeFileSync(file, svg);
  else {
    const { Resvg } = require('@resvg/resvg-js');
    fs.writeFileSync(file, new Resvg(svg, { fitTo: { mode: 'width', value: 1000 }, font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' } }).render().asPng());
  }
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
