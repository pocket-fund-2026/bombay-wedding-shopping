# Schema (Structured Data) Audit — bombay-wedding-shopping (pre-migration to bombay-bride.com)

Audited: 2026-09-02
Scope: JSON-LD blocks in `index.html`, `stores/*/index.html` (99 pages), `stores/index.html`,
`categories/*/index.html`, `blog/index.html`, `blog/*/index.html` (4 posts), `map/index.html`.

## Score: 78/100

Broad, well-structured, and — unlike the sitemap/canonical audit — **already migrated to
`bombay-bride.com`**. Every JSON-LD block checked across the repo uses the new domain; zero
`vercel.app` references were found inside any `<script type="application/ld+json">` block. All
14 JSON-LD blocks sampled parse as valid JSON. The gaps are missing optional-but-valuable
properties (images, priceRange, publisher.logo, Organization.sameAs/logo) rather than domain or
validity problems.

## Domain check — PASS, no action needed for the rename

```
grep -rl "application/ld+json" --include="*.html" . | check each block for "vercel" → 0 matches
```

Every `url`, `item`, `mainEntityOfPage`, `author.url`, `publisher.url` field inside JSON-LD
already reads `https://bombay-bride.com/...`. This is notable because the companion sitemap
audit (`findings/sitemap.md`) found the *rest* of the site (canonical tags, og:url, sitemap.xml,
robots.txt — 1,197 occurrences) still hardcoded to `bombay-wedding-shopping.vercel.app`. Schema
was evidently authored/regenerated against the target domain already, or is generated from a
different template path than the `<head>` meta tags. **Recommendation:** when running the
`tools/build-static.js https://bombay-bride.com` regeneration for the rest of the site, diff the
JSON-LD output before/after to confirm the schema URLs don't get accidentally reverted or
duplicated by the same pass.

## What's implemented well

- **Coverage**: every page type carries appropriate schema — `WebSite` + `SearchAction`,
  `Organization`, `FAQPage` (7 Q&As) on the homepage; `ClothingStore` + `BreadcrumbList` on all
  99 store pages; `ItemList` + `BreadcrumbList` on category and store-index pages;
  `BlogPosting` + `BreadcrumbList` on all 4 posts; `BreadcrumbList` on `/map`.
- **Validity**: 100% of sampled JSON-LD blocks are syntactically valid JSON (Python `json.loads`
  round-trip on index, a store page, a category page, blog index, a blog post, map, stores
  index).
- **Geo data completeness**: all 99 `ClothingStore` blocks include `geo` (`GeoCoordinates`) and
  `aggregateRating` — none missing.
- **Breadcrumbs**: consistent 3-level (or 2-level where appropriate) `BreadcrumbList` present on
  every page type checked, with correct `position` sequencing.
- **FAQPage**: correctly nested `Question`/`acceptedAnswer.Answer` pairs, matches visible FAQ
  content (good practice per Google's structured-data guidelines).

## Gaps / recommendations (not migration-blocking, but worth fixing)

1. **No `image` on any `ClothingStore` (99/99 missing) or `BlogPosting` (4/4 missing).**
   Google's rich-result eligibility for both types generally requires an `image` property —
   without it these pages likely won't qualify for image-enhanced rich results even though the
   rest of the markup is valid. Store pages plausibly have a photo or storefront image available;
   blog posts should at minimum reference their OG image.
2. **`priceRange` absent from all 99 `ClothingStore` blocks.** Optional but commonly expected by
   Google for local-business rich results and improves searcher expectation-setting.
3. **`Organization` schema (homepage) has no `logo` and no `sameAs`.** `logo` is required for
   `Organization`/`publisher` to be eligible for the Knowledge Panel / sitelinks logo; `sameAs`
   (links to the site's social profiles, if any exist) helps entity disambiguation.
4. **`BlogPosting.publisher` reuses a bare `Organization` object with no `logo`.** Google's
   Article/BlogPosting structured-data requirements explicitly want `publisher.logo` (an
   `ImageObject`) for rich-result eligibility — currently only `name` and `url` are set.
5. **3 store pages missing `telephone`.** Minor — worth confirming these are genuinely
   phone-less listings rather than a data-pipeline gap (cross-check against
   `tools/parsed-stores.json` / `raw-listings.txt` source data).
6. **All 99 stores typed as `ClothingStore`**, including businesses that read as
   jewellers/goldsmiths in the surrounding editorial copy (e.g. Zaveri Bazaar gold houses
   referenced in the FAQ and blog content). If any of the 99 store pages are actually jewelry
   retailers rather than clothing stores, `@type` should be `JewelryStore` (or `Store` generically)
   for type accuracy — worth a spot check against `data/categories.js`.
7. **`ItemList` blocks (category pages, `/stores` index) lack `numberOfItems`.** Cheap to add,
   and recommended by Google for `ItemList`.
8. **No `AggregateRating.bestRating`/`worstRating` bounds** on store ratings — not required (5 is
   assumed default) but explicit bounds remove ambiguity given ratings are sourced from public
   Google Maps data reproduced as-is (per `llms.txt` provenance note), not independently verified.

## Summary for the rename

No hardcoded old-domain references exist in schema — this dimension needs **no changes** as part
of the `bombay-bride.com` cutover, unlike sitemap.xml/robots.txt/canonicals/OG tags. The only
action tied to the rename is verification: re-diff JSON-LD output after running
`tools/build-static.js https://bombay-bride.com` to confirm the regeneration doesn't disturb the
already-correct schema URLs.

---

## 2026-09-09 update — re-audit and fixes applied

Re-checked against the current repo (post domain-migration, post rebrand). Most of the
2026-09-02 gaps above were already closed in commits between then and now:
`Organization.logo` added, `BlogPosting.publisher.logo` added, per-store `image` added
(3 illustrated category heroes, since real per-store photography isn't available),
`schemaType()` now maps store tags to `JewelryStore`/`BeautySalon`/`HomeGoodsStore`/
`ClothingStore` instead of one blanket type (gap #6 above), domain fully migrated to
`bombay-bride.com` in every JSON-LD block (0 `vercel.app` references, confirmed by grep).

Fixed in this pass:
- **`AggregateRating.bestRating`/`worstRating`** (gap #8) — added `bestRating: 5, worstRating: 1`
  to all 99 `ClothingStore`/`JewelryStore`/etc. blocks that carry a rating.
- **`ItemList.numberOfItems`** (gap #7) — added to the stores-index, category, and market
  `ItemList` blocks (verified: 99 on `/stores`, 70/70/54/3 on the four categories).

Still open, deliberately not fixed (would require fabricating data):
- **`priceRange`** — no price-tier data exists anywhere in the source dataset
  (`data/stores.js`); adding a `priceRange` would mean inventing a number Google could
  penalize as inaccurate structured data. Leave unset until real pricing data exists.
- **`Organization.sameAs`** — no social profiles (Instagram/Facebook/etc.) exist for this
  brand yet; `sameAs` should only be added once real profiles exist to link to.
- **3 stores missing `telephone`** — not re-verified this pass; still flagged as a
  data-pipeline question, not a schema-generation bug.

All 246 JSON-LD blocks site-wide re-validated as syntactically valid JSON after these changes
(`python3 json.loads` round-trip on every `<script type="application/ld+json">` block, 0 failures).
