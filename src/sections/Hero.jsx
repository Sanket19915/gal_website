import { contactHref, services } from '../data/site.js';
import ArchitectureIllustration from '../components/ArchitectureIllustration.jsx';
import TypingHeadline from '../components/TypingHeadline.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">Thought through. Built to work.</p>
          <TypingHeadline />
          <p className="hero-lede">Apps, websites, custom software and practical AI.<br className="hero-desktop-break" /> Carefully made for the way your business works.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={contactHref}>Discuss your project</a>
            <a className="text-link" href="#services">Explore our services</a>
          </div>
        </div>
        <ArchitectureIllustration />
      </div>
      <div className="hero-capabilities" aria-label="Our capabilities">
        {services.map((service) => <span key={service.title}>{service.label || service.title}</span>)}
      </div>
    </section>
  );
}
