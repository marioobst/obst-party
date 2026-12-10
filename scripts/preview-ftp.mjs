// Deliberately ordinary static hosting: no Workers, rewrites or clean-URL fallback.
import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root = path.resolve(fileURLToPath(new URL('../FTP-Export/website/', import.meta.url)));
const nested = '/test/unterordner/spielhalle/';
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8'};
const server = createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {res.writeHead(405, {Allow: 'GET, HEAD'}); res.end(); return;}
  try {
    const url = new URL(req.url, 'http://127.0.0.1:8788');
    const pathname = url.pathname.startsWith(nested) ? url.pathname.slice(nested.length) : url.pathname.slice(1);
    let file = path.resolve(root, '.' + path.sep + decodeURIComponent(pathname));
    if (file !== root && !file.startsWith(root + path.sep)) throw new Error('Invalid path');
    const info = await stat(file);
    if (info.isDirectory()) {
      if (!url.pathname.endsWith('/')) {res.writeHead(301, {Location: url.pathname + '/' + url.search}); res.end(); return;}
      file = path.join(file, 'index.html');
    }
    const body = await readFile(file);
    res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(req.method === 'HEAD' ? undefined : await readFile(path.join(root, '404.html')));
  }
});
server.listen(8788, '127.0.0.1', () => console.log(`FTP-Vorschau:\nhttp://127.0.0.1:8788/\nhttp://127.0.0.1:8788${nested}`));
