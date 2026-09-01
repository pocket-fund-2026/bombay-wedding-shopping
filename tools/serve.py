#!/usr/bin/env python3
"""Static file server with SPA fallback: any path with no matching file and no
file extension serves index.html, so the client router can render /map, /stores,
/stores/<slug>, /categories/<key> on a direct load or page refresh."""
import http.server
import os
import socketserver

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8000


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        query = ''
        path = self.path
        if '?' in path or '#' in path:
            path, _, rest = path.partition('?') if '?' in path else path.partition('#')
            query = self.path[len(path):]
        fs_path = os.path.join(ROOT, path.lstrip('/'))
        has_ext = '.' in os.path.basename(path)

        if os.path.isdir(fs_path) and os.path.exists(os.path.join(fs_path, 'index.html')):
            # serve directory/index.html directly for the exact requested path --
            # no 301 to a trailing slash, so canonical URLs stay stable (no redirect hop).
            self.path = path.rstrip('/') + '/index.html' + query
        elif path != '/' and not has_ext and not os.path.exists(fs_path):
            self.path = '/index.html' + query
        return super().do_GET()

    def end_headers(self):
        # Basic security headers even without HTTPS/a real domain yet -- HSTS is skipped
        # since it only means something over TLS. CSP allows 'unsafe-inline' for
        # script/style: the inline JSON-LD blocks and inline width:NN% bar styles are
        # static (not built from request/user input), so the real value kept is the
        # source allowlist -- no arbitrary third-party host can load a script here.
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        self.send_header('Content-Security-Policy', (
            "default-src 'self'; "
            "script-src 'self' 'unsafe-inline' https://unpkg.com; "
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com; "
            "font-src https://fonts.gstatic.com; "
            "img-src 'self' data:; "
            "connect-src 'self' https://tiles.openfreemap.org https://unpkg.com; "
            "worker-src blob:; "
            "base-uri 'self'; frame-ancestors 'self'"
        ))
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == '__main__':
    with Server(('0.0.0.0', PORT), Handler) as httpd:
        print(f'Serving {ROOT} on 0.0.0.0:{PORT} with SPA fallback')
        httpd.serve_forever()
