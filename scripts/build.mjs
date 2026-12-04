import { build, createServer } from 'vite';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { gzipSync, brotliCompressSync, constants } from 'node:zlib';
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
  const { render, getPages, canonicalUrl } = await renderer.ssrLoadModule('/src/entry-server.jsx');
  const outputDirectory = resolve(root, renderer.config.build.outDir);
  const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');

  if (!template.includes('<!--app-html-->') || !template.includes('<!--structured-data-->') || !template.includes('<!--page-meta:start-->')) {
    throw new Error('The HTML template is missing its prerender placeholders.');
  }

  const pages = getPages();
  for (const page of pages) {
    const { html, head, structuredData } = render(page.path);
    const json = structuredData ? JSON.stringify(structuredData).replace(/</g, '\\u003c') : null;
    const output = template
      .replace('<!--app-html-->', () => html)
      .replace(/<!--page-meta:start-->[\s\S]*?<!--page-meta:end-->/, () => head)
      .replace('<!--structured-data-->', () => json ? `<script type="application/ld+json">${json}</script>` : '');
    const file = page.path.endsWith('.html') ? page.path.slice(1) : `${page.path.slice(1)}index.html`;
    const outputPath = resolve(outputDirectory, file);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, output);
  }

  const urls = pages.filter((page) => page.type !== 'not-found').map((page) => canonicalUrl(page.path));
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
  await writeFile(resolve(outputDirectory, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl('/sitemap.xml')}\n`);

  async function compress(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) await compress(path);
      else if (/\.(?:html|css|js|svg|json|xml|txt|webmanifest)$/.test(entry.name)) {
        const bytes = await readFile(path);
        if (bytes.length < 512) continue;
        await Promise.all([
          writeFile(`${path}.gz`, gzipSync(bytes, { level: 9 })),
          writeFile(`${path}.br`, brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 8 } })),
        ]);
      }
    }
  }

  await compress(outputDirectory);
  console.log(`Pre-rendered ${urls.length} indexable pages and a 404 page; generated sitemap and compressed assets.`);
} finally {
  await renderer.close();
}
