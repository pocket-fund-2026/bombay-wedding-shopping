/* Page renderers + map logic for the Mumbai Shopping Map.
   Real store data (data/stores.js) has no curated score / price level -- we show the real
   publicRating/publicReviewCount instead of inventing an editorial number for businesses
   we haven't actually evaluated. */

const Pages = {};
const SITE_TITLE = 'Bombay Bride';
// Mirrors tools/build-static.js's IMG_HASH (img/(.*) is served immutable -- see its comment
// there). Update this after regenerating img/hero-*.png.
const IMG_HASH = '45d3e61304';
// Editorial photographs (black and white, licensed; credits on /about). Mirrors tools/build-static.js.
const PHOTO_ALT = {'zaveri': 'Jewellers shopfronts on a lane in Zaveri Bazaar', 'kalbadevi': 'A busy street in Kalbadevi', 'crawford-aisle': 'An aisle inside Crawford Market', 'crawford-counter': 'Shopkeepers at a counter in Crawford Market', 'crawford-crowd': 'Shoppers in Crawford Market', 'crawford-tower': 'The watchtower of Crawford Market', 'dadar': 'Bouquets at the Dadar flower market', 'bandra-linking': 'A junction on Linking Road, Bandra', 'bandra-sv': 'SV Road, Bandra, seen from above', 'colaba-bangles': 'Bangles hanging in a shop in Colaba', 'colaba-postcard': 'An old postcard of Colaba Causeway, Bombay', 'hands': 'Henna-patterned hands with bangles', 'mehendi': 'A hand covered in bridal mehendi', 'shelves': 'Shelves of folded sarees in a saree shop', 'drapes': 'Sarees hung in a shop', 'blocks': 'Wooden blocks used for printing Banarasi saree fabric'};
const MARKET_PHOTO = {'zaveri-bazaar': 'zaveri', 'mulji-jetha-kalbadevi': 'kalbadevi', 'dadar-matunga': 'dadar', 'crawford-market-lalbaug': 'crawford-aisle', 'bandra-hill-linking-road': 'bandra-linking', 'colaba-causeway': 'colaba-bangles'};
const BLOG_PHOTO = {'ghatkopar-mulund-chembur-wedding-shopping-eastern-suburbs': 'shelves', 'andheri-to-borivali-wedding-shopping-western-suburbs': 'drapes', 'when-to-shop-mumbai-wedding-season-guide': 'crawford-crowd', 'zaveri-bazaar-gold-buying-guide': 'zaveri', 'saree-or-lehenga-where-to-shop-mumbai': 'shelves', 'six-market-mumbai-wedding-shopping-checklist': 'crawford-aisle', 'groom-sherwani-shopping-guide-mumbai': 'blocks', 'mumbai-wedding-shopping-budget-splits': 'crawford-counter', 'dadar-matunga-nauvari-temple-jewellery-designer-guide': 'dadar', 'crawford-market-lalbaug-bridal-decor-guide': 'crawford-tower', 'renting-vs-buying-wedding-outfits-mumbai': 'drapes', 'colaba-causeway-guest-jewellery-mehendi-guide': 'colaba-bangles', 'mumbai-wedding-shopping-itinerary-out-of-towners': 'colaba-postcard', 'mulji-jetha-kalbadevi-bridal-saree-fabric-guide': 'kalbadevi', 'christian-wedding-gowns-mumbai-where-to-shop': 'bandra-linking', 'designer-bridal-studios-bandra-kala-ghoda-mumbai': 'bandra-sv', 'best-reviewed-bridal-stores-mumbai-public-ratings': 'hands', 'santacruz-sv-road-natraj-market-wedding-shopping-mumbai': 'bandra-sv', 'lower-parel-worli-designer-wedding-shopping-mumbai': 'shelves'};
function photoImg(key, opts = {}) {
  if (!key || !PHOTO_ALT[key]) return '';
  const w = opts.tall ? 900 : opts.sm ? 600 : 1200, h = opts.tall ? 1125 : opts.sm ? 400 : 800, file = opts.tall ? 'hands-tall' : opts.sm ? key + '-sm' : key;
  return `<img src="/img/p/${file}.jpg?v=${IMG_HASH}" alt="${PHOTO_ALT[key]}" width="${w}" height="${h}"${opts.eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
}

/* Keeps the tab title (and, for real browsers, the meta description) correct after a
   client-side SPA navigation -- the pre-rendered HTML already has the right ones on a
   fresh load, but router.js swaps #app-root without a full reload after that. */
function setPageMeta(title, description) {
  document.title = title ? `${title} | ${SITE_TITLE}` : SITE_TITLE;
  if (description) {
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    m.setAttribute('content', description);
  }
}

/* The pre-rendered HTML already has the right breadcrumb nav on a fresh load (see
   tools/build-static.js's crumbsHtml); after a client-side SPA nav only #app-root gets
   swapped, so this keeps the persistent #crumbs-nav element (creating it if the page --
   e.g. the hand-authored homepage -- never had one) in sync with the new route. */
function renderCrumbs(items) {
  let nav = document.getElementById('crumbs-nav');
  if (!items || items.length < 2) { if (nav) nav.remove(); return; }
  if (!nav) {
    nav = document.createElement('nav');
    nav.id = 'crumbs-nav';
    nav.className = 'crumbs';
    nav.setAttribute('aria-label', 'Breadcrumb');
    const root = document.getElementById('app-root');
    root.parentNode.insertBefore(nav, root);
  }
  nav.innerHTML = `<div class="wrap">${items.map((c, i) => i === items.length - 1
    ? `<span aria-current="page">${c.name}</span>`
    : `<a href="${c.url}" data-link>${c.name}</a><span class="crumb-sep" aria-hidden="true">/</span>`).join('')}</div>`;
}

// No real per-store photos exist -- use one of 3 illustrated category hero images
// (mirrors tools/build-static.js's heroImage() so client nav matches the pre-rendered page).
function heroImage(s) {
  const src = (s.sourceCategory || '').toLowerCase();
  const tags = s.tags || [];
  if (/\bmen's\b/.test(src) || src.includes('tailor') || tags.includes('sherwani') || tags.includes('groom')) return 'p/blocks';
  if (src.includes('bridal') || src.includes('wedding') || tags.includes('bridal') || tags.includes('lehenga')) return 'p/mehendi';
  return 'p/shelves';
}
// Mirrors tools/build-static.js's blogHeroImage() -- see comment there.
function blogHeroImage(post) {
  if (BLOG_PHOTO[post.slug]) return 'p/' + BLOG_PHOTO[post.slug];
  const t = (post.tags || []).join(' ').toLowerCase();
  if (t.includes('groom') || t.includes('sherwani') || t.includes('menswear')) return 'p/blocks';
  if (t.includes('jewellery') || t.includes('saree') || t.includes('lehenga') || t.includes('bridal') || t.includes('zaveri') || t.includes('maharashtrian') || t.includes('indian wear')) return 'p/mehendi';
  return 'p/shelves';
}

const AREA_BY_KEY = Object.fromEntries(AREAS.map(a => [a.key, a]));
STORES.forEach(s => { s.googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`; });

const mapState = {
  primary: 'all', secondary: null, area: null, region: null, query: '',
  filters: { region: [], product: [] }, selectedId: null,
};
let map = null, mapReady = false;

function haversine(a, b) {
  const R = 6371, toRad = d => d * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function matchesStore(s) {
  const cats = s.categories || [], tags = s.tags || [];
  if (mapState.primary !== 'all' && !cats.includes(mapState.primary) && !tags.includes(mapState.primary)) return false;
  if (mapState.secondary) { const hay = tags.join(' '); if (!hay.includes(mapState.secondary)) return false; }
  if (mapState.area && s.area !== mapState.area) return false;
  if (mapState.region && s.region !== mapState.region) return false;
  const f = mapState.filters;
  if (f.region.length && !f.region.includes(s.region)) return false;
  if (f.product.length && !f.product.some(k => tags.includes(k))) return false;
  if (mapState.query) {
    const q = mapState.query.toLowerCase();
    const hay = [s.name, s.area, s.sourceCategory, ...(s.categories || []), ...(s.tags || [])].join(' ').toLowerCase();
    if (!q.split(/\s+/).filter(Boolean).every(t => hay.includes(t))) return false;
  }
  return true;
}
function filteredStores() { return STORES.filter(matchesStore); }

/* ---------- shared bits ---------- */
function starRow(s) {
  return s.publicRating ? `★ ${s.publicRating.toFixed(1)} <span class="mx-rc">(${s.publicReviewCount} public rating${s.publicReviewCount === 1 ? '' : 's'})</span>` : '<span class="mx-rc">No public rating on file</span>';
}
// Mirrors tools/build-static.js's relevanceText -- see its comment there (why: store pages
// sharing the same tags+area used to render byte-identical body copy).
function relevanceText(s, market, regionLabel) {
  const tags = (s.tags || []).join(', ');
  const marketClause = market ? ` It sits within the <a href="/markets/${market.slug}" data-link>${market.name}</a> shopping quarter, rated ${market.score.toFixed(1)}/5 on the Buyer Score.` : '';
  const ratingClause = s.publicRating ? ` It carries a ${s.publicRating.toFixed(1)}/5 public rating from ${s.publicReviewCount} review${s.publicReviewCount === 1 ? '' : 's'}.` : '';
  const templates = [
    () => `${s.name} is tagged for ${tags}, based in ${s.area} (${regionLabel}).${marketClause}${ratingClause}`,
    () => `In ${s.area} (${regionLabel}), ${s.name} lists under ${tags}.${ratingClause}${marketClause}`,
    () => `${s.name}'s listing on Bombay Bride covers ${tags}, out of ${s.area} (${regionLabel}).${marketClause}${ratingClause}`,
  ];
  const i = [...s.slug].reduce((h, c) => (h + c.charCodeAt(0)) % templates.length, 0);
  return templates[i]();
}
// Mirrors tools/build-static.js's storeCardHtml so a client-side directory render (search/
// filter) looks identical to the pre-rendered page it replaces.
function storeCardHtml(s) {
  return `
    <a class="dir-card" href="/stores/${s.slug}" data-link>
      <div class="dir-card-thumb"><img src="/img/${heroImage(s)}-sm.jpg?v=${IMG_HASH}" alt="" width="1200" height="800" loading="lazy"></div>
      <div class="dir-card-body">
        <div class="dir-card-name">${s.name}</div>
        <div class="dir-card-meta">${s.sourceCategory} · ${s.area}</div>
        <div class="dir-card-rate">${starRow(s)}</div>
      </div>
    </a>`;
}
function chipsHtml(idPrefix) {
  return `<div class="mx-chip-row" id="${idPrefix}-primary"></div><div class="mx-chip-row" id="${idPrefix}-secondary"></div>`;
}
function wireChips(idPrefix, onChange) {
  const p = document.getElementById(`${idPrefix}-primary`);
  p.innerHTML = PRIMARY_CATEGORIES.map(c => `<button class="mx-chip ${mapState.primary === c.key ? 'active' : ''}" data-p="${c.key}">${c.label}</button>`).join('');
  p.querySelectorAll('button').forEach(b => b.onclick = () => { mapState.primary = b.dataset.p; mapState.secondary = null; onChange(); });
  const s = document.getElementById(`${idPrefix}-secondary`);
  const list = SECONDARY_CATEGORIES[mapState.primary];
  s.innerHTML = list ? list.map(([k, l]) => `<button class="mx-chip sub ${mapState.secondary === k ? 'active' : ''}" data-s="${k}">${l}</button>`).join('') : '';
  s.querySelectorAll('button').forEach(b => b.onclick = () => { mapState.secondary = mapState.secondary === b.dataset.s ? null : b.dataset.s; onChange(); });
}

/* ================= HOME ================= */
Pages.home = function (query) {
  document.title = 'Bombay Bride — Mumbai Wedding Shopping, Mapped';
  const m = document.querySelector('meta[name="description"]');
  if (m) m.setAttribute('content', `${STORES.length} real Mumbai wedding-shopping stores, mapped and rated — bridal lehengas, sarees, sherwanis and jewellery across Zaveri Bazaar, Bandra, Kalbadevi and more.`);
  renderCrumbs(null);
  if (location.hash) setTimeout(() => { const el = document.querySelector(location.hash); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 50);
};

/* ================= STORES DIRECTORY ================= */
Pages.stores = function (query) {
  mapState.query = query.get('q') || '';
  setPageMeta(`${STORES.length} Real Wedding-Shopping Stores in Mumbai (Bombay), Mapped`, `${STORES.length} real Bombay (Mumbai) wedding-shopping stores, mapped — bridal, designer and jewellery boutiques, each with address, hours and public ratings.`);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Stores', url: '/stores' }]);
  renderDirectory({ title: `All ${STORES.length} stores`, eyebrow: 'Bombay (Mumbai) wedding shopping' });
};
const TITLE_LABEL = { markets: 'Market' };
// Mirrors tools/build-static.js's CATEGORY_INTRO so client nav matches the pre-rendered page.
const CATEGORY_INTRO = {
  'indian-wear': "Lehengas, sarees, sherwanis, anarkalis and the rest of the Indian-wear list — the single biggest category on the site, and the one most wedding shopping trips are actually built around. Cross-reference with the Buyer Score's six shopping quarters if you're deciding wholesale (Kalbadevi) versus fixed-price designer (Bandra).",
  wedding: "Everything tagged specifically for a wedding role — bride, groom, bridesmaid or guest — plus custom/bespoke and tailoring services. If you're outfitting more than one person on the list, this is the fastest way to see who covers which role.",
  fashion: "Designer, luxury and contemporary labels that show up on a wedding list even though they're not exclusively bridal — reception outfits, sangeet looks, and going-away wear. Skews toward Bandra and Santacruz studios with faster turnaround than the wholesale bazaars.",
  markets: 'The three listings tagged specifically as wholesale markets or bazaars, rather than individual boutiques. For the full editorial picture of Mumbai\'s six shopping quarters (bazaars included), see the <a href="/markets" data-link>Markets guide</a>.',
};
Pages.category = function (categoryKey, query) {
  mapState.primary = PRIMARY_CATEGORIES.some(c => c.key === categoryKey) ? categoryKey : 'all';
  const label = (PRIMARY_CATEGORIES.find(c => c.key === categoryKey) || {}).label || categoryKey;
  const titleLabel = TITLE_LABEL[categoryKey] || label;
  const count = filteredStores().length;
  setPageMeta(`${count} Real ${titleLabel} Stores in Mumbai (Bombay)`, `${count} real ${label.toLowerCase()} stores for Bombay (Mumbai) wedding shopping, mapped with address, hours and public ratings.`);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Stores', url: '/stores' }, { name: label, url: `/categories/${categoryKey}` }]);
  renderDirectory({ title: `${count} ${titleLabel} Stores`, eyebrow: 'Category', intro: CATEGORY_INTRO[categoryKey] });
};

/* ================= RANKED HUBS ================= */
Pages.hub = function (slug) {
  const h = HUBS.find(x => x.slug === slug);
  const root = document.getElementById('app-root');
  if (!h) return Pages.notFound();
  const list = hubStores(h);
  setPageMeta(h.title, `${list.length} ${h.kind} in ${h.place}, ranked by public rating. Address, phone and directions for each.`);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Stores', url: '/stores' }, { name: h.h1, url: `/guides/${h.slug}` }]);
  root.innerHTML = hubBodyHtml(h, storeCardHtml);
};

/* ================= MARKETS (the six shopping quarters) ================= */
function scorePill(score) { return `<div class="score-pill"><span class="val">${score.toFixed(1)}</span><span class="max">/5</span></div>`; }

function marketCardHtml(m) {
  return `
    <div class="area-card">
      ${MARKET_PHOTO[m.slug] ? `<div class="area-photo">${photoImg(MARKET_PHOTO[m.slug], { sm: true })}</div>` : ''}
      <div class="area-top">
        <h3><a href="/markets/${m.slug}" data-link>${m.name}</a></h3>
        ${scorePill(m.score)}
      </div>
      <p>${m.blurb}</p>
      <div class="best-for">Best for: ${m.bestFor}</div>
      <div class="stores">
        <div class="stores-label">Where to start</div>
        <ul>${m.notableNames.map(n => `<li><strong>${n.name}</strong> — ${n.note}</li>`).join('')}</ul>
      </div>
      <a class="mx-iconbtn" href="/markets/${m.slug}" data-link>Read the full guide →</a>
    </div>`;
}

Pages.marketHub = function () {
  setPageMeta('The Six Bombay (Mumbai) Wedding Shopping Quarters, Rated', 'The six real Mumbai wedding-shopping quarters, each rated on the Bombay Bride Buyer Score -- Zaveri Bazaar, Kalbadevi, Dadar-Matunga, Crawford Market, Bandra and Colaba Causeway.');
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Markets', url: '/markets' }]);
  document.getElementById('app-root').innerHTML = `
    <div class="market-hub-page">
      <div class="wrap">
        <div class="dir-head">
          <span class="mx-eyebrow-light">Bombay (Mumbai) wedding shopping</span>
          <h1>The Six Shopping Quarters</h1>
          <p class="dir-sub">Every wedding list eventually runs through one of these. Each is rated on the Bombay Bride Buyer Score — see the <a href="/#method" data-link>full methodology</a> on the homepage.</p>
        </div>
        <div class="areas-grid">${MARKETS.map(marketCardHtml).join('')}</div>
        <p class="stores-caveat">Store rosters on the ground shift lane to lane and season to season — the "where to start" names favour long-standing, easy-to-find shops over an exhaustive list. Call ahead before a special trip, especially Nov–Feb.</p>
      </div>
    </div>`;
};

Pages.marketDetail = function (slug) {
  const m = MARKETS.find(x => x.slug === slug);
  const root = document.getElementById('app-root');
  if (!m) { setPageMeta('Market Not Found', null); renderCrumbs(null); root.innerHTML = `<div class="wrap" style="padding:80px 0"><p>Not found. <a href="/markets" data-link>Back to the six quarters</a></p></div>`; return; }
  setPageMeta(`${m.name}: Mumbai Wedding Shopping Guide`, m.description);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Markets', url: '/markets' }, { name: m.name, url: `/markets/${m.slug}` }]);
  const matches = STORES.filter(s => m.areaKeys.includes(s.area) && (!m.categoryKeys || m.categoryKeys.some(c => (s.categories || []).includes(c) || (s.tags || []).includes(c))));
  root.innerHTML = `
    <div class="market-page">
      <div class="wrap">
        <a class="mx-back" href="/markets" data-link>← All six quarters</a>
        ${MARKET_PHOTO[m.slug] ? `<figure class="page-photo">${photoImg(MARKET_PHOTO[m.slug], { eager: true })}</figure>` : ''}
        <div class="area-top" style="margin-bottom:6px;">
          <span class="mx-eyebrow-light">Shopping quarter</span>
          ${scorePill(m.score)}
        </div>
        <h1>${m.name}</h1>
        <p class="store-desc" style="font-size:1.05rem;margin:14px 0 22px;">${m.description}</p>
        <div class="best-for" style="margin-bottom:24px;">Best for: ${m.bestFor}</div>

        <h2>Notable names to know</h2>
        <p class="store-desc">Editorial picks, not independently verified or drawn from our scraped store dataset below — call ahead, especially in season.</p>
        <div class="stores" style="margin:10px 0 30px;">
          <ul>${m.notableNames.map(n => `<li><strong>${n.name}</strong> — ${n.note}</li>`).join('')}</ul>
        </div>

        ${guideLinksHtml(postsLinking(`/markets/${m.slug}`), `Guides to ${hubEsc(m.name)}`)}

        <h2>Real stores in our directory${matches.length ? ` (${matches.length})` : ''}</h2>
        ${matches.length ? `
        <div class="dir-grid">
          ${matches.map(s => `
            <div class="dir-row">
              <div class="dir-row-main">
                <a class="dir-row-name" href="/stores/${s.slug}" data-link>${s.name}</a>
                <div class="dir-row-meta">${s.sourceCategory} · ${s.area}</div>
              </div>
              <div class="dir-row-rate">${starRow(s)}</div>
              <a class="mx-iconbtn" href="/map?store=${s.id}" data-link>View on map</a>
            </div>`).join('')}
        </div>` : `<p class="store-desc">Our scraped dataset doesn't have a listing from this exact quarter yet. Browse the <a href="/stores" data-link>full ${STORES.length}-store directory</a> or the <a href="/map" data-link>map</a> instead.</p>`}
      </div>
    </div>`;
};

function renderDirectory({ title, eyebrow, intro }) {
  const root = document.getElementById('app-root');
  root.innerHTML = `
    <div class="dir-page">
      <div class="wrap">
        <div class="dir-head">
          <span class="mx-eyebrow-light">${eyebrow}</span>
          <h1>${title}</h1>
          <p class="dir-sub">${intro || 'Real Mumbai wedding-shopping listings, supplied and parsed from public search data — see each store\'s page for sourcing notes.'}</p>
        </div>
        <div class="dir-toolbar">
          <div class="dir-search"><span aria-hidden="true">⌕</span><label for="dir-search-input" class="sr-only">Search stores, brands, areas</label><input id="dir-search-input" type="text" placeholder="Search stores, brands, areas…" value="${mapState.query || ''}"></div>
          ${chipsHtml('dir')}
        </div>
        ${hubLinksHtml(HUBS, 'Best-of guides')}
        <div class="dir-count" id="dir-count"></div>
        <div class="dir-grid" id="dir-grid"></div>
      </div>
    </div>`;
  wireChips('dir', renderDirList);
  let debounce;
  document.getElementById('dir-search-input').addEventListener('input', e => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { mapState.query = e.target.value.trim(); renderDirList(); }, 180);
  });
  renderDirList();
}
function renderDirList() {
  const list = filteredStores();
  document.getElementById('dir-count').textContent = `${list.length} store${list.length === 1 ? '' : 's'}`;
  document.getElementById('dir-grid').innerHTML = list.map(storeCardHtml).join('') || `<div class="mx-empty">No stores match. This batch of real listings skews toward bridal/fashion boutiques — try "All".</div>`;
}

/* ================= STORE DETAIL ================= */
Pages.storeDetail = function (slug, query) {
  const s = STORES.find(x => x.slug === slug);
  const root = document.getElementById('app-root');
  if (!s) { setPageMeta('Store Not Found', null); renderCrumbs(null); root.innerHTML = `<div class="wrap" style="padding:80px 0"><p>Store not found. <a href="/stores" data-link>Back to directory</a></p></div>`; return; }
  setPageMeta(s.metaTitle || `${s.name} — ${s.sourceCategory} in ${s.area}, Mumbai`, s.metaDescription || `${s.name}, a ${s.sourceCategory.toLowerCase()} in ${s.area}, Mumbai for wedding shopping.${s.publicRating ? ` Rated ${s.publicRating}/5 from ${s.publicReviewCount} public ratings.` : ''} Address, phone, hours and directions.`);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Stores', url: '/stores' }, { name: s.name, url: `/stores/${s.slug}` }]);
  const nearby = STORES.filter(x => x.id !== s.id).map(x => ({ x, d: haversine(s, x) })).sort((a, b) => a.d - b.d).slice(0, 6);
  const areaMatches = MARKETS.filter(m => m.areaKeys.includes(s.area));
  const market = areaMatches.find(m => m.categoryKeys && m.categoryKeys.some(c => (s.categories || []).includes(c) || (s.tags || []).includes(c))) || areaMatches[0];
  root.innerHTML = `
    <div class="store-page">
      <div class="wrap">
        <a class="mx-back" href="/stores" data-link>← All stores</a>
        <div class="store-hero-image"><img src="/img/${heroImage(s)}.jpg?v=${IMG_HASH}" alt="Editorial photograph for this category, not a photo of the store" width="1200" height="800" loading="lazy"></div>
        <span class="mx-eyebrow-light">${(s.categories || []).join(' · ')}</span>
        <h1>${s.name}</h1>
        <div class="store-sub">${s.area} · ${s.sourceCategory}</div>
        <div class="store-rate">${starRow(s)}</div>

        <div class="store-body">
          <div class="store-main">
            <h2>Details</h2>
            <div class="mx-meta-grid-light">
              <div><div class="mx-mk">Address</div>${s.address}</div>
              <div><div class="mx-mk">Phone</div>${s.phone ? `<a href="tel:${s.phone.replace(/\s+/g, '')}">${s.phone}</a>` : 'Not listed'}</div>
              <div><div class="mx-mk">Hours (as listed)</div>${s.openingHoursNote || 'Not listed'}</div>
              <div><div class="mx-mk">Category</div>${s.sourceCategory}</div>
            </div>

            <h2>Shopping relevance</h2>
            <p class="store-desc">${relevanceText(s, market, (REGIONS.find(r => r.key === s.region) || {}).label || s.region)}</p>

            ${s.reviewQuote ? `<h2>What a public review said</h2><p class="store-quote">"${s.reviewQuote}"</p>` : ''}

            ${hubLinksHtml(hubsForStore(s), 'Ranked guides featuring this store')}
            ${storeGuideLinksHtml(s, market)}
            <h2>Evidence &amp; sourcing</h2>
            <p class="store-desc">${s.sourceUrl ? `Name, address, category and any phone number come from <a href="${s.sourceUrl}" target="_blank" rel="nofollow noopener">this public page</a>, read on ${s.addedOn}. We have not visited or called the store, and we hold no rating or opening hours for it.` : `Name, address, phone, category, and the public rating (${s.publicRating ?? '—'} / 5 from ${s.publicReviewCount ?? 0} ratings) were supplied by the user from a Google Maps search and reproduced as given, not independently re-verified by us.`} Coordinates are ${s.geocodeConfidence === 'road-level' ? 'geocoded from the listed address (OpenStreetMap Nominatim) and should be close, but treat the pin as approximate' : "placed at the general area center because the address text didn't resolve to a specific street match — treat the pin as approximate only"}. No curated/editorial score is attached to individual stores in this dataset — see the site's own <a href="/#method" data-link>Buyer Score</a> for how we rate the six shopping quarters editorially.</p>

            <div class="mx-links" style="margin-top:20px;">
              <a href="${s.googleMapsUrl}" target="_blank" rel="noopener">Open in Google Maps</a>
              <a href="/map?store=${s.id}" data-link>View on map</a>
            </div>
          </div>

          <div class="store-nearby">
            <h5>Nearby stores</h5>
            ${nearby.map(({ x, d }) => `
              <a class="nearby-row" href="/stores/${x.slug}" data-link>
                <div class="dir-row-name" style="font-size:1rem;">${x.name}</div>
                <div class="dir-row-meta">${x.area} · ${x.sourceCategory} · ${d.toFixed(1)} km from ${s.name}${x.publicRating ? ` · ★ ${x.publicRating.toFixed(1)} (${x.publicReviewCount} public ratings)` : ''}</div>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
};

/* ================= BLOG ================= */
const BLOG_BY_SLUG = Object.fromEntries(BLOG_POSTS.map(p => [p.slug, p]));
function formatBlogDate(iso) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
Pages.blog = function (query) {
  setPageMeta('Mumbai Wedding Shopping Blog: Guides & Checklists', "Season-by-season timing, market-by-market buying guides and practical checklists for shopping a Bombay (Mumbai) wedding, from the team behind Bombay Bride's 99-store directory.");
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }]);
  const root = document.getElementById('app-root');
  root.innerHTML = `
    <div class="blog-index-page">
      <div class="wrap">
        <div class="blog-head">
          <span class="mx-eyebrow-light">Bombay Bride guides</span>
          <h1>The Mumbai Wedding Shopping Blog</h1>
          <p class="blog-sub">Season-by-season timing, market-by-market buying guides, and practical checklists for shopping a Bombay wedding — grounded in the same six quarters and ${STORES.length} stores as the rest of the site.</p>
        </div>
        <div class="blog-grid">
          ${[...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).map(p => `
            <a class="blog-card" href="/blog/${p.slug}" data-link>
              <div class="blog-card-thumb"><img src="/img/${blogHeroImage(p)}-sm.jpg?v=${IMG_HASH}" alt="" width="1200" height="800" loading="lazy"></div>
              <div class="blog-card-body">
                <span class="blog-card-date">${formatBlogDate(p.date)}</span>
                <span class="blog-card-title">${p.title}</span>
                <span class="blog-card-excerpt">${p.excerpt}</span>
                <span class="blog-card-read">Read the guide →</span>
              </div>
            </a>`).join('')}
        </div>
      </div>
    </div>`;
};
Pages.blogPost = function (slug, query) {
  const post = BLOG_BY_SLUG[slug];
  const root = document.getElementById('app-root');
  if (!post) { setPageMeta('Guide Not Found', null); renderCrumbs(null); root.innerHTML = `<div class="wrap" style="padding:80px 0"><p>Guide not found. <a href="/blog" data-link>Back to the blog</a></p></div>`; return; }
  setPageMeta(post.title, post.excerpt);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: post.title, url: `/blog/${post.slug}` }]);
  const related = (post.related || []).map(s => BLOG_BY_SLUG[s]).filter(Boolean);
  root.innerHTML = `
    <div class="blog-post-page">
      <div class="wrap blog-post-wrap">
        <a class="mx-back" href="/blog" data-link>← All guides</a>
        <div class="blog-post-meta">${post.tags.join(' · ')} · ${formatBlogDate(post.date)}</div>
        <h1>${post.title}</h1>
        ${post.noDek ? '' : `<p class="blog-post-dek">${post.excerpt}</p>`}
        ${BLOG_PHOTO[post.slug] ? `<figure class="post-photo">${photoImg(BLOG_PHOTO[post.slug], { eager: true })}</figure>` : ''}
        <div class="blog-body">${post.body}</div>
        ${hubLinksHtml(HUBS.filter(h => h.blogs.includes(post.slug)), 'Shop the ranked lists')}
        ${related.length ? `
        <div class="blog-post-related">
          <h5>Related reading</h5>
          <div class="blog-related-grid">
            ${related.map(r => `
              <a class="nearby-row" href="/blog/${r.slug}" data-link>
                <div class="dir-row-name" style="font-size:1rem;">${r.title}</div>
                <div class="dir-row-meta">${r.tags.join(' · ')}</div>
              </a>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </div>`;
};

/* ================= MAP PAGE ================= */
Pages.map = function (query) {
  setPageMeta(`Mumbai Wedding Shopping Map — ${STORES.length} Stores`, `Interactive map of ${STORES.length} real Mumbai wedding-shopping stores. Pan the city, filter by category, and get directions.`);
  renderCrumbs([{ name: 'Home', url: '/' }, { name: 'Map', url: '/map' }]);
  const root = document.getElementById('app-root');
  root.innerHTML = `
    <div class="map-page-root" id="map-page-root">
      <div class="mx-loading" id="mx-loading">
        <div class="mx-word">${wordmarkHtml()}</div>
        <div class="mx-bars" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<span style="animation-delay:${i * 0.08}s"></span>`).join('')}</div>
        <div class="mx-coords">18.9508° N — 72.8317° E · MUMBAI</div>
      </div>

      <div id="map-canvas-full"></div>

      <div class="mp-topleft">
        <div class="mp-brand">${wordmarkHtml()}</div>
        <div class="mx-search compact"><span aria-hidden="true">⌕</span><label for="map-search-input" class="sr-only">Search stores, brands, areas</label><input id="map-search-input" type="text" placeholder="Search stores, brands, areas…"></div>
      </div>

      <div class="mp-topright">
        <button class="mx-iconbtn glass" id="mp-categories-btn" type="button">Categories</button>
        <button class="mx-iconbtn glass" id="mp-filters-btn" type="button">Filters</button>
        <button class="mx-iconbtn glass" id="mp-nearme-btn" type="button">Near me</button>
        <a class="mx-iconbtn glass mp-exit" href="/" data-link>Exit map ✕</a>
      </div>

      <div class="mp-popover" id="mp-categories-pop">${chipsHtml('mp')}</div>
      <div class="mp-popover" id="mp-filters-pop">
        <div><h5>Region</h5><div class="mx-chip-row" id="mp-f-region"></div></div>
        <div><h5>Product</h5><div class="mx-chip-row" id="mp-f-product"></div></div>
      </div>

      <div class="mp-bottomcenter" id="mp-bottomcenter">
        <span class="mx-count" id="mp-count">— stores</span>
        <button class="mx-iconbtn" id="mp-reset-btn" type="button">Reset view</button>
      </div>

      <div class="mp-legend" aria-hidden="true">
        <span><i class="lg-pin"></i>One store</span>
        <span><i class="lg-cluster">9</i>Group of stores, tap to zoom in</span>
        <span class="lg-note">Pins are approximate. Check the address before you go.</span>
      </div>

      <div class="mp-arealist" id="mp-arealist">
        <div class="mp-arealist-head">
          <button class="mp-arealist-close" id="mp-arealist-close" aria-label="Close">✕</button>
          <span class="mx-eyebrow-light" id="mp-arealist-eyebrow">Shopping area</span>
          <h4 id="mp-arealist-title">— stores</h4>
        </div>
        <div class="mp-arealist-scroll" id="mp-arealist-scroll"></div>
      </div>

    </div>`;

  wireChips('mp', () => { refreshMap(); closePopovers(); });
  renderFilterChips();

  document.getElementById('mp-categories-btn').onclick = () => togglePopover('mp-categories-pop');
  document.getElementById('mp-filters-btn').onclick = () => togglePopover('mp-filters-pop');
  document.addEventListener('click', outsidePopoverClick);

  let debounce;
  document.getElementById('map-search-input').addEventListener('input', e => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { mapState.query = e.target.value.trim(); refreshMap(); }, 180);
  });

  document.getElementById('mp-nearme-btn').onclick = (e) => nearMe(e.target);
  document.getElementById('mp-arealist-close').onclick = () => { document.getElementById('mp-arealist').classList.remove('open'); mapState.area = null; refreshMap(); };
  document.getElementById('mp-reset-btn').onclick = () => {
    mapState.primary = 'all'; mapState.secondary = null; mapState.area = null; mapState.region = null; mapState.query = '';
    mapState.filters = { region: [], product: [] }; mapState.selectedId = null;
    document.getElementById('map-search-input').value = '';
    document.getElementById('mp-arealist').classList.remove('open');
    closePopovers();
    clearSelection();
    wireChips('mp', () => { refreshMap(); closePopovers(); });
    renderFilterChips();
    refreshMap();
    if (mapReady) fitAllStores(900);
  };

  window.__mxLoadStart = performance.now();

  const areaParam = query.get('area');
  const storeParam = query.get('store');
  const catParam = query.get('category');
  if (catParam) mapState.primary = catParam;
  if (areaParam) {
    const found = Object.keys(AREA_BY_KEY).find(a => a.toLowerCase().replace(/[^a-z]/g, '').includes(areaParam.toLowerCase().replace(/[^a-z]/g, '')));
    if (found) mapState.area = found;
  }
  if (query.get('nearme')) setTimeout(() => nearMe(null), 400);

  initMap(() => {
    if (areaParam && mapState.area && !storeParam) { openAreaList(mapState.area, null); map.flyTo({ center: AREA_BY_KEY[mapState.area].center, zoom: 14.2, duration: 900 }); }
    if (storeParam) { const s = STORES.find(x => x.id === storeParam); if (s) setTimeout(() => selectStore(s.id), 500); }
  });
};

function togglePopover(id) {
  ['mp-categories-pop', 'mp-filters-pop'].forEach(pid => {
    document.getElementById(pid).classList.toggle('open', pid === id && !document.getElementById(id).classList.contains('open'));
  });
}
function closePopovers() { ['mp-categories-pop', 'mp-filters-pop'].forEach(id => document.getElementById(id) && document.getElementById(id).classList.remove('open')); }
function outsidePopoverClick(e) {
  if (!document.getElementById('map-page-root')) { document.removeEventListener('click', outsidePopoverClick); return; }
  if (e.target.closest('.mp-popover') || e.target.closest('#mp-categories-btn') || e.target.closest('#mp-filters-btn')) return;
  closePopovers();
}
function renderFilterChips() {
  const r = document.getElementById('mp-f-region');
  r.innerHTML = FILTER_DRAWER.region.map(([k, l]) => `<button class="mx-chip ${mapState.filters.region.includes(k) ? 'active' : ''}" data-v="${k}">${l}</button>`).join('');
  r.querySelectorAll('button').forEach(b => b.onclick = () => { toggleArr(mapState.filters.region, b.dataset.v); renderFilterChips(); refreshMap(); });
  const p = document.getElementById('mp-f-product');
  p.innerHTML = FILTER_DRAWER.product.map(([k, l]) => `<button class="mx-chip ${mapState.filters.product.includes(k) ? 'active' : ''}" data-v="${k}">${l}</button>`).join('');
  p.querySelectorAll('button').forEach(b => b.onclick = () => { toggleArr(mapState.filters.product, b.dataset.v); renderFilterChips(); refreshMap(); });
}
function toggleArr(arr, v) { const i = arr.indexOf(v); if (i === -1) arr.push(v); else arr.splice(i, 1); }

function toGeoJSON(list) {
  return { type: 'FeatureCollection', features: list.map(s => ({ type: 'Feature', properties: { id: s.id, name: s.name }, geometry: { type: 'Point', coordinates: [s.lng, s.lat] } })) };
}
function areaGeoJSON() {
  const counts = {}; STORES.forEach(s => { counts[s.area] = (counts[s.area] || 0) + 1; });
  return { type: 'FeatureCollection', features: AREAS.map(a => ({ type: 'Feature', properties: { name: a.key, count: counts[a.key] || 0 }, geometry: { type: 'Point', coordinates: a.center } })) };
}

function refreshMap() {
  const list = filteredStores();
  const countEl = document.getElementById('mp-count');
  if (countEl) countEl.textContent = `${list.length} store${list.length === 1 ? '' : 's'}${mapState.area ? ' in ' + mapState.area : ''}`;
  if (mapReady) map.getSource('stores').setData(toGeoJSON(list));
  updateLeftPanel(list);
}

function setHover(id, on) { if (mapReady) map.setFeatureState({ source: 'stores', id }, { hover: on }); }
function clearSelection() { if (mapReady) STORES.forEach(s => map.setFeatureState({ source: 'stores', id: s.id }, { selected: false })); }

/* Left-side popup: opens for ANY active filter -- an area click, a category chip,
   a filter-drawer pick, or a search query -- not just area clicks. Without this,
   narrowing the map to "1 store" left you with nothing but a single tiny marker
   to hunt for. */
function updateLeftPanel(list) {
  const panel = document.getElementById('mp-arealist');
  if (!panel) return;
  list = list || filteredStores();
  const active = !!(mapState.query || mapState.primary !== 'all' || mapState.secondary || mapState.area
    || mapState.filters.region.length || mapState.filters.product.length || mapState.selectedId);
  if (!active) { panel.classList.remove('open'); return; }

  let eyebrow, title;
  if (mapState.query) { eyebrow = 'Search results'; title = `${list.length} result${list.length === 1 ? '' : 's'} for "${mapState.query}"`; }
  else if (mapState.area) { eyebrow = 'Shopping area'; title = `${list.length} store${list.length === 1 ? '' : 's'} in ${mapState.area}`; }
  else { eyebrow = 'Filtered'; title = `${list.length} store${list.length === 1 ? '' : 's'}`; }

  document.getElementById('mp-arealist-eyebrow').textContent = eyebrow;
  document.getElementById('mp-arealist-title').textContent = title;
  document.getElementById('mp-arealist-scroll').innerHTML = list.map(s => `
    <button class="mp-row ${s.id === mapState.selectedId ? 'active' : ''}" data-id="${s.id}">
      <div class="mp-row-name">${s.name}</div>
      <div class="mp-row-meta">${s.sourceCategory} · ${s.area}</div>
      <div class="mp-row-rate">${starRow(s)}</div>
    </button>`).join('') || `<div class="mx-empty">Nothing matches yet -- this batch of real listings is skewed toward fashion/bridal boutiques. Try clearing a filter.</div>`;
  panel.querySelectorAll('.mp-row').forEach(b => b.onclick = () => selectStore(b.dataset.id, { keepFilter: true }));
  panel.classList.add('open');
}

function selectStore(id, opts = {}) {
  const s = STORES.find(x => x.id === id);
  if (!s) return;
  mapState.selectedId = id;
  if (!opts.keepFilter && !mapState.query) mapState.area = s.area;
  clearSelection();
  if (mapReady) { map.setFeatureState({ source: 'stores', id }, { selected: true }); map.flyTo({ center: [s.lng, s.lat], zoom: 15.5, duration: 800, essential: true }); }
  showStoreDetailInPanel(s);
}

/* Full store info swapped into the SAME left panel (not a separate card off to the
   side) -- so clicking a marker or a list row always lands you on real information,
   with one click back to whatever list you came from. */
function showStoreDetailInPanel(s) {
  const panel = document.getElementById('mp-arealist');
  if (!panel) return;
  panel.classList.add('open');
  document.getElementById('mp-arealist-eyebrow').innerHTML = `<button class="mp-back-link" id="mp-back-to-list">← Back to list</button>`;
  document.getElementById('mp-arealist-title').textContent = s.name;
  document.getElementById('mp-arealist-scroll').innerHTML = `
    <div class="mp-detail-pad">
      <div class="mx-eyebrow-light">${s.sourceCategory}</div>
      <div class="mp-detail-area">${s.area} · ${(REGIONS.find(r => r.key === s.region) || {}).label || s.region}</div>
      <div class="mp-detail-rate">${starRow(s)}</div>
      <p class="mp-detail-address">${s.address}</p>
      <div class="mx-meta-grid-light mp-detail-meta">
        <div><div class="mx-mk">Phone</div>${s.phone ? `<a href="tel:${s.phone.replace(/\s+/g, '')}">${s.phone}</a>` : 'Not listed'}</div>
        <div><div class="mx-mk">Hours (as listed)</div>${s.openingHoursNote || 'Not listed'}</div>
      </div>
      ${s.reviewQuote ? `<p class="mp-detail-quote">"${s.reviewQuote}"</p>` : ''}
      <div class="mx-links mp-detail-links">
        <a href="${s.googleMapsUrl}" target="_blank" rel="noopener">Directions</a>
        <a href="/stores/${s.slug}" data-link>Full store page →</a>
      </div>
      <div class="mx-note">Approximate pin -- see the full store page for sourcing notes.</div>
    </div>`;
  document.getElementById('mp-back-to-list').onclick = () => { mapState.selectedId = null; clearSelection(); updateLeftPanel(); };
}

function openAreaList(area) {
  mapState.area = area;
  refreshMap();
}

let __maplibreLoading = null;
function loadMaplibre() {
  if (window.maplibregl) return Promise.resolve();
  if (__maplibreLoading) return __maplibreLoading;
  __maplibreLoading = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css';
    document.head.appendChild(css);
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return __maplibreLoading;
}

function initMap(onLoad) {
  loadMaplibre().then(() => buildMap(onLoad));
}

function wordmarkHtml() {
  const wm = document.querySelector('header .wordmark');
  return wm ? wm.outerHTML : '<a class="wordmark" href="/" data-link>Bombay <em>Bride</em></a>';
}

// Frame every store; padding leaves room for the floating controls.
function fitAllStores(duration) {
  const b = new maplibregl.LngLatBounds();
  STORES.forEach(s => b.extend([s.lng, s.lat]));
  const narrow = window.innerWidth < 760;
  map.fitBounds(b, { padding: narrow ? { top: 130, bottom: 120, left: 90, right: 16 } : { top: 90, bottom: 80, left: 80, right: 80 }, duration: duration || 0, maxZoom: 13 });
}

// Noir palette over OpenFreeMap positron: white land, pale grey sea, hairline roads, black type.
const NOIR_PAINT = {
  background: { 'background-color': '#FFFFFF' },
  water: { 'fill-color': '#E6E6E6' },
  waterway: { 'line-color': '#E6E6E6' },
  park: { 'fill-color': '#F4F4F4' },
  landcover_wood: { 'fill-color': '#F4F4F4' },
  landuse_residential: { 'fill-color': '#FBFBFB' },
  building: { 'fill-color': '#F2F2F2', 'fill-outline-color': '#E4E4E4' },
  road_area_pier: { 'fill-color': '#FFFFFF' },
  road_pier: { 'line-color': '#FFFFFF' },
  water_name_point_label: { 'text-color': '#8A8A8A' },
  water_name_line_label: { 'text-color': '#8A8A8A' },
};

function buildMap(onLoad) {
  map = new maplibregl.Map({
    container: 'map-canvas-full', style: 'https://tiles.openfreemap.org/styles/positron',
    center: [72.8479, 19.0870], zoom: 10.6, attributionControl: { compact: true },
    dragRotate: false, pitchWithRotate: false,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
  map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true }), 'bottom-right');

  map.on('load', () => {
    map.getStyle().layers.forEach(l => {
      if (/shield/.test(l.id)) map.setLayoutProperty(l.id, 'visibility', 'none');
      Object.entries(NOIR_PAINT[l.id] || {}).forEach(([k, v]) => map.setPaintProperty(l.id, k, v));
    });
    fitAllStores();

    map.addSource('stores', { type: 'geojson', data: toGeoJSON(filteredStores()), cluster: true, clusterRadius: 40, clusterMaxZoom: 14, promoteId: 'id' });
    map.addSource('areas', { type: 'geojson', data: areaGeoJSON() });

    const sel = ['boolean', ['feature-state', 'selected'], false];
    const hov = ['boolean', ['feature-state', 'hover'], false];
    const clusterR = ['step', ['get', 'point_count'], 13, 10, 17, 25, 21];

    // A hairline ring a few px outside each cluster: the editorial "target" look.
    map.addLayer({ id: 'cluster-ring', type: 'circle', source: 'stores', filter: ['has', 'point_count'], paint: {
      'circle-radius': ['+', clusterR, 5], 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-width': 1, 'circle-stroke-color': '#000000',
    } });
    map.addLayer({ id: 'clusters', type: 'circle', source: 'stores', filter: ['has', 'point_count'], paint: {
      'circle-color': '#000000', 'circle-stroke-width': 2, 'circle-stroke-color': '#FFFFFF', 'circle-radius': clusterR,
    } });
    map.addLayer({ id: 'cluster-count', type: 'symbol', source: 'stores', filter: ['has', 'point_count'], layout: {
      'text-field': '{point_count}', 'text-size': 12, 'text-font': ['Noto Sans Bold'], 'text-allow-overlap': true,
    }, paint: { 'text-color': '#FFFFFF' } });

    map.addLayer({ id: 'selected-ring', type: 'circle', source: 'stores', filter: ['!', ['has', 'point_count']], paint: {
      'circle-radius': 17, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-width': 1, 'circle-stroke-color': '#000000',
      'circle-stroke-opacity': ['case', sel, 1, 0],
    } });
    map.addLayer({ id: 'unclustered', type: 'circle', source: 'stores', filter: ['!', ['has', 'point_count']], paint: {
      'circle-color': ['case', sel, '#FFFFFF', '#000000'],
      'circle-radius': ['case', sel, 9, hov, 8, 6],
      'circle-stroke-width': ['case', sel, 3, 2],
      'circle-stroke-color': ['case', sel, '#000000', '#FFFFFF'],
    } });
    // Store names once the street grid is readable.
    map.addLayer({ id: 'store-names', type: 'symbol', source: 'stores', minzoom: 14, filter: ['!', ['has', 'point_count']], layout: {
      'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 11, 'text-transform': 'uppercase',
      'text-letter-spacing': 0.08, 'text-anchor': 'left', 'text-offset': [1.1, 0], 'text-max-width': 12, 'text-optional': true,
    }, paint: { 'text-color': '#000000', 'text-halo-color': '#FFFFFF', 'text-halo-width': 2 } }, 'cluster-ring'); // under the pins, so a label never hides a selected pin

    // Area names sit west of each area, over the sea, clear of the clusters (they used to be drawn under them).
    map.addLayer({ id: 'area-labels', type: 'symbol', source: 'areas', maxzoom: 13, filter: ['>', ['get', 'count'], 0], layout: {
      'text-field': ['upcase', ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': 10.5, 'text-letter-spacing': 0.14,
      'text-anchor': 'right', 'text-justify': 'right', 'text-offset': [-2.8, 0],
    }, paint: { 'text-color': '#000000', 'text-halo-color': '#FFFFFF', 'text-halo-width': 2 } });

    mapReady = true;
    hideLoading();
    refreshMap();
    map.on('click', 'clusters', e => {
      const f = map.queryRenderedFeatures(e.point, { layers: ['clusters'] })[0];
      map.getSource('stores').getClusterExpansionZoom(f.properties.cluster_id, (err, zoom) => { if (!err) map.easeTo({ center: f.geometry.coordinates, zoom }); });
    });
    map.on('click', 'unclustered', e => selectStore(e.features[0].properties.id));
    map.on('click', 'area-labels', e => { openAreaList(e.features[0].properties.name, null); map.flyTo({ center: e.features[0].geometry.coordinates, zoom: 14.2, duration: 900 }); });
    ['clusters', 'unclustered', 'area-labels', 'store-names'].forEach(l => {
      map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer');
      map.on('mouseleave', l, () => map.getCanvas().style.cursor = '');
    });
    map.on('click', 'store-names', e => selectStore(e.features[0].properties.id));
    map.on('mousemove', 'unclustered', e => setHover(e.features[0].properties.id, true));
    map.on('mouseleave', 'unclustered', () => STORES.forEach(s => setHover(s.id, false)));
    if (onLoad) onLoad();
  });
}

function hideLoading() {
  const el = document.getElementById('mx-loading');
  if (!el) return;
  const elapsed = performance.now() - window.__mxLoadStart;
  setTimeout(() => el.classList.add('hide'), Math.max(0, 750 - elapsed));
}

let userMarker = null;
function mxToast(msg, ms = 5000) {
  let el = document.getElementById('mx-toast');
  if (!el) { el = document.createElement('div'); el.id = 'mx-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); if (ms) el._t = setTimeout(() => el.classList.remove('show'), ms);
}
// Run fn once the map exists and has loaded (the map page builds it a moment after the route renders).
function whenMapReady(fn, tries = 0) {
  if (map && mapReady) return fn();
  if (tries > 60) return;
  setTimeout(() => whenMapReady(fn, tries + 1), 200);
}
function nearMe(btn) {
  if (!navigator.geolocation) { mxToast("This browser can't share a location."); return; }
  mxToast('Finding your location…', 0);
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    const km = haversine({ lat: latitude, lng: longitude }, { lat: 19.0, lng: 72.84 });
    if (km > 80) { mxToast(`You are about ${Math.round(km)} km from Mumbai, so the map stays on the city.`); return; }
    if (btn) btn.classList.add('active');
    loadMaplibre().then(() => whenMapReady(() => {
      if (userMarker) userMarker.remove();
      const dot = document.createElement('div'); dot.className = 'mx-me'; dot.title = 'You are here';
      userMarker = new maplibregl.Marker({ element: dot }).setLngLat([longitude, latitude]).addTo(map);
      map.flyTo({ center: [longitude, latitude], zoom: 14, duration: 900 });
      mxToast('Showing stores near you.', 3000);
    }));
  }, err => {
    mxToast(err && err.code === 1
      ? 'Location is blocked for this site. Allow it in your browser settings, then tap Near me again.'
      : "Couldn't get your location. Check that location is on, then try again.");
  }, { timeout: 10000, maximumAge: 60000 });
}

Pages.notFound = function () {
  setPageMeta('Page Not Found', null);
  renderCrumbs(null);
  document.getElementById('app-root').innerHTML = `<div class="wrap" style="padding:100px 0;"><h1>Page not found</h1><p><a href="/" data-link>Back home</a></p></div>`;
};

/* Wire the six static quarter cards on the homepage to the real /map route (once, not per-render). */
document.addEventListener('DOMContentLoaded', () => {
  const MATCH = { 'Zaveri': 'Zaveri Bazaar', 'Mulji Jetha': 'Kalbadevi', 'Kalbadevi': 'Kalbadevi', 'Dadar': 'Dadar-Matunga', 'Crawford': 'Crawford Market', 'Bandra': 'Bandra', 'Colaba': 'Colaba' };
  document.querySelectorAll('.area-card').forEach(card => {
    const h3 = card.querySelector('h3'); if (!h3) return;
    const key = Object.keys(MATCH).find(k => h3.textContent.includes(k));
    if (!key) return;
    const a = document.createElement('a');
    a.className = 'icon-btn'; a.style.alignSelf = 'flex-start';
    a.href = `/map?area=${encodeURIComponent(MATCH[key])}`; a.setAttribute('data-link', '');
    a.textContent = 'View shops on map →';
    card.appendChild(a);
  });
});
