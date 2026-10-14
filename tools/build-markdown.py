#!/usr/bin/env python3
"""Generate a Markdown twin of every static HTML page into /md/, for Accept: text/markdown
content negotiation (served by /middleware.js). Run after tools/build-static.js:
    python3 tools/build-markdown.py
Output: md/index.md for the homepage, md/<route>.md for every other route. The pages are
converted from their own pre-rendered HTML, so the Markdown never says anything the HTML
doesn't."""
import os, re, shutil, sys
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'md')
BASE = 'https://bombay-bride.com'
SKIP_DIRS = {'.git', '.vercel', '.seo', 'node_modules', 'md', 'tools', 'bombay-bride.com-audit', 'css', 'js', 'data', 'img'}
DROP = {'script', 'style', 'svg', 'noscript', 'button', 'form', 'input', 'select', 'iframe', 'template', 'nav', 'header', 'footer'}

def abs_url(h):
    if h.startswith('/'):
        return BASE + h
    return h

def inline(node):
    out = []
    for c in node.children:
        if isinstance(c, NavigableString):
            if type(c).__name__ in ('Comment', 'Doctype'):
                continue
            out.append(re.sub(r'\s+', ' ', str(c)))
        elif isinstance(c, Tag):
            if c.name in DROP or c.has_attr('hidden') or c.get('aria-hidden') == 'true':
                continue
            if c.name == 'br':
                out.append(' ')
            elif c.name == 'a' and c.get('href') and not c['href'].startswith(('#', 'javascript:')):
                t = inline(c).strip()
                out.append('[%s](%s)' % (t, abs_url(c['href'])) if t else '')
            elif c.name in ('strong', 'b'):
                t = inline(c).strip(); out.append('**%s**' % t if t else '')
            elif c.name in ('em', 'i'):
                t = inline(c).strip(); out.append('*%s*' % t if t else '')
            else:
                out.append(inline(c))
    return re.sub(r'[ \t]+', ' ', ''.join(out))

BLOCK = {'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'table', 'dl', 'details', 'section', 'div', 'article', 'main', 'aside', 'figure', 'blockquote', 'summary', 'tr', 'a', 'span'}

def has_block_child(n):
    return any(isinstance(c, Tag) and c.name in ('h1','h2','h3','h4','h5','h6','p','ul','ol','table','dl','details','section','div','article','blockquote','figure') for c in n.children)

def blocks(node, lines, depth=0):
    for c in node.children:
        if not isinstance(c, Tag):
            if type(c).__name__ not in ('Comment', 'Doctype') and str(c).strip():
                lines.append('\n%s\n' % re.sub(r'\s+', ' ', str(c)).strip())
            continue
        n = c.name
        if n in DROP or c.has_attr('hidden') or c.get('aria-hidden') == 'true':
            continue
        if re.fullmatch(r'h[1-6]', n):
            t = inline(c).strip()
            if t:
                lines.append('\n%s %s\n' % ('#' * int(n[1]), t))
        elif n == 'p':
            t = inline(c).strip()
            if t:
                lines.append('\n%s\n' % t)
        elif n in ('ul', 'ol'):
            lines.append('')
            for i, li in enumerate(c.find_all('li', recursive=False), 1):
                t = inline(li).strip()
                if t:
                    lines.append(('%d. ' % i if n == 'ol' else '- ') + t)
            lines.append('')
        elif n == 'table':
            rows = [[inline(x).strip().replace('|', '/') for x in tr.find_all(['th', 'td'])] for tr in c.find_all('tr')]
            rows = [r for r in rows if r]
            if rows:
                w = max(len(r) for r in rows)
                rows = [r + [''] * (w - len(r)) for r in rows]
                lines.append('')
                lines.append('| ' + ' | '.join(rows[0]) + ' |')
                lines.append('|' + '---|' * w)
                for r in rows[1:]:
                    lines.append('| ' + ' | '.join(r) + ' |')
                lines.append('')
        elif n == 'details':
            s = c.find('summary')
            if s:
                lines.append('\n### %s\n' % inline(s).strip())
            blocks(c, lines, depth + 1)
        elif n == 'blockquote':
            t = inline(c).strip()
            if t:
                lines.append('\n> %s\n' % t)
        elif n in ('div', 'section', 'article', 'main', 'aside', 'figure', 'li', 'a', 'span', 'dl', 'dt', 'dd', 'tr') and has_block_child(c):
            blocks(c, lines, depth + 1)
        else:
            t = inline(c).strip()
            if t:
                lines.append('\n%s\n' % t)

def convert(path, route):
    soup = BeautifulSoup(open(path, encoding='utf-8').read(), 'html.parser')
    title = (soup.title.string or '').strip() if soup.title else route
    d = soup.find('meta', attrs={'name': 'description'})
    desc = d['content'].strip() if d and d.get('content') else ''
    root = soup.find('main') or soup.body
    app = root.find(id='app-root')
    if app is not None and not app.get_text(strip=True):
        app.decompose()
    lines = []
    blocks(root, lines)
    body = re.sub(r'\n{3,}', '\n\n', '\n'.join(lines)).strip()
    url = BASE + ('/' if route == '' else '/' + route)
    head = '---\ntitle: "%s"\nurl: %s\n---\n\n' % (title.replace('"', "'"), url)
    if desc:
        head += '> %s\n\n' % desc
    foot = ('\n\n---\nSite index for agents: %s/llms.txt | Sitemap: %s/sitemap.xml\n' % (BASE, BASE))
    return head + body + foot

def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    n = 0
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if not (dp == ROOT and d in SKIP_DIRS)]
        if 'index.html' in fn:
            rel = os.path.relpath(dp, ROOT)
            route = '' if rel == '.' else rel.replace(os.sep, '/')
            dest = os.path.join(OUT, (route or 'index') + '.md')
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            open(dest, 'w', encoding='utf-8').write(convert(os.path.join(dp, 'index.html'), route))
            n += 1
    print('wrote %d markdown pages to md/' % n)

if __name__ == '__main__':
    sys.exit(main())
