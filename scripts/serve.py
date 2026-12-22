"""Local server for the Electronic Devices & Circuits I Lab.

Serves the immersive homepage at / and the existing React application with
SPA fallback for /experiments, /simulator, /components and /manuals.

    python scripts/serve.py [port]
"""
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
APP_ROUTES = ('/experiments', '/simulator', '/components', '/manuals', '/app.html')


class LabHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        '.js': 'text/javascript',
        '.mjs': 'text/javascript',
        '.webp': 'image/webp',
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        path = urlparse(self.path).path
        if path.startswith('/assets/'):
            self.send_header('Cache-Control', 'public, max-age=31536000, immutable')
        else:
            self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def do_GET(self):
        path = urlparse(self.path).path
        static = ROOT / path.lstrip('/')
        is_asset = path.startswith(('/assets/', '/home/', '/docs/'))
        if not is_asset and not static.is_file() and path.startswith(APP_ROUTES):
            self.path = '/404.html'
        super().do_GET()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
    server = ThreadingHTTPServer(('127.0.0.1', port), LabHandler)
    print(f'EDC I Lab -> http://127.0.0.1:{port}/')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
