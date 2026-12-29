/**
 * Site-wide settings. Call requests are collected in the project brief.
 */
export const site = {
  name: 'Embedded Consultants',
  legalName: 'Embedded Consultants LLC',
  url: 'https://embedded-consultants.com',
  email: 'contact@embedded-consultants.com',
  title: 'Embedded Systems & Software Consulting | Embedded Consultants',
  description:
    'Electronics product development and PCB design for the board, firmware, embedded software and enclosure. One team, from the brief to production files. Start with a free First Look.',
  schemaDescription:
    'Electronics product development and PCB design for the board, firmware, embedded software and enclosure. One team, from the brief to production files. Start with a free First Look.',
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
