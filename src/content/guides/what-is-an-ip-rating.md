---
title: "What Is an IP Rating for Electronics Enclosures?"
description: "An IP rating (Ingress Protection rating) is a two-part code defined in IEC 60529 that describes how well an enclosure protects against solid objects and dust (first digit) and against water (second digit). For example, IP67 means dust-tight and protected against temporary immersion, under the conditions defined by the standard."
metaDescription: "An IP rating is a two-digit IEC 60529 code for enclosure protection against dust and water. IP67 means dust-tight and temporary immersion in water."
metaTitle: "What Is an IP Rating? Enclosure Ingress Protection"
date: 2026-12-23T08:00:00+01:00
updated: 2026-12-23T08:00:00+01:00
definition: "An IP rating is a code defined in IEC 60529 that classifies the degree of protection an enclosure provides against access to hazardous parts, ingress of solid foreign objects and dust, and ingress of water."
takeaways:
  - "An IP rating has two digits: the first covers solids and dust, the second covers water."
  - "Higher digits generally mean more protection, but water tests are not all cumulative; immersion ratings and jet ratings test different conditions."
  - "The rating applies to the enclosure as tested, including seals, connectors, buttons and cable entries."
  - "Gaskets, connector sealing, membranes, vents and assembly tolerances decide whether a design reaches its target rating."
  - "Sealing interacts with thermal design, pressure changes and condensation, which must be considered together."
faq:
  - q: "What do the two digits in an IP rating mean?"
    a: "The first digit describes protection against access to hazardous parts and against solid foreign objects, from large objects up to dust. The second digit describes protection against water, from dripping water up to immersion and beyond. A letter X means that digit is not specified."
  - q: "Is IP67 better than IP66?"
    a: "Not in every sense. IP67 covers temporary immersion under defined conditions, while IP66 covers powerful water jets. A product rated for immersion is not automatically rated for jets, so the rating should match the actual exposure."
  - q: "Does an IP rating cover corrosion or chemicals?"
    a: "No. IP ratings address access, solid objects, dust and water. Corrosion, chemicals, UV exposure and mechanical impact are covered by other requirements or tests."
  - q: "How is an IP rating verified?"
    a: "By testing the enclosure under the conditions defined in the standard for the target digits, with the product assembled as intended, including connectors, seals and cable entries."
tags: ["enclosure", "mechanical design", "ingress protection", "definition"]
related:
  - href: /services/mechanical-design/
    label: Mechanical design
  - href: /guides/electronics-enclosure-materials-plastic-vs-metal/
    label: Plastic vs metal enclosures
  - href: /blog/enclosure-constraints-before-next-pcb-spin/
    label: Enclosure constraints before the next PCB spin
  - href: /blog/thermal-management-electronics-design/
    label: Thermal management in electronics
  - href: /plug-in-team/
    label: Plug-in hardware team
---
## IP rating digits at a glance

| First digit | Protection against solids | Second digit | Protection against water |
|---|---|---|---|
| 0 | No protection | 0 | No protection |
| 1 | Objects 50 mm and larger | 1 | Vertically dripping water |
| 2 | Objects 12.5 mm and larger | 2 | Dripping water, enclosure tilted |
| 3 | Objects 2.5 mm and larger | 3 | Spraying water |
| 4 | Objects 1 mm and larger | 4 | Splashing water |
| 5 | Dust protected | 5 | Water jets |
| 6 | Dust-tight | 6 | Powerful water jets |
| | | 7 | Temporary immersion |
| | | 8 | Continuous immersion, conditions agreed with the manufacturer |
| | | 9 | High-pressure, high-temperature jets |

The descriptions are simplified. The standard defines the exact test conditions for each digit.

## Why does the IP rating matter?

The IP rating affects:

- **Reliability:** dust and moisture can cause corrosion, leakage currents and failures
- **Safety:** protection against access to hazardous parts
- **Market requirements:** some applications and environments expect a minimum rating
- **Mechanical design:** seals, gaskets, connectors and assembly

## What determines whether a product reaches its IP rating?

- Gasket material, compression and groove design
- Sealing of connectors, mated and unmated
- Buttons, membranes and displays
- Cable entries and glands
- Screws, seams and parting lines
- Tolerances and assembly process

Enclosure material choices are discussed in [plastic vs metal enclosures](/guides/electronics-enclosure-materials-plastic-vs-metal/), and early mechanical coordination in [enclosure constraints before the next PCB spin](/blog/enclosure-constraints-before-next-pcb-spin/).

## Sealing, heat and pressure

A sealed enclosure traps heat and can experience pressure differences with temperature changes, which can draw moisture in through seals over time. Options include pressure-equalizing vents and careful thermal design; see [thermal management in electronics](/blog/thermal-management-electronics-design/).

## Checklist for specifying an IP rating

- Real exposure to dust and water defined
- Target digits chosen for that exposure
- Connectors, buttons and cable entries specified with suitable sealing
- Gasket and assembly design reviewed
- Thermal and pressure effects considered
- Testing planned on assembled products
