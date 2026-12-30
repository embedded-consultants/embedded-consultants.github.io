---
title: "Embedded Linux Bring-Up on a Custom Board: From Bootloader to Root Filesystem"
description: "How to bring up embedded Linux on a custom board: choose and pin the board support package, check boot configuration, adapt the bootloader and device tree, build the root filesystem and verify drivers."
date: 2027-01-03T08:00:00+01:00
category: "firmware"
metaTitle: "Embedded Linux Bring-Up on a Custom Board"
ogImage: "/blog/og/embedded-linux-bring-up.png"
author: "Embedded Consultants Engineering Team"
tags: ["embedded Linux", "firmware", "bring-up", "device tree", "BSP"]
definition: "Embedded Linux bring-up is the work of getting a bootloader, Linux kernel and root filesystem running on a specific board, and confirming that the operating system can use that board's memory, storage and peripherals."
takeaways:
  - "Start from a known board support package and record its exact versions before making changes."
  - "Boot mode pins, storage, power sequencing and the serial console must be correct in hardware before software can boot."
  - "The bootloader, device tree, kernel configuration and root filesystem should be changed and verified in a controlled order."
  - "A device tree describes the custom board; mismatches with the schematic are a common source of driver problems."
  - "Record every change in version control so the image can be rebuilt from source."
faq:
  - q: "What is needed to boot Linux on a custom board?"
    a: "The board must power up correctly and start from the configured boot source. Software typically consists of a bootloader, a Linux kernel, a device tree describing the hardware, and a root filesystem containing userspace programs."
  - q: "What does a device tree do?"
    a: "A device tree is a description of the hardware that the kernel reads at boot. It lists memory, buses, pins, interrupts, clocks, regulators and connected devices, so the kernel and drivers know what the board contains."
  - q: "How is embedded Linux bring-up different from checking a new PCB electrically?"
    a: "Electrical bring-up confirms that the board is assembled correctly and that its power rails, clocks and reset work. Embedded Linux bring-up starts from there and focuses on the software boot chain, kernel configuration and drivers."
  - q: "Can embedded Linux work start before the custom board arrives?"
    a: "Yes. The build system, kernel configuration and initial device tree changes can be prepared and tested on the vendor's reference board or a module. Board-specific peripherals still need to be verified on the custom hardware."
---
Embedded Linux bring-up on a custom board proceeds by adapting a known software baseline one boot stage at a time: bootloader, kernel and device tree, root filesystem, then the individual peripherals. Changing several stages at once makes it hard to tell whether a silent board has a power problem, a wrong boot setting or a software error.

This article covers the Linux side. Before starting it, complete the electrical checks in our [hardware bring-up checklist](/blog/hardware-bring-up-checklist/).

## Establish a software baseline before the boards arrive

- Obtain the vendor board support package, or the package supplied with the system on module
- Record the versions or commits of the bootloader, kernel, toolchain and build recipes
- Build the unmodified reference image and boot it on the reference board or module
- List every difference between the reference design and your board: memory, storage, pins, regulators and peripherals

That list of differences becomes the bring-up plan. If the processor platform is still open, [SoM vs custom board](/blog/som-vs-custom-processor-module/) compares the software implications.

## Check the hardware conditions for booting

Confirm from the schematic and on the board:

- Power rails follow the processor's required sequence
- Clocks and reset behave as expected
- Boot mode straps select the intended storage device
- The boot storage has power and is connected as designed
- A serial console is accessible, with the correct voltage level and ground reference

Keep the serial console available throughout development. Early boot messages are often the only indication of how far the system got. Also provide a recovery path, such as a secondary boot mode or debug access, for rewriting storage if the primary image does not boot.

## Bring up the bootloader and memory

The bootloader initializes the processor enough to load the kernel. Memory initialization is particularly sensitive: DDR settings depend on the memory devices and the board design.

- Use the memory configuration supplied or validated for the chosen memory
- Confirm that the bootloader reports the expected memory size
- Run memory checks appropriate to the platform
- Confirm access to boot storage
- Save and document bootloader environment settings

If the board uses a system on module, memory may already be initialized by the module vendor's software. Verify this rather than assuming it, especially if you move to a different module variant.

## Adapt the device tree and kernel

Compare the device tree against the schematic, net by net for the interfaces you changed:

- Pin multiplexing, pull settings and drive settings
- Bus addresses and chip-select lines
- Interrupt lines and their polarity
- Clocks, regulators and enable signals
- Reset and power-enable GPIOs

Then check that the kernel configuration includes the drivers and subsystems those devices need, either built in or as modules. A correct device tree entry does not help if the corresponding driver is missing.

Bring up interfaces in groups. Start with storage and buses, then connect peripherals that depend on them. Read the kernel log after each change and look for deferred probes, missing regulators and driver errors.

## Build and boot the root filesystem

The root filesystem holds userspace: initialization, services, libraries and the application.

- Confirm the kernel finds and mounts the intended root filesystem
- Start with a minimal image and add only needed packages
- Define partitions and mount points deliberately
- Check filesystem behavior after unexpected power loss
- Start the application automatically and confirm it restarts as intended

Configure persistent settings through the build system rather than editing files by hand on a running board. Manual edits are useful for experiments, but they disappear or get forgotten unless they are moved back into the build.

## Verify the whole board under load

Once individual peripherals work, run them together:

- Communicate with each peripheral repeatedly and check error counts
- Exercise storage, networking and displays at the same time where the product does
- Check suspend, resume and shutdown behavior if used
- Monitor temperature and throttling; see [thermal management in electronics](/blog/thermal-management-electronics-design/)
- Repeat cold boots and warm reboots, including interruptions during startup

## Freeze a reproducible release

- Commit all patches, device tree changes and build configuration
- Tag the software that matches each board revision
- Document how to flash a blank board in production
- Decide which components are responsible for future updates and security fixes

Production images and flashing steps belong in [the design handover package](/blog/design-handover-package-manufacturing/). Update design is covered in [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/).

## An embedded Linux bring-up checklist

- Baseline board support package built and recorded
- Differences from the reference design listed
- Power sequencing, boot straps, console and recovery path checked
- Bootloader, memory and storage verified
- Device tree compared with the schematic and kernel drivers enabled
- Root filesystem boots and starts the application automatically
- Peripherals tested together under load
- Release tagged and reproducible from source

## How we help

Embedded Consultants develops device software across [embedded software](/services/embedded-software/) and [embedded firmware](/services/embedded-firmware/), working alongside [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the risks in your board and its software.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
