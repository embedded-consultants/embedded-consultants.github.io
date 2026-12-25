import { getCollection } from 'astro:content';
import { site } from '../config';
import { faq, services, steps } from '../data/home';
import { publishedPosts } from './posts';

function link(title: string, url: string, note: string): string {
  return `- [${title}](${url}): ${note}`;
}

function serviceUrl(title: string): string {
  if (title === 'Hardware & PCB') return `${site.url}/services/pcb-design/`;
  if (title === 'Embedded firmware') return `${site.url}/services/embedded-firmware/`;
  if (title === 'Embedded software') return `${site.url}/services/embedded-software/`;
  if (title === 'Mechanical') return `${site.url}/services/mechanical-design/`;
  if (title === 'Software') return `${site.url}/services/#software`;
  return `${site.url}/#services`;
}

function serviceName(title: string): string {
  return title === 'Software' ? 'Apps & connectivity' : title;
}

export async function llmsText(): Promise<string> {
  const posts = await publishedPosts();
  const guides = await getCollection('guides');
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is an embedded hardware consultancy. It designs the board, the firmware, the embedded software and the enclosure as one team, from a brief to production files. Apps and connectivity are added when the product needs them. Engagement starts with a free First Look: a 30-minute call, then a one-page written assessment within one business day.`,
    '',
    `The legal entity is ${site.legalName}. Email: ${site.email}.`,
    '',
    '## Company',
    link('Home', `${site.url}/`, 'What the consultancy designs, and how a project starts.'),
    link('Plug-in team', `${site.url}/plug-in-team/`, 'A full product team for a committed date: hardware, firmware and mechanical design, starting with a free First Look.'),
    link('Contact', `${site.url}/contact/`, 'Send a brief for a free First Look. A written reply, or a 30-minute call, within one business day.'),
    link('Guides', `${site.url}/guides/`, 'Answer-first comparisons and definitions. Published as they are written.'),
    link('Privacy', `${site.url}/privacy/`, 'What the brief collects, Formspree, and Google Analytics via Google Tag Manager.'),
    '',
    '## Services',
    ...services.map((service) => link(serviceName(service.title), serviceUrl(service.title), service.text)),
    link('PCB design services', `${site.url}/services/pcb-design/`, 'Schematic, part choice, and board layout.'),
    link('Embedded software consulting', `${site.url}/services/embedded-software/`, 'Architecture, bare-metal and RTOS firmware, embedded Linux, drivers, stacks, OTA and production testing.'),
    '',
    '## Process',
    ...steps.map((step) => link(`${step.n} ${step.title}`, `${site.url}/#process`, step.text)),
    '',
    '## Questions',
    ...faq.map((item) => link(item.q, `${site.url}/#faq`, item.a)),
    '',
    '## Guides',
    ...guides.map((guide) => link(guide.data.title, `${site.url}/guides/${guide.id}/`, guide.data.description)),
    '',
    '## Blog',
    link('Engineering notes', `${site.url}/blog/`, 'Published notes, newest first. Later notes appear on their publish date.'),
    ...posts.map((post) => link(post.data.title, `${site.url}/blog/${post.id}/`, post.data.description)),
    '',
  ];
  return lines.join('\n');
}

export async function llmsFullText(): Promise<string> {
  const posts = await publishedPosts();
  const guides = await getCollection('guides');
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is an embedded hardware consultancy. It designs the board, the firmware and the enclosure as one team, from a brief to production files. A plug-in team covers a skills or headcount gap. Engagement starts with a free First Look.`,
    '',
    `${site.name} (${site.legalName}) provides hardware design, PCB design services, embedded firmware development, embedded software consulting and mechanical design, and design for manufacturing. Apps and connectivity are supporting work inside a product project, not standalone software. IoT product development is in scope when the product is the device.`,
    '',
    `Plug-in team: ${site.url}/plug-in-team/`,
    '',
    'Working hours for calls are Monday to Friday, 08:00–18:00 Central European time.',
    '',
    `Contact is a project brief on ${site.url}/#contact. The visitor chooses disciplines, describes the product, and asks for a written reply or a free 30-minute call. A call request includes up to three time windows and can ask for a mutual NDA first. These are requests, not bookings. The first call and the initial research are free. A reply is due within one business day.`,
    '',
    `Same profiles: ${site.linkedin} and ${site.x} (${site.twitter}).`,
    '',
    '## Services',
    ...services.map((service) => `### ${serviceName(service.title)}\n\n${service.text}\n\n${serviceUrl(service.title)}`),
    '',
    '## Process',
    ...steps.map((step) => `### ${step.n} ${step.title}\n\n${step.text}`),
    '',
    '## Questions',
    ...faq.map((item) => `### ${item.q}\n\n${item.a}`),
    '',
    '## Guides',
    ...guides.flatMap((guide) => [
      `### ${guide.data.title}`,
      '',
      guide.data.description,
      '',
      guide.data.definition,
      '',
      `URL: ${site.url}/guides/${guide.id}/`,
      '',
    ]),
    '',
    '## Published notes',
    ...posts.flatMap((post) => [
      `### ${post.data.title}`,
      '',
      post.data.definition,
      '',
      ...post.data.takeaways.map((item) => `- ${item}`),
      '',
      `URL: ${site.url}/blog/${post.id}/`,
      '',
    ]),
    '',
  ];
  return lines.join('\n');
}
