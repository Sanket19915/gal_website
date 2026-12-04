import Brand from './Brand.jsx';
import { company } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <Brand footer />
      <span className="legal">{company.legalName}</span>
      <span className="copyright">© {new Date().getFullYear()} {company.name}</span>
    </footer>
  );
}
