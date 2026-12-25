---
title: "What Is a Bill of Materials (BOM) in Electronics?"
description: "A bill of materials (BOM) in electronics is the structured list of every part needed to build a product, including reference designators, quantities, manufacturer part numbers, descriptions and approved alternates. It drives purchasing, assembly, costing and supply-risk checks, so it must match the schematic and the design revision."
metaDescription: "A bill of materials (BOM) is the structured parts list for an electronics product: designators, quantities, manufacturer numbers and approved alternates."
metaTitle: "What Is a Bill of Materials (BOM) in Electronics?"
date: 2026-12-16T08:00:00+01:00
updated: 2026-12-16T08:00:00+01:00
definition: "A bill of materials (BOM) is a structured list of the components, materials and parts required to manufacture a product, with the information needed to identify, purchase and assemble each one."
takeaways:
  - "The BOM lists every part needed to build the product, with identifiers that purchasing and assembly can use."
  - "A PCB BOM typically includes reference designators, quantity, manufacturer, manufacturer part number, value, description and package."
  - "The BOM must match the schematic, placement data and design revision."
  - "Approved alternates and lifecycle data help manage supply risk."
  - "Do-not-fit parts and assembly variants should be clearly marked."
faq:
  - q: "What information should an electronics BOM include?"
    a: "Typically the reference designators, quantity, manufacturer, manufacturer part number, description, value and package for each line, plus approved alternates, do-not-fit markings and notes where needed. Some teams also include distributor part numbers and lifecycle status."
  - q: "What is the difference between a BOM and a placement file?"
    a: "The BOM lists which parts are needed and in what quantity. The placement file, also called pick-and-place data, gives the position, rotation and side of each placed component. They must agree on reference designators."
  - q: "Why do BOMs cause production problems?"
    a: "Common causes include missing manufacturer part numbers, mismatches with the schematic or placement data, unclear alternates, unmarked do-not-fit parts, and files from different revisions."
  - q: "How does a component library relate to the BOM?"
    a: "If each library entry is linked to a specific orderable part, the BOM generated from the schematic carries correct manufacturer part numbers. Inconsistent library data leads to BOM errors."
tags: ["BOM", "manufacturing", "definition"]
related:
  - href: /services/pcb-design/
    label: Hardware and PCB design
  - href: /blog/component-obsolescence-industrial-electronics/
    label: Component obsolescence in industrial electronics
  - href: /plug-in-team/
    label: Plug-in hardware team
---
## What does a PCB BOM look like?

A typical PCB BOM has one line per group of identical parts:

| Field | Purpose |
|---|---|
| Reference designators | Identifies where each part is placed, such as R1, R2, C5 |
| Quantity | Number of parts per assembly |
| Manufacturer | Who makes the part |
| Manufacturer part number | Exact orderable part |
| Description and value | What the part is |
| Package | Footprint and mounting type |
| Approved alternates | Parts that may be substituted |
| Do-not-fit | Parts listed but not assembled |
| Notes | Special requirements |

## Why does the BOM matter?

The BOM connects design, purchasing, assembly and costing:

- **Purchasing** uses it to order parts
- **Assembly** uses it with placement data to place components
- **Costing** uses it to estimate material cost
- **Supply risk** checks use it to find obsolete or single-source parts

Errors in the BOM can lead to wrong parts, delays or assembly mistakes.

## Types of BOMs

- **Engineering BOM:** generated from the design, describing the product as designed
- **Manufacturing BOM:** adapted for production, sometimes including assembly materials, packaging or process items
- **Product-level BOM:** includes PCBs, enclosure parts, cables, labels and packaging

Keeping these consistent is part of a controlled handover to manufacturing.

## How to keep a BOM reliable

- Generate the BOM from the design tool rather than editing it by hand
- Check it against the schematic and placement data
- Mark do-not-fit parts and variants clearly
- Record approved alternates
- Review lifecycle status; see [component obsolescence](/blog/component-obsolescence-industrial-electronics/)
- Keep the BOM revision aligned with the design revision

## Checklist for a production BOM

- Every line has a manufacturer and manufacturer part number
- Reference designators and quantities match the design
- Packages match the footprints
- Do-not-fit parts and variants are marked
- Approved alternates are listed where allowed
- Lifecycle status checked
- Revision matches the released design
