import { company, services } from '../data/site.js';

export const basePath = import.meta.env.BASE_URL;
export const homeHref = (hash = '') => `${basePath}${hash}`;
export const serviceHref = (service) => `${basePath}${service.path}/`;

export function getPageForPath(pathname, base = basePath) {
  if (pathname === base.slice(0, -1)) return { type: 'home', path: '/' };
  if (!pathname.startsWith(base)) return { type: 'not-found', path: '/404.html' };
  const path = pathname.slice(base.length).replace(/\/$/, '');
  if (!path || path === 'index.html') return { type: 'home', path: '/' };
  const service = services.find((item) => item.path === path);
  return service
    ? { type: 'service', path: `/${service.path}/`, service }
    : { type: 'not-found', path: '/404.html' };
}

export function getPages() {
  return [
    { type: 'home', path: '/' },
    ...services.map((service) => ({ type: 'service', path: `/${service.path}/`, service })),
    { type: 'not-found', path: '/404.html' },
  ];
}

export function canonicalUrl(path = '/') {
  const siteRoot = new URL(basePath, company.url);
  return new URL(path.replace(/^\//, ''), siteRoot).href;
}
