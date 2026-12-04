import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { company, services } from './data/site.js';

export function render() {
  const organizationId = `${company.url}#organization`;
  const websiteId = `${company.url}#website`;

  return {
    html: renderToString(<StrictMode><App /></StrictMode>),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: company.name,
          legalName: company.legalName,
          url: company.url,
          email: company.email,
          logo: {
            '@type': 'ImageObject',
            url: new URL('android-chrome-512x512.png?v=2', company.url).href,
            width: 512,
            height: 512,
          },
          description: 'Software development company offering mobile apps, web development, custom software, AI integration and IT services.',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Software development and AI services',
            itemListElement: services.map((service) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': `${company.url}#${service.id}`,
                name: service.title,
                description: service.text,
                url: `${company.url}#${service.id}`,
                provider: { '@id': organizationId },
              },
            })),
          },
        },
        {
          '@type': 'WebSite',
          '@id': websiteId,
          url: company.url,
          name: company.name,
          publisher: { '@id': organizationId },
          inLanguage: 'en',
        },
        {
          '@type': 'WebPage',
          '@id': `${company.url}#webpage`,
          url: company.url,
          name: 'Software Development & AI Integration | Galactic TechWorks',
          isPartOf: { '@id': websiteId },
          about: { '@id': organizationId },
          inLanguage: 'en',
        },
      ],
    },
  };
}
