import { absolute, site } from '../config';
import { services, type FaqItem } from '../data/home';

export function areaServed() {
  return [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Europe' },
    { '@type': 'Place', name: 'European Union' },
  ];
}

const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${site.url}/#org`,
  name: site.name,
  legalName: site.legalName,
  alternateName: site.legalName,
  url: `${site.url}/`,
  logo: absolute('/brand/ec-logo-full-black.png'),
  image: absolute('/og/og-default-v2.png'),
  description: site.schemaDescription,
  email: site.email,
  areaServed: areaServed(),
  knowsAbout: [
    'Electronics product development',
    'Embedded systems development',
    'Hardware Engineering',
    'Hardware design services',
    'PCB Design',
    'PCB design services',
    'Embedded Firmware',
    'Embedded firmware development',
    'Embedded Software',
    'Embedded software consulting',
    'Embedded Linux',
    'RTOS',
    'EMC Pre-Compliance',
    'EMC pre-compliance',
    'Mechanical Enclosure Design',
    'DFM',
    'Design for manufacturing',
    'EVT/DVT/PVT Production Handover',
    'IoT product development',
    'Electronics design consultancy',
    'Prototype to mass production',
    'Nearshore electronics engineering',
    'STM32',
    'ESP32',
    'CAN bus',
    'RS485',
  ],
  sameAs: [site.linkedin, site.x, site.github],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: site.email,
    availableLanguage: ['English'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Engineering services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.text },
    })),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  description: site.description,
  publisher: { '@id': `${site.url}/#org` },
  inLanguage: 'en',
};

export function webPage() {
  return webPageFor({ title: site.title, description: site.description, path: '/' });
}

export function webPageFor(page: { title: string; description: string; path: string }) {
  const url = absolute(page.path);
  return {
    '@type': 'WebPage',
    '@id': page.path === '/' ? `${site.url}/#webpage` : `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#org` },
    inLanguage: 'en',
  };
}

export function collectionPage(page: { title: string; description: string; path: string }) {
  const url = absolute(page.path);
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#org` },
    inLanguage: 'en',
  };
}

export function serviceNode(service: { name: string; description: string; path: string }) {
  return {
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: absolute(service.path),
    provider: { '@id': `${site.url}/#org` },
    areaServed: areaServed(),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, ...nodes],
  };
}

export function faqPage(items: FaqItem[], id = `${site.url}/#faq`) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    isPartOf: { '@id': `${site.url}/#website` },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

const servicePaths: Record<string, string> = {
  'Hardware & PCB': '/services/pcb-design/',
  'Embedded firmware': '/services/embedded-firmware/',
  'Embedded software': '/services/embedded-software/',
  Mechanical: '/services/mechanical-design/',
  Software: '/services/#software',
};

export function serviceList() {
  return services.map((service) =>
    serviceNode({
      name: service.title === 'Software' ? 'Apps & connectivity' : service.title,
      description:
        service.title === 'Software'
          ? "Most products need something around the device: a configuration tool, a companion app, or a link to your backend. When a project needs it, we build that layer alongside the hardware and firmware, so the whole product is tested and handed over together. We don't take on standalone software projects. Our focus is the device and everything it needs to ship."
          : service.text,
      path: servicePaths[service.title] ?? '/#services',
    }),
  );
}

export function definedTerm(term: { name: string; description: string; path: string }) {
  return {
    '@type': 'DefinedTerm',
    '@id': `${absolute(term.path)}#term`,
    name: term.name,
    description: term.description,
    url: absolute(term.path),
  };
}

export function blogPosting(post: {
  title: string;
  description: string;
  date: Date;
  modified: Date;
  path: string;
  image: string;
  definition?: string;
}) {
  return {
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    dateModified: post.modified.toISOString(),
    image: absolute(post.image),
    mainEntityOfPage: absolute(post.path),
    url: absolute(post.path),
    ...(post.definition
      ? { about: definedTerm({ name: post.title, description: post.definition, path: post.path }) }
      : {}),
    author: {
      '@type': 'Organization',
      name: 'Embedded Consultants',
      url: `${site.url}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Embedded Consultants',
      url: `${site.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: absolute('/brand/ec-logo-full-black.png'),
      },
    },
    inLanguage: 'en',
  };
}
