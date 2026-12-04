import { contactHref } from '../data/site.js';
import ArchitectureIllustration from '../components/ArchitectureIllustration.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">Thought through. Built to work.</p>
          <h1 id="hero-title">Good ideas.<br /><span>Built properly.</span></h1>
          <p className="hero-lede">Apps, websites and custom software.<br className="hero-desktop-break" /> Carefully made for the way your business works.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={contactHref}>Discuss your project</a>
            <a className="text-link" href="#services">Explore our services</a>
          </div>
        </div>
        <ArchitectureIllustration />
      </div>
      <div className="hero-capabilities" aria-label="Our capabilities">
        <span>Mobile applications</span><span>Web development</span><span>Custom software</span><span>IT services</span>
      </div>
    </section>
  );
}
