import type { FaqItem } from './home';

export interface DisciplinePage {
  slug: string;
  discipline: 'hardware' | 'firmware' | 'software' | 'mechanical';
  title: string;
  description: string;
  crumb: string;
  h1: string;
  lede: string;
  serviceName: string;
  serviceDescription: string;
  problems: string[];
  problemsNote: string;
  scopeTitle: string;
  scopeIntro: string;
  scope: string[];
  deliverables: string[];
  practice: { h: string; p: string }[];
  tools?: string[];
  engagements: string[];
  start: string;
  price: string;
  fit: { html: string }[];
  fitNote: string;
  notes: { href: string; label: string }[];
  faqTitle: string;
  faq: FaqItem[];
  finalTitle: string;
  finalText: string;
}

const price =
  'A fixed price per gate for a defined scope. Hourly work applies only to changes you request, estimated and approved in writing before any work starts.';
const startHw =
  'Send a brief and get a free First Look after a 30-minute call. If you need a full answer fast, the 5-Day Project Verdict gives you a skill and headcount gap map, ranked risks, a salvage-or-rebuild verdict on existing work and a gate plan with fixed prices for the first gates. It costs €2,900 and is credited in full if your project starts with us within 45 days.';

export const disciplinePages: DisciplinePage[] = [
  {
    slug: 'pcb-design',
    discipline: 'hardware',
    title: 'PCB Design & Hardware Development | Embedded Consultants',
    description:
      'PCB design services: architecture, schematic, part choice and layout, reviewed for power, signals, EMC and assembly. NDA first. Free First Look.',
    crumb: 'Hardware & PCB',
    h1: 'Hardware and PCB design, from block diagram to factory files.',
    lede: 'We design the electronics of your product: architecture, part choice, schematic and PCB layout, reviewed for power, signals, EMC and assembly. The same team writes the firmware and designs the enclosure, so the board fits the rest of the product the first time it is assembled.',
    serviceName: 'PCB design services',
    serviceDescription:
      'Architecture, schematic, part choice and layout, reviewed for power, signals, EMC and assembly.',
    problems: [
      'Nobody in-house has taken a board to production. Your team is strong in software or mechanics, and the electronics were always going to be figured out.',
      'The hardware engineer left mid-design. The schematic exists, and nobody can say whether it is sound.',
      "The prototype works on the bench, and that's all. It can't be sourced at volume, it can't be built reliably on a line, or it won't pass the lab.",
      "A contractor delivered a design nobody can review. You have files, and no confidence in what's inside them.",
      "Your team is at capacity and the date hasn't moved. You need senior hardware hands now, not after a hiring search.",
    ],
    problemsNote:
      "It's usually not your team's fault. The skills and headcount for a hardware project are hard to see at the start. It's fixable.",
    scopeTitle: 'What we design',
    scopeIntro: "Boards we've taken from a brief toward production include:",
    scope: [
      'Controllers with isolated I/O and backup power, built for factory machines and electrical noise.',
      'Processor modules with DDR, eMMC, CAN and Ethernet, so the carrier board stays simple.',
      'Interface and expansion boards: one high-speed link fanned out to USB, Ethernet and RS-485, and host-bus cards that add ports without a main-board redesign.',
      'Power electronics: multi-rail modules brought up in sequence, isolated control for high-voltage equipment, constant-current lighting drivers.',
      'Sensing front ends: multi-channel conditioning for inductive sensors, and range-finding nodes with their own processor.',
      'Wireless and security: radio modules with extra I/O, and contactless front ends with a secure element beside the controller.',
      'Motor and motion control: robot controllers and drivers that switch the power a mechanism actually needs.',
      'Display and compact devices: video-output controllers, and stacked boards shaped by the enclosure.',
    ],
    deliverables: [
      'Architecture and block diagram, with key parts agreed before detailed design starts.',
      'Schematic, with part choices explained.',
      'PCB layout, reviewed for power, signal integrity, EMC and assembly.',
      'A BOM checked for lifecycle and availability, with alternates for single-sourced parts or a written reason why the risk is acceptable.',
      'Test points and programming access designed into the board, not added after the first build.',
      'A fabrication and assembly package: fab files, assembly drawings, BOM and the notes a factory needs, not Gerbers alone.',
      'Review records, with every finding owned and closed.',
      'Bring-up and change notes from the prototype stage.',
    ],
    practice: [
      {
        h: 'We review in stages.',
        p: 'Schematic review before layout starts, placement review before routing, and a full review of the release package before fab. Finding a wrong pinout during placement costs minutes. Finding it after fab costs weeks. The designer is never the only reviewer.',
      },
      {
        h: 'We design for EMC from the first schematic.',
        p: 'Filtering at cable entry points, return paths and grounding are decided early. Before your product goes to an accredited lab, we run pre-compliance to find emission and immunity problems while a change is still cheap.',
      },
      {
        h: 'We design for the factory, not just the lab.',
        p: 'Footprints that survive reflow, ceramic capacitors kept away from panel break lines, fab rules no tighter than the design needs, and a test and programming strategy agreed before layout is frozen. We ask your manufacturer for their stencil and panel rules before release.',
      },
      {
        h: 'We work in gates.',
        p: 'Architecture is agreed before schematic, schematic before layout, and each gate has a written deliverable and acceptance criteria. Firmware starts on the same architecture, so code is ready when the first boards arrive.',
      },
    ],
    tools: [
      'EMC pre-compliance: emissions and immunity checks before formal testing.',
      'Target markets: pre-compliance against the standards for your market, such as CE or FCC. Formal certification is done by an accredited lab.',
      'Regulated products: for medical and automotive products we design with traceability, component qualification and documented process in mind.',
    ],
    engagements: [
      'Full board design for a new product, as part of a whole-product project or on its own.',
      'Take over a design in progress after an engineer or contractor has left.',
      'Design review before fab: schematic, layout and release package.',
      'Prototype to production: redesign for sourcing, assembly, test and certification.',
      'Extra hardware capacity for an existing team, with one accountable lead.',
    ],
    start: startHw,
    price,
    fit: [
      { html: '<a href="/services/embedded-firmware/">Embedded firmware</a>: pin assignments, peripherals and the programming interface are chosen with the firmware team, and code is underway before the first boards arrive.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: the board outline, keep-outs and connector positions are shared with the enclosure design from one source of truth, so the first assembled unit fits.' },
      { html: '<a href="/services/product-software/">Software and tools</a>: the production test and programming tools are planned with the test points on the board.' },
    ],
    fitNote: 'Not sure which disciplines you need? That is what the First Look is for.',
    notes: [
      { href: '/blog/pcb-design-review-checklist/', label: 'The PCB design review checklist we use before every release' },
      { href: '/blog/emc-pre-compliance-testing/', label: 'EMC pre-compliance testing: find failures before the lab does' },
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
    ],
    faqTitle: 'Questions about PCB design',
    faq: [
      { q: 'What do your PCB design services include?', a: 'Architecture and block diagram, part choice, schematic and PCB layout, reviewed for power, signals, EMC and assembly. We also prepare the BOM and the fabrication and assembly package, support prototype bring-up, and take the design through to production files.' },
      { q: 'Can you review our schematic or layout before we send it to fab?', a: 'Yes. We review the schematic, the layout and the release package in stages and give you written findings, each with a clear fix. A review before release is one of the cheapest points in a project to change course.' },
      { q: 'Can you take over a board design another engineer or contractor started?', a: "Yes. Send the files under NDA. The First Look or the 5-Day Project Verdict will tell you what to keep, what to fix and what to redo before more money goes in." },
      { q: 'Do you handle certification?', a: 'We design for EMC from the first schematic and run pre-compliance for your target market, such as CE or FCC, before formal testing. Certification itself is carried out by an accredited lab.' },
      { q: 'Who owns the design files?', a: 'You do. We sign an NDA before you share anything, the files are in your repository from day 1, and at the end you receive the full handover package, verified on a clean machine.' },
      { q: 'What does a board design cost?', a: 'It depends on the scope, so each gate gets a fixed price for a defined scope after the First Look or the Verdict. Hourly work applies only to changes you request and approve in writing. The 5-Day Project Verdict costs €2,900 and is credited in full if the project starts with us within 45 days.' },
    ],
    finalTitle: "Send us the schematic. We'll tell you what we see.",
    finalText: 'A short brief is enough. So are half-finished files. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'embedded-firmware',
    discipline: 'firmware',
    title: 'Embedded Firmware Development | Embedded Consultants',
    description:
      'Embedded firmware development: drivers, board bring-up, application code and safe OTA updates, built alongside the hardware. NDA first. Free First Look.',
    crumb: 'Embedded firmware',
    h1: 'Embedded firmware, from first bring-up to field updates.',
    lede: 'We write the firmware that runs on your board: drivers, bring-up, the application, and the bootloader and update path that keep devices working in the field. The same team designs the hardware, so firmware starts before the first boards arrive.',
    serviceName: 'Embedded firmware development',
    serviceDescription:
      'Drivers, board bring-up, application code and OTA update architecture for microcontroller-based products, built alongside the hardware.',
    problems: [
      'Your firmware engineer left, and nobody fully understands the code. The product works, mostly, and nobody wants to touch it.',
      "Boards are on order and there's no firmware plan. The hardware is moving and the code hasn't started.",
      "It works on the bench and fails in the field. Resets, lock-ups, corrupted data, or a device that can't recover from a power cut.",
      "There's no safe way to update devices. Or there is one, and it's one bad image away from bricking a fleet.",
      'The product can\'t be programmed at volume. Firmware loading, serial numbers and calibration are a laptop on the line.',
      "Your senior embedded role has been open for months. The date hasn't moved.",
    ],
    problemsNote: 'It\'s usually not your team\'s fault. Firmware effort is easy to underestimate when the scope is "just make it work". It\'s fixable.',
    scopeTitle: 'What we build',
    scopeIntro: '',
    scope: [
      'Drivers and board bring-up: getting a new board from first power-on to every peripheral working.',
      'The application on the board: the logic that makes the product do its job, on the microcontroller or processor you chose, or the one we help you choose.',
      'Communication: CAN, Ethernet, USB, RS-485, field buses and radio links.',
      'Bootloaders and over-the-air updates: a small, stable bootloader, A/B image slots, signed images, automatic rollback, power-fail safety and staged rollout across a fleet.',
      'Security on the device: keys kept in a secure element beside the controller, not in the application.',
      'Production programming: how firmware and per-unit data (serial number, calibration, keys) get into every unit, and how that is logged.',
    ],
    deliverables: [
      'A firmware architecture document: modules, interfaces, memory layout and the update design.',
      'Source code in your repository from day 1, with history.',
      'Build instructions that work on a clean machine.',
      'Bootloader and update design, including the recovery path.',
      'Test notes for bring-up and each delivered feature.',
      'A production programming procedure for your manufacturer.',
      'A full handover, verified on a clean machine, so your next engineer inherits a working system.',
    ],
    practice: [
      { h: 'Code starts before the boards arrive.', p: 'Architecture is agreed with the hardware design, so drivers and application code are underway when the first prototypes land, and bring-up is days of checking, not weeks of starting.' },
      { h: 'We choose the microcontroller for the product, not the prototype.', p: "Peripherals, memory headroom, power, security, toolchain, supply and lifecycle are all weighed before layout. Changing course at the MCU shortlist is cheap. Changing it after boards exist isn't." },
      { h: 'Every device must boot a known-good image.', p: 'Power can fail mid-download, mid-write or mid-reboot. Connectivity drops. An image can be corrupted. Our update designs assume all of that, so a device always comes back up and can try again.' },
      { h: "Nothing lives in one person's head.", p: 'Documentation is a deliverable at every gate, the code is in your repository from the first commit, and handover is checked on a clean machine.' },
    ],
    tools: [
      'Operating systems: bare-metal and RTOS-based designs.',
      'Debug and programming: SWD/JTAG access designed into the board and the production fixture.',
      'Regulated products: for medical and automotive firmware we work with traceability and documented process in mind.',
    ],
    engagements: [
      'Full firmware for a new product, on hardware we design or hardware you already have.',
      'Take over existing code after an engineer or contractor has left: review it, stabilise it, then carry it forward.',
      'Firmware and architecture review, with written findings.',
      "Add a safe update path to a product that doesn't have one.",
      'Extra firmware capacity for an existing team, with one accountable lead.',
    ],
    start: 'Send a brief and get a free First Look after a 30-minute call. If you need a full answer fast, the 5-Day Project Verdict gives you a skill and headcount gap map, ranked risks, a salvage-or-rebuild verdict on the existing code and a gate plan with fixed prices for the first gates. It costs €2,900 and is credited in full if your project starts with us within 45 days.',
    price,
    fit: [
      { html: '<a href="/services/pcb-design/">Hardware and PCB design</a>: pin assignments, peripherals, power modes and the programming interface are agreed with the board designer, so bring-up isn\'t a negotiation.' },
      { html: '<a href="/services/product-software/">Software and tools</a>: the device side and the app or tool side share one protocol specification, owned by one team.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: programming and debug access is planned into the enclosure and the production fixture.' },
    ],
    fitNote: 'Not sure where the problem sits, code, board or both? That is what the First Look is for.',
    notes: [
      { href: '/blog/firmware-architecture-ota-updates/', label: 'Firmware architecture for reliable OTA updates' },
      { href: '/blog/how-to-choose-a-microcontroller/', label: 'How to choose a microcontroller for a product (not a prototype)' },
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
    ],
    faqTitle: 'Questions about embedded firmware',
    faq: [
      { q: 'Can you take over firmware someone else wrote, with little or no documentation?', a: "Yes. That's one of the most common reasons teams call us. Send the code under NDA. We review it, tell you in writing what's sound and what isn't, and then document and carry it forward or rebuild the parts that need it." },
      { q: 'Do you only write firmware for hardware you design?', a: 'No. We write firmware for your existing boards too. Because hardware design sits in the same team, we can also spot and fix board-level causes of firmware problems.' },
      { q: 'Can you add over-the-air updates to an existing product?', a: 'Usually, yes, depending on flash space and the hardware. We design the bootloader, image slots, signing, rollback and power-fail behaviour so a failed update never leaves a device unusable, and we plan a staged rollout across your fleet.' },
      { q: 'Which microcontrollers and operating systems do you work with?', a: "We help you choose the microcontroller for the product's whole life: peripherals, memory headroom, power, security, toolchain, supply and lifecycle." },
      { q: 'How do you get firmware into production units?', a: 'We plan programming access on the board and in the fixture, define how per-unit data such as serial numbers, calibration and keys is generated, written and logged, and hand your manufacturer a written programming procedure.' },
      { q: 'Who owns the source code?', a: 'You do. We sign an NDA before you share anything, the code is in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.' },
      { q: 'What does firmware development cost?', a: 'Each gate gets a fixed price for a defined scope after the First Look or the Verdict. Hourly work applies only to changes you request and approve in writing. The 5-Day Project Verdict costs €2,900 and is credited in full if the project starts with us within 45 days.' },
    ],
    finalTitle: "Send us the code. We'll tell you what we see.",
    finalText: 'A short brief is enough. So is a repository nobody has touched since your engineer left. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'product-software',
    discipline: 'software',
    title: 'Device Software, Apps & Tools | Embedded Consultants',
    description:
      'Software around your hardware product: apps, configuration and test tools, and the link between device and user. Built with the firmware team.',
    crumb: 'Software',
    h1: 'The software around your product: tools, apps and the link.',
    lede: 'We build the software that surrounds a hardware product: the tools to configure, test and program it, the apps that talk to it, and the link between the device and the people and systems that use it. The same team writes the firmware, so both ends speak the same protocol.',
    serviceName: 'Device software, apps and tools',
    serviceDescription:
      'Software around a hardware product: apps, configuration and test tools, and the link between device and user, built with the firmware team.',
    problems: [
      'Only the original engineer can configure or update the device. The tool lives on one laptop.',
      "The app team and the firmware team don't speak the same language. Every release breaks something on the other side.",
      'Production test is a script and a hope. Your manufacturer needs a tool they can run, not instructions by email.',
      'The link to the device is unreliable. Pairing, provisioning or updates fail often enough that support notices.',
      "You're a software company adding a device. You know apps and systems, not what happens at the board end.",
    ],
    problemsNote: '',
    scopeTitle: 'What we build',
    scopeIntro: '',
    scope: [
      'Tools: configuration and service tools for your team and your field engineers, plus production test and programming tools for your manufacturer.',
      'Apps: applications that connect to your device, show its data and control it.',
      'The link: the communication protocol between the device and the app or system, pairing or provisioning, and the path that delivers firmware updates.',
    ],
    deliverables: [
      'Source code in your repository from day 1.',
      'A protocol specification shared by the firmware and the software, so both ends are built against one document.',
      'Build and release instructions that work on a clean machine.',
      'Production test and programming tools with an operator procedure for your manufacturer.',
      'Test notes for each delivered feature.',
      'A full handover, verified on a clean machine.',
    ],
    practice: [
      { h: 'One protocol, one owner.', p: "The device side and the software side are specified together and versioned together, so a firmware release and an app release don't surprise each other." },
      { h: 'Built against real hardware early.', p: 'Software is tested against prototypes as soon as they exist, not against a simulation that drifts from the real device.' },
      { h: 'Production tools are designed with the board.', p: 'Test points, programming access and the fixture are planned with the hardware team, and the test tool is built to match.' },
      { h: 'Updates are part of the design.', p: 'The software that delivers firmware updates follows the same rules as the firmware: signed images, rollback, and a device that always comes back up.' },
    ],
    tools: [
      'Connectivity: device links over the interfaces the hardware provides, such as USB, Ethernet, serial and radio.',
    ],
    engagements: [
      'Software for a new product, built alongside the firmware and hardware.',
      'Tools for an existing device: configuration, service or production test.',
      'Take over an app or tool after the original developer has left.',
      'Work with your app team: we own the device end and the protocol, you own the app.',
      'Extra capacity for an existing team, with one accountable lead.',
    ],
    start: startHw,
    price,
    fit: [
      { html: '<a href="/services/embedded-firmware/">Embedded firmware</a>: both ends of the link are written by one team against one protocol specification.' },
      { html: '<a href="/services/pcb-design/">Hardware and PCB design</a>: production test tools are planned with the test points and programming access on the board.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: test and programming fixtures are designed to match the tools that drive them.' },
    ],
    fitNote: '',
    notes: [
      { href: '/blog/firmware-architecture-ota-updates/', label: 'Firmware architecture for reliable OTA updates' },
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
    ],
    faqTitle: 'Questions about device software',
    faq: [
      { q: 'What does "software" cover at Embedded Consultants?', a: 'The software around a hardware product: tools to configure, service, test and program it, apps that talk to it, and the communication link between the device and its users or systems. Firmware on the device itself is covered by our embedded firmware work.' },
      { q: 'We already have an app team. Can you work with them?', a: 'Yes. We can own the device end and the protocol specification while your team owns the app, so both sides build against the same document.' },
      { q: 'Can you build production test tools for our manufacturer?', a: 'Yes. We plan test points and programming access with the board design, build the test and programming tool to match the fixture, and give your manufacturer a written operator procedure.' },
      { q: 'Who owns the code?', a: 'You do. We sign an NDA before you share anything, the code is in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.' },
    ],
    finalTitle: "Tell us what the device needs to talk to. We'll tell you what it takes.",
    finalText: 'A short brief is enough. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'mechanical-design',
    discipline: 'mechanical',
    title: 'Mechanical & Enclosure Design | Embedded Consultants',
    description:
      'Enclosure and mechanical design for electronics: fit, tolerances and the path to assembly, designed together with the PCB. NDA first. Free First Look.',
    crumb: 'Mechanical',
    h1: 'Enclosures designed with the board, not around it.',
    lede: 'We design the enclosure and mechanics of your electronic product: fit, tolerances and the path to assembly. The same team designs the PCB, so the board outline, connectors and keep-outs come from one source of truth, and the first assembled unit fits.',
    serviceName: 'Enclosure and mechanical design',
    serviceDescription:
      'Enclosure and mechanical design for electronics: fit, tolerances and the path to assembly, designed together with the PCB.',
    problems: [
      "The board and the enclosure were designed separately, and they don't fit. A connector sits a fraction of a millimetre off from its opening.",
      'Prototypes were hand-fitted. Three units went together on the bench, and production tolerances will break it.',
      'Nobody in-house owns mechanical design for electronics. Your team designs machines, or software, not housings for boards.',
      "There's no path to assembly. No drawings, no sequence, and parts that have to be fitted by hand.",
      'Your mechanical engineer left mid-project. The CAD exists, and nobody knows which version is right.',
    ],
    problemsNote: '',
    scopeTitle: 'What we design',
    scopeIntro: '',
    scope: [
      'Enclosures for electronic products, from handheld devices to equipment for the factory floor.',
      'Fit between the board and the housing: connectors, buttons, light pipes and screw bosses.',
      'Board outline and keep-outs, set together with the PCB design.',
      'Compact assemblies with stacked boards, where the mechanical envelope sets the board outline.',
      'The path to assembly: how the product goes together, in what order, and with what fixtures.',
    ],
    deliverables: [
      'Tolerance stack-ups for every interface between the board and the enclosure.',
      'A shared board outline and keep-out definition, used by both electrical and mechanical design.',
      'Assembly drawings and an assembly sequence.',
      'Prototype fit notes and the changes made after each build.',
      'A full handover, verified on a clean machine.',
    ],
    practice: [
      { h: 'One source of truth for the board outline.', p: 'Electrical and mechanical CAD share the outline, connector positions and keep-outs. When one changes, the other knows.' },
      { h: 'Tolerances before tooling.', p: 'We run a tolerance stack-up for every board–enclosure interface, using real tolerances for board outline, connector placement and material shrinkage, before anything is tooled.' },
      { h: 'Designed for the assembly sequence.', p: 'Every manual step is cost, cycle time and a new source of variation. We design so the product goes together in a clear order with as few manual steps as possible.' },
      { h: 'Gates, not guesswork.', p: 'Mechanical design follows the same gates as the electronics: architecture agreed first, then detailed design, prototype fit, validation and production files.' },
    ],
    engagements: [
      'An enclosure for a new product, designed together with the board.',
      'Redesign for production: from hand-fitted prototype to a design that assembles at volume.',
      'Fit review of existing CAD against the board design.',
      'Take over a mechanical design after an engineer or contractor has left.',
      'Extra mechanical capacity for an existing team, with one accountable lead.',
    ],
    start: startHw,
    price,
    fit: [
      { html: '<a href="/services/pcb-design/">Hardware and PCB design</a>: the board outline, connector positions and keep-outs are defined once and shared, so the board and the enclosure are designed for each other.' },
      { html: '<a href="/services/embedded-firmware/">Embedded firmware</a>: programming and debug access is planned into the enclosure and the production fixture.' },
      { html: '<a href="/services/product-software/">Software and tools</a>: test and programming fixtures are designed to match the tools that drive them.' },
    ],
    fitNote: '',
    notes: [
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
      { href: '/blog/medical-automotive-electronics-design/', label: 'Designing electronics for medical and automotive: what changes' },
    ],
    faqTitle: 'Questions about mechanical design',
    faq: [
      { q: 'Can you design an enclosure around a board we already have?', a: "Yes. We take your board's outline and connector positions as the starting point, check them against the enclosure, and tell you early if a small board change would make the mechanics simpler or cheaper." },
      { q: 'Why design the enclosure and the PCB together?', a: 'Because most fit problems sit at the interface: connectors, buttons, light pipes and screw bosses. When one team owns both, the board outline and keep-outs come from one source of truth, and tolerance stack-ups are done before tooling, not after the first production run.' },
      { q: 'Can you make our hand-fitted prototype ready for production?', a: 'Yes. We run tolerance stack-ups on every board–enclosure interface, adjust the design for the assembly sequence, and produce the drawings and files your manufacturer needs.' },
      { q: 'Who owns the CAD files?', a: 'You do. We sign an NDA before you share anything, the files are in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.' },
    ],
    finalTitle: "Send us the CAD and the board. We'll tell you what we see.",
    finalText: 'A short brief is enough. So are half-finished files. We reply within one business day and sign an NDA before you share anything confidential.',
  },
];
