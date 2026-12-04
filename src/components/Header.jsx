import Brand from './Brand.jsx';
import { contactHref } from '../data/site.js';

export default function Header() {
  return (
    <header className="header">
      <Brand />
      <span className="header-note">Software, thoughtfully built.</span>
      <nav className="nav" aria-label="Main navigation">
        <a href="#services">Services</a>
        <a href="#about">About us</a>
        <a className="nav-contact" href={contactHref}>Get in touch</a>
      </nav>
    </header>
  );
}
