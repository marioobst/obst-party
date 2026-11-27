"""Local Workers-style static preview: clean HTML URLs, security headers and 404."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
ROOT = Path(__file__).resolve().parent.parent / 'public'
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def translate_path(self, path):
        translated = super().translate_path(path)
        if not Path(urlsplit(path).path).suffix and Path(translated + '.html').is_file():
            return translated + '.html'
        return translated
    def end_headers(self):
        for line in (ROOT / '_headers').read_text().splitlines():
            if line.startswith('  ') and ':' in line:
                key, value = line.strip().split(':', 1)
                self.send_header(key, value.strip())
        super().end_headers()
    def send_error(self, code, message=None, explain=None):
        if code == 404:
            body=(ROOT/'404.html').read_bytes()
            self.send_response(404)
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code,message,explain)
if __name__ == '__main__':
    server=ThreadingHTTPServer(('127.0.0.1',8787),Handler)
    print('OBST.PARTY preview: http://127.0.0.1:8787',flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
