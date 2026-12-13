// scripts/build-guides.js
// Converts content/guides/*.md into guides/<slug>/index.html using a shared template,
// regenerates guides/index.html and sitemap.xml. Node only, no heavy dependencies.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content', 'guides');
const GUIDES_DIR = path.join(ROOT, 'guides');
const TEMPLATE_FILE = path.join(ROOT, 'scripts', 'guide-template.html');
const SITEMAP_FILE = path.join(ROOT, 'sitemap.xml');
const SITE = 'https://syedsubhani.in';

if (!fs.existsSync(CONTENT_DIR)) {
  console.error('Missing content/guides directory:', CONTENT_DIR);
  process.exit(1);
}

// ---------- tiny markdown -> HTML ----------
function escapeHtml(text) {
  return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mdToHtml(md) {
  let html = '';
  let block = '';
  const lines = md.split(/\r?\n/);
  let inList = false;
  let listType = null; // 'ul' or 'ol'

  const flushBlock = () => {
    if (!block.trim()) return;
    const b = block.trim();
    if (b.startsWith('# ')) {
      html += `<h1>${escapeHtml(b.slice(2).trim())}</h1>\n`;
    } else if (b.startsWith('## ')) {
      html += `<h2>${escapeHtml(b.slice(3).trim())}</h2>\n`;
    } else if (b.startsWith('### ')) {
      html += `<h3>${escapeHtml(b.slice(4).trim())}</h3>\n`;
    } else if (b.startsWith('> ')) {
      html += `<blockquote>${escapeHtml(b.slice(2).trim())}</blockquote>\n`;
    } else if (/^\*\s/.test(b) || /^-\s/.test(b)) {
      // handled by list state below
    } else if (/^\d+\.\s/.test(b)) {
      // handled by list state below
    } else {
      html += `<p>${inline(b)}</p>\n`;
    }
    block = '';
  };

  const inline = (text) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  };

  // Simpler line-by-line state machine
  html = '';
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed === '') { i++; continue; }
    // Heading
    if (/^#{1,3}\s/.test(trimmed)) {
      const level = (trimmed.match(/^#+/)[0]).length;
      const text = trimmed.replace(/^#+\s*/, '');
      html += `<h${level}>${inline(text)}</h${level}>\n`;
      i++; continue;
    }
    // Blockquote
    if (trimmed.startsWith('> ')) {
      html += `<blockquote>${inline(trimmed.slice(2))}</blockquote>\n`;
      i++; continue;
    }
    // List
    const listMatch = trimmed.match(/^(\*|-|\d+\.)\s(.*)/);
    if (listMatch) {
      const marker = listMatch[1];
      const isOl = /^\d+\.$/.test(marker);
      const tag = isOl ? 'ol' : 'ul';
      if (!inList || listType !== tag) {
        if (inList) html += `</${listType}>\n`;
        html += `<${tag}>\n`;
        inList = true; listType = tag;
      }
      html += `<li>${inline(listMatch[2])}</li>\n`;
      i++; continue;
    }
    // Paragraph
    let para = trimmed;
    i++;
    while (i < lines.length && lines[i].trim() !== '' && !/^#{1,3}\s/.test(lines[i].trim()) && !/^> /.test(lines[i].trim()) && !/^(\*|-|\d+\.)\s/.test(lines[i].trim())) {
      para += ' ' + lines[i].trim();
      i++;
    }
    html += `<p>${inline(para)}</p>\n`;
  }
  if (inList) html += `</${listType}>\n`;
  return html;
}

// ---------- frontmatter ----------
const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
function parseFrontmatter(text) {
  const m = text.match(FM_RE);
  if (!m) return { front: {}, body: text };
  const front = {};
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    front[key] = val;
  }
  return { front, body: m[2] };
}

// ---------- template ----------
const template = fs.readFileSync(TEMPLATE_FILE, 'utf8');

function renderGuide(front, bodyHtml) {
  const slug = front.slug;
  const title = front.title;
  const desc = front.description || '';
  const date = front.date || new Date().toISOString().slice(0, 10);
  const tool = front.tool || '';
  const canonical = `${SITE}/guides/${slug}/`;
  const breadcrumb = [
    { name: 'Home', item: `${SITE}/` },
    { name: 'Guides', item: `${SITE}/guides/` },
    { name: title, item: canonical }
  ];
  const toolLink = tool ? `<p style="margin:10px 0;"><strong>Related tool:</strong> <a href="${toolLinkUrl(tool)}" style="color:#4361ee; text-decoration:none; font-weight:600;">Open ${toolName(tool)} &rarr;</a></p>` : '';

  const jsonld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${SITE}/#person`, 'name': 'Syed Subhani', 'jobTitle': 'Team Lead', 'url': `${SITE}/` },
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        'headline': title,
        'description': desc,
        'author': { '@id': `${SITE}/#person` },
        'publisher': { '@id': `${SITE}/#person` },
        'url': canonical,
        'datePublished': date,
        'dateModified': date,
        'mainEntityOfPage': { '@type': 'WebPage', '@id': canonical },
        'image': `${SITE}/`
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': breadcrumb.map((b, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': b.name, 'item': b.item }))
      }
    ]
  }, null, 2);

  return template
    .replace(/{{TITLE}}/g, title)
    .replace(/{{DESCRIPTION}}/g, desc)
    .replace(/{{CANONICAL}}/g, canonical)
    .replace(/{{DATE}}/g, date)
    .replace(/{{JSONLD}}/g, jsonld)
    .replace(/{{BODY}}/g, bodyHtml)
    .replace(/{{TOOL_LINK}}/g, toolLink)
    .replace(/{{LAST_UPDATED}}/g, date);
}

function toolName(tool) {
  const names = { chart: 'Sunburst Editor', donut: 'Pie & Donut Editor', pyramid: 'Pyramid & Funnel', tracker: 'Budget Tracker', gym: 'Gym Dashboard', bingo: 'Bingo Ticket', uno: 'UNO Game' };
  return names[tool] || tool;
}
function toolLinkUrl(tool) {
  const urls = { chart: '/chart.html', donut: '/donut.html', pyramid: '/pyramid.html', tracker: '/tracker/', gym: '/The_Ultimate_Gym_2.0/', bingo: '/bingo/ticket.html', uno: '/Cards/' };
  return `${SITE}${urls[tool] || '/'}`;
}

// ---------- main ----------
fs.mkdirSync(GUIDES_DIR, { recursive: true });

const mdFiles = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md')).sort();
const guides = [];

for (const file of mdFiles) {
  const text = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  const { front, body } = parseFrontmatter(text);
  const slug = front.slug || file.replace(/\.md$/, '');
  const bodyHtml = mdToHtml(body);
  const out = renderGuide(front, bodyHtml);
  const guideDir = path.join(GUIDES_DIR, slug);
  fs.mkdirSync(guideDir, { recursive: true });
  fs.writeFileSync(path.join(guideDir, 'index.html'), out);
  guides.push({ slug, title: front.title, desc: front.description || '', date: front.date || new Date().toISOString().slice(0, 10), url: `${SITE}/guides/${slug}/` });
  console.log('built', slug);
}

// guides/index.html
let listHtml = '';
for (const g of guides) {
  listHtml += `<li><a href="https://syedsubhani.in/guides/${g.slug}/">${escapeHtml(g.title)}</a> <span style="color:#6b7280; font-size:0.85rem;">— ${g.desc}</span></li>\n`;
}
const guidesIndex = template
  .replace(/{{TITLE}}/g, 'Guides — Free Browser Tool Tutorials')
  .replace(/{{DESCRIPTION}}/g, 'Step-by-step guides for sunburst, pie & donut, pyramid & funnel charts, budget tracking, gym workouts, bingo nights and UNO.')
  .replace(/{{CANONICAL}}/g, `${SITE}/guides/`)
  .replace(/{{DATE}}/g, new Date().toISOString().slice(0, 10))
  .replace(/{{JSONLD}}/g, JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${SITE}/#person`, 'name': 'Syed Subhani', 'jobTitle': 'Team Lead', 'url': `${SITE}/` },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
        { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': `${SITE}/guides/` }
      ]}
    ]
  }, null, 2))
  .replace(/{{BODY}}/g, `<h1>Guides</h1><p>Practical, step-by-step tutorials tied to our free browser tools.</p><ul style="max-width:600px;">${listHtml}</ul>`)
  .replace(/{{TOOL_LINK}}/g, '')
  .replace(/{{LAST_UPDATED}}/g, new Date().toISOString().slice(0, 10));
fs.mkdirSync(path.join(GUIDES_DIR), { recursive: true });
fs.writeFileSync(path.join(GUIDES_DIR, 'index.html'), guidesIndex);
console.log('built guides/index.html');

// sitemap.xml
const pages = [
  { loc: `${SITE}/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'weekly', priority: '1.0' },
  { loc: `${SITE}/chart.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/donut.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/pyramid.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/tracker/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/The_Ultimate_Gym_2.0/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.9' },
  { loc: `${SITE}/bingo/ticket.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE}/Cards/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE}/about.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.5' },
  { loc: `${SITE}/privacy.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.5' },
  { loc: `${SITE}/contact.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.5' },
  { loc: `${SITE}/services/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.5' },
  { loc: `${SITE}/thanks.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.4' },
  { loc: `${SITE}/404.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/sunburst.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/chart.backup.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/Gym/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/Gym/documentation.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/Gym/yahoo.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/I.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/level1.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/level2.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/level3.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/level4.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/level5.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/frequency/testing.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/budget/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/budget/test.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/resume-builder.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/resume-templates.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/resume-contact.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/test.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.1' },
  { loc: `${SITE}/test1.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.1' },
  { loc: `${SITE}/uni/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/uni/uni.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/bingo/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/bingo/generator.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/tracker/documentation.html`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'yearly', priority: '0.3' },
  { loc: `${SITE}/guides/`, lastmod: new Date().toISOString().slice(0, 10), changefreq: 'weekly', priority: '0.7' }
];
for (const g of guides) {
  pages.push({ loc: g.url, lastmod: g.date, changefreq: 'monthly', priority: '0.6' });
}
let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
for (const p of pages) {
  sitemap += `  <url>\n    <loc>${p.loc}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>\n`;
}
sitemap += '</urlset>\n';
fs.writeFileSync(SITEMAP_FILE, sitemap);
console.log('wrote sitemap.xml with', pages.length, 'urls');
console.log('DONE');
