import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const assets = await readdir(resolve(dist, 'assets'));
const bytes = async (name) => (await stat(resolve(dist, name))).size;
const gzipped = async (names) => (await Promise.all(names.map(async (name) => gzipSync(await readFile(resolve(dist, 'assets', name))).length))).reduce((total, size) => total + size, 0);
const js = await gzipped(assets.filter((name) => name.endsWith('.js')));
const css = await gzipped(assets.filter((name) => name.endsWith('.css')));
assert.ok(js <= 110 * 1024, `Compressed JavaScript exceeds 110 KB: ${js}`);
assert.ok(css <= 8 * 1024, `Compressed CSS exceeds 8 KB: ${css}`);
assert.ok(await bytes('fonts/dm-sans-latin-v17.woff2') <= 45 * 1024, 'The font exceeds 45 KB.');
for (const size of [200, 400]) assert.ok(await bytes(`galactic-logo-${size}.webp`) <= 32 * 1024, `The ${size}px logo exceeds 32 KB.`);
console.log(`Asset budgets pass: JavaScript ${(js / 1024).toFixed(1)} KB gzip; CSS ${(css / 1024).toFixed(1)} KB gzip; local font and logo variants within budget.`);
