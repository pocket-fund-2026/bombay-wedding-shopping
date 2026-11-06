URL = https://bombay-bride.com

Edition 6 "Noir" (2026-11-06). Black ink on white paper, in the manner of a fashion magazine.
The previous edition (rose and gold, arch mark, Cormorant Garamond) is replaced. The full brand
guideline, with the logo construction, colour, type, film and reel rules, is the Bombay Bride
Brand Guideline artifact; this file is the short reference for coding agents.

## 1. Atmosphere

Editorial, high contrast, sparing. Large Didone type against small grotesque text, hairline rules
instead of boxes, no shadows, no gradients, no rounded corners. The identity has no colour at all:
colour comes only from photography, and photographs are used in black and white.

## 2. Colour (CSS variables in css/site.css)

The old token names are kept (they are used all over the CSS and in js/app.js) but now hold black
and grey. Do not add a hue.

```
--ink:          #000000   text, rules, the logo
--ink-soft:     #000000   secondary text (also black: all text is pure black)
--ground:       #FFFFFF   page
--surface:      #FFFFFF   panels
--surface-sunk: #FFFFFF   recessed panels, footer, crumbs (white, set off by hairlines)
--line:         #D6D6D6   hairlines (decorative, never text)
--maroon:       #000000   primary accent: buttons, links, active state
--maroon-deep:  #333333   hover / pressed
--gold:         #000000   small labels
--gold-bright:  #000000   dots, dividers
--jade:         #000000
--shadow:       none
```
Text is pure black on a white ground everywhere; the only grey is the hairline --line. The site
does NOT follow the OS dark setting (the automatic dark-mode block was removed on request). A
manual `data-theme="dark"` block still exists but nothing sets it. Primary buttons use
`color: var(--ground)` so they stay legible if it is ever used.

## 3. Type

- Display: `"Bodoni Moda"` (variable, optical size axis), weight 500 for headlines, 600 for the
  hero and the wordmark. Italic for emphasis. Fallback Didot, Georgia.
- Text and UI: `"Jost"`, 400 body, 500 labels/nav/buttons.
- Labels, nav links and buttons are capitals, tracked +0.16em to +0.26em, 0.7 to 0.78rem.
- Fonts are self-hosted in /fonts/*.woff2 and declared with @font-face at the top of css/site.css.
  There is no Google Fonts request. If a font file changes, rename it (the cache rule is immutable).
- Never add a third typeface or a bold sans headline. No Bodoni below 14px.

## 4. Logo

- Mark: a Bb ligature built from Bodoni Moda outlines, roman B + italic b, drawn in one colour
  (currentColor). Inlined as SVG in the header and footer (`.wordmark-icon`), small cut for sizes
  under 40px (heavy cut: optical size 8, weight 900, so the hairlines survive). Followed by a hairline
  divider (`.wm-div`) and the wordmark BOMBAY BRIDE in capitals, Bodoni Moda 600, tracking +0.03em.
- `WORDMARK_ICON_SVG` in tools/build-static.js is the source for generated pages. index.html and
  404.html carry the same markup. Icons: /favicon.svg, /favicon.ico (16/32/48), /apple-touch-icon.png (180), /icon-192.png,
  /icon-512.png and /site.webmanifest, all the heavy-cut Bb in white on a black square. Regenerate
  them with the heavy glyph outlines; do not use the thin display cut at small sizes.
- Never recolour, outline, stretch, pull the letters apart, or retype the Bb in another font.

## 5. Components

- Buttons: square, capitals, tracked. `.btn-primary` is black with white text; hover inverts it
  (white with a black border). `.btn` ghost hover fills black. No translate or shadow on hover.
- Cards and tiles: 1px --line border, radius 0, no shadow. Hover changes the border to --gold only.
- Links are underlined; underline offset 3px.
- Header: fixed, 76px, a 3px black bar along the top edge, nav links in tracked capitals.
- Map: base map is desaturated with a CSS filter on `.maplibregl-canvas`; clusters and pins are
  black with a white stroke, the selected pin is white with a black stroke.

## 6. Imagery

- img/hero-bridal.png, hero-fashion.png, hero-menswear.png are typographic plates (a Bodoni italic
  category name beside a hairline arch) on white. They are regenerated from HTML, not photographs.
  If they change, update IMG_HASH in js/app.js (tools/build-static.js recomputes its own).
- Photography, when added, is black and white, high contrast, tightly cropped, with fine grain.
- og-image.png is rendered from tools/og-image.html at 1200x630 (black type on white). The meta tags
  reference it as /og-image.png?v=noir2 because the file is served immutable; bump the query to refresh it.

## 7. Do / Don't

Do: hairlines before boxes; one filled button per view; Didone big, grotesque small; keep corners
square; say where data comes from.
Don't: introduce any colour, gradient, shadow or rounded corner; stack two filled buttons; use
the old rose/gold values; open with a store or a rating in video.

## 8. Build notes

`node tools/build-static.js` regenerates every pre-rendered page and the sitemap. After any change
to css/site.css, copy the new CSS hash into index.html's `<link rel="stylesheet" href="/css/site.css?v=...">`
(the build prints nothing about it; compute sha256 of the file and take the first 10 hex characters,
or read it from stores/index.html after a build).
