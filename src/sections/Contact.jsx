import { company, contactHref } from '../data/site.js';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <p className="section-label">Let’s talk</p>
      <div className="contact-content" data-reveal>
        <h2 id="contact-title">Have something<br />in mind?</h2>
        <div className="contact-detail">
          <p>Tell us what you’re working on.<br />We’ll figure out the next step together.</p>
          <a className="button button-light" href={contactHref}>Start a conversation</a>
          <div className="contact-direct">
            <span className="contact-direct-label">Email us directly</span>
            <a className="contact-email" href={contactHref}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{company.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
