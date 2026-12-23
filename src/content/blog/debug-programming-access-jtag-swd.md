---
title: "Debug and Programming Access: Designing JTAG and SWD Into a Product"
description: "How to design debug and programming access into an electronics product: JTAG vs SWD, debug connector choice, pin assignment, access for production fixtures, and securing debug ports before shipment."
date: 2027-01-05T08:00:00+01:00
category: "firmware"
metaTitle: "Debug and Programming Access: JTAG and SWD in Products"
ogImage: "/blog/og/debug-programming-access.png"
author: "Embedded Consultants Engineering Team"
tags: ["firmware", "debugging", "JTAG", "SWD", "production"]
definition: "Debug and programming access is the set of interfaces, connectors or test pads, and supporting circuitry that lets developers program, debug and inspect a microcontroller during development, bring-up, production and service."
takeaways:
  - "Plan debug and programming access during schematic design, not when the first boards arrive."
  - "SWD uses fewer pins than JTAG and is common on Arm Cortex-M devices; JTAG supports broader device and boundary-scan use."
  - "Keep the debug pins, reset and supply reference available, with pull resistors and routing that follow the microcontroller vendor's guidance."
  - "Production and test fixtures need reliable access, through a connector, pogo pads or a bootloader on a production interface."
  - "Decide before shipment whether debug access stays open, is restricted or is disabled, and how service access will work."
faq:
  - q: "What is the difference between JTAG and SWD?"
    a: "JTAG is a multi-pin test and debug interface used across many device families, including for boundary scan. SWD (Serial Wire Debug) is an Arm debug interface that uses fewer pins, typically a clock and a bidirectional data line, and is widely used on Cortex-M microcontrollers."
  - q: "Does a product need a debug connector?"
    a: "Development and bring-up need a convenient way to connect a debug probe. In production, a connector can be replaced by test pads for pogo pins if space is limited. The important point is that access is planned and reliable."
  - q: "Should debug ports be disabled in production units?"
    a: "It depends on security needs and service strategy. Leaving debug open can expose firmware and data; disabling it can make analysis and recovery harder. Many products restrict access, for example with readout protection, while keeping a controlled update path."
  - q: "Why does a debugger fail to connect to a new board?"
    a: "Common causes include missing power or ground connections, reset held active, debug pins reassigned to other functions, incorrect connector pinout, missing pull resistors, or protection settings from earlier programming."
---
Debug and programming access should be designed into a product from the first schematic, so that developers, production and service can program and inspect the microcontroller reliably throughout its life. When access is treated as an afterthought, teams end up soldering wires to fine-pitch pins, fixtures cannot reach the programming interface, or shipped units expose firmware through an open debug port.

Here is how to plan it.

## Decide which interfaces you need

Most microcontrollers provide one or more debug and programming options:

- **JTAG:** a multi-pin interface used for debugging and, on many devices, boundary scan testing
- **SWD:** a two-signal Arm debug interface, common on Cortex-M microcontrollers
- **Bootloader interfaces:** programming over UART, USB, SPI or other interfaces through a built-in or custom bootloader
- **Trace interfaces:** additional pins for instruction or data trace on devices that support it

Choose based on the microcontroller, the debug tools the team uses, and whether production or test needs boundary scan. Microcontroller choice is covered in [how to choose a microcontroller](/blog/how-to-choose-a-microcontroller/).

## Choose how the probe connects

Options include:

- **Standard debug connectors:** convenient during development, but they take board space
- **Compact connectors:** smaller footprints for space-constrained products
- **Tag-connect or similar pads:** no connector fitted, with a probe that contacts pads on the board
- **Pogo-pin test pads:** suited to production fixtures

Consider who connects, how often, and whether the enclosure allows access after assembly. Connector selection in general is discussed in [connector and cable selection](/blog/connector-and-cable-selection-electronics/).

## Get the schematic details right

- Assign debug pins as recommended by the microcontroller vendor
- Include the supply reference and ground connections the probe needs
- Provide reset access if the debug tool or recovery procedure uses it
- Add pull-up or pull-down resistors as recommended
- Check whether debug pins are shared with other functions, and what happens if firmware reassigns them
- Consider series resistors or protection if the interface is exposed

Pin assignment conflicts are a common reason a debugger cannot connect after firmware starts.

## Plan layout and mechanical access

- Place the debug interface where a probe can reach it on the assembled product or panel
- Keep debug signals short and clean
- Avoid placing tall components that block the probe
- Check access when the board is in the enclosure, if debugging assembled units is needed
- Mark pin 1 clearly

Board and enclosure coordination is covered in [enclosure constraints before the next PCB spin](/blog/enclosure-constraints-before-next-pcb-spin/).

## Support production programming

Production needs a reliable, repeatable way to program each unit:

- Fixture access through pogo pins on test pads or connectors
- A bootloader that accepts images over a production interface
- Verification that programming succeeded
- Handling of configuration data, calibration and device identity

Production programming can be combined with end-of-line testing, as described in [production testing for electronics](/blog/production-test-strategy-electronics/). Programming instructions belong in the handover to manufacturing; see [the design handover package](/blog/design-handover-package-manufacturing/).

## Plan for bring-up

During bring-up, debug access is essential:

- Confirm the debugger connects before loading application firmware
- Check that reset and boot configuration behave as expected
- Keep access available while diagnosing early hardware issues

A step-by-step approach is in our [hardware bring-up checklist](/blog/hardware-bring-up-checklist/).

## Decide how to secure debug access

Before shipment, decide:

- Whether debug access stays open, is restricted or is disabled
- Whether firmware readout protection is enabled
- How field updates are delivered if debug is locked
- How failed units are analyzed or recovered during service

Security choices should fit the update strategy; see [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/). Products in regulated markets may also have specific security expectations, discussed in [certification-ready electronics design](/blog/certification-ready-electronics-design/).

## Document the debug interface

- Connector or pad pinout and orientation
- Debug interface type and supported tools
- Boot configuration and recovery procedure
- Protection settings applied in production

This documentation helps future engineers and service teams, especially if the original developers are no longer available; see [salvage or rebuild inherited firmware and PCBs](/blog/salvage-or-rebuild-inherited-firmware-and-pcbs/).

## A debug and programming access checklist

- Debug and programming interfaces chosen for development, production and service
- Connector, probe pads or test pads selected for available space and access
- Pin assignment, reset, supply reference and pull resistors checked
- Shared pins and firmware pin reassignment considered
- Probe and fixture access checked mechanically
- Production programming and verification planned
- Debug security and service access decided before shipment
- Interface and recovery procedure documented

## How we help

Embedded Consultants covers hardware, firmware and production needs together across [embedded firmware](/services/embedded-firmware/), [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the design risks, including bring-up, programming and test access.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
