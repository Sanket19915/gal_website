import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, resolve, sep } from 'node:path';

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

export function createStaticServer({ directory, base = '/' }) {
  const root = resolve(directory);

  return createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }

    const sendFile = async (file, status = 200) => {
      const fileStat = await stat(file);
      const extension = extname(file);
      let representation = file;
      let encoding = '';
      const accepted = new Map((request.headers['accept-encoding'] || '').split(',').map((item) => {
        const [name, quality] = item.trim().split(';q=');
        return [name, quality === undefined ? 1 : Number(quality)];
      }));
      for (const option of ['br', 'gzip'].sort((a, b) => (accepted.get(b) || 0) - (accepted.get(a) || 0))) {
        if (!(accepted.get(option) > 0)) continue;
        const candidate = `${file}.${option === 'br' ? 'br' : 'gz'}`;
        try { await stat(candidate); representation = candidate; encoding = option; break; } catch { /* Try the next representation. */ }
      }

      const fingerprinted = /[/\\]assets[/\\].+-[\w-]{8,}\.(?:js|css)$/.test(file);
      const cache = status !== 200 || extension === '.html' ? 'no-cache'
        : fingerprinted ? 'public, max-age=31536000, immutable' : 'public, max-age=86400';
      const etag = `W/"${fileStat.size}-${Math.trunc(fileStat.mtimeMs)}-${encoding || 'identity'}"`;
      const headers = {
        'Content-Type': mime[extension] || 'application/octet-stream',
        'Cache-Control': cache, ETag: etag, Vary: 'Accept-Encoding',
        'X-Content-Type-Options': 'nosniff',
        ...(encoding ? { 'Content-Encoding': encoding } : {}),
        ...(status === 404 ? { 'X-Robots-Tag': 'noindex' } : {}),
      };
      if (status === 200 && request.headers['if-none-match'] === etag) {
        response.writeHead(304, headers);
        response.end();
        return;
      }
      response.writeHead(status, headers);
      if (request.method === 'HEAD') response.end();
      else createReadStream(representation).on('error', () => response.destroy()).pipe(response);
    };

    const notFound = () => sendFile(resolve(root, '404.html'), 404);

    try {
      const url = new URL(request.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      if (base !== '/' && pathname === base.slice(0, -1)) {
        response.writeHead(301, { Location: `${base}${url.search}` }); response.end(); return;
      }
      if (!pathname.startsWith(base) || pathname.includes('\0') || /(?:^|\/)\./.test(pathname) || /\.(?:br|gz)$/.test(pathname)) {
        await notFound(); return;
      }
      const relative = pathname.slice(base.length);
      const file = resolve(root, relative || '.');
      if (file !== root && !file.startsWith(`${root}${sep}`)) { await notFound(); return; }
      if (pathname.endsWith('/index.html')) {
        response.writeHead(301, { Location: `${pathname.slice(0, -10)}${url.search}` }); response.end(); return;
      }
      let fileStat;
      try { fileStat = await stat(file); } catch { await notFound(); return; }
      if (fileStat.isDirectory()) {
        try { await stat(resolve(file, 'index.html')); } catch { await notFound(); return; }
        if (!pathname.endsWith('/')) {
          response.writeHead(301, { Location: `${pathname}/${url.search}` }); response.end(); return;
        }
        await sendFile(resolve(file, 'index.html'));
      } else await sendFile(file, relative === '404.html' ? 404 : 200);
    } catch (error) {
      if (response.headersSent) response.destroy();
      else {
        response.writeHead(error instanceof URIError ? 400 : 500, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end(error instanceof URIError ? 'Invalid URL' : 'Unable to serve this page. Build the site first.');
      }
    }
  });
}

export async function builtBase(directory) {
  const html = await readFile(resolve(directory, 'index.html'), 'utf8');
  return html.match(/data-base="([^"]+)"/)?.[1] || '/';
}
