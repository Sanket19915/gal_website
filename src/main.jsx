import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { getPageForPath } from './lib/routes.js';

// Refresh starts at the hero; opening a section link directly still honors its hash.
const navigation = performance.getEntriesByType('navigation')[0];

if (navigation?.type === 'reload') {
  window.history.scrollRestoration = 'manual';
  window.history.replaceState(
    window.history.state,
    '',
    `${window.location.pathname}${window.location.search}`,
  );

  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  scrollToTop();
  window.addEventListener('pageshow', scrollToTop, { once: true });
}

const root = document.getElementById('root');
const application = (
  <StrictMode>
    <App page={getPageForPath(window.location.pathname)} />
  </StrictMode>
);

if (root.firstElementChild) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}
