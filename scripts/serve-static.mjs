import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';

// A local production-preview server with the compression used by static CDNs.
const root = path.resolve('out');
const port = Number(process.env.PORT || 3001);
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.txt':'text/plain; charset=utf-8', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.webp':'image/webp', '.png':'image/png', '.ico':'image/x-icon' };
const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url || '/', 'http://localhost');
    const requested = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    if (requested !== root && !requested.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
    let file = requested;
    const fileStat = await stat(file);
    if (fileStat.isDirectory()) file = path.join(file,'index.html');
    let body = await readFile(file);
    const contentType = mime[path.extname(file)] || 'application/octet-stream';
    const headers = { 'Content-Type':contentType, 'X-Content-Type-Options':'nosniff', 'Vary':'Accept-Encoding', 'Cache-Control': url.pathname.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache' };
    if (/text|javascript|json|svg/.test(contentType)) {
      const accept = request.headers['accept-encoding'] || '';
      if (accept.includes('br')) { body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }); headers['Content-Encoding'] = 'br'; }
      else if (accept.includes('gzip')) { body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; }
    }
    headers['Content-Length'] = body.length;
    response.writeHead(200,headers).end(request.method === 'HEAD' ? undefined : body);
  } catch { response.writeHead(404,{'Content-Type':'text/plain'}).end('Not found'); }
});
server.listen(port,'127.0.0.1',() => console.log(`Local: http://127.0.0.1:${port}`));
