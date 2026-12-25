/* "Best of" landing hubs: a ranked, filtered list of real stores for one generic search intent
   (e.g. "bridal shops in Santacruz"). Every number and store on a hub page is computed from
   STORES at render time -- nothing is hand-typed, so a data refresh can't leave stale copy.
   Shared by tools/build-static.js (prerender) and js/app.js (client nav) via hubBodyHtml(). */
const HUBS = [
  {
    slug: 'bridal-shops-santacruz',
    place: 'Santacruz',
    h1: 'Best Bridal Shops in Santacruz, Mumbai',
    title: 'Best Bridal Shops in Santacruz, Mumbai — Ranked',
    kind: 'bridal shops',
    match: s => s.area === 'Santacruz' && (s.tags || []).includes('bridal'),
    intro: "Santacruz is the densest cluster of fixed-price bridal studios on the western line, running along SV Road and Linking Road, with Natraj Market's wholesale lanes a short walk away. These are the bridal-tagged stores in our directory that sit in Santacruz, ranked by public rating.",
    blogs: ['santacruz-sv-road-natraj-market-wedding-shopping-mumbai', 'designer-bridal-studios-bandra-kala-ghoda-mumbai', 'best-reviewed-bridal-stores-mumbai-public-ratings', 'most-reviewed-wedding-stores-mumbai-1000-plus-reviews'],
    siblings: ['bridal-shops-bandra', 'bridal-lehenga-shops-mumbai'],
  },
  {
    slug: 'bridal-shops-bandra',
    place: 'Bandra and Khar',
    h1: 'Best Bridal Shops in Bandra & Khar, Mumbai',
    title: 'Best Bridal Shops in Bandra & Khar, Mumbai — Ranked',
    kind: 'bridal and designer wedding stores',
    match: s => (s.area === 'Bandra' || s.area === 'Khar') && (s.tags || []).includes('wedding'),
    intro: "Bandra Hill Road, Linking Road and neighbouring Khar hold most of the designer and couture wedding labels on our list. Expect fixed prices and fitting appointments rather than bazaar haggling. These are the wedding-tagged stores in Bandra and Khar, ranked by public rating.",
    blogs: ['designer-bridal-studios-bandra-kala-ghoda-mumbai', 'christian-wedding-gowns-mumbai-where-to-shop', 'best-reviewed-bridal-stores-mumbai-public-ratings'],
    siblings: ['bridal-shops-santacruz', 'wedding-gown-shops-mumbai'],
  },
  {
    slug: 'bridal-shops-dadar',
    place: 'Dadar and Matunga',
    h1: 'Best Bridal Shops in Dadar & Matunga, Mumbai',
    title: 'Best Bridal Shops in Dadar & Matunga, Mumbai — Ranked',
    kind: 'bridal shops',
    match: s => s.area === 'Dadar-Matunga' && (s.tags || []).includes('wedding'),
    intro: "Dadar and Matunga are where many Mumbai families shop for the bride's lehenga, Nauvari saree and temple jewellery, at a lower price point than the western suburbs. These are the wedding-tagged stores in Dadar-Matunga, ranked by public rating.",
    blogs: ['dadar-matunga-nauvari-temple-jewellery-designer-guide', 'saree-or-lehenga-where-to-shop-mumbai'],
    siblings: ['bridal-lehenga-shops-mumbai', 'bridal-shops-santacruz'],
  },
  {
    slug: 'bridal-lehenga-shops-mumbai',
    place: 'Mumbai',
    h1: 'Best Bridal Lehenga Shops in Mumbai',
    title: 'Best Bridal Lehenga Shops in Mumbai — Ranked',
    kind: 'bridal lehenga shops',
    match: s => (s.tags || []).includes('lehenga'),
    intro: "Stores in our directory tagged for lehengas, from bridal studios in Dadar and Santacruz to Natraj Market's wholesale lanes. This is a short, curated list rather than every shop that stocks a lehenga: only stores whose own listing names lehengas are included. Ranked by public rating.",
    blogs: ['saree-or-lehenga-where-to-shop-mumbai', 'mulji-jetha-kalbadevi-bridal-saree-fabric-guide', 'renting-vs-buying-wedding-outfits-mumbai'],
    siblings: ['bridal-shops-dadar', 'bridal-shops-santacruz'],
  },
  {
    slug: 'wedding-gown-shops-mumbai',
    place: 'Mumbai',
    h1: 'Best Wedding Gown Shops in Mumbai',
    title: 'Best Wedding Gown Shops in Mumbai — Ranked',
    kind: 'wedding gown shops',
    match: s => (s.tags || []).includes('gown'),
    intro: "Stores in our directory tagged for gowns, covering white and Christian wedding gowns, reception gowns and Indo-western styles, with several in Bandra and Khar. Includes one rental listing. Ranked by public rating.",
    blogs: ['christian-wedding-gowns-mumbai-where-to-shop', 'renting-vs-buying-wedding-outfits-mumbai', 'designer-bridal-studios-bandra-kala-ghoda-mumbai'],
    siblings: ['bridal-shops-bandra', 'bridal-lehenga-shops-mumbai'],
  },
];

/* Weighted rating so a 5.0 from 3 reviews doesn't outrank a 4.8 from 300: pull every store
   toward 4.4 (roughly the directory mean) with the weight of 20 reviews. */
function hubScore(s) {
  const n = s.publicReviewCount || 0, r = s.publicRating || 0;
  return (r * n + 4.4 * 20) / (n + 20);
}
function hubStores(h) {
  return STORES.filter(h.match).sort((a, b) => hubScore(b) - hubScore(a));
}
function hubsForStore(s) {
  return HUBS.filter(h => h.match(s));
}
function hubEsc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function hubFaq(h, list) {
  const top = list[0];
  const rated = list.filter(s => s.publicRating);
  const areas = [...new Set(list.map(s => s.area))];
  const qs = [
    { q: `How many ${h.kind} are there in ${h.place}?`, a: `Bombay Bride lists ${list.length} ${h.kind} for ${h.place}${areas.length > 1 ? `, spread across ${areas.join(', ')}` : ''}, each with address, phone and public rating.` },
  ];
  if (top) qs.push({ q: `Which is the highest-rated of these ${h.kind}?`, a: `${top.name} (${top.area}) ranks first by our weighted public rating${top.publicRating ? `, at ${top.publicRating.toFixed(1)}/5 from ${top.publicReviewCount} public ratings` : ''}. Ratings come from public Google Maps listings and may change.` });
  if (rated.length) qs.push({ q: `How are these stores ranked?`, a: `By public rating, adjusted so a store with only a handful of reviews doesn't outrank one with hundreds. Ratings were supplied from public Google Maps data and not independently verified, and the list is not paid placement.` });
  return qs;
}
function hubLinksHtml(hubs, heading) {
  if (!hubs.length) return '';
  return `<div class="hub-links"><h5>${hubEsc(heading || 'Best-of guides')}</h5><div class="hub-link-row">${hubs.map(h => `<a href="/guides/${h.slug}" data-link>${hubEsc(h.h1)}</a>`).join('')}</div></div>`;
}
// Reverse links: posts that already link to a store/market page. Gives Google a path from
// the store pages into the blog (most posts sat "Discovered - not indexed"). Shared, because
// js/app.js re-renders on load and would otherwise drop these links from the rendered page.
function postsLinking(href) {
  return BLOG_POSTS.filter(p => p.body.includes(`"${href}"`)).sort((a, b) => b.date.localeCompare(a.date));
}
function guideLinksHtml(posts, heading) {
  if (!posts.length) return '';
  return `<h2>${heading}</h2><ul class="guide-links">${posts.slice(0, 5).map(p => `<li><a href="/blog/${p.slug}" data-link>${hubEsc(p.title)}</a></li>`).join('')}</ul>`;
}
function storeGuideLinksHtml(s, market) {
  const own = postsLinking(`/stores/${s.slug}`);
  return guideLinksHtml(own.length ? own : (market ? postsLinking(`/markets/${market.slug}`) : []), 'Guides that mention this store');
}
function hubBodyHtml(h, cardHtml) {
  const list = hubStores(h);
  const blogs = h.blogs.map(slug => BLOG_POSTS.find(p => p.slug === slug)).filter(Boolean);
  const siblings = h.siblings.map(slug => HUBS.find(x => x.slug === slug)).filter(Boolean);
  const faq = hubFaq(h, list);
  return `
    <div class="dir-page hub-page">
      <div class="wrap">
        <div class="dir-head">
          <span class="mx-eyebrow-light">Ranked guide</span>
          <h1>${hubEsc(h.h1)}</h1>
          <p class="dir-sub">${hubEsc(h.intro)}</p>
        </div>
        <div class="dir-count">${list.length} store${list.length === 1 ? '' : 's'}, best-rated first</div>
        <ol class="hub-rank">
          ${list.map((s, i) => `
          <li>
            <span class="hub-pos" aria-hidden="true">${i + 1}</span>
            <div class="hub-card">${cardHtml(s)}</div>
            ${s.reviewQuote ? `<p class="hub-quote">"${hubEsc(s.reviewQuote.replace(/^"|"$/g, ''))}"</p>` : ''}
          </li>`).join('')}
        </ol>
        <h2>How we ranked these</h2>
        <p class="store-desc">Name, address, phone and public rating come from public Google Maps listings and are reproduced as supplied, not independently verified. Stores are ordered by public rating, adjusted so a store with only a few reviews doesn't outrank one with hundreds. This is not paid placement. Call ahead for hours and appointments, especially in wedding season.</p>
        <h2>Common questions</h2>
        ${faq.map(f => `<h3>${hubEsc(f.q)}</h3><p class="store-desc">${hubEsc(f.a)}</p>`).join('')}
        ${blogs.length ? `<div class="hub-links"><h5>Read before you go</h5><div class="blog-related-grid">${blogs.map(b => `<a class="nearby-row" href="/blog/${b.slug}" data-link><div class="dir-row-name" style="font-size:1rem;">${hubEsc(b.title)}</div><div class="dir-row-meta">${hubEsc(b.tags.join(' · '))}</div></a>`).join('')}</div></div>` : ''}
        ${hubLinksHtml(siblings, 'More ranked guides')}
      </div>
    </div>`;
}
