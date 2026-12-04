import { company } from '../data/site.js';

export default function Brand({ footer = false }) {
  return (
    <a className="brand" href="#top" aria-label={`${company.name} home`}>
      <img
        className={`brand-logo${footer ? ' footer-logo' : ''}`}
        src={company.logo}
        alt={company.legalName}
      />
    </a>
  );
}
