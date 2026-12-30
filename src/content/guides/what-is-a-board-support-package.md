---
title: "What Is a Board Support Package (BSP) in Embedded Systems?"
description: "A board support package (BSP) is the collection of board-specific software that lets an operating system or firmware run on a particular hardware board. It typically includes startup code, hardware configuration and drivers, and it separates board details from the rest of the software."
metaDescription: "A board support package (BSP) is board-specific software, such as startup code, hardware configuration and drivers, that lets software run on a board."
metaTitle: "What Is a Board Support Package? | Embedded Consultants"
date: 2026-12-30T08:00:00+01:00
updated: 2026-12-30T08:00:00+01:00
definition: "A board support package (BSP) is a set of software components that adapts an operating system, runtime or application framework to the specific hardware of a board."
takeaways:
  - "A BSP contains the software that is specific to one board or board family."
  - "Its contents vary by platform, from microcontroller startup files to a complete embedded Linux software stack."
  - "Vendor BSPs usually target a reference board and need adaptation for custom hardware."
  - "Track the BSP version and local changes so the software can be rebuilt and updated."
  - "Keeping application code separate from the BSP makes it easier to support new hardware revisions."
faq:
  - q: "What is included in a board support package?"
    a: "Common contents are startup and initialization code, bootloader configuration, pin and clock settings, hardware descriptions and drivers. An embedded Linux BSP may also include kernel configuration and build recipes for the root filesystem."
  - q: "What is the difference between a BSP and an SDK?"
    a: "A BSP supports a specific board. An SDK is a software development kit that provides tools, libraries and documentation for building software, sometimes for many boards. An SDK may include one or more BSPs."
  - q: "Can a vendor BSP be used unchanged on a custom board?"
    a: "Only if the custom board matches the reference design in the relevant areas. Most custom boards change pins, memory, power or peripherals, so the BSP needs to be reviewed and adapted."
  - q: "Who maintains the BSP?"
    a: "The chip or module vendor usually maintains the original BSP. The product team maintains its adaptations for the custom board and decides when to integrate vendor updates."
tags: ["BSP", "embedded software", "firmware", "bring-up", "definition"]
related:
  - href: /services/embedded-software/
    label: "Embedded software consulting"
  - href: /services/embedded-firmware/
    label: "Embedded firmware"
  - href: /services/pcb-design/
    label: "Hardware and PCB design"
  - href: /blog/som-vs-custom-processor-module/
    label: "SoM vs custom board"
  - href: /blog/hardware-bring-up-checklist/
    label: "Hardware bring-up checklist"
---
## BSP, SDK, HAL and drivers compared

| Term | What it is | Scope |
|---|---|---|
| Board support package | Board-specific startup code, configuration and drivers | A particular board or board family |
| Software development kit | Tools, libraries, headers and documentation for development | A platform, product family or device |
| Hardware abstraction layer | Interface that hides hardware details from higher-level code | A processor or a set of peripherals |
| Device driver | Software that operates one peripheral or device | One component or peripheral type |

## What does a BSP typically contain?

For a microcontroller project:

- Startup code and linker settings
- Clock, pin and peripheral initialization
- Definitions for on-board devices such as LEDs, buttons and sensors
- Configuration for the RTOS or runtime, if used

For an embedded Linux project:

- Bootloader and its configuration
- Kernel and kernel configuration
- Device tree describing the board
- Drivers for on-board peripherals
- Build recipes and root filesystem settings

## Why does a BSP matter?

The BSP gives the rest of the software a consistent view of the board. If application code calls board-level interfaces instead of manipulating pins directly, a hardware change can often be handled within the BSP. It also provides a defined place to record how the hardware is configured.

## Adapting a vendor BSP to a custom board

1. Obtain the BSP version that matches the processor or module
2. Build and run it on the reference hardware if available
3. Compare the reference schematic with the custom schematic
4. Update pin, clock, memory and peripheral configuration
5. Remove support for hardware that the custom board does not have
6. Test each interface on the custom board

Electrical checks come first; see the [hardware bring-up checklist](/blog/hardware-bring-up-checklist/).

## Managing BSP versions

- Record the original vendor version or commit
- Keep local modifications as identifiable patches or commits
- Avoid editing generated vendor files without documenting the change
- Tag the BSP version used for each released hardware revision
- Review vendor updates for fixes, security patches and compatibility changes

Long-term availability of vendor support is one factor in choosing a module or custom processor platform; see [SoM vs custom board](/blog/som-vs-custom-processor-module/).

## Checklist for evaluating a BSP

- Supports the exact processor, module and peripherals used
- Source and build instructions are available
- Version and license information are clear
- Vendor support and update history are understood
- Adaptation effort for the custom board is estimated
- Tests exist or are planned for board-specific interfaces
