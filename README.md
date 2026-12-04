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
npm run preview
```

The build creates `dist/`, which can be served by a static web host. `preview`
serves that build locally for verification. There is no backend or environment
configuration required. Contact buttons open the visitor’s email application.

For deployment under a subdirectory, build with the matching base path:

```sh
npm run build -- --base=/your-subdirectory/
```

## Project structure

```text
index.html             HTML entry, page metadata, and Google Fonts
public/                Static logo asset
src/
  main.jsx             React root and global stylesheet import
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
