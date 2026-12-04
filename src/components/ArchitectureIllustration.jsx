export default function ArchitectureIllustration() {
  return (
    <figure className="architecture-illustration" data-reveal>
      <img
        src={`${import.meta.env.BASE_URL}software-architecture.svg`}
        alt="Software architecture illustration showing application code connected to an API and database."
        width="560"
        height="460"
        decoding="async"
      />
      <figcaption>Thoughtful interfaces. Connected systems.</figcaption>
    </figure>
  );
}
