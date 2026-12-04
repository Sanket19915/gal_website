import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
