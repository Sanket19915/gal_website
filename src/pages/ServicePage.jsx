import { contactHref, services } from '../data/site.js';
import { homeHref, serviceHref } from '../lib/routes.js';
import Contact from '../sections/Contact.jsx';

export default function ServicePage({ service }) {
  return (
    <>
      <section className="detail-hero" aria-labelledby="service-title">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol><li><a href={homeHref()}>Home</a></li><li><span aria-current="page">{service.pageHeading}</span></li></ol>
        </nav>
        <p className="section-label">What we do</p>
        <h1 id="service-title">{service.pageHeading}</h1>
        <p className="detail-summary">{service.summary}</p>
      </section>

      <section className="detail-scope" aria-labelledby="scope-title">
        <div>
          <h2 id="scope-title">What we can build together</h2>
          <div className="detail-scenarios">
            {service.scenarios.map((item) => (
              <article key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </div>
        <aside className="project-brief" aria-labelledby="brief-title" data-reveal>
          <p className="section-label">A useful starting point</p>
          <h2 id="brief-title">Tell us about<br />the problem.</h2>
          <p>A short brief is enough to begin. Here are a few things worth thinking about.</p>
          <ul>{service.brief.map((question) => <li key={question}>{question}</li>)}</ul>
          <a className="button button-primary" href={`${contactHref}?subject=${encodeURIComponent(service.pageHeading)}`}>Discuss your project</a>
        </aside>
      </section>

      <section className="detail-approach" aria-labelledby="delivery-title">
        <p className="section-label">How we approach the work</p>
        <h2 id="delivery-title">Clarity before complexity.</h2>
        <div className="approach-columns">
          {service.approach.map((item) => <article key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="detail-questions" aria-labelledby="questions-title">
        <h2 id="questions-title">A few useful answers</h2>
        <div>{service.questions.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>

      <section className="related-services" aria-labelledby="related-title">
        <h2 id="related-title">Explore our other services</h2>
        <ul>{services.filter((item) => item.id !== service.id).map((item) => <li key={item.id}><a className="text-link" href={serviceHref(item)}>{item.pageHeading}</a></li>)}</ul>
      </section>
      <Contact />
    </>
  );
}
