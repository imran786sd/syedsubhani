# Next steps for me (human actions)

All SEO/growth work is committed on the `growth-auto` branch. I have NOT pushed and NOT merged into `main` — please review and do the following.

## 1. Review and merge (required)
- Open a pull request: `growth-auto` → `main`.
- Review the diff carefully. Nothing existing was deleted or renamed; legacy pages were only given meta tags/alt text/sitemap entries.
- Merge `growth-auto` into `main` and **push** (I am not permitted to push).

## 2. GitHub Pages & custom domain
- Confirm GitHub Pages is enabled for this repo, serving from `main` (or `gh-pages` if you prefer).
- **Never delete or edit `CNAME`** (`syedsubhani.in`). It must stay at the repo root.
- Confirm the custom domain `syedsubhani.in` is configured in the repo settings and DNS points to GitHub Pages.
- `.nojekyll` was added (site is not Jekyll) so underscore files serve and builds are fast.

## 3. GitHub App / install permissions
- Confirm the GitHub App install for this repo has **full permissions** (Contents read/write, Actions, Checks) as required, so the `.github/workflows/audit.yml` workflow can run on push and on its weekly schedule. The workflow does **not** deploy and needs **no secrets**.

## 4. Email / verification
- You can use `projectaclassification@gmail.com` for verifications and mail.
- Contact page (`contact.html`) uses `FORM_ENDPOINT_PLACEHOLDER` — connect a real form backend (Formspree, Getform, etc.) only if you want submissions to work; otherwise the mailto link is the working contact path.
- `thanks.html` is the thank-you page after form submission.

## 5. Monetisation (when you're ready)
- Ad slot containers (`id="ad-slot-top"`) are hidden by default on tool and guide pages. Enable an ad network (e.g. AdSense) and populate the slots only when ready — no ad scripts are present now.
- `services/` page uses `{{PRICE}}` placeholders — replace with real fixed-scope prices before promoting.
- Commented-out privacy-friendly analytics placeholder is on every page: uncomment **one** of GoatCounter, Cloudflare Web Analytics, or Google Analytics and insert your tracking ID. Do not enable more than one.
- Sunburst Editor has a "Pro features coming soon" banner with a waitlist `mailto:` link — no fake payment flow.

## 6. Search Console & analytics
- Add `syedsubhani.in` to Google Search Console; confirm indexing and fix any coverage errors.
- Submit `https://syedsubhani.in/sitemap.xml` in Search Console after major changes.

## 7. Verify items ([VERIFY] in guides)
- Check each guide's `[VERIFY]` notes (dates, tool availability, platform-specific steps like Excel menu paths) and confirm accuracy before publishing new guides.

## 8. Ongoing
- Follow `WEEKLY_ROUTINE.md`: run `node scripts/audit.js`, write/approve one guide, check Search Console, refresh one older guide, share one post.
- Regenerate guides with `node scripts/build-guides.js` after adding new Markdown in `content/guides/`.
