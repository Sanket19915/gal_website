import { build, createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { values } = parseArgs({
  options: {
    base: { type: 'string' },
    mode: { type: 'string', default: 'production' },
  },
});
const config = {
  root,
  mode: values.mode,
  ...(values.base !== undefined ? { base: values.base } : {}),
};

await build(config);

// Use Vite's existing JSX pipeline; no production Node server is needed.
const renderer = await createServer({
  ...config,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  logLevel: 'error',
});

try {
  const { render } = await renderer.ssrLoadModule('/src/entry-server.jsx');
  const { html, structuredData } = render();
  const outputPath = resolve(root, renderer.config.build.outDir, 'index.html');
  const template = await readFile(outputPath, 'utf8');

  if (!template.includes('<!--app-html-->') || !template.includes('<!--structured-data-->')) {
    throw new Error('The HTML template is missing its prerender placeholders.');
  }

  const json = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  const output = template
    .replace('<!--app-html-->', () => html)
    .replace('<!--structured-data-->', () => `<script type="application/ld+json">${json}</script>`);

  await writeFile(outputPath, output);
  console.log('Pre-rendered the homepage and organization/service structured data.');
} finally {
  await renderer.close();
}
