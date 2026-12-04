import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const html = await readFile(resolve(dist, 'index.html'), 'utf8');
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || 'null');
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#x27;', "'");

test('the static HTML contains the complete page without executing JavaScript', () => {
  const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1];
  assert.ok(body, 'The page must have an HTML body.');
  assert.equal((body.match(/<h1\b/g) || []).length, 1);
  assert.match(body, /class="type-content">Good ideas\./);
  assert.match(body, /class="type-content">Built properly\./);
  for (const text of ['Mobile applications', 'Web development', 'Custom software', 'AI integration &amp; automation', 'IT services', 'ops@galactictech.in']) {
    assert.ok(body.includes(text), `Missing static content: ${text}`);
  }
  assert.match(body, /<main\b/);
  assert.match(body, /<nav\b/);
  assert.doesNotMatch(html, /<!--(?:app-html|structured-data)-->/);
});

test('metadata describes the business and permits indexing', () => {
  assert.equal(canonical, 'https://galactictech.in/');
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || '');
  assert.match(title, /Software Development & AI Integration/);
  assert.match(title, /Galactic TechWorks/);
  assert.match(html, /name="description" content="Galactic TechWorks builds mobile apps/);
  assert.match(html, /name="robots" content="index, follow, max-image-preview:large"/);
  assert.doesNotMatch(html, /\bnoindex\b|Launching Soon/i);
  assert.equal(html.match(/property="og:url" content="([^"]+)"/)?.[1], canonical);
  assert.equal(html.match(/property="og:title" content="([^"]+)"/)?.[1], html.match(/<title>(.*?)<\/title>/)?.[1]);
});

test('organization and service structured data match real page content', () => {
  assert.equal(schema?.['@context'], 'https://schema.org');
  const organization = schema['@graph'].find((item) => item['@type'] === 'Organization');
  assert.equal(organization.url, canonical);
  assert.equal(organization.legalName, 'Galactic TechWorks Pvt. Ltd.');
  assert.equal(organization.email, 'ops@galactictech.in');
  assert.ok(organization.logo.width >= 112 && organization.logo.height >= 112);

  const offerings = organization.hasOfferCatalog.itemListElement;
  assert.equal(offerings.length, 5);
  for (const { itemOffered } of offerings) {
    const anchor = new URL(itemOffered.url).hash.slice(1);
    assert.ok(html.includes(`id="${anchor}"`), `Missing service anchor: ${anchor}`);
    assert.ok(decode(html).includes(itemOffered.name), `Service not visible on page: ${itemOffered.name}`);
    assert.equal(itemOffered.provider['@id'], organization['@id']);
  }
  assert.doesNotMatch(JSON.stringify(schema), /aggregateRating|reviewCount/);
});

test('the sitemap lists the canonical page and is discoverable through robots.txt', async () => {
  const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
  const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]), [canonical]);
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${canonical}sitemap.xml`));
});

test('local images, stylesheets, scripts, and icon links resolve to built files', async () => {
  const scriptPath = html.match(/<script[^>]*src="([^"?]+\/assets\/[^"?]+\.js)"/)?.[1]
    || html.match(/<script[^>]*src="(\/assets\/[^"?]+\.js)"/)?.[1];
  assert.ok(scriptPath, 'A production client bundle is required for hydration.');
  const base = scriptPath.slice(0, scriptPath.indexOf('/assets/'));

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|#|data:)/.test(url)) continue;
    const path = url.split('?')[0];
    assert.ok(!base || path.startsWith(`${base}/`));
    await access(resolve(dist, path.slice(base.length).replace(/^\//, '')));
  }
  assert.match(html, /class="brand-logo"[^>]*width="2000" height="720"/);
  assert.match(html, /class="brand-logo footer-logo"[^>]*loading="lazy"/);
});
