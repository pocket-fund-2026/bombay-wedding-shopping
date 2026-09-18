# Technical SEO Audit — bombay-bride.com

Scope: static file review of the repo (no live crawl/PSI run — offline audit of source).
Note: the bombay-wedding-shopping.vercel.app → bombay-bride.com rebrand has already been applied
site-wide (canonicals, OG/Twitter tags, JSON-LD, sitemap, robots.txt, llms.txt all consistent on
the new domain) — not flagged below as pending.

## Score: 78/100

Strong technical foundation (real pre-rendered HTML per route, correct canonicals, JSON-LD on
every page, clean robots.txt incl. AI crawlers). Docked mainly for oversized/duplicated-pattern
title tags on scraped store pages, a total absence of images site-wide, and a few smaller gaps.

## What's working well

- **True static pre-rendering** (`tools/build-static.js`): every route (home, /stores, /map,
  /categories/*, /blog/*, all 99 /stores/*) has real, unique server-delivered HTML with its own
  `<title>`, meta description, canonical, and JSON-LD — not one shared SPA shell. The client
  router (`js/router.js`, `js/app.js`) re-hydrates the same content for in-app navigation, so
  there's no crawlability gap between what a bot and a JS user see.
- `BASE_URL` is derived consistently across sitemap.xml, robots.txt's `Sitemap:` line, and every
  page's canonical/OG URL — all point at `https://bombay-bride.com` with no mismatches found.
- robots.txt is clean (`Allow: /` for all agents) and explicitly allows AI crawlers
  (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, etc.) — good GEO
  posture, paired with a substantive `llms.txt`.
- Sitemap.xml: 111 URLs, well-formed, `lastmod`/`changefreq`/`priority` all present. Store count
  in `/stores/*` directories (99) matches store URLs in the sitemap (99) exactly — no orphaned or
  missing store pages.
- Per-store pages carry `ClothingStore` (with `address`, `geo`, `telephone`, `aggregateRating`)
  and `BreadcrumbList` JSON-LD; homepage carries `WebSite` (with `SearchAction`), `Organization`,
  and `FAQPage` schema. No `noindex` found anywhere in the codebase.
- Meta descriptions are unique per store page (checked for exact-duplicate strings across all 99
  — zero found).
- No mixed-content risk: no hardcoded `http://` asset/script references found.

## Critical / High issues

1. **[High] Store page `<title>` tags are frequently 120–190+ characters**, far past Google's
   ~580px (~60 char) practical display limit, e.g.:
   - `Shobhna Designer Wear - Womens Anarkali Gowns, Salwar Kameez, Wedding Wear, Gharara with
     kurta's, Casuals cottons n muslin — Women's clothing store in Bandra, Mumbai | Bombay Bride`
     (188 chars)
   - `3M Fashion - Wedding Collection Bridal Wear Lehenga Choli Indo Western Chaniya Choli Pre
     Wedding Gown on hire on rent — Bridal shop in Mumbai, Mumbai | Bombay Bride` (164 chars)
   - `Gangore Bridal Studio - Best Ethnic Wear Store, Gown shop and Designer Lehenga Shop in
     Mumbai — Bridal shop in Mumbai, Mumbai | Bombay Bride` (140 chars)
   These titles are built by concatenating the raw scraped Google-Maps business name (which
   itself reads like a keyword-stuffed listing) with the generated `— {category} in {area},
   Mumbai | Bombay Bride` suffix. Google will truncate/rewrite these in the SERP, and the
   keyword-stuffed source names risk looking spammy. Same pattern likely affects meta
   descriptions built from the same source name field — worth checking the outliers.
   **Fix**: cap the business-name portion (truncate at a word boundary, ~50–60 chars) before
   appending the suffix in `tools/generate_stores_js.py` / `build-static.js`, or drop the raw
   listing suffix entirely for the small number of worst offenders.

2. **[High] Zero `<img>` tags anywhere on the site.** Every store page shows a placeholder
   div (`"Image not yet available"`) instead of a real photo (confirmed on all 99 store pages).
   No image sitemap, no image alt text, no visual proof for a shopping/local-business directory —
   this is both a technical SEO gap (no image search surface at all) and a strong trust/CRO
   signal miss for a site whose whole premise is "which store should I visit." Recommend
   prioritizing at least a generic category/exterior photo per store, or per-area hero images at
   minimum, with descriptive alt text once added.

## Medium issues

3. **No custom 404 page.** No `404.html` (or equivalent) found in the repo; unmatched paths will
   fall through to Vercel's default 404, missing a chance to redirect users back into the site
   (e.g., to `/stores` or `/map`) and hurting UX-driven signals like bounce rate on broken links.

4. **No `vercel.json` / custom headers.** No security headers (HSTS max-age, X-Content-Type-Options,
   Referrer-Policy, Permissions-Policy) or explicit cache-control are configured. Vercel applies
   sane defaults for a static site on a custom domain, but explicit headers (especially a longer
   `Cache-Control` on `/css`, `/js`, `/data` and `og-image.png`) would be a low-effort win for
   both security posture and repeat-visit performance.

5. **Render-blocking Google Fonts** on every page (`fonts.googleapis.com` stylesheet, no
   `font-display` override beyond what Google's CSS sets, two `preconnect`s but the CSS `<link>`
   itself is synchronous). Minor CWV/LCP risk; consider self-hosting the two font families or
   adding `media="print" onload="this.media='all'"` swap pattern.

## Low / minor

6. Some scraped store names embed marketing copy that reads oddly as an `og:title`/`twitter:title`
   (e.g. "...on hire on rent") — cosmetic, tied to issue #1.
7. `robots.txt` allows crawling of `/tools/` at the URL level implicitly (no path is disallowed at
   all — `Allow: /` blanket) but `/tools/*.py`, `/tools/*.json`, `/tools/*.txt` source/data files
   are not present under a public web root path in this repo layout, so likely a non-issue in
   production; worth a quick confirm that `tools/` isn't actually deployed/served.
8. No `sitemap` entries found for a dedicated image sitemap or `hreflang` (not needed — single
   locale/region site, en_IN only — noting only for completeness, not a deduction).

## Not checked (out of scope for this pass)

- Live Core Web Vitals / PageSpeed Insights (no live crawl performed).
- Actual production HTTP response headers (HSTS, compression, cache) — repo has no server config
  to inspect; would need a live `curl -I` against bombay-bride.com.
- Structured-data validation against Google's Rich Results Test (JSON-LD was reviewed for
  presence/shape only, not live-validated).

---

## 2026-09-09 update — visual/UX bug found and fixed

Live-rendered the site (Playwright screenshots, homepage + a store page, desktop + mobile)
rather than just reading source, since prior passes were source-only. Found one real,
site-wide defect not caught by the source-only audits:

**Duplicate breadcrumb nav on every store/category/blog page load.** `tools/build-static.js`'s
`crumbsHtml()` rendered `<nav class="crumbs">` (no `id`); `js/app.js`'s `renderCrumbs()` looks
for `#crumbs-nav` on load to reuse the server-rendered breadcrumb for later SPA navs, didn't
find it (id mismatch), and created a second one — so every fresh page load showed the same
breadcrumb trail twice, stacked. Fixed by adding `id="crumbs-nav"` to the static markup so the
client reuses it instead of duplicating it. Confirmed fixed via before/after screenshot.

Also improved: the "Shop by category" homepage grid had 7 cards in a grid that renders 4 per
row at desktop widths, leaving one visibly empty cell in the last row. Replaced the empty gap
with an 8th tile linking to `/stores` ("Browse all 99 stores") instead of leaving dead space.

## 2026-09-18 update — CTR fix (issue #1 resolved), driven by real GSC data

Pulled live Search Console data (last 28 days): 3,234 impressions, 21 clicks, **0.65% CTR**,
avg position 9.3. That average position should produce a CTR several times higher — this is a
clicks problem, not a rankings problem, confirming the user's framing. The clearest tell: store
pages ranking position 7-10 on **branded queries** (searchers typing the store's own name, e.g.
"aza fashions altamount road mumbai", "aisha rao, kala ghoda, mumbai") were getting 0 clicks
despite 100-350 impressions each — these searchers already know the business and get its
address/phone for free from Google's Knowledge Panel, so a snippet that just repeats NAP data
gives them no reason to click through.

Fixed in `tools/build-static.js`:
- **Title tags** (issue #1, was High/unresolved — the 2026-09-09 partial fix still left many
  titles at 84-190 chars). New `cleanStoreName()` peels marketing copy glued onto raw
  Google-Maps names after a dash (e.g. "3M Fashion - Wedding Collection Bridal Wear Lehenga
  Choli..." → "3M Fashion") instead of hard-truncating mid-name. New `buildStoreTitle()`
  cascades through shorter variants (dropping ", Mumbai", then area, then category) to fit a
  65-char budget with zero ellipsis. Result: 99/99 store titles now ≤65 chars (was up to 190).
- **Meta descriptions**: same clean-name fix removes the mid-sentence "…" cutoffs that hit 33
  pages (e.g. descriptions ending "...on hire on rent in Mumbai, Mumbai —…"). New
  `composeWithinBudget()` builds descriptions clause-by-clause, dropping only the expendable
  boilerplate tail ("Address, phone, hours and directions.") when tight, instead of truncating
  mid-word. **New**: 38/99 stores have a real, unused customer review quote in
  `data/stores.js` (`reviewQuote`, sourced from `tools/parsed-stores*.json`) — these now lead
  the description with the quote instead of generic NAP text, since it's the one thing the
  Knowledge Panel doesn't already show a branded-query searcher.

Not yet done: /stores directory page (124 impressions, 0 clicks, position 24.7) and homepage
(13 impressions, position 16) look like ranking problems more than CTR problems given their
position — separate follow-up, not addressed in this pass. Category/market/blog page titles
(6 market pages 68-83 chars, ~9 blog posts 74-106 chars) are also over the practical SERP
budget but carry far less current impression volume than the 99 store pages — lower priority,
flagged for a future pass if their impressions grow.
