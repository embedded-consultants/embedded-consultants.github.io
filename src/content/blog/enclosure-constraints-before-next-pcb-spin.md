---
title: "Enclosure Constraints to Freeze Before the Next PCB Spin"
description: "Which enclosure constraints to fix before a PCB respin: board outline, mounting, connectors, controls, displays, thermal path, sealing and antennas, and how to hand them off."
date: 2026-12-16T08:00:00+01:00
category: "mechanical"
metaTitle: "Enclosure Constraints to Freeze Before a PCB Spin"
ogImage: "/blog/og/enclosure-pcb-handoff.png"
author: "Embedded Consultants Engineering Team"
tags: ["mechanical", "enclosure", "PCB", "product development"]
definition: "The enclosure-to-PCB handoff is the agreed set of mechanical constraints, such as board outline, mounting points, connector and control positions, clearances and thermal paths, that the PCB design must follow so the board and the housing fit and work together."
takeaways:
  - "Most board-to-enclosure conflicts come from constraints that were never written down, not from bad engineering."
  - "Freeze the interfaces between board and housing before the next spin: outline, mounting, connectors, user controls, displays, thermal path and antennas."
  - "Use one shared mechanical reference, a 3D model or drawing with tolerances, and make sure both sides work from the same revision."
  - "Tolerances add up across the PCB, the enclosure, the connectors and the assembly process, so check the stack, not each part alone."
  - "A physical check, such as a printed fit model or a first-article assembly, finds problems that models miss."
faq:
  - q: "When should the enclosure design start?"
    a: "As early as the architecture. The enclosure depends on the board size, connectors, controls, heat and sealing, and the board depends on the enclosure's shape and mounting. Starting both together avoids a late choice between redesigning the board or the housing."
  - q: "What is the most common conflict between a PCB and its enclosure?"
    a: "Connector and control alignment. A connector that sits a little too deep, a button that does not reach its actuator, or a display that is offset from its window are typical examples. They usually come from positions defined separately on each side."
  - q: "How do you hand off mechanical constraints to a PCB designer?"
    a: "Provide a board outline with mounting holes and keep-out areas, a list of connectors and controls with positions and heights, the 3D model of the enclosure, and the revision of each file. Agree who owns changes after the handoff."
  - q: "Do you need a physical prototype to check fit?"
    a: "It helps a great deal. 3D models catch many issues, but tolerances, flex in plastic parts, cable bend radius and assembly order are easier to judge with a printed fit model or a first-article unit."
---
The constraints that matter most between an enclosure and a PCB are the ones they share: the board outline and mounting, the position and height of connectors, buttons, LEDs and displays, the thermal path, sealing around openings, and space for antennas and cables. These should be agreed and written down before the next PCB spin, because a board that fits electrically but not mechanically still needs another spin. Most conflicts of this kind come from constraints that lived in two different heads and were never put in one place.

Here is what to freeze, and how to hand it off.

## Why do board and enclosure drift apart?

The PCB and the enclosure are often designed by different people, in different tools, at different speeds. Each side makes reasonable assumptions:

- The layout places a connector where routing is easiest
- The mechanical design moves a wall to fit a mounting boss
- A component is swapped for a taller equivalent
- A cable is added that needs bend radius nobody reserved

Each change is small. Together they produce a board that cannot be assembled, a connector that does not reach the panel, or a lid that presses on a component. The fix is a shared, versioned list of constraints.

## 1. Board outline, thickness and mounting

Freeze:

- The board outline, including cut-outs, slots and rounded corners
- Board thickness, which affects slot fit, connector engagement and stiffness
- Mounting hole positions and diameters, and the keep-out around each for screw heads, standoffs and washers
- Areas where the board must not have components, on both sides

If the enclosure uses snap fits or rails instead of screws, define the engagement and the clearance. A board that is slightly too wide will not slide in.

## 2. Connectors and cable exits

Connectors are where the outside world meets the board, so their position is a joint decision:

- Position along the board edge and height above the board surface
- Panel cut-out size, and whether the connector sits flush, recessed or protruding
- Mating direction and the space needed for the plug, including its overmold and bend relief
- Cable routing inside the enclosure and strain relief
- Access for installation in the field, especially for screw terminals

Check the connector manufacturer's drawing for the plug dimensions, not only the receptacle.

## 3. Buttons, switches, LEDs and displays

User interface parts need alignment in three dimensions:

- Tactile switches: actuator height, travel and the force transmitted by the enclosure button or membrane
- LEDs: position relative to light pipes or windows, and separation so light does not bleed between indicators
- Displays: active area versus window opening, viewing angle, and the gap for a gasket or protective lens
- Touch surfaces: distance and material between the sensor and the user's finger

Define these from one reference point, such as a board corner or a mounting hole, on both sides.

## 4. Thermal path

Heat has to go somewhere. If the enclosure is sealed, convection inside it is limited, and the housing becomes the heat sink. Freeze:

- Which components dissipate the most heat
- Whether they need a thermal pad, gap filler or contact with the housing
- The flatness and position of the contact area on the enclosure
- Air gaps and component heights that affect thermal contact

A thermal pad that is too thin leaves an air gap; one that is too thick can push on the board. Specify the compressed thickness.

## 5. Sealing and environmental protection

If the product must resist dust or water, every opening is a design item:

- Gasket grooves and compression around the lid and panel openings
- Sealed connectors, or connectors behind a sealed cover
- Membrane keypads and display windows as part of the seal
- Pressure equalization, if needed, for sealed enclosures exposed to temperature changes

Sealing also affects assembly: screws, torque and the order in which parts go together.

## 6. Antennas, shielding and sensitive circuits

Wireless products need space for antennas and clearance from metal and ground planes. Freeze:

- Antenna position and the keep-out area around it, including on the enclosure side
- Whether the enclosure material is plastic, metal or a mix, and where metal parts are
- Shielding cans and their height
- Separation between noisy power circuits and sensitive analog or RF sections

An antenna placed correctly on the board can still perform poorly if a metal bracket or battery ends up next to it.

## 7. Assembly and service access

Think about how the product is built and serviced:

- Order of assembly: which part goes in first, and can a tool reach the screws?
- Programming and debug connectors: accessible before the enclosure is closed, or after?
- Test points for production: reachable by a fixture with the board in its housing or out of it? See our [production testing guide](/blog/production-test-strategy-electronics/)
- Battery replacement, fuses or configuration switches that users or technicians need

## How should the handoff be documented?

Keep one mechanical reference that both sides use:

1. **A board outline drawing or DXF** with mounting holes and keep-outs
2. **The enclosure 3D model** at a named revision
3. **A constraint list** of connectors, controls, displays and thermal interfaces with positions, heights and tolerances
4. **A revision log** of changes and who approved them

Agree who owns changes after the handoff. If the layout needs to move a connector, the mechanical side must know before the board is released. The same applies in reverse.

## Tolerances: check the stack

Each part has a tolerance: the PCB outline, the enclosure molding, connector positions and component heights. Individually they may be fine. Stacked together, they can close a gap or cause interference. Review the worst-case combination along each critical dimension, such as connector to panel opening or button to switch, rather than nominal values. Our article on [DFM pitfalls from prototype to mass production](/blog/dfm-pitfalls-prototype-to-mass-production/) covers related manufacturing issues.

## Check with something physical

Before committing to tooling, check the fit:

- A 3D-printed enclosure or a machined sample
- A printed or bare board outline to test mounting
- A first-article assembly with real connectors, cables and buttons

Physical checks reveal flex in plastic, cable stiffness and assembly order that models often miss. The platform choice can affect this too, for example when a module adds height; see [SoM vs custom board](/blog/som-vs-custom-processor-module/).

## How we help

Embedded Consultants designs boards and enclosures together across [PCB design](/services/pcb-design/), [mechanical design](/services/mechanical-design/) and [embedded firmware](/services/embedded-firmware/), so the handoff between them is part of the work, not an afterthought. Our [plug-in team](/plug-in-team/) approach starts with a written view of the integration risks before the next spin.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
