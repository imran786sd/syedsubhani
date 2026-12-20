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
  const lines = md.split(/\r?\n/);
  let inList = false;
  let listType = null; // 'ul' or 'ol'
  let listMarker = null;

  const inline = (text) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  };

  // Build HTML line by line with proper list state management
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed === '') { i++; continue; }

    // Heading
    if (/^#{1,3}\s/.test(trimmed)) {
      if (inList) { html += `</${listType}>\n`; inList = false; listType = null; listMarker = null; }
      const level = (trimmed.match(/^#+/)[0]).length;
      const text = trimmed.replace(/^#+\s*/, '');
      html += `<h${level}>${inline(text)}</h${level}>\n`;
      i++; continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      if (inList) { html += `</${listType}>\n`; inList = false; listType = null; listMarker = null; }
      html += `<blockquote>${inline(trimmed.slice(2))}</blockquote>\n`;
      i++; continue;
    }

    // List
    const listMatch = trimmed.match(/^([*\-]|\d+\.)\s(.*)/);
    if (listMatch) {
      const marker = listMatch[1];
      const isOl = /^\d+\.$/.test(marker);
      const tag = isOl ? 'ol' : 'ul';
      if (!inList || listType !== tag || listMarker !== marker) {
        if (inList) html += `</${listType}>\n`;
        html += `<${tag}>\n`;
        inList = true; listType = tag; listMarker = marker;
      }
      html += `<li>${inline(listMatch[2])}</li>\n`;
      i++; continue;
    }

    // Paragraph
    if (inList) { html += `</${listType}>\n`; inList = false; listType = null; listMarker = null; }
    // accumulate paragraph text until structural element
    let para = '';
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (next === '') { i++; break; }
      if (/^#{1,3}\s/.test(next)) { i++; break; }
      if (next.startsWith('> ')) { i++; break; }
      const nm = next.match(/^([*\-]|\d+\.)\s/);
      if (nm) { i++; break; }
      para += (para ? ' ' : '') + next;
      i++;
    }
    html += `<p>${inline(para)}</p>\n`;
  }
  if (inList) html += `</${listType}>\n`;
  return html;
}

// ---------- frontmatter ----------