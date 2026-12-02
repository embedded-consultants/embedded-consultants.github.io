---
title: "10 Risks We Look For in a Hardware Project Review"
description: "The ten risks a hardware project review should check: requirements, architecture, supply, power, EMC, firmware, test, mechanical fit, certification and team continuity."
date: 2026-12-14T08:00:00+01:00
category: "strategy"
metaTitle: "10 Risks in a Hardware Project Review"
ogImage: "/blog/og/project-review-risks.png"
author: "Embedded Consultants Engineering Team"
tags: ["strategy", "design review", "risk", "hardware"]
definition: "A hardware project review is a structured assessment of a product's requirements, design, supply, compliance, firmware, test and team, aimed at finding and ranking the risks most likely to delay or derail the project."
takeaways:
  - "Most project damage comes from a short list of risks that can be checked early: unclear requirements, single-source parts, late compliance work, missing test and key-person dependence."
  - "Rank risks by likelihood, impact and how early they can be retired, not only by how worrying they sound."
  - "Each risk should end in an action, an owner and a date, or a conscious decision to accept it."
  - "A review is most valuable before large spending: before layout is frozen, before tooling and before the first production lot."
  - "An outside reviewer sees assumptions that the team has stopped noticing."
faq:
  - q: "What is a hardware project review?"
    a: "A hardware project review is a short, structured assessment of a product's state: what is specified, designed, proven and unknown. It produces a ranked list of risks with actions, not a verdict on the team."
  - q: "When should you do a project review?"
    a: "Before decisions that are expensive to reverse: freezing the architecture, releasing a board for fabrication, cutting tooling, booking certification and placing a first production order. It is also useful when a milestone slips or a key person leaves."
  - q: "What documents are needed for a review?"
    a: "Requirements, block diagram or architecture notes, schematic and layout, BOM, firmware repository, test results, the project plan and any known-issue list. Missing documents are findings too."
  - q: "How is a project review different from a design review?"
    a: "A design review checks the technical correctness of a schematic or layout. A project review also covers requirements, supply, compliance, test, production and team risks, because many failures start outside the circuit."
---
A hardware project review looks for the small set of risks that cause most of the damage: unclear requirements, an architecture that does not fit the product, parts you cannot buy, a power or EMC problem waiting for the lab, fragile firmware, no test strategy, a mechanical mismatch, a certification plan that starts too late, a supply chain with single points of failure, and a team that depends on one person. The ten below are what we check first, and what we would ask you to look at yourself.

## How should a review rank what it finds?

A list of fifty observations is noise. Rank each finding by three questions:

- **How likely is it?** Based on evidence, not mood
- **How much would it cost** in time, money or reputation if it happened?
- **How early can it be retired?** The risks that can be checked cheaply now go first

Each of the ten risks below should end in one of three outcomes: an action with an owner and a date, a decision to accept it, or a question that must be answered before moving on.

## 1. Requirements that are unwritten or unstable

If the requirements live in people's heads, every discussion becomes a debate, and every change becomes an argument about what was agreed. Look for:

- A written list with measurable values: ranges, accuracy, battery life, environments, interfaces
- A clear separation between must-have and nice-to-have
- Markets and regulations named, because they drive design choices
- A change process, even a lightweight one

A project without written requirements cannot be reviewed, estimated or verified.

## 2. An architecture that does not fit the product

The most expensive mistakes are early ones. Check whether the main choices, such as the MCU or processor, the power architecture, the connectivity and the sensor approach, were chosen against the requirements with margin. Our [microcontroller selection guide](/blog/how-to-choose-a-microcontroller/) shows the kind of reasoning to look for. Warning signs include a processor already nearly full, a radio chosen before the certification route was known, and an interface that was assumed rather than tested.

## 3. Parts that are single-source, scarce or near end of life

Check every non-passive part for lifecycle status, availability across authorized distributors and alternates. Industrial products especially need parts that stay available for years; see our article on [component obsolescence](/blog/component-obsolescence-industrial-electronics/). A review should list the high-risk parts with a plan for each, not simply flag them.

## 4. Power and thermal design with no margin

Power problems tend to appear late, as resets under load, noise in sensitive circuits or heat in the enclosure. Review:

- The power tree against worst-case load and input range
- Protection against reverse polarity, surges and brown-outs, for example as described in our [24 V input guide](/blog/industrial-24v-power-input-design/)
- Thermal estimates against the real enclosure and ambient range
- Startup sequencing and behavior when power is marginal

## 5. EMC and compliance left until the end

Compliance is part of the design. A review should ask which standards apply, who owns them, and when pre-compliance happens. Look for filtering at cable entries, controlled switching loops and a plan for [EMC pre-compliance](/blog/emc-pre-compliance-testing/) before the formal lab. For regulated markets, check that documentation and evidence are planned alongside the design, as covered in our [medical and automotive article](/blog/medical-automotive-electronics-design/).

## 6. Firmware that is fragile or unplanned

Firmware risk hides well because the product seems to work. Review:

- Structure: hardware access separated from application logic
- Fault handling: watchdog, brown-out recovery, communication timeouts
- A bootloader and update path, if the product needs one; see the [OTA architecture guide](/blog/firmware-architecture-ota-updates/)
- Build reproducibility and version control
- Whether the memory and processing headroom is realistic

## 7. No production test or programming plan

Ask how the factory will know each unit is good, and how firmware gets onto it. If the answer is "we will figure it out", the line will wait for it later. Review test points, programming access and a factory test mode, as described in our [production testing guide](/blog/production-test-strategy-electronics/).

## 8. Mechanical fit and manufacturability

Board and enclosure are often developed by different people at different speeds. Check tolerances between the PCB, connectors, buttons and the housing, thermal paths, and whether tooling is planned after the design is stable. Review the [DFM pitfalls](/blog/dfm-pitfalls-prototype-to-mass-production/) alongside the mechanical drawings, and make sure the enclosure team has the current board outline.

## 9. A schedule with no contingency and no stage gates

Look for the build stages and their exit criteria; our [EVT, DVT and PVT guide](/blog/hardware-prototype-to-production-evt-dvt-pvt/) describes them. A schedule with one smooth line to launch, no respin, no failed scan and no part shortage has not been tested against reality. Check lead times for boards, parts, tooling and lab slots.

## 10. Dependence on a person, a supplier or an unknown

Finally, ask who could stop the project by leaving or going quiet. Review who can build, flash and test the product, who holds keys and accounts, and which supplier or contractor has no backup. If one answer is a single name, treat it as a risk. If it already happened, start with our guide to the [first two weeks after an engineer leaves](/blog/engineer-quit-mid-project-first-two-weeks/).

## What does a review deliver?

A useful review ends with a short, written output:

- A ranked list of risks with evidence
- For each, an action, owner and rough size, or an explicit decision to accept
- A view on what to keep, fix or rebuild; see [salvage or rebuild](/blog/salvage-or-rebuild-inherited-firmware-and-pcbs/)
- A plan with decision points before the next large spend

It should be readable by a manager who is not an engineer, and precise enough that an engineer can start work from it.

## When is the right time?

Review before money is hard to get back: before freezing the architecture, releasing a board, cutting tooling, booking certification and placing the first production order. Also review when a milestone slips or the team changes. An outside reviewer is useful because they have no history with the assumptions the team stopped questioning.

## How we help

Embedded Consultants reviews hardware projects across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/) and [mechanical design](/services/mechanical-design/), and presents the result as a ranked, written list. Our [plug-in team](/plug-in-team/) approach starts from that review and carries the work forward if you want it to.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
