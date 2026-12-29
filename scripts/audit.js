// scripts/audit.js
// Scans all served HTML for SEO/issues. Exits non-zero on errors.
// Run: node scripts/audit.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://syedsubhani.in';

// ---------- collect served HTML files (exclude build scripts & templates) ----------
function collectHtml(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) collectHtml(p, out);
    else if (e.name.endsWith('.html') && !dir.includes(path.sep + 'scripts')) out.push(p);
  }
}
const htmlFiles = [];
collectHtml(ROOT, htmlFiles);
htmlFiles.sort();

// ---------- helpers ----------
function toUrl(file) {
  let u = path.relative(ROOT, file).replace(/\\/g, '/');
  const isIndex = (u === 'index.html') || u.endsWith('/index.html');
  if (isIndex) {
    u = u === 'index.html' ? '' : u.slice(0, -'index.html'.length).replace(/\/$/, '');
    return u ? `${DOMAIN}/${u}/` : `${DOMAIN}/`;
  }
  return `${DOMAIN}/${u}`;
}
function fileFromUrl(url) {
  let u = url;
  if (u.startsWith(DOMAIN)) u = u.slice(DOMAIN.length);
  if (!u || u === '/') return path.join(ROOT, 'index.html');
  if (u.endsWith('/')) u = u + 'index.html';
  return path.join(ROOT, u.slice(1));
}
const attrRe = /(?:^|\s)(?:href|src)\s*=\s*["']([^"']+)["']/gi;
function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// ---------- parse sitemap ----------
const sitemapText = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const sitemapUrls = new Set([...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));

const errors = [];
const infos = [];

// Pages intentionally kept out of the sitemap (soft-404 cleanup, Phase 1):
// test/backup/stub/thank-you pages, redirect stubs, the 404 page, and the
// placeholder services page. Do not re-add these to sitemap.xml;
// noindexed pages must stay out too.
const SITEMAP_EXCLUDED = new Set([
  '404.html', 'thanks.html', 'test.html', 'test1.html',
  'chart.backup.html', 'sunburst.html', 'resume-contact.html', 'bingo/index.html',
  'frequency/I.html', 'frequency/testing.html', 'services/index.html',
]);

for (const file of htmlFiles) {
  const url = toUrl(file);
  const rel = path.relative(ROOT, file);
  const html = fs.readFileSync(file, 'utf8');

  // --- title ---
  const titleMatches = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
  if (titleMatches.length === 0) {
    errors.push(`${rel}: missing <title>`);
  } else if (titleMatches.length > 1) {
    errors.push(`${rel}: ${titleMatches.length} <title> tags (duplicate)`);
  } else {
    const title = titleMatches[0][1].trim();
    if (!title) errors.push(`${rel}: empty <title>`);
    else if (title.length > 60) infos.push(`${rel}: title ${title.length} chars (>60): ${title}`);
  }

  // --- meta description ---
  const descMatches = [...html.matchAll(/<meta[^>]+name=["']description["'][^>]*>/gi)];
  if (descMatches.length === 0) {
    errors.push(`${rel}: missing meta description`);
  } else if (descMatches.length > 1) {
    errors.push(`${rel}: ${descMatches.length} meta descriptions (duplicate)`);
  } else {
    const cm = descMatches[0][0].match(/content=["']([\s\S]*?)["']/);
    const desc = (cm ? cm[1] : '').trim();
    if (!desc) errors.push(`${rel}: empty meta description`);
    else if (desc.length > 155) infos.push(`${rel}: meta description ${desc.length} chars (>155)`);
  }

  const isNoindex = /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  const sitemapExcluded = SITEMAP_EXCLUDED.has(rel.replace(/\\/g, '/')) || isNoindex;

  // --- canonical ---
  const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  if (!canonMatch) {
    errors.push(`${rel}: missing canonical`);
  } else {
    const canon = canonMatch[1];
    if (!sitemapExcluded && !sitemapUrls.has(canon)) errors.push(`${rel}: canonical (${canon}) not in sitemap.xml`);
    else if (canon !== url) infos.push(`${rel}: canonical (${canon}) differs from page URL (${url})`);
  }

  // --- alt text on images ---
  for (const m of html.matchAll(/<img[^>]*>/gi)) {
    const tag = m[0];
    if (!/alt=["']/i.test(tag)) {
      const src = (tag.match(/src=["']([^"']+)["']/i) || [])[1] || '?';
      errors.push(`${rel}: image missing alt text (src=${src})`);
    }
  }

  // --- in sitemap? ---
  if (sitemapExcluded && sitemapUrls.has(url)) errors.push(`${rel}: ${url} is excluded/noindex but still in sitemap.xml`);
  if (!sitemapExcluded && !sitemapUrls.has(url)) errors.push(`${rel}: ${url} not in sitemap.xml`);

  // --- broken internal links ---
  for (const m of html.matchAll(attrRe)) {
    let u = m[1];
    if (u.includes('${')) continue; // JS template literal, dynamic at runtime
    if (/^(https?:)?\/\//i.test(u)) {
      if (!u.startsWith(DOMAIN)) continue; // external
      u = u.slice(DOMAIN.length);
    }
    if (/^(mailto:|tel:|javascript:|data:|#)/i.test(u)) continue;
    u = u.split(/[?#]/)[0];
    let target = u.startsWith('/') ? fileFromUrl(DOMAIN + u) : path.join(path.dirname(file), u);
    let ok = false;
    try {
      if (fs.existsSync(target)) ok = true;
      else if (fs.existsSync(target + '.html')) ok = true;
      else if (fs.statSync(target).isDirectory() && fs.existsSync(path.join(target, 'index.html'))) ok = true;
    } catch (e) {}
    if (!ok) errors.push(`${rel}: broken internal link "${m[1]}" -> ${target}`);
  }
}

// ---------- report ----------
console.log(`Scanned ${htmlFiles.length} served HTML pages.`);
console.log(`Sitemap has ${sitemapUrls.size} URLs.`);
console.log('');
if (infos.length) {
  console.log('INFO (non-fatal):');
  for (const i of infos) console.log('  -', i);
  console.log('');
}
if (errors.length) {
  console.log(`ERRORS: ${errors.length}`);
  for (const e of errors) console.log('  -', e);
  console.log('');
  console.log('AUDIT FAILED');
  process.exit(1);
}
console.log('AUDIT PASSED — no errors.');
process.exit(0);
