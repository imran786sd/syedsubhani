# Changelog — syedsubhani.in growth work

All changes are on the `growth-auto` branch. Nothing existing was deleted, renamed, or had its behaviour changed.

## Phase 1 — Audit (`AUDIT.md`)
- Inventoried every page/tool (homepage, 7 mission tools + legacy duplicates), titles, descriptions, headings, links, mobile/performance/accessibility.
- Ranked tools by opportunity: Budget Tracker > Sunburst > Pie & Donut > Pyramid & Funnel > Gym > Bingo > UNO.
- Committed: `AUDIT.md`.

## Phase 2 — Technical SEO
- Unique `<title>` (<60 chars) and meta description (<155 chars) per page; canonical URL; Open Graph + Twitter cards; `lang`, viewport, favicon.
- JSON-LD: `WebSite` + `Person` on homepage; `SoftwareApplication` (free, browser-based) + `BreadcrumbList` on each tool.
- `sitemap.xml` (absolute `https://syedsubhani.in` URLs, lastmod) and `robots.txt` at repo root.
- Internal linking: homepage ↔ tools ↔ guides; "Other free tools" section on every tool page.
- Performance: deferred/non-critical scripts, pinned CDN versions (Chart.js 2.9.4 for the gym app; Font Awesome media=print trick), image dimensions added, oversized icons compressed (icon-192.png 4.9MB→60KB, icons-512.png 4.4MB→286KB, hmmm.png 3.9MB→8KB, logo.png 194KB→169KB).
- Added `.nojekyll` (site is not Jekyll), `404.html`, `privacy.html`, `about.html`, `contact.html` (mailto + `FORM_ENDPOINT_PLACEHOLDER` form).
- Legacy/duplicate pages kept; `sunburst.html` and `chart.backup.html` canonicalized to `chart.html`.
- Pre-existing uncommitted changes on `main` (Gym/*) left untouched.

## Phase 3 — Landing content per tool
- Added 500–900 word how-to (4–6 steps), FAQ (4–6), tips/examples, and related-tool links below each mission tool (Sunburst, Pie & Donut, Pyramid & Funnel, Budget Tracker, Gym, Bingo, UNO). Tools remain above the fold.

## Phase 4 — Guides
- 8 guides under `guides/<slug>/index.html` (clean URLs):
  - how-to-make-sunburst-chart-excel-online
  - when-to-use-a-funnel-chart
  - simple-budgeting-method-for-beginners
  - how-to-log-workouts-progressive-overload
  - how-to-host-a-bingo-night
  - uno-rules-explained
  - pie-vs-donut-chart-when-to-use
  - pyramid-chart-hierarchy-explained
- Each 900–1500 words, unique angle, last-updated date, link to relevant tool, gym/budget include "not professional advice" note.
- `scripts/build-guides.js` (Node, no heavy deps) converts `content/guides/*.md` → `guides/<slug>/index.html` via `scripts/guide-template.html`, and regenerates `guides/index.html` and `sitemap.xml`.
- `content/guides/*.md` sources included for future posts.

## Phase 5 — Monetisation readiness (no third-party scripts)
- Hidden-when-empty `<div id="ad-slot-top">` containers on all tool and guide pages.
- "Pro features coming soon" banner on Sunburst Editor (HD export, saved projects, templates) with waitlist `mailto:`; no fake payment flow.
- "Hire me" section on homepage; `services/` page with 3 fixed-scope offers, process, contact, `{{PRICE}}` placeholders. Wording truthful: Team Lead building interactive data tools and dashboards.
- Commented-out privacy-friendly analytics placeholder (GoatCounter / Cloudflare Web Analytics / Google Analytics) on every page; nothing enabled.
- `thanks.html` added.

## Phase 6 — Automation
- `scripts/audit.js`: scans all served HTML for missing/duplicate titles/descriptions, missing alt text, missing canonicals, pages missing from sitemap, broken internal links; prints report, exits non-zero on errors.
- `.github/workflows/audit.yml`: runs audit on every push and weekly (Mondays), fails on broken internal links; no deploy, no secrets.
- `WEEKLY_ROUTINE.md`: exact weekly routine.

## Phase 7 — Report files
- `CHANGELOG.md`, `NEXT_STEPS_FOR_ME.md` (this file's companion).

## Assumptions
- Absolute canonical URLs use `https://syedsubhani.in` (no repo-name path prefix) per GitHub Pages custom domain.
- Existing folder/file names preserved so no links break (e.g. `The_Ultimate_Gym_2.0/`).
- Static-only hosting: no PHP/Node/server-side redirects; all generated HTML committed to the repo.
- No black-hat SEO, no invented statistics, no copied content, no third-party ad/tracking scripts added.
