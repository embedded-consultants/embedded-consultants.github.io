---
title: "SoM vs Custom Board: Choosing the Processing Platform for Your Product"
description: "How to choose between a system-on-module on a carrier board and a fully custom design: engineering effort, mechanical fit, supply, certification and volume."
date: 2026-12-15T08:00:00+01:00
category: "hardware"
metaTitle: "SoM vs Custom Board: Choosing a Processing Platform"
ogImage: "/blog/og/som-vs-custom.png"
author: "Embedded Consultants Engineering Team"
tags: ["hardware", "system on module", "architecture", "product development"]
definition: "A system-on-module (SoM) is a small, pre-designed board that carries the processor, memory and often power management, and plugs into or is soldered onto a carrier board that holds the product-specific interfaces, power inputs and connectors."
takeaways:
  - "The choice between a module and a custom board is about where the engineering effort goes, not about which is technically better."
  - "A module removes the hardest part of a high-speed processor design, such as DDR memory routing and power sequencing, and moves the carrier board toward interfaces and power."
  - "A custom board gives full control over size, cost per unit, component choice and mechanical fit, at the price of more design, layout and verification work."
  - "Check the module's lifecycle, supplier continuity and form factor before you design around it, because the carrier depends on it."
  - "Compare the two on total cost over the product's life, including engineering time, board spins, certification and supply, not on the price of the processor alone."
faq:
  - q: "What is the difference between a SoM and a single-board computer?"
    a: "A single-board computer is a complete board with its own connectors, intended to run as it is. A SoM carries only the core processing parts and needs a carrier board that provides the product's own power, connectors and interfaces. The carrier is where the product-specific design happens."
  - q: "Does using a module reduce certification work?"
    a: "It can reduce some risk, because the processor, memory and high-speed layout come from a supplier who has already tested them. The finished product still has to meet the standards that apply to it, including EMC, and the carrier, enclosure and cabling all influence the result. Check what the module supplier has tested and under which conditions."
  - q: "Is a module more expensive than a custom design?"
    a: "Per unit, a module usually costs more than the equivalent parts on a custom board. In engineering time, respins and time to market, it can cost less. Which is cheaper overall depends on volume, product life and how much design effort the custom route needs."
  - q: "Can you start with a module and move to a custom board later?"
    a: "Sometimes. It works best when the processor family, memory and interfaces are available as individual parts and the firmware can be carried over. Plan for a new layout, a new power design and repeated verification, and check that the custom route is still attractive at the expected volume."
---
Choosing between a system-on-module and a fully custom board is a decision about where the engineering effort goes. A module brings the processor, memory and much of the power sequencing already designed and tested, so your work concentrates on the carrier board: power inputs, interfaces, connectors and mechanical fit. A custom board puts everything on one design you control completely, from the processor choice to the outline, at the cost of more design, layout and verification. Neither is better in general. The right answer depends on volume, size, schedule, supply and the skills available.

Here is how we weigh it.

## What does each option actually include?

**System-on-module plus carrier**
- The module: processor or application processor, RAM, often flash or eMMC, power management and sometimes wireless
- The carrier board: product power input and protection, connectors, field interfaces, sensors, isolation, and the mechanical mounting

**Fully custom board**
- Everything above on one PCB, with every part chosen by the design team
- Full responsibility for high-speed routing, power sequencing, memory layout and the processor's reference design details

The module route does not remove design work. It changes its character. Carrier boards still need careful power design, connector placement, protection of field interfaces and attention to EMC.

## When does a module make sense?

A module is often the better starting point when:

- **The processor is complex.** Application processors with DDR memory, high-speed storage and precise power sequencing are difficult to lay out and verify. A module takes that risk off your board.
- **The schedule is tight.** Starting from a working compute core lets firmware and application work begin early, often on the module's evaluation carrier.
- **The design uses Linux or a rich operating system.** Board support, device trees and drivers are often maintained by the module supplier, which reduces bring-up work on the software side.
- **Volumes are modest.** At lower volumes, the engineering saved can outweigh the higher unit cost of the module.
- **The team is small** and its time is better spent on the product's differentiating features, such as sensing, interfaces or mechanics.

## When does a custom board make sense?

A custom design earns its extra effort when:

- **Size and shape are constrained.** A module plus connectors adds height and area. A custom board can be shaped to the enclosure.
- **Volume is high** and the unit cost of the module matters over the product's life.
- **The product is simple.** A microcontroller-based device rarely needs a module, because the MCU, its power and its peripherals are manageable on one board.
- **Power consumption is critical.** A module includes parts you may not need. A custom design can be trimmed to the lowest-power set of components.
- **You need control over every component,** for example for long-term supply, specific qualifications or security requirements.

For microcontroller-level choices, our guide on [how to choose a microcontroller](/blog/how-to-choose-a-microcontroller/) covers the selection criteria in more detail.

## What should you check before designing around a module?

The carrier depends on the module, so the module is a long-term commitment. Check:

- **Lifecycle and availability:** the supplier's stated longevity, and whether the processor itself has a long product life
- **Form factor and pinout:** whether the module family offers compatible alternatives, for example different performance grades on the same connector or footprint
- **Mechanical details:** connector height, mounting holes, heat-spreader options and tolerances
- **Thermal behavior:** how the module dissipates heat, and whether it needs a heat sink or thermal contact to the enclosure
- **Software support:** kernel and bootloader versions, update policy and how long they are maintained
- **Documentation and reference carrier:** schematics of the evaluation carrier are a good starting point for your own
- **Supply route:** authorized distributors and the risk of a single source

A module that disappears, or changes pinout, can force a carrier redesign. Treat it like any other critical part; see our article on [component obsolescence](/blog/component-obsolescence-industrial-electronics/).

## How do the two compare?

| | Module + carrier | Fully custom board |
|---|---|---|
| High-speed design effort | Mostly handled by the module | Fully on your team |
| Unit cost | Usually higher | Usually lower |
| Size and shape | Limited by module and connectors | Free within other constraints |
| Power optimization | Limited by module contents | Full control |
| Software bring-up | Often supported by supplier | Depends on your team |
| Supply risk | Depends on module supplier | Spread across individual parts |
| Mechanical integration | Connector height and mounting | Designed for the enclosure |

Use the table to organize the discussion, then fill in your own constraints.

## What about mechanical design?

The processing platform and the enclosure affect each other. A module with a board-to-board connector has a stacking height that the enclosure must allow. Heat from an application processor needs a path out, often through a thermal pad to a metal housing. If the enclosure is designed without the module's dimensions and thermal needs, the conflict shows up at the first assembly. Bring the mechanical design in early, and agree the board outline, connector positions and thermal path before the layout is released.

## Can you combine the two?

A common path is to start with a module for prototypes and early production, and decide later whether a custom board is justified. This works when:

- The firmware and operating system can be moved to the same processor family
- The carrier's interfaces are designed so they could be integrated later
- The volume and cost picture is revisited before tooling and production commitments

It does not work for free. A move to custom means a new layout, new power design and repeated verification and compliance testing. Treat it as a planned project, not a swap. For how such stages fit into a product plan, see our guide to [EVT, DVT and PVT](/blog/hardware-prototype-to-production-evt-dvt-pvt/).

## Questions to ask before you decide

- What processing power, memory and operating system does the product really need?
- How constrained are size, height and thermal path?
- What is the expected volume over the product's life?
- How much of the schedule can be spent on processor-level design and verification?
- Does the module supplier commit to a lifecycle that matches the product?
- Is the power budget tight enough that unused parts on a module matter?
- Who will maintain the software platform for years?

If the answers point in different directions, write down the trade-off and the reason for the choice. It helps the next design review, and it prevents the decision from being reopened without new information.

## How we help

Embedded Consultants designs both module-based and fully custom products across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the architecture options and their risks, so the platform decision is made with evidence.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
