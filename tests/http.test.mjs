import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createStaticServer, builtBase } from '../scripts/static-server.mjs';

const directory = fileURLToPath(new URL('../dist/', import.meta.url));
let server, origin, base, paths;
before(async () => {
  base = await builtBase(directory);
  const sitemap = await readFile(resolve(directory, 'sitemap.xml'), 'utf8');
  paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  server = createStaticServer({ directory, base });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { if (server?.listening) { server.closeIdleConnections(); await new Promise((resolve) => server.close(resolve)); } });
const get = (path, options) => fetch(`${origin}${path}`, options);

test('all sitemap pages are served directly as HTML', async () => {
  for (const path of paths) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(response.headers.get('cache-control'), /no-cache/);
    assert.match(await response.text(), /<h1\b/);
  }
});

test('unknown URLs and missing assets return the real 404 page, not the homepage', async () => {
  for (const path of [`${base}does-not-exist/`, `${base}assets/missing.js`, `${base}404.html`]) {
    const response = await get(path);
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex');
    assert.match(await response.text(), /A little off course/);
  }
});

test('directory and index.html redirects preserve the query string', async () => {
  const service = paths[1];
  for (const path of [service.slice(0, -1), `${service}index.html`]) {
    const response = await get(`${path}?source=test`, { redirect: 'manual' });
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), `${service}?source=test`);
  }
});

test('gzip and Brotli representations are served with the right headers', async () => {
  for (const encoding of ['gzip', 'br']) {
    const response = await get(base, { headers: { 'Accept-Encoding': encoding } });
    assert.equal(response.headers.get('content-encoding'), encoding);
    assert.match(response.headers.get('vary'), /Accept-Encoding/);
    assert.match(await response.text(), /Galactic TechWorks/);
  }
  const response = await get(base, { headers: { 'Accept-Encoding': 'gzip;q=0, br;q=0' } });
  assert.equal(response.headers.get('content-encoding'), null);
});

test('hashed assets get long caching and conditional requests return 304', async () => {
  const html = await (await get(base)).text();
  const asset = html.match(/<script[^>]*src="([^"]+\.js)"/)?.[1];
  assert.ok(asset);
  const response = await get(asset, { headers: { 'Accept-Encoding': 'identity' } });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control'), /max-age=31536000, immutable/);
  await response.arrayBuffer();
  const conditional = await get(asset, { headers: { 'Accept-Encoding': 'identity', 'If-None-Match': response.headers.get('etag') } });
  assert.equal(conditional.status, 304);
});

test('robots, sitemap and local fonts have the correct content types', async () => {
  for (const [path, type] of [['robots.txt', /text\/plain/], ['sitemap.xml', /application\/xml/], ['fonts/dm-sans-latin-v17.woff2', /font\/woff2/]]) {
    const response = await get(`${base}${path}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), type);
    await response.arrayBuffer();
  }
});
