import { contactHref, services } from '../data/site.js';
import ArchitectureIllustration from '../components/ArchitectureIllustration.jsx';
import TypingHeadline from '../components/TypingHeadline.jsx';
import { serviceHref } from '../lib/routes.js';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">Software development &amp; AI integration</p>
          <TypingHeadline />
          <p className="hero-lede">Mobile apps, websites and custom software.<br className="hero-desktop-break" /> Practical AI, built around your business.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={contactHref}>Discuss your project</a>
            <a className="text-link" href="#services">Explore our services</a>
          </div>
        </div>
        <ArchitectureIllustration />
      </div>
      <div className="hero-capabilities" aria-label="Our capabilities">
        {services.map((service) => <a key={service.title} href={serviceHref(service)}>{service.label || service.title}</a>)}
      </div>
    </section>
  );
}
