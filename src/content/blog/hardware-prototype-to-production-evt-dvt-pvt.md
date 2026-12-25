---
title: "Hardware Prototype to Production: EVT, DVT and PVT Explained"
description: "Hardware prototype to production: what EVT, DVT and PVT must prove, the firmware track for each build, and the exit criteria that keep a product on schedule."
date: 2026-12-01T08:00:00+01:00
category: "process"
metaTitle: "Hardware Prototype to Production: EVT, DVT, PVT"
ogImage: "/blog/og/prototype-to-production.png"
author: "Embedded Consultants Engineering Team"
tags: ["product development", "manufacturing", "hardware"]
definition: "EVT, DVT and PVT are the engineering, design and production validation builds that take an electronics product from a working prototype to mass production, each with its own question to answer and exit criteria to meet."
takeaways:
  - "Each build answers one question: does the design work (EVT), does it meet every requirement in its final form (DVT), and can the factory build it repeatably (PVT)."
  - "Write exit criteria before the build is ordered, not after the boards arrive."
  - "Certification, enclosure tooling and production test belong to DVT and PVT planning, not to the week before launch."
  - "Skipping a stage rarely saves time. It moves the same discoveries to a point where they cost more."
  - "Firmware has its own maturity track and has to be ready for each build, not only for launch."
faq:
  - q: "What do EVT, DVT and PVT stand for?"
    a: "Engineering Validation Test, Design Validation Test and Production Validation Test. They are the usual names for the builds between a proof-of-concept prototype and mass production."
  - q: "Can a small hardware startup skip DVT or PVT?"
    a: "You can merge stages for a simple, low-volume product, but the questions each stage answers still need answers. Skipping a build usually means the first production lot becomes the validation build, at production prices."
  - q: "When should certification testing happen?"
    a: "Pre-compliance runs during EVT and DVT. Formal certification normally runs on DVT units, because they represent the final design, materials and firmware closely enough for the result to hold."
  - q: "How many revisions does a board usually need?"
    a: "It depends on complexity and how much was reviewed before the first fab. Plan for at least one respin between EVT and DVT, and treat a design that needs none as a bonus, not a baseline."
---
Getting from a working prototype to a product a factory can build in volume usually takes three structured builds: EVT, DVT and PVT. Each one answers a different question, and each one needs exit criteria agreed before the parts are ordered. Teams that treat these stages as paperwork tend to rediscover the same problems later, when tooling is cut and units are on a truck.

This is how we structure the path for electronics products, and what we check at each gate.

## What does "prototype to production" actually involve?

A prototype proves the idea. Production proves that the same product can be built, tested and shipped thousands of times with consistent quality. Between the two sit several kinds of work that do not show up on a dev board:

- Final component choices that can actually be bought in volume
- An enclosure that fits the board, survives the environment and can be tooled, which is the job of [mechanical and enclosure design](/services/mechanical-design/)
- Firmware that handles faults, updates and production programming, planned as [embedded firmware development](/services/embedded-firmware/)
- Certification for the target markets
- A production test that catches bad units before customers do
- Documentation a contract manufacturer can build from

The build stages exist to bring all of these to maturity in a controlled order.

## Before EVT: proof of concept

The proof-of-concept stage uses whatever gets the answer fastest: evaluation boards, breakouts, hand wiring and quick firmware. Its job is to retire the biggest technical risk, such as whether the sensor resolves the signal, whether the radio reaches far enough, or whether the motor driver keeps the temperature in check.

Exit criteria for this stage are simple: the core function is demonstrated, the main risks are known, and there is a written requirements list good enough to design a real board from. Without that list, EVT has nothing to validate against.

## What is EVT and what must it prove?

Engineering Validation Test is the first build on the real schematic and layout, in a form close to the final electrical design. The enclosure may be 3D printed or machined. The question is: **does the design work as intended?**

Typical EVT activities:

- Board bring-up: power rails, clocks, programming, every interface
- Measuring performance against each electrical requirement
- First thermal measurements under realistic load
- EMC pre-compliance scans to find the obvious emitters early
- Firmware with drivers and enough application logic to exercise the hardware

EVT exit criteria we normally ask for:

- Every requirement has a measured result or a known, owned gap
- All schematic and layout errors are logged with fixes defined
- No open issue that would force a change in board size, connector positions or the main parts
- The enclosure concept fits the board with real clearances

## What is DVT and what must it prove?

Design Validation Test uses the design you intend to ship: final board revision, production-intent enclosure parts (often from soft tooling or early hard tooling), final materials and close-to-final firmware. The question is: **does the product meet every requirement, in its final form, across its full operating range?**

DVT is where the expensive evidence gets created:

- Formal certification testing (EMC, safety, radio where relevant)
- Environmental testing: temperature, humidity, vibration, drop or ingress, depending on the product
- Reliability and lifetime checks on the weak points you identified in EVT
- Full functional verification of the firmware, including fault handling and updates
- First draft of the production test, run on DVT units

DVT exit criteria:

- Certification passed, or the remaining fixes are understood and do not touch the board layout
- Environmental and reliability results meet the requirements
- The BOM is frozen, with approved alternates for the parts that need them
- Tooling changes are limited to small adjustments

If DVT forces a major redesign, the honest move is to run another DVT build rather than carry the risk into PVT.

## What is PVT and what must it prove?

Production Validation Test runs on the actual production line, with production tooling, production test fixtures and the operators who will build the product. The question is: **can the factory build this product repeatably, at the target yield and cycle time?**

PVT activities:

- A build of meaningful size on the real line, using the real process
- Production test and programming running as they will in volume
- Yield analysis: every failure traced to a design, process or supplier cause
- Packaging, labelling and serialization checked end to end
- Final documentation, work instructions and quality checks signed off

PVT exit criteria:

- Yield is understood and the top failure causes have corrective actions
- Production test catches the failures it is meant to catch
- The factory can build from the documentation without engineering on the phone
- Units from PVT are good enough to ship

After PVT comes the production ramp, which is usually its own small project.

## Where does firmware fit in each stage?

Firmware often gets planned as one milestone at the end. It works better as a parallel track with its own readiness level per build:

- **EVT:** drivers, board support and test hooks for every peripheral
- **DVT:** feature-complete application, fault handling, bootloader and update path, logging
- **PVT:** release candidate, production programming flow, factory test mode, version and serial number handling

A missing factory test mode at PVT is one of the most common reasons a production line waits.

## Common mistakes between prototype and production

- **No written exit criteria.** Without them, every gate review turns into a debate, and the decision is driven by the calendar.
- **Ordering DVT before EVT issues are closed.** The DVT build then becomes a second EVT, at higher cost.
- **Certification as an afterthought.** A late EMC failure can force a board respin and new enclosure parts at once. Pre-compliance during EVT is cheap insurance.
- **Tooling too early.** Hard tooling before the board and connector positions are stable often means paying twice.
- **No production test until PVT.** The fixture, test firmware and limits take time to develop and must be validated on DVT units.
- **Treating the contract manufacturer as a supplier, not a reviewer.** A DFM review with the factory before DVT is far cheaper than changes after it.

## A one-page gate checklist

Before each build, agree on:

1. The question this build answers
2. The quantity and what each unit will be used for (test, certification, reliability, demos)
3. The firmware version and features required
4. The measurements and tests planned, with owners
5. The exit criteria, in writing
6. What happens if a criterion is missed: fix and proceed, or rebuild

That page does more for the schedule than any Gantt chart.

## How we help

Embedded Consultants covers hardware, [PCB design services](/services/pcb-design/), [embedded firmware development](/services/embedded-firmware/), software and [mechanical design](/services/mechanical-design/), so [one team](/plug-in-team/) can carry a product through EVT, DVT and PVT instead of handing it between vendors at each gate. If you have a working prototype and need a realistic path to production, we can help you define the stages and their exit criteria.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
