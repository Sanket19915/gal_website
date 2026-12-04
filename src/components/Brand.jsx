import { company } from '../data/site.js';
import { basePath, homeHref } from '../lib/routes.js';

export default function Brand({ footer = false }) {
  return (
    <a className="brand" href={homeHref('#top')} aria-label={`${company.name} home`}>
      <img
        className={`brand-logo${footer ? ' footer-logo' : ''}`}
        src={company.logo}
        alt={company.legalName}
        srcSet={`${basePath}galactic-logo-200.webp 200w, ${basePath}galactic-logo-400.webp 400w`}
        sizes={footer ? '(max-width: 680px) 120px, 128px' : '(max-width: 680px) 140px, 170px'}
        width="200"
        height="72"
        loading={footer ? 'lazy' : undefined}
        decoding="async"
        fetchPriority={footer ? 'low' : 'high'}
      />
    </a>
  );
}
