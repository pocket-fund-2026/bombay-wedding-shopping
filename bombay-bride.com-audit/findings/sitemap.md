# Sitemap Audit — bombay-wedding-shopping (pre-migration to bombay-bride.com)

Source: `/root/bombay-wedding-shopping/sitemap.xml` (live at `https://bombay-wedding-shopping.vercel.app/sitemap.xml`)
Audited: 2026-09-02

## Score: 75/100

Structurally sound, complete, and well-formed sitemap. The only material issue is that
the entire site (sitemap, robots.txt, canonicals, OG tags, JSON-LD) hardcodes the
current Vercel domain, which **must** be find/replaced before/at the `bombay-bride.com`
cutover or the sitemap will point Google at a domain that's about to stop being canonical.

## Validation Summary

| Check | Result |
|---|---|
| XML well-formed | ✅ Pass (parsed cleanly with Python `xml.etree`) |
| URL count | 111 `<loc>` entries — well under the 50,000 URL / 50MB cap, no index-sitemap needed |
| Coverage vs. crawl | ✅ Pass — 111 sitemap URLs = 111 on-disk `index.html` pages, exact 1:1 match |
| Domain consistency | ❌ Fail — hardcoded to `bombay-wedding-shopping.vercel.app` everywhere |
| lastmod validity (W3C datetime) | ✅ Valid format, but ⚠️ suspiciously uniform (see below) |
| priority/changefreq | ℹ️ Present but ignored by Google; internally consistent, no functional harm |
| robots.txt sitemap reference | ✅ Present, but same domain problem |
| Deprecated tag usage | priority/changefreq only — informational, safe to strip |

## 1. Domain hardcoding — HIGH severity, blocks the migration

`https://bombay-wedding-shopping.vercel.app` appears **1,197 times** across the repo
(sitemap.xml, robots.txt, `index.html`, and all 110 generated pages' `<link rel="canonical">`,
`og:url`, and JSON-LD `url` fields). None of it is relative — every one of these is an
absolute URL baked in at build time.

**Yes — this needs a domain-wide find/replace.** Good news: the repo already has tooling
for this. `tools/build-static.js` takes `BASE_URL` as an argv/env override
(`tools/build-static.js:21`, defaults to the vercel.app URL) and regenerates every store,
category, blog, map page, `sitemap.xml`, and `robots.txt` from it in one pass:

```
node tools/build-static.js https://bombay-bride.com
```

One page is **not** covered by the generator and needs a manual pass — the script's own
`console.log` documents this:
```
sed -i 's#https://bombay-wedding-shopping.vercel.app#https://bombay-bride.com#g' index.html
```
(`tools/build-static.js:462-463`) — the homepage `<head>` (canonical, og:url) is hand-authored,
not templated.

Also update after regeneration:
- `robots.txt` line 34: `Sitemap: https://bombay-wedding-shopping.vercel.app/sitemap.xml` → will auto-update via the same script run.
- Register/verify `bombay-bride.com` in Google Search Console and submit the new sitemap; do **not** rely on Google discovering the domain change from an unmoved sitemap alone. Use GSC's Change of Address tool if this is a full domain migration (not just an alias) with 301s from the old domain.
- Two stray literal strings `https://your-real-domain` exist only inside code comments in `tools/build-static.js:462-463` (usage examples) — not live output, no action needed beyond noting them as the intended placeholder pattern.

## 2. Completeness — PASS

- Homepage (1), `/stores` index (1), 4 category pages, 99 store pages, `/blog` index (1),
  4 blog posts, `/map` (1) = 111 URLs.
- Directory crawl of the repo turned up exactly 111 `index.html` files across
  `stores/`, `categories/`, `blog/`, and `map/`.
- Diffed store slugs (sitemap `<loc>` vs. `stores/` directory names): **zero missing, zero
  extra**.
- Same result for `categories/` (fashion, indian-wear, wedding, markets) and `blog/`
  (4 posts) — full match.
- No 404/redirect targets identified in the sitemap (all `<loc>` values correspond to a
  page that exists in the build output).

No missing pages, no orphaned/extra sitemap entries.

## 3. lastmod accuracy — LOW severity

Only 4 distinct `lastmod` values across 111 URLs:
- `2026-09-01` — used for homepage, `/stores` index, all 4 categories, all 99 store pages, and `/map` (106 of 111 URLs)
- `2026-08-18`, `2026-08-24`, `2026-08-29`, `2026-09-01` — staggered across the 4 blog posts (these look genuine)

All values are valid W3C datetimes. But 106 of 111 pages sharing one identical date is a
strong signal this is a build-timestamp (regenerated on every `build-static.js` run),
not a true "date of last significant content change" per Google's guidance. It's not
technically wrong, but it undercuts lastmod's usefulness for crawl prioritization —
Google may start ignoring lastmod on this domain if it never varies per-page. Recommend
deriving lastmod from actual git/content-edit timestamps per store, or at minimum only
touching it when a page's content actually changes (not on every full rebuild).

## 4. priority / changefreq — INFO, safe to remove

Both are present and both are ignored by Google (and largely by Bing too). Values used
are internally coherent (home 1.0 > `/stores` 0.9 > `/blog` & `/map` 0.8 > blog posts &
store pages 0.7 > categories 0.6), so they're not actively misleading, just dead weight.
Optional cleanup: strip both tags to shrink the file and remove confusion for future
maintainers about whether they still matter.

## 5. Sitemap size / limits — PASS

111 URLs, single flat `urlset` file, ~20KB. Nowhere close to the 50,000 URL / 50MB
per-file cap; no sitemap index needed at this scale.

## 6. robots.txt — PASS (pending domain swap)

```
Sitemap: https://bombay-wedding-shopping.vercel.app/sitemap.xml
```
Correctly present and correctly formatted, but carries the same hardcoded-domain issue
as everything else — will be auto-corrected by rerunning `tools/build-static.js` with the
new `BASE_URL` (robots.txt is regenerated by the script at line 422). Also allows all the
listed AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.) — no issue, just noting scope.

## 7. Location-page quality gate — not triggered

The 99 store pages are individual business listings (one Mumbai store per page, unique
name/address/category), not templated "city-swap" doorway pages, so the 30+/50+
location-page thresholds in this skill's quality gates don't apply in the doorway-page
sense. Content uniqueness per store page was not verified in this sitemap-only pass —
flag for a separate content-quality audit if not already covered elsewhere in this audit.

## Action Items (priority order)

1. **HIGH** — Run `node tools/build-static.js https://bombay-bride.com` to regenerate
   sitemap.xml, robots.txt, and all 110 templated pages' canonical/og:url/JSON-LD with the
   new domain; manually `sed` the hand-authored `index.html` `<head>` block as documented
   in the script itself.
2. **HIGH** — Set up 301 redirects from `bombay-wedding-shopping.vercel.app` → `bombay-bride.com`
   before/at cutover, and use GSC Change of Address if treating this as a domain migration.
3. **LOW** — Make `lastmod` reflect real per-page edit dates rather than the build
   timestamp, so it carries genuine crawl-prioritization signal.
4. **INFO** — Optionally strip `priority`/`changefreq` tags (Google ignores both).
