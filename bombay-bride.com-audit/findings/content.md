# Content Audit — bombay-wedding-shopping (pre-migration to bombay-bride.com)

Audited: 2026-09-02. Partial pass — homepage, one representative store page
(`aza-fashions-bandra-mumbai`), one blog post, and directory-wide stats. Not
a page-by-page review of all 99 store pages.

## Score: 58/100

Homepage and blog content are strong (genuine editorial voice, real
specifics, useful FAQ/schema). The 99 store pages — the bulk of the site's
URL count — are thin, template-generated listings with truncated,
near-duplicate meta descriptions. This is the main drag on the score.

## What's good

- **Homepage** (`/index.html`): well-written, specific hero copy ("Find the
  market that actually has your gold, your zari, your size"), six rated
  market cards with real numbers, a weighted rating methodology
  (negotiation room 28%, hallmark trust 24%, etc.), and a 7-question FAQPage
  JSON-LD block with genuinely useful, non-generic answers (e.g. naming
  actual jewellers, giving month ranges for off-season shopping). This reads
  like real editorial content, not filler.
- **Blog posts**: `zaveri-bazaar-gold-buying-guide` runs ~950 words — solid
  length for a guide post, not thin.
- Title tags are individually written per store (not a single repeated
  template string), including neighbourhood and category.

## Issues found

### 1. Store pages are thin and templated — HIGH severity
Checked `stores/aza-fashions-bandra-mumbai/index.html`: the entire page is
~115 lines / minimal unique prose. Body content is essentially: name,
neighbourhood, category tag, star rating, and (presumably) address/hours/map
embed — no original descriptive copy about the store, what it carries, price
range, or why a bride would choose it. With 99 near-identical pages like
this, this is classic thin/doorway-page territory even though each store is
a real, distinct business (per the sitemap audit's note that these aren't
city-swap doorway pages structurally — but content-wise they're still very
thin).

### 2. Meta descriptions are truncated and boilerplate — MEDIUM severity
Example (`aza-fashions-bandra-mumbai`):
```
"Aza Fashions, Bandra, Mumbai., a clothing shop in Bandra, Mumbai for
wedding shopping. Rated 4.5/5 from 1500 public ratings. Address, phone,
hours and directio…"
```
This is cut off mid-word ("directio…") — it's being truncated by a
character-limit slice in the generator, not hand-written to fit. The same
sentence pattern ("[Name], a [category] in [area], Mumbai for wedding
shopping. Rated X/5 from N public ratings. Address, phone, hours and
directions...") is almost certainly repeated across all 99 store pages with
only the name/area/category/rating swapped — i.e. templated,
low-differentiation descriptions at scale. This pattern likely repeats
identically in `og:description` and `twitter:description` too (confirmed in
the one page checked — all three tags carry the exact same truncated
string).

### 3. Duplicate-description risk across 99 pages — MEDIUM severity
Because the description formula is a fixed sentence with only 3-4 variables
swapped in, stores sharing an area + category + similar rating will produce
near-identical meta descriptions. Google may collapse/rewrite these in SERPs
regardless of what's authored, reducing whatever CTR benefit a hand-tuned
description would give.

## Not yet verified (flag for follow-up)
- Whether store pages have ANY unique body prose beyond name/address/hours,
  or if the FAQPage/Organization-style schema richness on the homepage
  extends to store pages (e.g. LocalBusiness schema per store).
- Word count and uniqueness across the other 3 blog posts.
- Category and market pages' content depth.
- Full-site duplicate-content scan (only one store page was sampled).

## Quick wins

1. Fix the meta-description truncation — the generator (`tools/build-static.js`
   or `generate_stores_js.py`) is slicing to a fixed character length without
   respecting word boundaries. Either shorten the template sentence so it
   never needs truncation, or truncate on the nearest word.
2. Add 1-2 sentences of real differentiating copy per store (price range,
   specialty — bridal lehengas vs. sherwanis vs. jewellery, standout
   feature) pulled from existing source data (`tools/raw-listings.txt`,
   `tools/parsed-stores.json` likely already has richer fields than what's
   rendered — worth checking if unused fields exist there before writing
   net-new copy).
3. Vary the description sentence structure per category so stores in the
   same area don't produce near-identical meta descriptions.
