// scripts/tag-legacy.js
// Injects missing <meta description>, canonical and alt="" on legacy HTML pages.
// Safe attribute-only additions; does not touch tool behaviour or JS.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

function collectHtml(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) collectHtml(p, out);
    else if (e.name.endsWith('.html') && !dir.includes(path.sep + 'scripts')) out.push(p);
  }
}
const files = [];
collectHtml(ROOT, files);

// Pages already fully maintained (skip auto-tagging)
const maintained = new Set([
  'index.html','chart.html','donut.html','pyramid.html',
  'tracker/index.html','The_Ultimate_Gym_2.0/index.html','bingo/ticket.html','Cards/index.html',
  'about.html','privacy.html','contact.html','services/index.html','thanks.html','404.html'
]);

let tagged = 0;
for (const file of files) {
  const rel = path.relative(ROOT, file);
  if (maintained.has(rel)) continue;
  let html = fs.readFileSync(file, 'utf8');
  let changed = false;

  // title
  if (!/<title[^>]*>[\s\S]*?<\/title>/i.test(html)) {
    const base = rel.replace(/\\/g, '/').replace(/\.html$/, '').replace(/\//g, ' › ');
    html = html.replace(/<head>/i, `<head>\n    <title>Syed Subhani — ${base}</title>`);
    changed = true;
  }

  const urlPath = rel.replace(/\\/g, '/');
  let canonicalPath = urlPath;
  if (canonicalPath === 'index.html') canonicalPath = '';
  else if (canonicalPath.endsWith('/index.html')) canonicalPath = canonicalPath.slice(0, -'index.html'.length);
  const canonical = canonicalPath ? `https://syedsubhani.in/${canonicalPath}/` : 'https://syedsubhani.in/';

  // meta description
  if (!/<meta[^>]+name=["']description["']/i.test(html)) {
    const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleM ? titleM[1].trim().replace(/\s+/g,' ') : 'Syed Subhani';
    const desc = `Syed Subhani — ${title}. Free browser tool.`;
    const meta = `<meta name="description" content="${desc}">`;
    html = html.replace(/<meta charset="UTF-8">\s*/i, `$&\n    ${meta}`);
    changed = true;
  }

  // canonical
  if (!/rel=["']canonical["']/i.test(html)) {
    const canon = `<link rel="canonical" href="${canonical}">`;
    html = html.replace(/<meta charset="UTF-8">\s*/i, `$&\n    ${canon}`);
    changed = true;
  }

  // alt on images missing alt
  html = html.replace(/<img([^>]*?)\/?>/gi, (tag, attrs) => {
    if (/alt\s*=/i.test(attrs)) return tag;
    return `<img${attrs} alt="">`;
  }).replace(/<img([^>]*?)>/gi, (tag, attrs) => {
    if (/alt\s*=/i.test(attrs)) return tag;
    return `<img${attrs} alt="">`;
  });

  if (changed) {
    fs.writeFileSync(file, html);
    tagged++;
    console.log('tagged', rel);
  }
}
console.log(`Tagged ${tagged} legacy pages.`);
