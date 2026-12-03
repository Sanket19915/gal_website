import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const services = [
  { number: '01', title: 'Mobile applications', text: 'Thoughtful iOS and Android experiences that put your customers first.', icon: '◈' },
  { number: '02', title: 'Web development', text: 'Fast, intuitive websites and web apps built to make an impression.', icon: '⌘' },
  { number: '03', title: 'Custom software', text: 'Purpose-built tools and platforms shaped around the way you work.', icon: '⌬' },
  { number: '04', title: 'IT services', text: 'Reliable technology support to keep your business moving forward.', icon: '↗' },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function App() {
  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label="Galactic TechWorks home">
          <img className="brand-logo" src="/galactic-logo.png" alt="Galactic TechWorks Pvt. Ltd." />
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#services">What we do</a>
          <a href="#about">Our approach</a>
          <a className="nav-contact" href="mailto:ops@galactictech.in">Let’s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <h1>Build beyond<br /><span>ordinary.</span></h1>
            <p className="hero-lede">We turn bold ideas into purposeful digital products—built for the way your business moves.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:ops@galactictech.in">Start a conversation <Arrow /></a>
              <a className="text-link" href="#services">Explore what we do <Arrow /></a>
            </div>
            <div className="hero-meta"><span>DESIGN · ENGINEERING · MOMENTUM</span><span>BASED IN INDIA <i>↗</i></span></div>
          </div>
          <div className="orbit-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="planet"><div className="planet-shine" /><div className="planet-cut" /></div>
            <span className="satellite satellite-one" /><span className="satellite satellite-two" />
            <div className="orbit-label label-top">IDEA <span>→</span> IMPACT</div>
            <div className="orbit-label label-bottom"><b>G</b> / 01<br /><small>MAKE IT REAL</small></div>
          </div>
          <a className="scroll-cue" href="#services"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro" id="about">
          <div className="intro-content">
            <h2>Technology should<br />move you <span>forward.</span></h2>
            <div className="intro-text"><p>We’re Galactic TechWorks, a software development company partnering with businesses to solve real problems through technology.</p><p>From the first sketch to the final line of code, we bring clarity, craft and care to every build.</p></div>
          </div>
          <div className="intro-bottom"><span>GOOD WORK, BUILT TO GO FURTHER.</span><span>SCROLLING YOUR WAY <i>↓</i></span></div>
        </section>

        <section className="services" id="services">
          <div className="services-heading">
            <h2>Ideas into<br /><span>what’s next.</span></h2>
            <p>Whether you’re starting from scratch or ready for what’s next, we build the technology to get you there.</p>
          </div>
          <div className="service-list">
            {services.map((service) => <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span><span className="service-icon" aria-hidden="true">{service.icon}</span>
              <div className="service-info"><h3>{service.title}</h3><p>{service.text}</p></div><Arrow diagonal />
            </article>)}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-orbit" aria-hidden="true"><span /><span /></div>
          <div className="contact-content"><h2>Let’s make<br />something <span>matter.</span></h2><a className="button button-light" href="mailto:ops@galactictech.in">Tell us what you’re thinking <Arrow diagonal /></a></div>
          <div className="contact-bottom"><span>BIG IDEA OR SMALL FIRST STEP.<br />WE’RE ALL EARS.</span><a href="mailto:ops@galactictech.in">OPS@GALACTICTECH.IN <Arrow diagonal /></a></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top"><img className="brand-logo footer-logo" src="/galactic-logo.png" alt="Galactic TechWorks Pvt. Ltd." /></a>
        <span className="legal">GALACTIC TECHWORKS PVT. LTD. · INDIA</span>
        <span className="copyright">© {new Date().getFullYear()} GALACTIC TECHWORKS</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
