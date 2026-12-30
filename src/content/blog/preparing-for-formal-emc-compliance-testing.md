---
title: "Preparing for Formal EMC Compliance Testing at the Laboratory"
description: "How to prepare a product for formal EMC compliance testing: agree the test plan with the lab, choose representative units, define operating modes and cables, prepare monitoring and plan how to respond to results."
date: 2027-01-09T08:00:00+01:00
category: "EMC"
metaTitle: "Preparing for Formal EMC Compliance Testing"
ogImage: "/blog/og/formal-emc-testing.png"
author: "Embedded Consultants Engineering Team"
tags: ["EMC", "compliance", "testing", "hardware", "documentation"]
definition: "Formal EMC compliance testing is the evaluation of a product against the electromagnetic compatibility requirements that apply to it, carried out under controlled laboratory conditions and recorded in a test report."
takeaways:
  - "Agree the applicable requirements, test plan and acceptance criteria with the laboratory before booking test time."
  - "Send hardware and firmware that represent the product you intend to ship, together with its final or representative cables and accessories."
  - "Prepare test modes that exercise the functions most likely to emit interference or to be disturbed."
  - "Define in advance how the product will be monitored during immunity tests and what behavior counts as acceptable."
  - "Record the exact configuration tested, and assess later changes against that record."
faq:
  - q: "What is the difference between EMC pre-compliance and formal compliance testing?"
    a: "Pre-compliance checks are development measurements used to find and reduce problems early. Formal compliance testing follows the procedures of the applicable standards in a laboratory, and produces a report that supports the product's compliance documentation."
  - q: "Should the product be in its final enclosure for EMC testing?"
    a: "Use the final enclosure if possible, because the enclosure, cables and grounding affect results. If it is not available, agree with the laboratory whether a representative version is acceptable and record the differences."
  - q: "Do I need special firmware for EMC testing?"
    a: "A dedicated test mode can help keep specific functions active continuously, such as wireless transmission, motor drive or communication. It should represent normal operation and be documented as part of the tested configuration."
  - q: "What happens if a product fails an EMC compliance test?"
    a: "The laboratory report records the failure. The team investigates the cause, applies a corrective change and retests the affected items. Bringing spare units and planned modification options can make investigation easier, but final results should apply to a defined, reproducible configuration."
---
A formal EMC test is ready to run when the laboratory and the design team agree on the test plan, and the submitted product operates in a documented configuration that represents what customers will receive. Time at the laboratory is spent poorly when the team is still deciding which cable to connect, which firmware to load, or whether a brief display glitch is a failure.

This article focuses on preparing for and managing the formal test. Early bench measurements are covered in [EMC pre-compliance testing](/blog/emc-pre-compliance-testing/), and the wider certification process in [certification-ready electronics design](/blog/certification-ready-electronics-design/).

## Agree the test plan with the laboratory

Before scheduling, give the laboratory a description of the product:

- Intended use and target markets
- Power sources, including adapters and batteries
- Wired interfaces and cable types
- Wireless functions, if any
- Enclosure and installation method
- Product variants that may need coverage

Ask the laboratory to confirm which standards and editions it proposes to apply, which tests are included, and how much equipment and time are needed. Requirements differ between markets and product types, so confirm them for your product rather than copying a previous test plan.

If the product uses a pre-approved radio module or external power supply, share that information too. The finished product still needs to be evaluated in its own configuration.

## Select representative hardware

- Use the hardware revision intended for production, or document known differences
- Fit the intended enclosure, shields, gaskets and fasteners
- Include representative power supplies, cables, sensors and accessories
- Include variants, or agree which variant represents the others
- Bring spare units so a damaged or modified unit does not stop the whole campaign

Label each unit with its hardware revision and serial number. Any modification made at the laboratory should be traceable to a specific unit.

## Define operating modes

Emissions and immunity depend on what the product is doing. List the modes that matter:

- Startup, idle and standby
- Normal operation at typical and highest processing load
- Communication on each wired or wireless interface
- Switching loads such as motors, relays, heaters or displays
- Battery charging, if applicable

Prepare firmware or a host tool that puts the product into each mode and keeps it there. A device that falls asleep during a measurement can hide emissions that appear in normal use. Record how to enter each mode and how to confirm it is active.

## Plan monitoring and acceptance criteria

Immunity tests apply disturbances while the product operates. Decide beforehand:

- Which functions will be monitored
- How monitoring connects to the product without changing its behavior more than necessary
- What constitutes normal performance, temporary degradation or loss of function
- Whether the product must recover automatically

Base these criteria on the applicable standard and the product requirements. For example, a brief communication retry may be acceptable for one function, while an unexpected actuator movement may not be. Write the criteria into the test plan so the laboratory and your team judge results the same way.

## Prepare the setup details

Cables and placement influence results. Provide:

- Cables of the type and length intended for use, and note if the laboratory should use others
- Power supply details and any special installation requirements
- Grounding or mounting instructions that match real installation
- Shield terminations and connector arrangements

Connector and cable choices are discussed in [connector and cable selection](/blog/connector-and-cable-selection-electronics/). For interfaces exposed to electrostatic discharge, review [ESD protection for electronics products](/blog/esd-protection-electronics-product-design/).

## Bring options for investigation

Even after pre-compliance work, the formal test can reveal a problem. It helps to bring items that support diagnosis:

- Schematics and layout views for the relevant areas
- Spare units and access to optional filter or shielding positions
- A way to reprogram or restore firmware
- Contact with an engineer who can decide on changes

If a failure occurs, change one thing at a time and record the result. A temporary fix is only useful if it can be translated into a controlled design change and retested.

## Review and keep the test record

After testing, check the report for the correct unit, revisions, modes, accessories and standards. Archive:

- The test report and supporting photographs
- Hardware, firmware and enclosure revisions
- The list of cables and accessories
- Deviations and corrective changes

When the design changes later, compare the change with this record and decide whether additional assessment or testing is needed. Changes to the enclosure, cables, power supply or clock frequencies deserve particular attention.

## A formal EMC test checklist

- Applicable standards and test plan agreed with the laboratory
- Representative units, enclosure, cables and accessories prepared
- Units labeled with hardware and firmware revisions
- Operating modes available and documented
- Immunity monitoring and acceptance criteria defined
- Setup, grounding and installation instructions supplied
- Spare units and diagnostic information available
- Test report reviewed and archived with the configuration record

## How we help

Embedded Consultants prepares products for testing across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/), [embedded software](/services/embedded-software/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the design risks, including EMC.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
