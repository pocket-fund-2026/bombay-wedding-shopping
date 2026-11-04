/* Minimal pushState router. Real navigation (not CSS show/hide): each route calls a distinct
   render function that owns the #app-root/#top swap, so back/forward and direct loads all work.
   Direct loads of e.g. /map need the static server to fall back to index.html for unknown paths
   with no file extension -- see tools/serve.py. */

const ROUTES = [
  { name: 'home', re: /^\/$/ },
  { name: 'map', re: /^\/map\/?$/ },
  { name: 'stores', re: /^\/stores\/?$/ },
  { name: 'store', re: /^\/stores\/([a-z0-9-]+)\/?$/ },
  { name: 'category', re: /^\/categories\/([a-z0-9-]+)\/?$/ },
  { name: 'hub', re: /^\/guides\/([a-z0-9-]+)\/?$/ },
  { name: 'markets', re: /^\/markets\/?$/ },
  { name: 'market', re: /^\/markets\/([a-z0-9-]+)\/?$/ },
  { name: 'blog', re: /^\/blog\/?$/ },
  { name: 'blog-post', re: /^\/blog\/([a-z0-9-]+)\/?$/ },
];

function matchRoute(pathname) {
  for (const r of ROUTES) {
    const m = pathname.match(r.re);
    if (m) return { name: r.name, params: m.slice(1) };
  }
  return { name: 'notfound', params: [] };
}

// Maps a route to the header/footer nav link it should highlight (sub-routes highlight
// their parent section -- e.g. an individual store page highlights "Stores").
const NAV_HIGHLIGHT = { stores: '/stores', store: '/stores', category: '/stores', hub: '/stores', markets: '/markets', market: '/markets', blog: '/blog', 'blog-post': '/blog', map: '/map' };
function updateNavActive(routeName) {
  document.querySelectorAll('.links a[aria-current]').forEach(a => a.removeAttribute('aria-current'));
  const href = NAV_HIGHLIGHT[routeName];
  if (!href) return;
  document.querySelectorAll(`.links a[href="${href}"]`).forEach(a => a.setAttribute('aria-current', 'page'));
}

function render(pathname, search) {
  const { name, params } = matchRoute(pathname);
  const query = new URLSearchParams(search || '');
  document.body.className = document.body.className.replace(/\broute-\S+/g, '').trim();
  document.body.classList.add('route-' + name);
  updateNavActive(name);
  window.scrollTo(0, 0);
  switch (name) {
    case 'home': Pages.home(query); break;
    case 'map': Pages.map(query); break;
    case 'stores': Pages.stores(query); break;
    case 'store': Pages.storeDetail(params[0], query); break;
    case 'category': Pages.category(params[0], query); break;
    case 'hub': Pages.hub(params[0], query); break;
    case 'markets': Pages.marketHub(query); break;
    case 'market': Pages.marketDetail(params[0], query); break;
    case 'blog': Pages.blog(query); break;
    case 'blog-post': Pages.blogPost(params[0], query); break;
    default: Pages.notFound();
  }
}

function navigate(path, opts = {}) {
  const url = new URL(path, location.origin);
  if (opts.replace) history.replaceState({}, '', url);
  else history.pushState({}, '', url);
  render(url.pathname, url.search);
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link], a[data-nav]');
  if (!a) return;
  const navMobile = a.closest('.nav-mobile-panel')?.closest('.nav-mobile');
  if (navMobile) navMobile.open = false;
  const href = a.getAttribute('href');
  if (!href || href.startsWith('http') || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  navigate(href);
});

window.addEventListener('popstate', () => render(location.pathname, location.search));
document.addEventListener('DOMContentLoaded', () => render(location.pathname, location.search));
