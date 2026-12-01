/**
 * Site-wide settings. Call requests are collected in the project brief.
 */
export const site = {
  name: 'Embedded Consultants',
  legalName: 'Embedded Consultants LLC',
  url: 'https://embedded-consultants.com',
  email: 'contact@embedded-consultants.com',
  title: 'Electronics Product Development, Idea to Production | Embedded Consultants',
  description:
    'Electronics product development and PCB design services. Hardware, firmware and mechanical design, from idea to production.',
  schemaDescription:
    'Electronics product development and PCB design services: hardware, firmware and mechanical design, from idea to production.',
  locale: 'en_US',
  twitter: '@embdd_consult',
  linkedin: 'https://www.linkedin.com/company/embedded-consultants/',
  x: 'https://x.com/embdd_consult',
  github: 'https://github.com/embedded-consultants',
  /** Formspree form id. Submissions post to https://formspree.io/f/xqpqqweo */
  formspreeId: 'xqpqqweo',
} as const;

export const formspreeReady = !site.formspreeId.startsWith('YOUR_');
export const formAction = `https://formspree.io/f/${site.formspreeId}`;

export function absolute(path: string): string {
  return new URL(path, site.url).href;
}

export const mailto = `mailto:${site.email}`;
