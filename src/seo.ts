import { SITE_NAME, EMAIL, copy, serviceDetails, caseDetails } from '~/copy';

const origin = 'https://carlbomsdata.se';
const organizationId = origin + '/#organization';
export const servicePath = (slug: string) => '/tjanster/' + slug + '/';
export const casePath = (slug: string) => '/referenser/' + slug + '/';
export const absolute = (path: string) => new URL(path, origin).href;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId,
  name: SITE_NAME,
  url: origin + '/',
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Lund', addressCountry: 'SE' },
  areaServed: { '@type': 'Country', name: 'Sverige' },
  description: copy.sv.meta.description,
};

export function serviceSchema(slug: string) {
  const detail = serviceDetails[slug];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: detail.title,
    description: detail.description,
    url: absolute(servicePath(slug)),
    provider: organizationSchema,
    areaServed: { '@type': 'Country', name: 'Sverige' },
  };
}

export function caseSchema(slug: string) {
  const detail = caseDetails[slug];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: detail.title,
    description: detail.description,
    url: absolute(casePath(slug)),
    publisher: organizationSchema,
    inLanguage: 'sv',
  };
}

export const indexablePaths = ['/', ...copy.sv.services.items.map(s => servicePath(s.slug)), ...copy.sv.cases.items.map(c => casePath(c.slug))];
