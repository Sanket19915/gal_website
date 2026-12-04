import { StrictMode } from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';
import PageHead from './components/PageHead.jsx';
import { getPageForPath, getPages, canonicalUrl } from './lib/routes.js';
import { structuredData } from './lib/seo.js';

export { getPages, canonicalUrl };

export function render(path = '/') {
  const page = getPageForPath(path, '/');
  return {
    html: renderToString(<StrictMode><App page={page} /></StrictMode>),
    head: renderToStaticMarkup(<PageHead page={page} />),
    structuredData: structuredData(page),
  };
}
