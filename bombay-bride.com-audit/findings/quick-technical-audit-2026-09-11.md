# Quick Technical SEO Audit — 2026-09-11

Method: curl-only spot check (title/meta/canonical/OG/JSON-LD, headers, robots.txt, sitemap.xml)
across both sites in this repo. Not a full crawl — see `findings/technical.md` for the deeper
bombay-bride.com audit this supplements.

## bombaycafemap.com (brand new site)

- Homepage on-page tags all present: title, meta description, canonical, viewport, full OG set
  incl. `og:image` (dynamic `/opengraph-image` route, correct dimensions declared).
- JSON-LD present: `WebSite`, `Organization`.
- robots.txt valid (`Allow: /`), points to `Sitemap: https://bombaycafemap.com/sitemap.xml`, which
  resolves and is well-formed.
- HTTP -> HTTPS redirect works (308).
- HSTS and `X-Content-Type-Options: nosniff` present, **but no `Content-Security-Policy` and no
  `X-Frame-Options` header** — bombay-bride.com and whoboughtwho.com both set these; cafemap should
  get the same baseline (likely just needs the same Vercel/hosting header config copied over).
- No other issues found for a brand-new site — on-page basics are in good shape.

## bombay-bride.com

- Homepage on-page tags all present: title, meta description, canonical, viewport, OG set incl.
  `og:image` (static PNG, resolves 200).
- JSON-LD present: `WebSite`, `Organization`, `FAQPage` w/ Q&A pairs (confirms prior audit note —
  live site matches `findings/technical.md`).
- robots.txt valid, explicitly allows AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, etc.) — good
  GEO posture.
- sitemap.xml resolves, well-formed, per-URL `lastmod`/`changefreq`/`priority` present.
- HTTP -> HTTPS redirect works (308).
- HSTS present, but **no `Content-Security-Policy` and no `X-Frame-Options` header** — same gap as
  cafemap; whoboughtwho.com has both, worth matching.
- Title-tag length issue on store pages already tracked in `findings/technical.md` (High) — not
  re-litigated here.

## Summary

Both new sites (cafemap, bride) are missing `Content-Security-Policy` and `X-Frame-Options`
response headers that the more mature whoboughtwho.com site already sets. Everything else checked
(meta tags, canonicals, OG, JSON-LD, robots.txt, sitemap.xml, HTTPS redirect) is in good shape for
both. Recommend adding the two headers via Vercel config (`vercel.json` headers block) for both
sites in this repo.
