# GEO / AI-Search Readiness Audit — bombay-wedding-shopping.vercel.app
Audited: 2026-09-02 · Pre-rebrand to **bombay-bride.com**

## GEO Readiness Score: 65 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 68/100 | 17.0 |
| Structural Readability | 20% | 78/100 | 15.6 |
| Multi-Modal Content | 15% | 35/100 | 5.3 |
| Authority & Brand Signals | 20% | 45/100 | 9.0 |
| Technical Accessibility | 20% | 92/100 | 18.4 |
| **Total** | | | **65.2 ≈ 65** |

---

## 1. AI Crawler Access (robots.txt) — PASS, exceeds baseline

Live-verified at `https://bombay-wedding-shopping.vercel.app/robots.txt` (HTTP 200) and matches source `/root/bombay-wedding-shopping/robots.txt`.

| Crawler | Status |
|---|---|
| GPTBot | Allow |
| ChatGPT-User | Allow |
| OAI-SearchBot | Allow |
| ClaudeBot | Allow |
| Claude-User | Allow |
| Claude-SearchBot | Allow |
| PerplexityBot | Allow |
| Google-Extended | Allow |
| Applebot-Extended | Allow |
| CCBot | Allow (optional — currently allowed for training; site owner may choose to block if they don't want Common Crawl training reuse, no effect on AI-search visibility either way) |

No disallow rules of any kind; default `User-agent: *` is `Allow: /`. This is a non-issue — best-practice already implemented.

**Domain issue:** `robots.txt` line 34 hardcodes `Sitemap: https://bombay-wedding-shopping.vercel.app/sitemap.xml`. **Must be updated to `https://bombay-bride.com/sitemap.xml`** at cutover, plus a 301 plan for the old vercel.app host (see §6).

## 2. llms.txt — Present, well-formed, but stale domain + brand-name mismatch

`/root/bombay-wedding-shopping/llms.txt` follows the llms.txt spec correctly: H1, blockquote summary, `## Data provenance`, `## Key pages`, `## Attribution`. Content itself (methodology disclosure, buyer-score explanation, data provenance) is a genuine strength — this is exactly the kind of self-describing context AI systems use to decide whether to trust and cite a site.

Two problems:
- **All 8 URLs in llms.txt point to `bombay-wedding-shopping.vercel.app`** — every one needs rewriting to `bombay-bride.com` before/at launch, or an LLM that fetches llms.txt post-rebrand will cite dead/redirected links.
- **Brand-name mismatch with the new domain.** The site's schema.org `Organization`/`WebSite` name, on-page wordmark ("mandap mumbai"), llms.txt title, and llms.txt's own "Attribution" instructions all say to cite the site as **"Mandap"** — not "Bombay Bride." If the domain becomes bombay-bride.com but every citable signal (schema `name`, llms.txt attribution guidance, page titles, FAQ answer text like *"rated 4.3/5 on the Mandap Buyer Score"*) still says "Mandap," AI engines will either (a) attribute citations to a brand name disconnected from the domain, or (b) get confused and cite inconsistently. **This needs an explicit decision**: keep "Mandap" as the enduring brand name (domain is just a URL, update nothing else) — or rebrand the on-page/schema/llms.txt name to "Bombay Bride" to match the domain. Right now nothing in the repo references "bombay-bride.com" or "Bombay Bride" at all (`grep -rl "bombay-bride.com"` returns zero matches), so this decision hasn't been made yet.

RSL 1.0 licensing: not present (no `license` field in llms.txt, no `<link rel="license">`, no RSL manifest). Not currently common practice but worth a line in llms.txt stating reuse terms given the site explicitly wants to be cited/quoted.

No `/llms-full.txt` variant present — optional, low priority given the site is small (~115 pages).

## 3. Domain-reference inventory (pre-rebrand)

`grep -ro "bombay-wedding-shopping.vercel.app"` across `.txt/.xml/.html/.js/.json` → **1,197 occurrences across 115 files**, including:
- `robots.txt` (1 — sitemap line)
- `llms.txt` (8 — all key-page links)
- `sitemap.xml` (111 `<loc>` entries)
- every page's `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and every JSON-LD block (`WebSite`, `Organization`, `FAQPage` is fine since it has no URLs, `ClothingStore`/store schema `url`, `BreadcrumbList` `item` URLs, `BlogPosting` `url`/`mainEntityOfPage`/author/publisher `url`)

This is a full-site find/replace, not a single config change — flag it as its own migration checklist item, ideally scripted (`sed`/build-time env var for `SITE_URL`) rather than done by hand across 99 store pages + 4 blog posts + category/map pages, to avoid missed instances that leave stale canonical/OG URLs pointing at the old vercel.app host post-cutover.

## 4. Citability (score: 68/100)

**Strong:** Homepage `FAQPage` JSON-LD with 7 question/answer pairs, each answer 40–90 words, self-contained, directly answering the H2 "Frequently asked" question text verbatim — this is close to ideal AI-citation format. Blog posts (`/blog/zaveri-bazaar-gold-buying-guide` etc.) are well-structured: question-adjacent H2s ("Where to start," "Buying safely: what actually matters," "When to go"), passages in the 130–180 word range, specific named entities (TBZ, P N Gadgil & Sons, Waman Hari Pethe) and concrete stats (28%/24%/20%/14%/9%/5% Buyer Score weighting) — highly extractable/quotable content.

**Weak:** the 99 individual store pages are near-duplicate boilerplate. `store-desc` text is templated (`"Tagged for: {categories}. Listed in {area}."`) with only 99 distinct permutations across ~99 pages (several dozen exact-duplicate strings, e.g. 6 stores share verbatim `"Tagged for: fashion. Listed in Mumbai (South Mumbai)."`), and the "Evidence & sourcing" paragraph is the same disclosure text reused verbatim on every store page. Each store page has essentially one unique sentence of substance (name/address/phone/rating). At 99 pages this is a citability and thin-content risk simultaneously — low value-per-page for AI extraction, and it dilutes the site's overall citable-content ratio even though the editorial homepage/blog content is strong.

## 5. Structural Readability (score: 78/100)

Good heading hierarchy on homepage (H1 → H2 sections: "The six quarters," "Shop by category," "How we rate a market," "When to go," "Frequently asked") and on blog posts (H1 → H2). Store pages use H1 + H3 only (no H2), a minor hierarchy skip. Breadcrumb schema present site-wide. Semantic sectioning (`<section id="areas">`, `#faq`, etc.) is present and anchor-linkable, which helps AI systems cite a specific section URL fragment.

## 6. Multi-Modal Content (score: 35/100)

Single site-wide `og-image.png` (247KB, generic), no per-store or per-blog-post unique images. Store pages literally render **"Image not yet available"** as a placeholder — checked across the sample store, and this is templated so likely true for most/all of the 99 stores. No video content, no YouTube embeds/links, no image alt-text-rich content to extract for multimodal AI answers. Given YouTube presence is the single strongest brand-mention correlate with AI citation (~0.737) in the scoring rubric, and this site has zero video footprint, this is the weakest dimension.

## 7. Authority & Brand Signals (score: 45/100)

**On-page:** `Organization` and `WebSite` JSON-LD present; `BlogPosting` schema includes `datePublished`/`dateModified` (currently identical — no evidence of content freshness/update cycle); author is `Organization` type ("Mandap"), no named individual author/byline anywhere (weaker E-E-A-T than a named editorial voice). Data-provenance disclosure on both llms.txt and homepage is a genuine trust signal (transparent about Google Maps sourcing + geocoding approximation) — this kind of "here's exactly where our data comes from and its limits" language is exactly what AI systems weight favorably for trustworthiness.

**Off-page / external brand mentions:** No references to YouTube, Reddit, Wikipedia, LinkedIn, or Instagram found anywhere in the codebase (`grep -rin "youtube\|reddit\|wikipedia\|linkedin\|instagram"` → zero hits), meaning the site has no outbound social proof links and — as far as can be assessed from the repo alone — no on-site evidence of any existing external brand presence to check for citations. **Recommend a live external check post-launch** (Wikipedia entity, Reddit threads mentioning "Mandap"/"Bombay Bride," YouTube videos, LinkedIn company page) since none of that can be verified from source files; this is the biggest unknown and, per the correlation data, the highest-leverage one to close.

## 8. Technical Accessibility (score: 92/100)

Excellent: this is a fully static, pre-rendered site (SSG-style — each of the 99 store pages, 4 blog posts, and category pages ships complete HTML with all text, headings, and JSON-LD already in the document). JS (`/js/app.js`, `/js/router.js`) is used only for in-app SPA navigation/interactivity on top of already-present content, not to inject the primary content — so AI crawlers that don't execute JS (most don't) still get full content. `sitemap.xml` has 111 URLs, dated 2026-09-01 (current). No noindex/meta-robots blocks found. robots.txt already maximally permissive for AI crawlers (§1).

---

## Top 5 Highest-Impact Changes

| # | Change | Est. Effort | Impact |
|---|---|---|---|
| 1 | **Resolve the brand-name-vs-domain conflict before rebrand ships.** Decide: keep "Mandap" as the citable brand (domain is cosmetic) or rename schema `Organization`/`WebSite` name, wordmark, page titles, llms.txt attribution, and FAQ-answer copy to "Bombay Bride." Whatever is chosen, make it consistent everywhere — mixed signals directly hurt AI attribution/citation matching. | Low (decision) + Medium (find/replace if renaming) | High |
| 2 | **Script the domain migration** (`bombay-wedding-shopping.vercel.app` → `bombay-bride.com`) across all 1,197 occurrences in robots.txt, llms.txt, sitemap.xml, and every page's canonical/OG/JSON-LD URLs, rather than hand-editing; set up 301 redirects from the old vercel.app URLs so any AI crawler/index still holding old URLs resolves to the new domain instead of citing a dead/renamed host. | Medium | High |
| 3 | **De-duplicate the 99 store pages' boilerplate text.** Replace the templated `"Tagged for: X. Listed in Y."` and repeated "Evidence & sourcing" paragraph with at least one unique, substantive sentence per store (e.g., what it's actually good for, price tier, standout detail) — even a single differentiated 20–30 word line per store meaningfully improves the citable-content ratio across the largest page category on the site. | Medium (could be semi-automated from existing category/rating data) | Medium-High |
| 4 | **Add real per-store images** (replace "Image not yet available" placeholders) and consider short video content (a walkthrough of one or two markets) with a YouTube presence — YouTube mentions are the strongest single brand-mention correlate with AI citation in this framework (~0.737), and the site currently has zero video/image footprint beyond one generic OG image. | High | Medium-High |
| 5 | **Run a live external brand-signal check post-rebrand**: confirm/seed a Wikipedia-notable entity reference if eligible, monitor Reddit for organic "Mandap"/"Bombay Bride" mentions, and set up a LinkedIn company page — none of this exists in the current source and can't be created from the repo alone, but it's the single largest gap versus the scoring rubric's authority dimension. | Medium (ongoing) | Medium |

---

## Platform-Specific Estimated Scores

*(Directional estimates based on structural/technical signals present; not live-measured — DataForSEO `ai_optimization_chat_gpt_scraper` / `ai_opt_llm_ment_search` were not available in this environment to confirm live citation status.)*

| Platform | Est. Score /100 | Rationale |
|---|---|---|
| Google AI Overviews | 70 | Strong schema coverage (FAQPage, BlogPosting, BreadcrumbList, LocalBusiness-type per store) and static rendering favor AIO extraction; thin store-page content and no reviews/E-E-A-T author caps upside. |
| ChatGPT / OAI-SearchBot | 65 | robots.txt fully open, llms.txt present and well-formed (a genuine plus for ChatGPT's crawler-informed retrieval), but stale-domain risk once rebrand ships and weak off-site brand corroboration hold this back. |
| Perplexity | 62 | PerplexityBot explicitly allowed; well-structured Q&A content on homepage/blog is a good fit for Perplexity's citation style, but the 99 thin store pages and lack of external mentions reduce trust weighting. |
| Bing Copilot | 68 | Fully crawlable static HTML plus complete sitemap; Bing/IndexNow-style indexing benefits from the SSG approach — no Bing-specific blockers found. |

---

## Summary for orchestrator / audit-data.json

- **ai_crawler_access**: all major AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended) explicitly allowed in robots.txt; verified live (HTTP 200).
- **llms_txt_status**: present, spec-compliant, but references old domain (8 URLs) and a brand name ("Mandap") not yet reconciled with the incoming bombay-bride.com domain.
- **rebrand_blocker**: yes — 1,197 hardcoded references to `bombay-wedding-shopping.vercel.app` across 115 files (robots.txt, llms.txt, sitemap.xml, canonical/OG tags, JSON-LD) must be migrated; zero existing references to `bombay-bride.com` found, confirming migration has not started.
- **citability**: FAQPage + blog content strong; 99 store pages templated/thin — largest content-quality gap.
- **multimodal**: weakest dimension — no real images (placeholders on store pages), no video/YouTube presence.
- **authority**: good data-provenance transparency, but no named author and no detectable external brand signals (YouTube/Reddit/Wikipedia/LinkedIn) in-repo.
