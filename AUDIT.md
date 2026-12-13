# SEO & Growth Audit — syedsubhani.in
**Branch:** growth-auto | **Hosting:** GitHub Pages (static), custom domain `https://syedsubhani.in` | **Jekyll:** none (`.nojekyll` to be added)

## 1. Scope — every page in the repo

| # | URL (absolute canonical) | Folder/File | Type | Notes |
|---|--------------------------|-------------|------|-------|
| 1 | https://syedsubhani.in/ | index.html | Homepage | Portfolio landing + profile |
| 2 | https://syedsubhani.in/chart.html | chart.html | **Sunburst Editor** (mission tool) | Has meta description + OG title already |
| 3 | https://syedsubhani.in/sunburst.html | sunburst.html | Sunburst Editor (legacy v7.1 duplicate) | Near-duplicate of chart.html; keep, add canonical |
| 4 | https://syedsubhani.in/chart.backup.html | chart.backup.html | Sunburst backup (legacy v6.6) | Keep as-is; add canonical/noindex later |
| 5 | https://syedsubhani.in/donut.html | donut.html | **Pie & Donut Editor** (mission tool) | No meta description / OG |
| 6 | https://syedsubhani.in/pyramid.html | pyramid.html | **Pyramid & Funnel** (mission tool) | No meta description / OG |
| 7 | https://syedsubhani.in/tracker/ | tracker/index.html | **Budget Tracker** (mission tool) | Has meta description; PWA + Firebase |
| 8 | https://syedsubhani.in/tracker/documentation.html | tracker/documentation.html | Budget Tracker docs | Internal page |
| 9 | https://syedsubhani.in/The_Ultimate_Gym_2.0/ | The_Ultimate_Gym_2.0/index.html | **Ultimate Gym** (mission tool) | No meta description / OG; unpinned CDN scripts |
| 10 | https://syedsubhani.in/The_Ultimate_Gym_2.0/... | app.js, config.js, firebase-init.js, etc. | Gym assets | Uncommitted edits exist on main (pre-existing, left untouched) |
| 11 | https://syedsubhani.in/bingo/ticket.html | bingo/ticket.html | **Bingo Ticket** (mission tool) | No meta description / OG |
| 12 | https://syedsubhani.in/bingo/index.html | bingo/index.html | Redirect to ticket.html | Meta refresh + JS redirect (existing pattern) |
| 13 | https://syedsubhani.in/bingo/generator.html | bingo/generator.html | Housie Number Generator | Extra bingo tool |
| 14 | https://syedsubhani.in/Cards/ | Cards/index.html | **UNO** (mission tool) | Uses unpinned Supabase CDN; external image |
| 15 | https://syedsubhani.in/uni/index.html | uni/index.html | UNO (Supabase variant) | Extra / legacy |
| 16 | https://syedsubhani.in/uni/uni.html | uni/uni.html | UNO Mega Party | Extra / legacy |
| 17 | https://syedsubhani.in/resume-builder.html | resume-builder.html | Resume Builder | Extra legacy tool |
| 18 | https://syedsubhani.in/resume-templates.html | resume-templates.html | Resume Templates | Extra legacy tool |
| 19 | https://syedsubhani.in/resume-contact.html | resume-contact.html | Redirect | Redirect page |
| 20 | https://syedsubhani.in/frequency/* | frequency/ (7 files) | Frequency game/levels | Extra legacy |
| 21 | https://syedsubhani.in/Gym/* | Gym/ (older gym) | Older Gym version | Has uncommitted edits on main; left untouched |
| 22 | https://syedsubhani.in/budget/* | budget/ (older budget) | Older budget | Duplicate of tracker concept |
| 23 | https://syedsubhani.in/test.html / test1.html | test.html, test1.html | Test duplicates | Legacy test files |

Total HTML files: ~33. Mission tools are #2, #5, #6, #7, #9, #11, #14.

> Safety note: no existing tool or user content is deleted or renamed in this plan. Legacy/duplicate pages are kept and (where sensible) given a canonical pointing at the preferred mission URL.

## 2. Per-page audit (mission tools + homepage)

### 2.1 Homepage — index.html
- **Title:** "Syed Subhani" (13 chars) — too generic, no keyword.
- **Meta description:** missing.
- **Canonical:** missing.
- **Open Graph / Twitter:** missing.
- **Headings:** one `<h1>` (profile name), `<h2>` "My Projects". OK structure.
- **Word count:** low (~120 visible words) — thin for a homepage; needs "Hire me" + services copy.
- **Internal links:** links to all 7 tools in nav dropdown + project cards, all `target="_blank"` (opens new tab — keeps user on site but dilutes session); LinkedIn contact.
- **Mobile:** responsive nav exists; viewport present.
- **Performance:** Google Fonts (Poppins) + Font Awesome 6.4.0 from cdnjs (unpinned version `6.4.0`, render-blocking in `<head>`). SVG data-URI favicon (good, no request).
- **Accessibility:** `lang="en"`, alt text on profile image, but nav logo is an icon with no aria-label; project cards are `<a>` wrapping block content (acceptable).
- **Broken links:** none detected among internal tool links.

### 2.2 Sunburst Editor — chart.html (TARGET: "sunburst chart maker online free")
- **Title:** "Free Sunburst Chart Maker – Online Hierarchical Chart Editor" (~58 chars) — good.
- **Meta description:** present (~150 chars) — good.
- **OG:** og:title, og:description, og:type present. Missing og:image, og:url.
- **Canonical:** missing.
- **Headings:** no `<h1>` — the page is an app shell; add a visually hidden or above-fold `<h1>` for SEO.
- **Word count:** near zero visible text (app interface). Needs the Phase 3 how-to/FAQ section below the tool.
- **Internal links:** footer "Back to portfolio" → `https://syedsubhani.in` (absolute, good). No "Other free tools" section.
- **Mobile:** responsive breakpoint at 899px; sidebar stacks. OK.
- **Performance:** d3.v7 from d3js.org (render-blocking, unpinned minor — `d3.v7.min.js` pins major only). Large inline script (~1000 lines) — unavoidable (it's the tool), but content below the tool won't push it below fold.
- **Accessibility:** SVG chart has no `aria-label`/`role`; tooltip is a div (no role). Grid inputs lack associated `<label>` elements.
- **Broken links:** none.
- **Ad slot:** already has `#ad-slot-top` in footer (good).

### 2.3 Pie & Donut Editor — donut.html (TARGET: "donut chart generator", "pie chart maker online")
- **Title:** "Pie & Donut Editor Pro v2.0" (~32 chars) — good, short.
- **Meta description:** missing.
- **OG / Twitter / canonical:** missing.
- **Headings:** none (app shell). Needs `<h1>`.
- **Word count:** near zero. Needs Phase 3 section.
- **Internal links:** none within the page (only footer absent). No link back to homepage or other tools.
- **Mobile:** `height: 100vh`, fixed 450px sidebar — cramped on phones; responsive handling weak.
- **Performance:** d3.v7 render-blocking in head.
- **Accessibility:** no labels on inputs, no chart ARIA.
- **Broken links:** none.

### 2.4 Pyramid & Funnel — pyramid.html (TARGET: "funnel chart maker", "pyramid chart generator")
- **Title:** "Pyramid & Funnel Editor Pro (Fixed)" (~39 chars) — includes "Fixed" (noise); consider cleaner title.
- **Meta description:** missing.
- **OG / Twitter / canonical:** missing.
- **Headings:** none. Needs `<h1>`.
- **Word count:** near zero. Needs Phase 3 section.
- **Internal links:** none.
- **Performance:** d3.v7 render-blocking, plus a global `window.onerror` handler that replaces body HTML on error (fine).
- **Accessibility:** no input labels.
- **Broken links:** none.

### 2.5 Budget Tracker — tracker/index.html (TARGET: "budget tracker online free", "expense tracker")
- **Title:** "Budget Tracker Pro" (~20 chars) — good but generic.
- **Meta description:** present ("A powerful Budget Tracker PWA with Google Sync, charts, and dark mode. Manage your expenses easily.") — good.
- **OG / Twitter / canonical:** missing.
- **PWA:** manifest.json + service worker present (good for repeat visits).
- **Auth:** Google sign-in via Firebase + guest demo — users can use without account (good for SEO, since content is usable logged out after guest login).
- **Performance:** Font Awesome as render-blocking (mitigated with `media=print onload` trick + noscript fallback — good); d3 `defer` (good); preconnects to fonts/cdnjs (good).
- **Internal links:** none to other tools.
- **Accessibility:** extensive `aria-label`, `role`, `tabindex` — best in class on the site.
- **Images:** `icons/icon-192.png` is ~4.9 MB — **far too large**, must compress.
- **Broken links:** none internal.

### 2.6 Ultimate Gym — The_Ultimate_Gym_2.0/index.html (TARGET: "workout log tracker", "gym membership manager")
- **Title:** "The Ultimate Gym 2.0 Dashboard" (~35 chars) — OK.
- **Meta description:** missing.
- **OG / Twitter / canonical:** missing.
- **Headings:** `<h1>` inside auth card only ("THE ULTIMATE GYM 2.0"); dashboard has `<h2>`. App shell, thin text.
- **Performance:** **multiple render-blocking unpinned CDN scripts:** chart.js (`cdn.jsdelivr.net/npm/chart.js` — no version), jspdf 2.5.1, jspdf-autotable 3.5.28, Font Awesome 6.4.0. External Unsplash hero image (could 404/slow). No `defer`.
- **Accessibility:** nav items use `role="button"`/`tabindex` on spans (keyboard handling unclear).
- **Images:** `logo.png` ~194 KB (compress), Unsplash external image.
- **Broken links:** none internal.

### 2.7 Bingo Ticket — bingo/ticket.html (TARGET: "online bingo ticket generator", "bingo card generator")
- **Title:** "Housie Ticket Generator" (~27 chars) — "Housie" is India-specific; consider "Bingo" in title for broader search.
- **Meta description:** missing.
- **OG / Twitter / canonical:** missing.
- **Headings:** `<h2>` only; add `<h1>`.
- **Word count:** tiny. Needs Phase 3 section.
- **Inline JS:** small (~50 lines), fine.
- **Internal links:** none.
- **Mobile:** simple centered card, mobile-friendly.
- **Accessibility:** table has no `<caption>`/`aria-label`; cells have inline onclick.
- **Broken links:** none.

### 2.8 UNO — Cards/index.html (TARGET: "play uno online", "uno multiplayer")
- **Title:** "UNO Multiplayer Table" (~24 chars) — good.
- **Meta description:** missing.
- **OG / Twitter / canonical:** missing.
- **Headings:** `<h1>` present.
- **Content:** includes real rules text (good unique content).
- **Performance:** Supabase JS `@2` unpinned, render-blocking in head (and implies a third-party backend dependency — the multiplayer won't work without a Supabase project; note as limitation).
- **External image:** notebook.svg from gidd.io (hotlink — could break).
- **Internal links:** none.
- **Accessibility:** modal/panel structure; no ARIA on game controls.
- **Broken links:** external image risk.

## 3. Cross-cutting issues

1. **No `robots.txt`, no `sitemap.xml`** — search engines can't discover pages efficiently.
2. **No `.nojekyll`** — site isn't Jekyll, but GitHub Pages may still treat underscore-prefixed files cautiously; adding `.nojekyll` is safe and speeds builds.
3. **No canonical URLs anywhere** — duplicate/legacy pages (sunburst.html, chart.backup.html, test.html, budget/) risk duplicate content.
4. **Meta descriptions missing on 7 of 9 key pages** — CTR from SERPs suffers.
5. **No Open Graph / Twitter Cards** — link previews on social look poor.
6. **No `<h1>` on tool pages** — weak topical signal.
7. **Internal linking is weak** — tools don't link to each other or to a hub; no "Other free tools" section.
8. **Render-blocking, unpinned CDN scripts** on donut/pyramid/gym/uno (d3, chart.js, jspdf, supabase, font-awesome).
9. **Oversized image:** tracker/icons/icon-192.png (~4.9 MB); logo.png (~194 KB).
10. **No 404.html, about.html, privacy.html, contact.html** — required for ad-network trust (AdSense etc.) and for users.
11. **No structured data (JSON-LD)** — no WebSite/Person/SoftwareApplication/Breadcrumb schema.
12. **External dependencies in tools:** Gym/Firebase, Uno/Supabase, tracker/Firebase — fine as existing features, but new pages must avoid third-party scripts (per safety rules).
13. **Uncommitted changes on main:** Gym/app.js, Gym/firebase-init.js, Gym/index.html, Gym/style.css are modified but uncommitted. Left untouched on purpose; not part of this work.

## 4. Target search intent per tool & opportunity ranking

| Rank | Tool | Target intent (primary keyword) | Reasoning |
|------|------|---------------------------------|-----------|
| 1 | Budget Tracker (tracker/) | "budget tracker online free", "expense tracker online" | High-volume, clear commercial intent; tool is complete, PWA, already has description; strongest near-term opportunity. |
| 2 | Sunburst Editor (chart.html) | "sunburst chart maker online free", "sunburst chart generator" | Long-tail, low competition, already has good title/description; chart tools get steady educational/business traffic. |
| 3 | Pie & Donut Editor (donut.html) | "donut chart generator", "pie chart maker online" | High-volume head term ("pie chart") but competitive; donut long-tail is realistic. |
| 4 | Pyramid & Funnel (pyramid.html) | "funnel chart maker", "sales funnel chart", "pyramid chart generator" | Niche B2B/marketing audience; lower volume but high intent and low competition. |
| 5 | Workout log / Gym (The_Ultimate_Gym_2.0/) | "workout log tracker", "gym membership manager" | "Workout log" is competitive; the tool is a full dashboard (auth-gated), which limits SEO value of the inner app. Landing content + guide can still rank. |
| 6 | Bingo Ticket (bingo/ticket.html) | "online bingo ticket generator", "bingo card generator" | Seasonal/event traffic; simple tool, easy to rank for long-tail "printable bingo ticket generator". |
| 7 | UNO (Cards/) | "play uno online", "uno multiplayer" | Highly competitive term; multiplayer requires Supabase backend (may not be live), so SEO value is in the rules content. |

**Recommended content sequence:** Budget Tracker guide → Sunburst guide → Pie/Donut guide → Funnel guide → Workout log guide → Bingo night guide → UNO rules guide.

## 5. Accessibility basics (all tool pages)
- `lang="en"` present on all.
- Viewport present on all.
- Missing: form `<label>` elements on grid inputs; chart `aria-label`; skip-to-content link; focus styles vary.
- Colour is used as the only cue in some chart legends (add patterns/labels).

## 6. Performance notes
- d3.v7 (~130 KB gzipped) is loaded on every chart tool; pinned only to major version.
- chart.js / jspdf / supabase on gym & uno are unpinned (`latest`) — pin exact versions.
- No image dimensions/lazy loading (few `` in tools; profile image on homepage has no width/height).

## 7. Broken links
- No broken **internal** links found among mission pages.
- External risks: Unsplash image (gym), gidd.io notebook image (uno), Font Awesome/CDN links (third-party, outside our control).
- `bingo/index.html` is an intentional redirect to `bingo/ticket.html` (keep).

---
*Next: Phase 2 (Technical SEO). See git branch `growth-auto`.*