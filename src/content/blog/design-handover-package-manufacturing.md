---
title: "The Design Handover Package: What a Manufacturer Needs to Build Your Electronics"
description: "What belongs in a design handover package for PCB fabrication and assembly: fabrication data, BOM, placement data, assembly drawings, firmware programming, test instructions and revision control."
date: 2026-12-30T08:00:00+01:00
category: "manufacturing"
metaTitle: "Design Handover Package for Electronics Manufacturing"
ogImage: "/blog/og/design-handover-package.png"
author: "Embedded Consultants Engineering Team"
tags: ["manufacturing", "DFM", "BOM", "documentation", "production"]
definition: "A design handover package is the complete, revision-controlled set of files and instructions a manufacturer needs to fabricate, assemble, program and test an electronics product as designed, without relying on informal explanations from the design team."
takeaways:
  - "A handover package should let a manufacturer build the product correctly without asking the designer what was meant."
  - "Include fabrication data, a complete BOM, placement data, assembly drawings and clear notes on special requirements."
  - "Firmware programming, configuration and test instructions are part of the handover, not an afterthought."
  - "Every file should carry the same revision, and the revision should match the approved design."
  - "Review the package with the manufacturer before production and record the answers to their questions."
faq:
  - q: "What files are needed to manufacture a PCB assembly?"
    a: "Typically fabrication data for the bare board, drill data, a bill of materials, component placement data, assembly drawings, and any special instructions such as programming, coating or inspection requirements. Exact formats depend on the manufacturer, so confirm them early."
  - q: "Why does revision control matter in a handover package?"
    a: "If the BOM, placement data and drawings come from different revisions, the manufacturer may build a mix of designs. Consistent revisions make sure every file describes the same approved product."
  - q: "Should firmware be part of the manufacturing package?"
    a: "Yes, if the manufacturer programs or tests the product. Include the firmware image with its version, the programming method and interface, configuration or calibration steps, and how to verify that programming succeeded."
  - q: "Who should review the handover package?"
    a: "The design team should check it for completeness and consistency, and the manufacturer should review it for manufacturability. Questions and answers should be recorded and reflected in the released files."
---
A design handover package is complete when a manufacturer can fabricate, assemble, program and test the product as designed, using only the files and instructions provided, all at the same approved revision. Many production problems start with gaps in this package: a BOM that does not match the placement file, a missing note about polarity, firmware sent by email without a version, or drawings from an older revision. Each gap leads to questions, delays or boards built differently from the design.

Here is what the package should contain.

## Fabrication data for the bare board

For PCB fabrication, provide:

- Copper layer data for each layer
- Solder mask and silkscreen data
- Drill data, including plated and non-plated holes
- Board outline and cut-outs
- Stack-up requirements, materials, thickness and copper weight
- Surface finish, solder mask and silkscreen colors
- Special requirements, such as impedance control or via filling

Confirm the manufacturer's preferred formats and requirements before release. Design for manufacturing issues are covered in [DFM pitfalls from prototype to mass production](/blog/dfm-pitfalls-prototype-to-mass-production/).

## A complete bill of materials

The BOM tells the manufacturer what to place. Each line should include:

- Reference designators
- Quantity
- Manufacturer and manufacturer part number
- Description, value and package
- Approved alternates, if any
- Do-not-fit parts clearly marked

Check that the BOM matches the schematic and the placement data. Library discipline helps here; see [PCB component libraries](/blog/pcb-component-library-standard/). Supply risks are covered in [component obsolescence](/blog/component-obsolescence-industrial-electronics/).

## Placement data and assembly drawings

- **Placement data:** reference designator, position, rotation and side for each component
- **Assembly drawings:** component locations, polarity and orientation marks, and notes
- **Special instructions:** parts assembled by hand, selective soldering, adhesives or mechanical parts

Polarity and orientation errors are common when markings are unclear. Make sure the drawings show them unambiguously, and that library footprints carry correct pin 1 and polarity marks.

## Mechanical and enclosure information

If the manufacturer also assembles the enclosure, include:

- Enclosure drawings and 3D models
- Assembly sequence and torque or adhesive requirements
- Cable and connector assembly instructions
- Labelling positions and artwork
- Sealing or gasket requirements

Mechanical fit depends on constraints agreed earlier, as described in [enclosure constraints before the next PCB spin](/blog/enclosure-constraints-before-next-pcb-spin/).

## Firmware programming and configuration

If the product contains firmware, specify:

- The firmware image and its version
- Programming interface and method
- Bootloader or security settings, if used
- Configuration, calibration or provisioning steps
- How to verify that programming succeeded

Firmware update design is discussed in [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/).

## Test instructions

Production testing needs clear instructions:

- Test setup and fixture requirements
- Test steps and pass criteria
- Handling of failed units
- Records to keep for traceability

See [production testing for electronics](/blog/production-test-strategy-electronics/) for planning fixtures and end-of-line tests.

## Revision control

Every file in the package should refer to the same approved revision:

- Use a consistent revision identifier on drawings, BOM and assembly data
- Keep a release note listing the files and their revisions
- Archive the released package so it can be reproduced later
- Communicate changes through a controlled change process

Design stages and their outputs are described in [EVT, DVT and PVT](/blog/hardware-prototype-to-production-evt-dvt-pvt/).

## Review with the manufacturer

Before production:

- Ask the manufacturer to review the package for manufacturability
- Answer questions in writing and update the files where needed
- Confirm panelization, tooling and test arrangements
- Check the first articles against the design

Reviews before release are covered in our [PCB design review checklist](/blog/pcb-design-review-checklist/).

## A handover package checklist

- Fabrication data complete and in the agreed format
- BOM complete, matched to the design, with alternates and do-not-fit parts marked
- Placement data and assembly drawings consistent with the BOM
- Polarity and orientation clearly shown
- Mechanical assembly information included where relevant
- Firmware image, version and programming instructions included
- Test instructions and pass criteria included
- All files at the same approved revision, archived
- Manufacturer review completed and answers recorded

## How we help

Embedded Consultants prepares production-ready design data across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the design and manufacturing risks before handover.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
