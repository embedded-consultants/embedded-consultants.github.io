---
title: "Writing Hardware Requirements for an Electronics Product Before Design Starts"
description: "How to write hardware requirements for an electronics product: functions, interfaces, power, environment, mechanical limits, compliance, production and test, written so they can be verified."
date: 2026-12-29T08:00:00+01:00
category: "process"
metaTitle: "Hardware Requirements for an Electronics Product"
ogImage: "/blog/og/hardware-requirements.png"
author: "Embedded Consultants Engineering Team"
tags: ["requirements", "process", "hardware", "product development"]
definition: "A hardware requirements specification is a written, agreed description of what an electronics product must do and the constraints it must meet, covering functions, interfaces, power, environment, mechanics, compliance, cost and production, with each requirement stated so that it can be verified."
takeaways:
  - "Requirements turn assumptions into written, agreed statements that design and review can be checked against."
  - "Each requirement should be clear, verifiable and free of design solutions unless the solution is a real constraint."
  - "Cover more than functions: interfaces, power, environment, mechanics, compliance, production, test and supply."
  - "Record open questions and assumptions explicitly, so they are resolved rather than guessed."
  - "Keep requirements under version control and update them when decisions change."
faq:
  - q: "Why write hardware requirements?"
    a: "Without written requirements, each engineer fills gaps with assumptions, and disagreements appear late, often at integration or testing. Written requirements give the team a shared reference for design decisions, reviews and verification."
  - q: "How detailed should hardware requirements be?"
    a: "Detailed enough that the design can be checked against them, without dictating the design unnecessarily. A requirement should say what is needed and how it will be verified, not how to implement it, unless a specific implementation is a genuine constraint."
  - q: "What makes a requirement verifiable?"
    a: "It states a measurable or observable condition and how it will be checked, such as by test, inspection, analysis or demonstration. Words like fast, robust or user-friendly are not verifiable until they are defined."
  - q: "Do requirements change during a project?"
    a: "Often, yes. What matters is that changes are recorded, reviewed for their impact on design, schedule and cost, and communicated to everyone affected."
---
Hardware requirements should be written and agreed before design starts, as clear statements of what the product must do and the constraints it must meet, each one verifiable. When requirements live only in conversations, each person fills the gaps differently: one assumes a battery life target, another a different enclosure size, a third a market nobody confirmed. The differences surface at integration, when changing them is expensive.

Here is a practical structure.

## What belongs in a hardware requirements specification?

A useful specification covers the whole product, not only its electronics functions:

- **Purpose and users:** what the product is for, who uses and installs it, and where
- **Functions:** what it must measure, control, display, communicate or store
- **Interfaces:** connectors, buses, wireless links, user controls and indicators
- **Power:** sources, voltage ranges, consumption targets and battery behavior
- **Environment:** temperature, humidity, ingress protection, vibration and chemicals
- **Mechanical:** size limits, mounting, enclosure constraints and materials
- **Compliance:** target markets and applicable standards
- **Production and test:** expected volumes, assembly constraints and test needs
- **Supply and lifetime:** product life, availability and service
- **Cost targets,** where they constrain design choices

## Write requirements that can be verified

A good requirement is:

- **Clear:** one statement, one meaning
- **Verifiable:** it can be checked by test, inspection, analysis or demonstration
- **Necessary:** it reflects a real need
- **Solution-free,** unless the solution is a real constraint, such as compatibility with existing equipment

Compare:

- Weak: "The device should have long battery life."
- Stronger: "The device shall operate for the defined usage profile on one battery charge or set of batteries, verified by measurement on production-intent hardware."

Replace vague words with conditions that can be checked. Where a number is not yet known, record it as an open question rather than inventing one.

## Separate needs from solutions

Stakeholders often express needs as solutions: "use this processor" or "make it wireless." Ask what need sits behind the solution. Sometimes the solution is a genuine constraint, for example compatibility with an existing system. Sometimes it limits options unnecessarily. Record the need, and note the proposed solution separately.

Architecture decisions, such as [SoM vs custom board](/blog/som-vs-custom-processor-module/) or [how to choose a microcontroller](/blog/how-to-choose-a-microcontroller/), should follow from the requirements, not precede them.

## Include interfaces early

Interfaces connect the product to the outside world and to other parts of the system. Define:

- Electrical characteristics and protocols
- Connector types and pinouts, where fixed by existing equipment
- Cable lengths and environments
- Isolation or protection needs

Interface requirements drive much of the schematic. See [isolation in industrial interfaces](/blog/isolation-in-industrial-interfaces/) and our guide to [connector and cable selection](/blog/connector-and-cable-selection-electronics/).

## Include environment and mechanics

Environmental and mechanical requirements often arrive late, after the board is designed. Include them from the start:

- Operating and storage temperature ranges
- Ingress protection requirements
- Mounting and installation
- Size and weight limits
- Materials or finish requirements

These feed directly into enclosure and thermal decisions, covered in [enclosure constraints before the next PCB spin](/blog/enclosure-constraints-before-next-pcb-spin/) and [thermal management in electronics](/blog/thermal-management-electronics-design/).

## Include compliance, production and supply

- **Compliance:** target markets and standards, which become design constraints, as described in [certification-ready electronics design](/blog/certification-ready-electronics-design/)
- **Production:** expected volumes, assembly technology and test approach, linked to [production testing](/blog/production-test-strategy-electronics/) and [DFM](/blog/dfm-pitfalls-prototype-to-mass-production/)
- **Supply:** product lifetime and component availability, linked to [component obsolescence](/blog/component-obsolescence-industrial-electronics/)

## Track assumptions and open questions

Every project has unknowns. List them:

- Assumptions made to proceed
- Open questions, with an owner and a date to resolve them
- Decisions taken, with the reason

This list prevents assumptions from silently becoming requirements.

## Keep requirements under control

- Give each requirement an identifier
- Store the specification in version control or a controlled document system
- Review changes for impact on design, schedule, cost and compliance
- Trace requirements to verification, so each one is checked before release

Verification across development stages is described in [EVT, DVT and PVT](/blog/hardware-prototype-to-production-evt-dvt-pvt/), and reviews against requirements in our [PCB design review checklist](/blog/pcb-design-review-checklist/).

## A requirements checklist

- Purpose, users and installation defined
- Functions listed and verifiable
- Interfaces defined, including electrical and mechanical details
- Power sources and consumption targets defined
- Environment and mechanical limits defined
- Target markets and standards identified
- Production, test, supply and lifetime considered
- Assumptions and open questions recorded
- Requirements versioned and traced to verification

## How we help

Embedded Consultants turns product ideas into written requirements and designs across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the requirements, risks and gaps.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
