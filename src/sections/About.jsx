export default function About() {
  return (
    <section className="intro" id="about" aria-labelledby="about-title">
      <p className="section-label">Our approach</p>
      <div className="intro-content" data-reveal>
        <h2 id="about-title">Clear thinking.<br />Careful execution.</h2>
        <div className="intro-text">
          <p>Good software starts with understanding the business behind it.</p>
          <p>We’re Galactic TechWorks, a software development company working with businesses to make technology useful. From the first sketch to the final line of code, we bring clarity, craft and care to the work.</p>
          <a className="text-link" href="#contact">Get to know us</a>
        </div>
      </div>
    </section>
  );
}
