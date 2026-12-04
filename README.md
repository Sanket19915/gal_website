# Galactic TechWorks website

A single-page React JavaScript website built with Vite. The design uses Galactic
TechWorks branding, a light background with blue accents, large typography, and
a custom software architecture illustration. Navigation uses section anchors;
contact links open email.

## Run locally

Use Node.js 22.12+ (or Node.js 24 LTS) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production build

```sh
npm run build
npm run check:seo
npm run preview
```

The build creates `dist/`, which can be served by a static web host. `preview`
serves that build locally for verification. There is no backend or environment
configuration required. Contact buttons open the visitor’s email application.
The build pre-renders the React page into `dist/index.html`; the browser hydrates
that HTML to activate the typing effect, stars, and other interactions. The full
page remains readable when JavaScript is disabled. Node is used only at build time.

For deployment under a subdirectory, build with the matching base path:

```sh
npm run build -- --base=/your-subdirectory/
```

## Project structure

```text
index.html             HTML entry, page metadata, and Google Fonts
public/                Images, icons, robots.txt, and sitemap.xml
scripts/build.mjs      Vite build and static React pre-rendering
tests/seo.test.mjs     Production HTML, metadata, schema, and asset checks
src/
  main.jsx             React root and global stylesheet import
  entry-server.jsx     Static HTML renderer and structured business/service data
  App.jsx              Page composition
  components/          Shared header, footer, and branding
  sections/            Hero, about, services, and contact sections
  data/site.js         Company details, contact address, and service content
  styles.css           Responsive layout, typography, and interaction styles
vite.config.js         Vite configuration with React Fast Refresh
```

Edit `src/data/site.js` to change shared company details or services. Edit the
corresponding file in `src/sections/` for section copy and markup. Navigation uses
native page anchors; a client-side router is unnecessary for this single page.

Google Fonts require an internet connection; local sans-serif fallbacks remain
available when the fonts cannot load. Smooth scrolling and transitions respect
reduced-motion settings.

## SEO and production setup

The site includes a descriptive title and meta description, canonical and social
metadata, Organization/WebSite/WebPage structured data, and a service catalog.
`public/robots.txt` allows crawling and points to `public/sitemap.xml`. The sitemap
lists the homepage only; sections and service anchors belong to that same page.
`npm run check:seo` checks the generated production files after a build.

The production domain is `https://galactictech.in/`. If it changes, update the URLs
in `index.html`, `src/data/site.js`, `public/robots.txt`, and `public/sitemap.xml`.
Use the HTTPS primary domain in Forge and redirect alternate hosts to it.

After deploying on Forge:

1. Verify `/`, `/robots.txt`, and `/sitemap.xml` respond successfully without login.
2. Serve `dist/` directly with Nginx. Return a real HTTP 404 for unknown paths;
   this single-page site uses anchors and needs no SPA fallback for other routes.
3. Verify the domain in Google Search Console, submit `/sitemap.xml`, and inspect
   the homepage URL to request indexing.
4. Check the deployed URL with Google's Rich Results Test and PageSpeed Insights.

Structured data uses the company and services actually shown on the page. It
does not include invented ratings, addresses, awards, or testimonials. Search
engines decide whether and when to index the site and how to display its results.
