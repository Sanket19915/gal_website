import { homeHref } from '../lib/routes.js';

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <p className="section-label">Page not found</p>
      <h1 id="not-found-title">A little off course.</h1>
      <p>This page may have moved, or the address may be incorrect. Our homepage is a good place to find your way back.</p>
      <a className="button button-primary" href={homeHref()}>Back to home</a>
    </section>
  );
}
