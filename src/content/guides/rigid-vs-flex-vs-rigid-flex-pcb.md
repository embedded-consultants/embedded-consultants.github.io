---
title: "Rigid vs Flex vs Rigid-Flex PCB: Which One Does Your Product Need?"
description: "Use a rigid PCB for most products; use a flex PCB when the circuit must bend, fold or fit a thin, curved space; use a rigid-flex PCB when rigid sections with components must be connected by flexible sections, replacing board-to-board connectors and cables. Flex and rigid-flex cost more and need specific design rules."
metaDescription: "Rigid vs flex vs rigid-flex PCB: rigid for most products, flex when the circuit must bend or fold, rigid-flex when rigid sections join through flex."
metaTitle: "Rigid vs Flex vs Rigid-Flex PCB: How to Choose"
date: 2026-12-16T08:00:00+01:00
updated: 2026-12-16T08:00:00+01:00
definition: "A rigid PCB is built on a stiff substrate such as FR-4; a flex PCB is built on a flexible substrate such as polyimide that can bend; and a rigid-flex PCB combines rigid and flexible sections in one integrated board."
takeaways:
  - "Rigid PCBs are the default for most products: lower cost, familiar processes and wide manufacturer support."
  - "Flex PCBs suit circuits that must bend, fold or fit thin or curved spaces."
  - "Rigid-flex PCBs connect rigid sections with integrated flexible sections, removing some connectors and cables."
  - "Flex and rigid-flex need specific design rules for bend radius, copper, stiffeners and layer transitions."
  - "Flex circuits that bend repeatedly during use have different requirements from those bent once during assembly."
faq:
  - q: "What is the difference between flex and rigid-flex PCBs?"
    a: "A flex PCB is flexible throughout, although it may have stiffeners in some areas. A rigid-flex PCB combines rigid sections, where components are usually mounted, with flexible sections that connect them, all built as one integrated board."
  - q: "Why use rigid-flex instead of connectors and cables?"
    a: "Rigid-flex can replace board-to-board connectors and cable assemblies between rigid boards, which can save space, reduce assembly steps and remove connector-related failure points. It costs more per board and needs specific design and manufacturing expertise."
  - q: "What is the difference between static and dynamic flex?"
    a: "Static flex is bent a few times, typically during installation, and then stays in place. Dynamic flex bends repeatedly during use. Dynamic applications need more careful design of bend radius, copper and layer construction."
  - q: "Are flex PCBs more expensive than rigid PCBs?"
    a: "Generally yes, because of materials and process steps. The comparison should include the connectors, cables and assembly steps that flex or rigid-flex can replace, and the space saved in the enclosure."
tags: ["PCB", "flex PCB", "comparison"]
related:
  - href: /services/pcb-design/
    label: Hardware and PCB design
  - href: /services/mechanical-design/
    label: Mechanical design
  - href: /blog/enclosure-constraints-before-next-pcb-spin/
    label: Enclosure constraints to freeze before the next PCB spin
  - href: /plug-in-team/
    label: Plug-in hardware team
---
## Rigid vs flex vs rigid-flex at a glance

| | Rigid | Flex | Rigid-flex |
|---|---|---|---|
| Substrate | Stiff, such as FR-4 | Flexible, such as polyimide | Rigid and flexible sections combined |
| Bending | None | Can bend or fold | Flexible sections bend between rigid sections |
| Component mounting | Standard | Possible, often with stiffeners | Usually on rigid sections |
| Connectors and cables | Used between boards | Can act as an interconnect | Can replace some connectors and cables |
| Cost | Lower | Higher | Higher |
| Best fit | Most products | Thin, curved or moving parts | Compact products with several connected board sections |

## When is a rigid PCB the right choice?

- The product has space for one or more flat boards
- Boards can be connected with connectors or cables without problems
- Cost and manufacturer choice are important

Most products use rigid boards. Choose another type only when the mechanics or reliability require it.

## When does a flex PCB make sense?

- The circuit must fit a curved or thin space
- A connection must fold during assembly
- A part moves and needs a flexible interconnect
- Weight and thickness must be minimized

Flex designs need attention to bend radius, the direction of copper traces in bend areas, and stiffeners where connectors or components are mounted.

## When does a rigid-flex PCB make sense?

- Several rigid board sections must be connected in a compact space
- Connectors and cables between boards take too much space or add assembly steps
- Reliability benefits from removing connector interfaces
- The enclosure shape requires folded electronics

Rigid-flex joins electrical and mechanical design closely. Board outlines, folds and mounting must be agreed with the enclosure, as discussed in [enclosure constraints before the next PCB spin](/blog/enclosure-constraints-before-next-pcb-spin/).

## Design points specific to flex and rigid-flex

- Minimum bend radius for the construction and whether bending is static or dynamic
- Trace routing in bend areas, avoiding features that concentrate stress
- Stiffeners for connectors and components on flex
- Transitions between rigid and flexible sections
- Coverlay and material choices
- Panelization and assembly handling of flexible parts

Confirm design rules and stack-up with the chosen manufacturer early.

## Questions to ask before deciding

- Does any part of the circuit need to bend, fold or move?
- Is space or thickness severely limited?
- How many connectors or cables could be replaced?
- Is the bending static or dynamic?
- Does the manufacturer support the chosen construction?
