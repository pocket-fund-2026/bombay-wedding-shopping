URL = https://bombay-bride.com

All values below were captured from rendered/computed output (Playwright `getComputedStyle`
on the live production site) or read directly from the site's own `css/site.css`, not
inferred or guessed. Anything not directly verifiable is marked "unknown."

## 1. Visual Theme & Atmosphere

Warm, editorial "luxury bridal" — a print-magazine feel, not a SaaS/app feel. Ivory-to-blush
gradient grounds, a serif display face paired with a plain-spoken sans body, generous
whitespace, thin hairline dividers instead of boxed panels. Accent color is a deep rose/maroon
(not a bright "brand pink"), with a muted antique-gold secondary — evokes gold jewellery and
Zari thread rather than a tech startup. Decorative touches (an arch/mandap motif, a thin
top gradient bar, subtle grain texture on the hero) are restrained, used once or twice per
page, not repeated as a pattern.

## 2. Color Palette & Roles (CSS variables)

```
--ink:         #2B1C24  /* primary text */
--ink-soft:    #7C6A72  /* secondary/muted text */
--ground:      #FFFDFB  /* page background */
--surface:     #FFFFFF  /* card background */
--surface-sunk:#FBF2ED  /* recessed panels, footer bg */
--line:        #EFDFDA  /* hairline borders/dividers */
--maroon:      #C43873  /* primary accent (CTAs, links, active states) */
--maroon-deep: #9E2C5C  /* primary accent hover/pressed */
--gold:        #8C6A1F  /* secondary accent (small labels/links; WCAG-AA-safe on white) */
--gold-bright: #C9A227  /* secondary accent for larger elements (dividers, dots) */
--jade:        #2E5C4E  /* tertiary accent, sparingly (e.g. "best for" text) */
```
Rendered header/hero computed colors confirm: body bg `rgb(255,253,251)`, body text
`rgb(43,28,36)`, primary button bg `rgb(196,56,115)`. A dark-mode variant exists (same
variable names, inverted lightness) gated on `prefers-color-scheme` / `data-theme`.

## 3. Typography Rules (scale + stack)

- Display/headings: `"Cormorant Garamond", Georgia, serif` — weight 600 (700 for the
  wordmark), `letter-spacing: -0.01em` to `-0.832px` at hero size. Hero `<h1>` computed at
  83.2px/86.5px line-height on desktop (source: `clamp(2.8rem, 7vw, 5.2rem)`).
- Body/UI: `"Work Sans", ui-sans-serif, system-ui, sans-serif` — weight 400 body, 500 nav
  links, 600 buttons/labels. Body computed at 17px/27.2px line-height.
- Both are Google Fonts (SIL Open Font License), loaded via `<link>` with `preload` +
  `onload` swap (non-blocking), not self-hosted.
- Small labels use `text-transform: uppercase`, `letter-spacing: 0.12–0.16em`, `font-size`
  ~0.7–0.85rem, in `--maroon` or `--gold`.

## 4. Component Stylings (button, card, input, nav)

- **Button primary**: `background: var(--maroon)`, white text, `border-radius: 12px`,
  `padding: 13px 24px`, `box-shadow: 0 12px 24px -12px rgba(158,44,92,.55)`; hover deepens
  bg to `--maroon-deep`, adds `translateY(-1px)` and a stronger shadow.
- **Button ghost**: `1px solid var(--line)` border, `var(--surface)` bg, `var(--ink)` text;
  hover fills `var(--surface-sunk)` and border/text turn `--maroon`.
- **Card** (`.area-card`/`.dir-card`): white surface, `1px solid var(--line)`,
  `border-radius: 14px`, ambient shadow at rest (e.g. `0 22px 46px -30px rgba(196,56,115,.24)`),
  hover lifts `translateY(-3px)` + border turns gold + deeper shadow.
- **Input** (search): no visible border/background of its own — sits inside a bordered
  wrapper (`border:1px solid var(--line)`, `border-radius:2px`, panel-2 bg); the `<input>`
  itself is `border:none; background:none; font:inherit`.
- **Nav link**: no underline by default, `1px solid transparent` bottom border; hover/active
  turns `--maroon` text + border. Mobile nav is a native `<details>` disclosure, not a JS menu.

## 5. Layout Principles (grid, max-width, spacing scale)

- Content max-width: `1120px`, centered, side padding `clamp(20px, 4vw, 48px)` (`.wrap`).
- No CSS grid framework — sections use `display:flex` or `display:grid` with
  `repeat(auto-fit/auto-fill, minmax(Npx, 1fr))` per-component, not a fixed column count.
- Vertical rhythm: section padding `clamp(64px, 9vw, 112px)` top/bottom; hairline
  `border-top` between stacked `<section>`s instead of background color changes.
- Card grid gaps: 16–20px. Card internal padding: ~28–32px.

## 6. Depth & Elevation

Flat by default (hairline borders do most of the separation work); shadows are reserved for
interactive/floating elements only — buttons, card hover states, the fixed header
(`0 10px 30px -22px rgba(43,28,36,.35)`), and popovers/dropdowns. No skeuomorphism, no heavy
drop shadows on static content. A single thin gradient bar (`gold → maroon`, 3px) sits at the
very top of the viewport as the one "loud" accent on an otherwise quiet page.

## 7. Do's and Don'ts

**Do**: pair the serif display face with the sans body every time; keep accent color usage
to maroon-primary/gold-secondary only; use hairlines before reaching for a shadow or filled
panel; keep buttons to one visual primary per view; keep icons/illustrations line-art with
rounded joins, not filled/solid icon sets.
**Don't**: introduce a second display typeface; use pure black or pure white as body text/bg
(use `--ink`/`--ground`); stack two `btn-primary` CTAs side by side; use square/sharp corners
(everything is 8–16px radius); rely on saturated "app-y" flat colors — this palette is
deliberately warm/muted.

## 8. Responsive Behavior

Single mobile breakpoint at `max-width: 640px` for nav (switches `nav.links` for a `<details>`
hamburger disclosure); `960px` for hiding decorative hero art; `820px`/`760px` for collapsing
two-column layouts (methodology, store detail) to one column. Type scales via `clamp()`
throughout rather than discrete per-breakpoint font sizes. Header height is a fixed `76px`
CSS var (`--header-h`) used to offset `body`'s `padding-top` since the header is
`position: fixed`.

## 9. Agent Prompt Guide

When asked to build/extend a page in this brand: use `"Cormorant Garamond"` for all headings
and `"Work Sans"` for everything else; default new UI to `--surface` on `--ground` with
`--line` borders; make exactly one CTA per view `--maroon` filled, all others ghost/outline;
radius 12–14px on interactive elements; add shadow only on hover/fixed/floating elements, not
static content; keep decorative flourishes (gradients, watermarks, grain) to one per page
section max; verify any new illustration/icon at its actual rendered size before shipping —
this system has burned itself once already on an icon that only worked at favicon scale.
