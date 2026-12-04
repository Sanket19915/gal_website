import { company } from '../data/site.js';
import { pageMetadata } from '../lib/seo.js';

export default function PageHead({ page }) {
  const metadata = pageMetadata(page);
  return (
    <>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="robots" content={metadata.robots} />
      {metadata.canonical && <>
        <link rel="canonical" href={metadata.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={company.name} />
        <meta property="og:url" content={metadata.canonical} />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:image" content={metadata.image} />
        <meta property="og:image:secure_url" content={metadata.image} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Galactic TechWorks — Good ideas. Built properly. Mobile apps, websites and custom software." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={metadata.image} />
        <meta name="twitter:image:alt" content="Galactic TechWorks — Good ideas. Built properly. Mobile apps, websites and custom software." />
      </>}
    </>
  );
}
