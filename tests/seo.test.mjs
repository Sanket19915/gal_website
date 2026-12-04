import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { gunzipSync, brotliDecompressSync } from 'node:zlib';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const homeHtml = await readFile(resolve(dist, 'index.html'), 'utf8');
const base = homeHtml.match(/data-base="([^"]+)"/)?.[1] || '/';
const siteRoot = new URL(base, 'https://galactictech.in/').href;
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const pages = await Promise.all(urls.map(async (url) => {
  const relative = new URL(url).pathname.slice(base.length);
  const file = resolve(dist, relative, 'index.html');
  return { url, file, html: await readFile(file, 'utf8') };
}));

function diskPath(pathname) {
  assert.ok(pathname.startsWith(base), `URL must use the configured base: ${pathname}`);
  const relative = pathname.slice(base.length);
  return resolve(dist, relative.endsWith('/') || !relative ? `${relative}index.html` : relative);
}

test('six pages have useful static content, unique metadata, and one visible main heading', () => {
  assert.equal(pages.length, 6);
  const titles = new Set();
  const descriptions = new Set();
  for (const page of pages) {
    const body = page.html.match(/<body>([\s\S]*?)<\/body>/)?.[1];
    assert.ok(body, page.url);
    assert.equal((body.match(/<h1\b/g) || []).length, 1, page.url);
    assert.match(body, /<main\b/);
    assert.match(body, /ops@galactictech.in/);
    assert.equal(page.html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], page.url);
    assert.match(page.html, /name="robots" content="index, follow, max-image-preview:large"/);
    assert.doesNotMatch(page.html, /<!--(?:app-html|structured-data|page-meta)|\bnoindex\b|Launching Soon/i);
    const title = page.html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = page.html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, page.url);
    titles.add(title); descriptions.add(description);
    assert.equal(page.html.match(/property="og:url" content="([^"]+)"/)?.[1], page.url);
    assert.equal(page.html.match(/property="og:title" content="([^"]+)"/)?.[1], title);
    assert.ok(body.replace(/<[^>]*>/g, ' ').split(/\s+/).length > 250, `Missing useful page content: ${page.url}`);
  }
  assert.equal(titles.size, 6);
  assert.equal(descriptions.size, 6);
  assert.match(homeHtml, /class="type-content">Good ideas\./);
  assert.match(homeHtml, /class="type-content">Built properly\./);
});

test('structured company, service, and breadcrumb data match the individual pages', () => {
  for (const page of pages) {
    const schema = JSON.parse(page.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || 'null');
    assert.equal(schema?.['@context'], 'https://schema.org');
    const organization = schema['@graph'].find((item) => item['@type'] === 'Organization');
    assert.equal(organization.url, siteRoot);
    assert.equal(organization.legalName, 'Galactic TechWorks Pvt. Ltd.');
    assert.equal(organization.email, 'ops@galactictech.in');
    const offered = organization.hasOfferCatalog.itemListElement.map((item) => item.itemOffered);
    assert.deepEqual(new Set(offered.map((item) => item.url)), new Set(urls.filter((url) => url !== siteRoot)));
    if (page.url !== siteRoot) {
      const service = schema['@graph'].find((item) => item['@type'] === 'Service');
      assert.equal(service.url, page.url);
      assert.ok(decode(page.html).includes(service.name));
      const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
      assert.equal(breadcrumb.itemListElement[0].item, siteRoot);
      assert.equal(breadcrumb.itemListElement[1].item, page.url);
    }
    assert.doesNotMatch(JSON.stringify(schema), /aggregateRating|reviewCount/);
  }
});

test('every local link, image, responsive source, font, and anchor resolves', async () => {
  for (const page of [...pages, { url: `${siteRoot}404.html`, html: await readFile(resolve(dist, '404.html'), 'utf8') }]) {
    const references = [...page.html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => decode(match[1]));
    for (const match of page.html.matchAll(/srcSet="([^"]+)"/gi)) references.push(...match[1].split(',').map((item) => item.trim().split(/\s+/)[0]));
    for (const reference of references) {
      if (/^(?:https?:|mailto:|data:)/.test(reference)) continue;
      const url = new URL(reference, page.url);
      const file = diskPath(url.pathname);
      await access(file);
      if (url.hash) {
        const target = await readFile(file, 'utf8');
        assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Broken anchor ${reference} on ${page.url}`);
      }
    }
    assert.doesNotMatch(page.html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
    assert.match(page.html, /galactic-logo-200\.webp/);
    assert.match(page.html, /class="brand-logo"[^>]*width="200" height="72"/);
  }
  const assets = await readdir(resolve(dist, 'assets'));
  const css = (await Promise.all(assets.filter((name) => name.endsWith('.css')).map((name) => readFile(resolve(dist, 'assets', name), 'utf8')))).join('\n');
  assert.match(css, /font-display:swap/);
  assert.ok(css.includes(`${base}fonts/dm-sans-latin-v17.woff2`));
});

test('the sitemap and robots list all public pages, and the error page stays out of the index', async () => {
  assert.equal(new Set(urls).size, 6);
  assert.ok(urls.every((url) => url.startsWith(siteRoot) && !url.includes('#')));
  const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
  assert.ok(robots.includes(`Sitemap: ${siteRoot}sitemap.xml`));
  const notFound = await readFile(resolve(dist, '404.html'), 'utf8');
  assert.match(notFound, /name="robots" content="noindex, follow"/);
  assert.match(notFound, /A little off course/);
  assert.doesNotMatch(notFound, /rel="canonical"/);
  assert.ok(!urls.some((url) => url.includes('404')));
});

test('compressed HTML and client assets decompress to the originals', async () => {
  const assets = await readdir(resolve(dist, 'assets'));
  const files = [...pages.map((page) => page.file), resolve(dist, '404.html'), ...assets.filter((name) => /\.(js|css)$/.test(name)).map((name) => resolve(dist, 'assets', name))];
  for (const file of files) {
    const original = await readFile(file);
    assert.deepEqual(gunzipSync(await readFile(`${file}.gz`)), original);
    assert.deepEqual(brotliDecompressSync(await readFile(`${file}.br`)), original);
  }
});
