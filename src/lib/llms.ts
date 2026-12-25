import { getCollection } from 'astro:content';
import { site } from '../config';
import { publishedPosts } from './posts';

function link(title: string, url: string, note: string): string {
  return `- [${title}](${url}): ${note}`;
}

export async function llmsText(): Promise<string> {
  const posts = await publishedPosts();
  const guides = (await getCollection('guides')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.legalName} provides end-to-end electronics product development: hardware and PCB design, embedded firmware, embedded software, and mechanical enclosure design, from prototype to mass production, for industrial, consumer, automotive, and medical products.`,
    '',
    '## Core Services',
    link('Services', `${site.url}/services/`, 'Hardware and PCB design, embedded firmware, embedded software, and mechanical design from one team.'),
    link('PCB design', `${site.url}/services/pcb-design/`, 'Architecture, schematic, part choice, and PCB layout through fabrication and assembly files.'),
    link('Embedded firmware', `${site.url}/services/embedded-firmware/`, 'Drivers, board bring-up, application firmware, bootloaders, and over-the-air updates.'),
    link('Embedded software', `${site.url}/services/embedded-software/`, 'Architecture, RTOS and embedded Linux, drivers, protocol stacks, OTA, CI, and production testing.'),
    link('Mechanical design', `${site.url}/services/mechanical-design/`, 'Enclosure design, board fit, tolerances, and the path to assembly.'),
    link('Plug-in team', `${site.url}/plug-in-team/`, 'A full product team covering hardware, firmware, software, and mechanical design.'),
    link('Portfolio', `${site.url}/portfolio/`, 'Selected electronics product work across industrial, consumer, automotive, and medical products.'),
    link('Contact', `${site.url}/contact/`, 'Send a project brief to start an engagement.'),
    '',
    '## Answer-First Engineering Guides',
    ...guides.map((guide) =>
      link(guide.data.title, `${site.url}/guides/${guide.id}/`, guide.data.description),
    ),
    '',
    '## Engineering Blog',
    ...posts.map((post) =>
      link(post.data.title, `${site.url}/blog/${post.id}/`, post.data.description),
    ),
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
    `> ${site.legalName} provides end-to-end electronics product development: hardware and PCB design, embedded firmware, embedded software, and mechanical enclosure design, from prototype to mass production, for industrial, consumer, automotive, and medical products.`,
    '',
    `${site.name} (${site.legalName}) provides hardware design, PCB design services, embedded firmware development, embedded software consulting and mechanical design, and design for manufacturing. Apps and connectivity are supporting work inside a product project, not standalone software. IoT product development is in scope when the product is the device.`,
    '',
    `Plug-in team: ${site.url}/plug-in-team/`,
    '',
    'Working hours for calls are Monday to Friday, 08:00–18:00 Central European time.',
    '',
    `Contact is a project brief on ${site.url}/#contact. The visitor chooses disciplines, describes the product, and asks for a written reply or a free 30-minute call. A call request includes up to three time windows and can ask for a mutual NDA first. These are requests, not bookings. The first call and the initial research are free. A reply is due within one business day.`,
    '',
    `Same profiles: ${site.linkedin}, ${site.x} (${site.twitter}), and ${site.github}.`,
    '',
    '## Services',
    link('Services', `${site.url}/services/`, 'Core engineering services.'),
    link('PCB design', `${site.url}/services/pcb-design/`, 'Hardware and PCB design.'),
    link('Embedded firmware', `${site.url}/services/embedded-firmware/`, 'Firmware on the board.'),
    link('Embedded software', `${site.url}/services/embedded-software/`, 'Embedded software consulting.'),
    link('Mechanical design', `${site.url}/services/mechanical-design/`, 'Enclosure and mechanical design.'),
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
