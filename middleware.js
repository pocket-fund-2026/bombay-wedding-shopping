// Vercel Routing Middleware: Markdown content negotiation for AI agents.
// A request with `Accept: text/markdown` gets the Markdown twin of the page (generated into /md/ by
// tools/build-markdown.py) with `Vary: Accept`; everything else falls through to the static HTML
// untouched. Unknown routes get a real HTTP 404 with a Markdown body linking to llms.txt and the sitemap.
export const config = {
  matcher: '/((?!md/|css/|js/|data/|img/|_vercel/).*)',
};

const BASE = 'https://bombay-bride.com';

function wantsMarkdown(accept) {
  if (!accept) return false;
  let md = -1, html = -1;
  for (const part of accept.split(',')) {
    const [type, ...params] = part.trim().toLowerCase().split(';');
    const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    const w = q ? parseFloat(q.slice(2)) : 1;
    if (type === 'text/markdown') md = w;
    else if (type === 'text/html' || type === 'application/xhtml+xml') html = Math.max(html, w);
  }
  return md > 0 && md >= html;
}

const MD_HEADERS = {
  'Content-Type': 'text/markdown; charset=utf-8',
  Vary: 'Accept',
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'X-Robots-Tag': 'noindex',
};

export default async function middleware(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  const url = new URL(request.url);
  if (!wantsMarkdown(request.headers.get('accept'))) return next();
  const path = url.pathname.replace(/\/+$/, '');
  // Static files (robots.txt, sitemap.xml, llms.txt, images...) are served as-is.
  if (/\.[a-z0-9]+$/i.test(path)) return next();

  const mdUrl = new URL(path === '' ? '/md/index.md' : `/md${path}.md`, url);
  const res = await fetch(mdUrl);
  if (res.ok) {
    return new Response(request.method === 'HEAD' ? null : await res.text(), { status: 200, headers: MD_HEADERS });
  }
  const body = `# 404 Not Found\n\nNo page exists at \`${url.pathname}\` on Bombay Bride (bombay-bride.com), the guide to Bombay (Mumbai) wedding shopping.\n\nTry one of these instead:\n\n- [Homepage](${BASE}/)\n- [All stores](${BASE}/stores)\n- [Shopping markets](${BASE}/markets)\n- [Blog](${BASE}/blog)\n- [llms.txt](${BASE}/llms.txt) (site summary and when-to-use guidance for agents)\n- [Sitemap](${BASE}/sitemap.xml)\n`;
  return new Response(request.method === 'HEAD' ? null : body, { status: 404, headers: MD_HEADERS });
}

function next() {
  return new Response(null, { headers: { 'x-middleware-next': '1' } });
}
