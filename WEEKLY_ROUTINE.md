# Weekly growth routine — syedsubhani.in

Run this routine once a week (about 30–60 minutes). All work happens on the `growth-auto` branch; you review and merge into `main` yourself.

## Every week

1. **Run the SEO audit**
   - Locally: `node scripts/audit.js` (must print "AUDIT PASSED").
   - The GitHub Actions workflow `.github/workflows/audit.yml` also runs on every push and weekly on Mondays. It fails the run on broken internal links — fix those before merging.

2. **Write or approve one new guide**
   - Draft a Markdown file in `content/guides/<slug>.md` (frontmatter: title, description, slug, date, tool).
   - 900–1500 words, unique angle, concrete examples, link to the relevant tool, "last updated" date.
   - Gym and budget content must include the "not professional advice" note.
   - Regenerate: `node scripts/build-guides.js` (creates `guides/<slug>/index.html`, updates `guides/index.html` and `sitemap.xml`).
   - Re-run `node scripts/audit.js`.

3. **Check Google Search Console**
   - Confirm pages are indexed; note impressions/clicks and any coverage errors.
   - Submit updated `sitemap.xml` if major changes were made (it's at `https://syedsubhani.in/sitemap.xml`).

4. **Refresh one older guide**
   - Pick a guide published >2–3 months ago.
   - Update facts, the linked tool, and the `last updated` date; re-run `scripts/build-guides.js`.

5. **Share one post**
   - Share one tool or guide (e.g. the new guide) on LinkedIn or your network. Link to the canonical `https://syedsubhani.in/` URL.

## Do not do (black-hat / safety rules)
- No keyword stuffing, hidden text, doorway pages, fake reviews, invented statistics, copied content, or thin mass-produced pages.
- No third-party ad/tracking scripts, no accounts created, no money spent.
- The contact form uses `FORM_ENDPOINT_PLACEHOLDER` — connect a real backend only if you want submissions.
- Ad slot containers (`id="ad-slot-top"`) are hidden by default; enable an ad network only when ready.

## Before merging growth-auto into main
- `node scripts/audit.js` passes.
- Inline JS on edited tool pages still parses (`node --check` on extracted scripts).
- All internal links resolve.
- Review the diff; never delete existing tools or the `CNAME` file.
