import assert from 'node:assert/strict';

const origin = new URL(process.argv[2] || 'https://galactictech.in/');
const get = (url, options) => fetch(url, { signal: AbortSignal.timeout(20000), ...options });
const homepage = await get(origin);
assert.equal(homepage.status, 200);
const html = await homepage.text();
const sitemap = await get(new URL('sitemap.xml', origin));
assert.equal(sitemap.status, 200);
const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
assert.equal(urls.length, 6);
for (const url of urls) assert.equal((await get(url)).status, 200, url);
const missing = await get(new URL('this-page-does-not-exist/', origin));
assert.equal(missing.status, 404, 'Unknown URLs must return HTTP 404.');
assert.match(await missing.text(), /A little off course/);
assert.match(homepage.headers.get('cache-control') || '', /no-cache|max-age=0/);
const script = html.match(/<script[^>]*src="([^"]+\.js)"/)?.[1];
assert.ok(script);
const asset = await get(new URL(script, origin), { headers: { 'Accept-Encoding': 'gzip' } });
assert.equal(asset.status, 200);
assert.match(asset.headers.get('cache-control') || '', /max-age=31536000/);
assert.equal(asset.headers.get('content-encoding'), 'gzip', 'Text assets should be compressed.');
for (const prefix of [`http://${origin.hostname}`, `https://www.${origin.hostname}`, `http://www.${origin.hostname}`]) {
  const response = await get(`${prefix}/?seo-check=1`, { redirect: 'manual' });
  assert.ok([301, 308].includes(response.status), `Expected a permanent redirect from ${prefix}.`);
  const target = new URL(response.headers.get('location'), prefix);
  assert.equal(target.protocol, 'https:');
  assert.equal(target.hostname, origin.hostname);
  assert.equal(target.search, '?seo-check=1');
}
console.log('Live deployment checks pass: pages, redirects, real 404, compression, and cache headers.');
