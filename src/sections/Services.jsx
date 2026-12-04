import { services } from '../data/site.js';
import { serviceHref } from '../lib/routes.js';

function ServiceCard({ service }) {
  return (
    <article className="service-row" id={service.id} data-reveal>
      <div className="service-info">
        <h3><a href={serviceHref(service)}>{service.title}</a></h3>
      </div>
      <div className="service-description">
        <p>{service.text}</p>
        <span className="service-detail">{service.detail}</span>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="services-heading" data-reveal>
        <div><p className="section-label">What we do</p><h2 id="services-title">The right tools.<br />For the real world.</h2></div>
        <p>A new product, a better website, or AI connected to the tools your team already uses. Here’s where we can help.</p>
      </div>
      <div className="service-list">
        {services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
    </section>
  );
}
