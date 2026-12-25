import type { FaqItem } from './home';

export interface DisciplinePage {
  slug: string;
  discipline: 'hardware' | 'firmware' | 'software' | 'mechanical';
  title: string;
  description: string;
  crumb: string;
  h1: string;
  lede: string;
  geoAnswer: string;
  scopeTable: { phase: string; deliverables: string; inputs: string }[];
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
const priceWithLength = `${price} Whole-product projects typically run 6 to 12 months.`;
const startHw =
  'Send a brief and get a free First Look after a 30-minute call. If you need a full answer fast, the 5-Day Project Verdict gives you a skill and headcount gap map, ranked risks, a salvage-or-rebuild verdict on existing work and a gate plan with fixed prices for the first gates. It costs €2,900.';

export const disciplinePages: DisciplinePage[] = [
  {
    slug: 'pcb-design',
    discipline: 'hardware',
    title: 'PCB Design Services & Hardware Development | Embedded Consultants',
    description:
      'PCB design services: architecture, schematic, part choice and layout, reviewed for power, signals, EMC and assembly. NDA first. Free First Look.',
    crumb: 'Hardware & PCB',
    h1: 'Hardware and PCB design, from block diagram to factory files.',
    lede: 'We design the electronics of your product: architecture, part choice, schematic and PCB layout, reviewed for power, signals, EMC and assembly. The same team writes the firmware and designs the enclosure, so the board fits the rest of the product the first time it is assembled. Send a brief and, after a free 30-minute call, you get a written First Look within one business day.',
    geoAnswer:
      'PCB design services cover architecture, schematic capture, part selection, and board layout, reviewed for power, signal integrity, EMC, and assembly. Clients receive schematic and layout files, a lifecycle-checked BOM, fabrication and assembly outputs, and review records. Engage this service for a new board, a design review before fab, a takeover of unfinished hardware, or a prototype-to-production redesign.',
    scopeTable: [
      {
        phase: 'Architecture',
        deliverables: 'Block diagram and agreed key parts before detailed design.',
        inputs: 'Product requirements, interfaces, power budget, and volume targets.',
      },
      {
        phase: 'Schematic',
        deliverables: 'Schematic with explained part choices and review findings.',
        inputs: 'Architecture, datasheets, and any existing design files.',
      },
      {
        phase: 'PCB layout',
        deliverables: 'Layout reviewed for power, signals, EMC, and assembly.',
        inputs: 'Released schematic, stack-up, and enclosure keep-outs.',
      },
      {
        phase: 'Release package',
        deliverables: 'BOM, fab files, assembly drawings, and factory notes.',
        inputs: 'Manufacturer rules, test access, and programming needs.',
      },
      {
        phase: 'Bring-up',
        deliverables: 'Prototype bring-up notes and recorded design changes.',
        inputs: 'Assembled boards, firmware plan, and a test checklist.',
      },
    ],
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
      'Native design files in your repository from day 1. We work in Altium Designer and KiCad, or in your tool if we agree that at the start, and we deliver every file needed, from Gerbers to mechanical data.',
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
      'Design tools: Altium Designer and KiCad. We can work in your tool, which we agree at the start.',
      'Footprints follow the IPC standard.',
      'We take your product through EMC and certification testing at an accredited lab and manage the process for you.',
      'In-house soldering for testing and small batches, and the debugging gear a board needs.',
      'We take care of shipping and logistics.',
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
    price: priceWithLength,
    fit: [
      { html: '<a href="/services/embedded-firmware/">Embedded firmware</a>: pin assignments, peripherals and the programming interface are chosen with the firmware team, and code is underway before the first boards arrive.' },
      { html: '<a href="/services/embedded-software/">Embedded software consulting</a>: architecture, RTOS or embedded Linux, protocol stacks and CI are planned with the board, so software is not waiting on a finished schematic.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: the board outline, keep-outs and connector positions are shared with the enclosure design from one source of truth, so the first assembled unit fits.' },
      { html: '<a href="/services/#software">Apps and connectivity</a>: the production test and programming tools are planned with the test points on the board.' },
    ],
    fitNote: 'Not sure which disciplines you need? That is what the First Look is for.',
    notes: [
      { href: '/blog/pcb-design-review-checklist/', label: 'The PCB design review checklist we use before every release' },
      { href: '/blog/emc-pre-compliance-testing/', label: 'EMC pre-compliance testing: find failures before the lab does' },
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
      { href: '/guides/two-layer-vs-four-layer-pcb/', label: 'Two-layer vs four-layer PCB: how to choose the stack-up' },
      { href: '/guides/rigid-vs-flex-vs-rigid-flex-pcb/', label: 'Rigid vs flex vs rigid-flex PCB: which one the product needs' },
    ],
    faqTitle: 'Questions about PCB design',
    faq: [
      { q: 'What do your PCB design services include?', a: 'Architecture and block diagram, part choice, schematic and PCB layout, reviewed for power, signals, EMC and assembly. We also prepare the BOM and the fabrication and assembly package, support prototype bring-up, and take the design through to production files.' },
      { q: 'Can you review our schematic or layout before we send it to fab?', a: 'Yes. We review the schematic, the layout and the release package in stages and give you written findings, each with a clear fix. A review before release is one of the cheapest points in a project to change course.' },
      { q: 'Can you take over a board design another engineer or contractor started?', a: "Yes. Send the files under NDA. The First Look or the 5-Day Project Verdict will tell you what to keep, what to fix and what to redo before more money goes in." },
      { q: 'Which EDA tools do you use?', a: 'Altium Designer and KiCad. We can work in your tool, which we agree at the start, and we deliver every file needed, from Gerbers to mechanical data.' },
      { q: 'Do you handle certification?', a: 'We take your product through EMC and certification testing at an accredited lab and manage the process for you.' },
      { q: 'Who owns the design files?', a: 'You do. We sign an NDA before you share anything, the files are in your repository from day 1, and at the end you receive the full handover package, verified on a clean machine.' },
      { q: 'What does a board design cost?', a: 'It depends on the scope, so each gate gets a fixed price for a defined scope after the First Look or the Verdict. Hourly work applies only to changes you request and approve in writing. Whole-product projects typically run 6 to 12 months. The 5-Day Project Verdict costs €2,900.' },
    ],
    finalTitle: "Send us the schematic. We'll tell you what we see.",
    finalText: 'A short brief is enough. So are half-finished files. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'embedded-firmware',
    discipline: 'firmware',
    title: 'Embedded Firmware Development & Consulting | Embedded Consultants',
    description:
      'Embedded firmware development: drivers, board bring-up, application code and safe OTA updates, built alongside the hardware. NDA first. Free First Look.',
    crumb: 'Embedded firmware',
    h1: 'Embedded firmware, from first bring-up to field updates.',
    lede: 'We write the embedded software and firmware that runs on your board: drivers, bring-up, the application, and the bootloader and update path that keep devices working in the field. The same team designs the hardware, so firmware starts before the first boards arrive. Send a brief and, after a free 30-minute call, you get a written First Look within one business day.',
    geoAnswer:
      'Embedded firmware development covers drivers, board bring-up, the application on the microcontroller, bootloaders, and over-the-air updates. Clients receive source code in their repository, architecture and update documentation, build instructions, and a production programming procedure. Engage this service when firmware must start with the hardware, when existing code needs a takeover, or when devices need a safe field-update path.',
    scopeTable: [
      {
        phase: 'Architecture',
        deliverables: 'Firmware architecture: modules, interfaces, memory, and update design.',
        inputs: 'Board architecture, MCU choice, and product behaviour requirements.',
      },
      {
        phase: 'Bring-up and drivers',
        deliverables: 'Working peripherals, driver code, and bring-up test notes.',
        inputs: 'Prototype boards, pin map, and debug or programming access.',
      },
      {
        phase: 'Application firmware',
        deliverables: 'Application source in the client repository, with build instructions.',
        inputs: 'Product logic, protocols, and timing or power constraints.',
      },
      {
        phase: 'Bootloader and OTA',
        deliverables: 'Update path with signing, rollback, and power-fail recovery.',
        inputs: 'Flash layout, connectivity, and fleet-update requirements.',
      },
      {
        phase: 'Production programming',
        deliverables: 'Written programming procedure for serial numbers, calibration, and keys.',
        inputs: 'Factory flow, fixture access, and per-unit data rules.',
      },
    ],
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
      'Microcontrollers: mostly Espressif, STM32, Microchip, GigaDevice and Nordic.',
      'Operating systems: bare-metal designs, mostly FreeRTOS, plus Zephyr. Embedded Linux is in scope.',
      'Languages: C and C++.',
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
    start: 'Send a brief and get a free First Look after a 30-minute call. If you need a full answer fast, the 5-Day Project Verdict gives you a skill and headcount gap map, ranked risks, a salvage-or-rebuild verdict on the existing code and a gate plan with fixed prices for the first gates. It costs €2,900.',
    price: priceWithLength,
    fit: [
      { html: '<a href="/services/pcb-design/">Hardware and PCB design</a>: pin assignments, peripherals, power modes and the programming interface are agreed with the board designer, so bring-up isn\'t a negotiation.' },
      { html: '<a href="/services/embedded-software/">Embedded software consulting</a>: when the work is architecture, RTOS or embedded Linux, protocol stacks, CI or an inherited codebase, that engagement sits beside the firmware on the board.' },
      { html: '<a href="/services/#software">Apps and connectivity</a>: the device side and the app or tool side share one protocol specification, owned by one team.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: programming and debug access is planned into the enclosure and the production fixture.' },
    ],
    fitNote: 'Not sure where the problem sits, code, board or both? That is what the First Look is for.',
    notes: [
      { href: '/blog/firmware-architecture-ota-updates/', label: 'Firmware architecture for reliable OTA updates' },
      { href: '/blog/how-to-choose-a-microcontroller/', label: 'How to choose a microcontroller for a product (not a prototype)' },
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
      { href: '/guides/what-is-a-watchdog-timer/', label: 'What a watchdog timer does in embedded systems' },
      { href: '/guides/bluetooth-low-energy-vs-wifi-vs-lorawan/', label: 'Bluetooth Low Energy vs Wi-Fi vs LoRaWAN' },
      { href: '/guides/spi-vs-i2c-vs-uart/', label: 'SPI vs I2C vs UART: choosing a serial interface' },
    ],
    faqTitle: 'Questions about embedded firmware',
    faq: [
      { q: 'Can you take over firmware someone else wrote, with little or no documentation?', a: "Yes. That's one of the most common reasons teams call us. Send the code under NDA. We review it, tell you in writing what's sound and what isn't, and then document and carry it forward or rebuild the parts that need it." },
      { q: 'Do you only write firmware for hardware you design?', a: 'No. We write firmware for your existing boards too. Because hardware design sits in the same team, we can also spot and fix board-level causes of firmware problems.' },
      { q: 'Can you add over-the-air updates to an existing product?', a: 'Usually, yes, depending on flash space and the hardware. We design the bootloader, image slots, signing, rollback and power-fail behaviour so a failed update never leaves a device unusable, and we plan a staged rollout across your fleet.' },
      { q: 'Which microcontrollers and operating systems do you work with?', a: "Mostly Espressif, STM32, Microchip, GigaDevice and Nordic, on bare metal, FreeRTOS or Zephyr, and on embedded Linux. We also help you choose the microcontroller for the product's whole life: peripherals, memory headroom, power, security, toolchain, supply and lifecycle." },
      { q: 'How do you get firmware into production units?', a: 'We plan programming access on the board and in the fixture, define how per-unit data such as serial numbers, calibration and keys is generated, written and logged, and hand your manufacturer a written programming procedure.' },
      { q: 'Who owns the source code?', a: 'You do. We sign an NDA before you share anything, the code is in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.' },
      { q: 'What does firmware development cost?', a: 'Each gate gets a fixed price for a defined scope after the First Look or the Verdict. Hourly work applies only to changes you request and approve in writing. Whole-product projects typically run 6 to 12 months. The 5-Day Project Verdict costs €2,900.' },
    ],
    finalTitle: "Send us the code. We'll tell you what we see.",
    finalText: 'A short brief is enough. So is a repository nobody has touched since your engineer left. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'embedded-software',
    discipline: 'software',
    title: 'Embedded Software Consulting & Development | Embedded Consultants',
    description:
      'Embedded software consulting: bare-metal, RTOS, embedded Linux, drivers, communication stacks, OTA and production testing. NDA first. Free First Look.',
    crumb: 'Embedded software',
    h1: 'Embedded software consulting and development.',
    lede: 'We design and write the embedded software that runs on your product: architecture, bare-metal and RTOS firmware, embedded Linux board bring-up and BSP or driver work, communication protocols and SDKs, OTA updates and security hardening, and automated testing with CI. The same team designs the hardware, so software starts from the board architecture rather than from a finished prototype. Send a brief and, after a free 30-minute call, you get a written First Look within one business day.',
    geoAnswer:
      'Embedded software consulting covers architecture, bare-metal and RTOS firmware, embedded Linux bring-up and BSP or driver work, communication stacks, OTA and security, and automated testing with CI. Clients receive source, architecture notes, a clean-machine build, protocol documentation, and a production test procedure. Engage this service for new device software, Linux bring-up on a custom board, CI and test gaps, or takeover of an inherited codebase.',
    scopeTable: [
      {
        phase: 'Software architecture',
        deliverables: 'Modules, interfaces, boot flow, and the RTOS or Linux choice with the reason.',
        inputs: 'Product requirements, hardware constraints, and maintenance needs.',
      },
      {
        phase: 'Bare-metal or RTOS',
        deliverables: 'Scheduled or main-loop firmware with timing, memory, and recovery notes.',
        inputs: 'MCU selection, peripherals, and real-time behaviour.',
      },
      {
        phase: 'Embedded Linux',
        deliverables: 'Bootloader, kernel, device tree, root filesystem, BSP, and driver notes.',
        inputs: 'Custom board, boot media, and the vendor or in-house BSP.',
      },
      {
        phase: 'Protocols and OTA',
        deliverables: 'Device protocol notes, signed updates, rollback, and a recovery path.',
        inputs: 'Link requirements, fleet size, and security constraints.',
      },
      {
        phase: 'CI and production test',
        deliverables: 'Clean-machine build, automated tests, and a factory test procedure.',
        inputs: 'Repository, fixtures, and the checks the line must run.',
      },
    ],
    serviceName: 'Embedded software consulting',
    serviceDescription:
      'Embedded software architecture, bare-metal and RTOS firmware, embedded Linux BSP and driver work, communication stacks, OTA updates, security hardening and production testing.',
    problems: [
      'Your embedded software engineer left, and the architecture lives in one person\'s head. The product still ships, and nobody wants to change the code.',
      'The board is moving and the software plan is not. Bare-metal, an RTOS or embedded Linux has not been decided, and bring-up has no owner.',
      'Linux boots on the evaluation kit and fails on your board. Device tree, clocks, storage or a driver is wrong, and nobody has a clean BSP.',
      'Devices cannot be updated safely, or the update path has no signing, rollback or recovery. A failed download leaves a unit that will not boot.',
      'There is no automated test or CI. Every release is a laptop, a debugger and a checklist that lives in a chat thread.',
      'You inherited a codebase from a contractor. It works on the bench, the build is undocumented, and production test is still manual.',
    ],
    problemsNote:
      'It\'s usually not your team\'s fault. Embedded software scope is easy to underestimate when the brief is "make the device work". It\'s fixable.',
    scopeTitle: 'What we build',
    scopeIntro: '',
    scope: [
      'Embedded software architecture: modules, interfaces, memory and storage layout, boot flow, and the split between board support, drivers and the application.',
      'Bare-metal and RTOS firmware: main-loop or scheduled designs on the microcontroller the product needs, with timing, memory and recovery written down.',
      'Embedded Linux board bring-up: bootloader, kernel, device tree and root filesystem on your hardware, not only on a vendor kit.',
      'BSP and driver work: the board support package, peripheral drivers and the changes needed when a part, pinout or memory map moves.',
      'Communication protocols and SDKs: CAN, Ethernet, USB, RS-485, field buses and radio links, plus the device-side protocol the app, tool or backend will speak.',
      'OTA updates and security hardening: signed images, rollback, power-fail safety, key storage and a recovery path that leaves the device bootable.',
      'Automated testing, CI and production testing: builds on a clean machine, tests that run without a person watching a serial console, and a written procedure for the line.',
      'Takeover and stabilisation of inherited codebases: review, document, fix the parts that block shipping, then carry the rest forward.',
    ],
    deliverables: [
      'An embedded software architecture document: modules, interfaces, boot and update design, and the RTOS or Linux choice with the reason.',
      'Source code in your repository from day 1, with history.',
      'Build instructions and CI that work on a clean machine.',
      'BSP, device tree and driver notes for embedded Linux boards, or the equivalent bring-up notes for a microcontroller.',
      'Protocol and SDK notes for the links the product uses.',
      'OTA, signing and recovery design, including what happens when power fails mid-update.',
      'Automated tests and a production test procedure your manufacturer can run.',
      'A full handover, verified on a clean machine, so your next engineer inherits a working system.',
    ],
    practice: [
      {
        h: 'Architecture is agreed before the first large block of code.',
        p: 'Boot flow, interfaces, storage and the update path are written down with the hardware design. Changing that on paper is cheap. Changing it after devices are in the field is not.',
      },
      {
        h: 'We choose bare-metal, an RTOS or embedded Linux for the product.',
        p: 'Timing, memory, drivers, networking, update size and the team that will maintain the code all weigh in. The choice is recorded, including why the other options were not used.',
      },
      {
        h: 'Every device must boot a known-good image.',
        p: 'Power can fail mid-download, mid-write or mid-reboot. Connectivity drops. An image can be corrupted. Our update designs assume all of that, so a device always comes back up and can try again.',
      },
      {
        h: 'The build and the tests are part of the deliverable.',
        p: 'A repository that only builds on one laptop is not a handover. CI, a clean-machine build and automated tests are how the next engineer, or your factory, knows the software still works.',
      },
    ],
    tools: [
      'Microcontrollers: mostly Espressif, STM32, Microchip, GigaDevice and Nordic.',
      'Operating systems: bare-metal designs, FreeRTOS and Zephyr, and embedded Linux with a board support package.',
      'Languages: C and C++ on the device. Host-side test and production tools as the product needs them.',
      'Debug and programming: SWD/JTAG access designed into the board and the production fixture.',
      'Regulated products: for medical and automotive software we work with traceability and documented process in mind.',
    ],
    engagements: [
      'Full embedded software for a new product, on hardware we design or hardware you already have.',
      'Take over an inherited codebase: review it, stabilise it, then carry it forward or rebuild the parts that need it.',
      'Embedded Linux bring-up, BSP and driver work on a custom board.',
      'Add a safe OTA path, security hardening, automated tests or CI to a product that does not have them.',
      'Extra embedded software capacity alongside an in-house team, with one accountable lead.',
    ],
    start:
      'Send a brief and get a free First Look after a 30-minute call. If you need a full answer fast, the 5-Day Project Verdict gives you a skill and headcount gap map, ranked risks, a salvage-or-rebuild verdict on the existing code and a gate plan with fixed prices for the first gates. It costs €2,900.',
    price: priceWithLength,
    fit: [
      { html: '<a href="/services/embedded-firmware/">Embedded firmware</a>: microcontroller bring-up, drivers, bootloaders and production programming sit next to the wider software architecture, RTOS or Linux work, and CI.' },
      { html: '<a href="/services/pcb-design/">Hardware and PCB design</a>: pin assignments, boot media, memory and the programming interface are agreed with the board designer before software depends on them.' },
      { html: '<a href="/services/#software">Apps and connectivity</a>: the device protocol and the app or tool share one specification. We do not take standalone app projects; the focus is the device and what it needs to ship.' },
      { html: '<a href="/services/mechanical-design/">Mechanical design</a>: programming, debug and production-test access is planned into the enclosure and the fixture.' },
    ],
    fitNote: 'Not sure whether the gap is firmware, Linux, test or the board? That is what the First Look is for.',
    notes: [
      { href: '/guides/bare-metal-vs-rtos/', label: 'Bare-metal vs RTOS: how to choose for embedded firmware' },
      { href: '/guides/spi-vs-i2c-vs-uart/', label: 'SPI vs I2C vs UART: choosing a serial interface' },
      { href: '/guides/what-is-a-watchdog-timer/', label: 'What a watchdog timer does in embedded systems' },
      { href: '/guides/bluetooth-low-energy-vs-wifi-vs-lorawan/', label: 'Bluetooth Low Energy vs Wi-Fi vs LoRaWAN' },
      { href: '/blog/firmware-architecture-ota-updates/', label: 'Firmware architecture for reliable OTA updates' },
      { href: '/blog/salvage-or-rebuild-inherited-firmware-and-pcbs/', label: 'Salvage or rebuild inherited firmware and PCBs' },
      { href: '/services/embedded-firmware/', label: 'Embedded firmware development and consulting' },
    ],
    faqTitle: 'Questions about embedded software consulting',
    faq: [
      {
        q: 'What is the difference between an embedded software engagement and a firmware engagement?',
        a: 'Firmware work is usually the code closest to the microcontroller: bring-up, drivers, the application on the board, bootloaders and production programming. Embedded software consulting covers that work and the wider device software around it: architecture, RTOS or embedded Linux, BSP and drivers, protocol stacks and SDKs, OTA and security, automated testing and CI, and taking over an inherited codebase. Many products need both, and one team can own the lot.',
      },
      {
        q: 'Can you work alongside our in-house team?',
        a: 'Yes. We plug in for a defined gap: architecture, Linux bring-up, a protocol stack, the update path, CI, or extra capacity while you hire. Your engineers keep access to the repository from day 1, and one lead on our side stays accountable for the gates we own.',
      },
      {
        q: 'Will you hand over clean source, documentation and CI?',
        a: 'Yes. Source is in your repository from day 1. Documentation is a deliverable at every gate. Build instructions and CI have to work on a clean machine, and the handover is checked that way, so the next engineer is not dependent on a laptop that leaves with us.',
      },
      {
        q: 'When do you use embedded Linux, and when an RTOS?',
        a: 'An RTOS fits a microcontroller that needs scheduled tasks, modest memory and tight timing. Embedded Linux fits a processor that needs a richer network stack, filesystems, existing userspace software or a vendor BSP, at the cost of boot time, memory and a larger update. We choose from the product requirements and write the reason down. Bare-metal remains the right answer when the work is a few predictable tasks.',
      },
      {
        q: 'Can you take over embedded software someone else wrote, with little or no documentation?',
        a: 'Yes. Send the repository under NDA. We review it, tell you in writing what is sound and what is not, then document and carry it forward or rebuild the parts that block shipping.',
      },
      {
        q: 'Who owns the source code?',
        a: 'You do. We sign an NDA before you share anything, the code is in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.',
      },
      {
        q: 'What does embedded software consulting cost?',
        a: 'Each gate gets a fixed price for a defined scope after the First Look or the Verdict. Hourly work applies only to changes you request and approve in writing. Whole-product projects typically run 6 to 12 months. The 5-Day Project Verdict costs €2,900.',
      },
    ],
    finalTitle: "Send us the repository. We'll tell you what we see.",
    finalText:
      'A short brief is enough. So is a codebase nobody has built since your engineer left. We reply within one business day and sign an NDA before you share anything confidential.',
  },
  {
    slug: 'mechanical-design',
    discipline: 'mechanical',
    title: 'Mechanical & Enclosure Design | Embedded Consultants',
    description:
      'Enclosure and mechanical design for electronics: fit, tolerances and the path to assembly, designed together with the PCB. NDA first. Free First Look.',
    crumb: 'Mechanical',
    h1: 'Enclosures designed with the board, not around it.',
    lede: 'We design the enclosure and mechanics of your electronic product: fit, tolerances and the path to assembly. The same team designs the PCB, so the board outline, connectors and keep-outs come from one source of truth, and the first assembled unit fits. Send a brief and, after a free 30-minute call, you get a written First Look within one business day.',
    geoAnswer:
      'Mechanical enclosure design covers housings for electronic products, board-to-enclosure fit, tolerances, and the assembly sequence. Clients receive CAD files, tolerance stack-ups, a shared board outline and keep-out definition, and assembly drawings. Engage this service when the enclosure must be designed with the PCB, when a hand-fitted prototype must become a production assembly, or when existing CAD needs a fit review.',
    scopeTable: [
      {
        phase: 'Enclosure architecture',
        deliverables: 'Housing concept, board outline, connector positions, and keep-outs.',
        inputs: 'Product envelope, PCB outline, and environmental requirements.',
      },
      {
        phase: 'Detailed CAD',
        deliverables: 'Enclosure CAD in the client repository, with fit-critical interfaces.',
        inputs: 'Board 3D data, buttons, light pipes, and sealing needs.',
      },
      {
        phase: 'Tolerances',
        deliverables: 'Stack-ups for every board-to-enclosure interface before tooling.',
        inputs: 'Board, connector, and material tolerances.',
      },
      {
        phase: 'Assembly path',
        deliverables: 'Assembly drawings and a documented assembly sequence.',
        inputs: 'Target process: injection molding, 3D printing, or CNC.',
      },
      {
        phase: 'Prototype fit',
        deliverables: 'Fit notes and the CAD changes made after each build.',
        inputs: 'Prototype housings, assembled boards, and factory feedback.',
      },
    ],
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
      'Enclosure CAD in your repository from day 1, mostly in Fusion 360 or AutoCAD.',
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
    tools: [
      'Design tools: mostly Fusion 360 and AutoCAD.',
      'We design mainly for injection molding, 3D printing and CNC machining.',
      'Prototypes are made through fast, low-cost fabrication partners.',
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
      { html: '<a href="/services/embedded-software/">Embedded software consulting</a>: software architecture, update path and production test follow the same product constraints as the enclosure and the fixture.' },
      { html: '<a href="/services/#software">Apps and connectivity</a>: test and programming fixtures are designed to match the tools that drive them.' },
    ],
    fitNote: '',
    notes: [
      { href: '/blog/dfm-pitfalls-prototype-to-mass-production/', label: 'From prototype to mass production: 9 DFM pitfalls that cost months' },
      { href: '/blog/medical-automotive-electronics-design/', label: 'Designing electronics for medical and automotive: what changes' },
      { href: '/guides/what-is-an-ip-rating/', label: 'What an IP rating means for electronics enclosures' },
      { href: '/guides/electronics-enclosure-materials-plastic-vs-metal/', label: 'Plastic vs metal enclosures: how to choose' },
    ],
    faqTitle: 'Questions about mechanical design',
    faq: [
      { q: 'Can you design an enclosure around a board we already have?', a: "Yes. We take your board's outline and connector positions as the starting point, check them against the enclosure, and tell you early if a small board change would make the mechanics simpler or cheaper." },
      { q: 'Why design the enclosure and the PCB together?', a: 'Because most fit problems sit at the interface: connectors, buttons, light pipes and screw bosses. When one team owns both, the board outline and keep-outs come from one source of truth, and tolerance stack-ups are done before tooling, not after the first production run.' },
      { q: 'Which manufacturing processes do you design for?', a: 'Mainly injection molding, 3D printing and CNC machining. Prototypes are made through fast, low-cost fabrication partners.' },
      { q: 'Can you make our hand-fitted prototype ready for production?', a: 'Yes. We run tolerance stack-ups on every board–enclosure interface, adjust the design for the assembly sequence, and produce the drawings and files your manufacturer needs.' },
      { q: 'Who owns the CAD files?', a: 'You do. We sign an NDA before you share anything, the files are in your repository from day 1, and at the end you receive the full handover, verified on a clean machine.' },
    ],
    finalTitle: "Send us the CAD and the board. We'll tell you what we see.",
    finalText: 'A short brief is enough. So are half-finished files. We reply within one business day and sign an NDA before you share anything confidential.',
  },
];
