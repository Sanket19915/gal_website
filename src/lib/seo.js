import { company, services } from '../data/site.js';
import { canonicalUrl } from './routes.js';

export function pageMetadata(page) {
  const title = page.type === 'home'
    ? 'Software Development & AI Integration | Galactic TechWorks'
    : page.type === 'service' ? `${page.service.pageHeading} | Galactic TechWorks`
      : 'Page Not Found | Galactic TechWorks';
  const description = page.type === 'home'
    ? 'Galactic TechWorks builds mobile apps, websites and custom software, with AI assistants, document search and workflow automation for your business.'
    : page.type === 'service' ? page.service.metaDescription
      : 'This page could not be found. Visit Galactic TechWorks to explore our software development and AI integration services.';

  return {
    title,
    description,
    canonical: page.type === 'not-found' ? null : canonicalUrl(page.path),
    robots: page.type === 'not-found' ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    image: canonicalUrl('/social-preview-v1.png'),
  };
}

export function structuredData(page) {
  if (page.type === 'not-found') return null;
  const home = canonicalUrl();
  const metadata = pageMetadata(page);
  const organizationId = `${home}#organization`;
  const websiteId = `${home}#website`;
  const offeredService = (service) => ({
    '@type': 'Service',
    '@id': `${canonicalUrl(`/${service.path}/`)}#service`,
    name: service.pageHeading,
    description: service.metaDescription,
    url: canonicalUrl(`/${service.path}/`),
    provider: { '@id': organizationId },
  });
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: company.name,
      legalName: company.legalName,
      url: home,
      email: company.email,
      logo: { '@type': 'ImageObject', url: canonicalUrl('/android-chrome-512x512.png?v=2'), width: 512, height: 512 },
      description: 'Software development company offering mobile apps, web development, custom software, AI integration and IT services.',
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Software development and AI services',
        itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: offeredService(service) })),
      },
    },
    { '@type': 'WebSite', '@id': websiteId, url: home, name: company.name, publisher: { '@id': organizationId }, inLanguage: 'en' },
    {
      '@type': 'WebPage', '@id': `${metadata.canonical}#webpage`, url: metadata.canonical,
      name: metadata.title, description: metadata.description,
      isPartOf: { '@id': websiteId }, about: { '@id': organizationId }, inLanguage: 'en',
      ...(page.type === 'service' ? { mainEntity: { '@id': `${metadata.canonical}#service` }, breadcrumb: { '@id': `${metadata.canonical}#breadcrumbs` } } : {}),
    },
  ];

  if (page.type === 'service') {
    graph.push(offeredService(page.service), {
      '@type': 'BreadcrumbList', '@id': `${metadata.canonical}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: home },
        { '@type': 'ListItem', position: 2, name: page.service.pageHeading, item: metadata.canonical },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
