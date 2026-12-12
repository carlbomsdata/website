import { SITE_NAME, EMAIL, ORG_NUMBER, VAT_NUMBER, FOUNDER, copy, detailCopy, serviceDetails, caseDetails } from '~/copy';

const origin = 'https://carlbomsdata.se';
const organizationId = origin + '/#organization';
export const servicePath = (slug: string) => '/tjanster/' + slug + '/';
export const casePath = (slug: string) => '/referenser/' + slug + '/';
export const absolute = (path: string) => new URL(path, origin).href;

/** The home page section each kind of detail page belongs to, as linked from its breadcrumb. */
export const sectionAnchor = { services: '#tjanster', cases: '#referenser' } as const;
type Section = keyof typeof sectionAnchor;

// Profiles the company itself controls. Registry listings it does not control stay out.
const companyProfiles = ['https://www.linkedin.com/company/carlbomsdata', 'https://github.com/carlbomsdata'];
const founderProfiles = ['https://www.linkedin.com/in/tobias-carlbom-a41960235/'];

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: SITE_NAME,
  legalName: SITE_NAME,
  url: origin + '/',
  logo: origin + '/apple-touch-icon.png',
  email: EMAIL,
  vatID: VAT_NUMBER,
  identifier: { '@type': 'PropertyValue', propertyID: 'Organisationsnummer', value: ORG_NUMBER },
  founder: { '@type': 'Person', name: FOUNDER, sameAs: founderProfiles },
  sameAs: companyProfiles,
  address: { '@type': 'PostalAddress', addressLocality: 'Lund', addressCountry: 'SE' },
  areaServed: { '@type': 'Country', name: 'Sverige' },
  description: copy.sv.meta.description,
};

export const organizationSchema = { '@context': 'https://schema.org', ...organization };

/** A detail page's breadcrumb as shown on it: home, its section on the home page, the page itself. */
function breadcrumb(section: Section, title: string, path: string) {
  const items = [
    { name: detailCopy.home, item: origin + '/' },
    { name: detailCopy[section], item: origin + '/' + sectionAnchor[section] },
    { name: title, item: absolute(path) },
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, i) => ({ '@type': 'ListItem', position: i + 1, ...entry })),
  };
}

export function serviceSchema(slug: string) {
  const detail = serviceDetails[slug];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'Service',
        name: detail.title,
        description: detail.description,
        url: absolute(servicePath(slug)),
        provider: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: 'Sverige' },
      },
      breadcrumb('services', detail.title, servicePath(slug)),
    ],
  };
}

export function caseSchema(slug: string) {
  const detail = caseDetails[slug];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebPage',
        name: detail.title,
        description: detail.description,
        url: absolute(casePath(slug)),
        publisher: { '@id': organizationId },
        inLanguage: 'sv',
      },
      breadcrumb('cases', detail.title, casePath(slug)),
    ],
  };
}

export const indexablePaths = ['/', ...copy.sv.services.items.map(s => servicePath(s.slug)), ...copy.sv.cases.items.map(c => casePath(c.slug))];
