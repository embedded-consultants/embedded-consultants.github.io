---
title: "Hardware Bring-Up Checklist: The First Days With a New Board"
description: "A step-by-step bring-up checklist for new electronics: inspection, first power, rails, clocks, programming and interfaces, and the habits that make each fault quick to find."
date: 2026-12-02T08:00:00+01:00
category: "hardware"
metaTitle: "Hardware Bring-Up Checklist for New PCBs"
ogImage: "/blog/og/bring-up-checklist.png"
author: "Embedded Consultants Engineering Team"
tags: ["bring-up", "PCB", "hardware", "testing"]
definition: "Board bring-up is the controlled process of powering, programming and verifying a newly assembled PCB one subsystem at a time, so each fault is found in isolation and the board is proven ready for firmware and validation work."
takeaways:
  - "Bring up one subsystem at a time, in dependency order: power, clocks, reset, programming, then interfaces."
  - "Inspect and measure before applying power. Many faults can be found with a magnifier and a multimeter."
  - "Use a current-limited supply for first power and know the expected current before you turn it on."
  - "Write the bring-up plan before the boards arrive, and log every measurement and rework."
  - "A short test firmware that exercises each peripheral saves more time than starting with the application."
faq:
  - q: "What is the first thing to do with a new PCB?"
    a: "Inspect it before powering it: check for solder bridges, missing or rotated parts and polarity on diodes, electrolytic capacitors and connectors, then measure the resistance of each power rail to ground to catch shorts."
  - q: "How should you apply power the first time?"
    a: "Use a bench supply with the current limit set a little above the expected idle current, raise the voltage slowly, and watch for current that rises faster than expected. If the board allows it, power each regulator stage separately."
  - q: "What should bring-up firmware include?"
    a: "Small, separate tests for each peripheral: GPIO toggles, clock output, UART echo, bus scans for I2C and SPI devices, ADC readings against known inputs, and memory read and write tests."
---
Board bring-up goes fastest when it follows a plan: inspect before power, apply power with a current limit, verify rails and clocks, get a debugger connected, then prove each interface one at a time. Every step depends on the one before it, so a fault found in order is usually a fault found quickly. Skip ahead to the application firmware, and a missing pull-up can look like a software bug for days.

This is the checklist we use when the first boards of a new design come back from assembly.

## What should be ready before the boards arrive?

Bring-up starts at the desk, not at the bench. Before the boards are delivered, prepare:

- **A bring-up plan** listing each subsystem, the order to test it in, and the expected result
- **Expected values:** every rail voltage, idle and active current, clock frequencies, reset timing
- **Printed or on-screen schematics and assembly drawings** with test points marked
- **A bring-up firmware skeleton** with one small test per peripheral
- **A log template** for measurements, observations and rework, per board serial number
- **Equipment:** current-limited bench supply, multimeter, oscilloscope with suitable probes, debugger, logic analyzer, thermal camera or at least a thermocouple

Order more boards than you think you need. A board that gets heavy rework becomes a poor reference for the next measurement.

## Step 1: visual inspection

Check under magnification before anything else:

- Solder bridges, especially on fine-pitch ICs and connectors
- Missing, wrong or rotated components; compare against the assembly drawing
- Polarity of diodes, LEDs, tantalum and electrolytic capacitors
- Pin 1 orientation of every IC
- Damage from depaneling near board edges
- Connector pinout against the mating cable, not only against the footprint

If the assembler supplied X-ray images for BGA or QFN parts, review them now.

## Step 2: unpowered measurements

With the board unpowered, measure the resistance from each power rail to ground. A reading near zero ohms points to a short; an unusually low reading compared with a second board points to a wrong part or a bridge. Check the input protection, fuse and reverse-polarity circuit for continuity in the right direction.

Comparing two boards side by side is one of the most effective tricks in bring-up. A difference between them is a lead worth following.

## Step 3: first power with a current limit

Use a bench supply with the current limit set modestly above the expected idle current:

1. Start at zero volts and raise the voltage slowly toward nominal
2. Watch the current: a sudden jump or a current that keeps rising indicates a fault
3. Check for hot components with a finger, thermocouple or thermal camera
4. Stop at the first surprise and find the cause before going further

If the design has jumpers, zero-ohm links or solder bridges between power stages, power each stage separately. This is one of the strongest reasons to include them in the first revision.

## Step 4: verify every power rail

For each regulator:

- **DC voltage** at the load, not only at the regulator output
- **Ripple and noise** with a short ground spring on the probe, not the long ground lead
- **Startup sequence and timing** against what each IC's datasheet requires
- **Behavior under load**, using the board's own loads or an electronic load
- **Switching regulator stability:** look at the switch node and output for ringing or bursts that the datasheet does not describe

A rail that is correct at idle and sags under load will cause intermittent faults that look like firmware problems later.

## Step 5: clocks and reset

Before trying to program anything:

- Confirm the main oscillator or crystal is running, with the probe effect in mind; measure on a buffered output or an MCU clock-out pin if one is available
- Check the 32 kHz crystal if the design has one; these are sensitive to load capacitance and layout
- Measure the reset line: it should release cleanly after the rails are stable
- Check boot mode and strapping pins against the intended configuration

## Step 6: connect the debugger and program

Connect through the debug interface and confirm the chip ID can be read. Then:

- Erase and program a minimal firmware that toggles a GPIO and prints over UART
- Confirm the clock configuration by measuring the toggle frequency
- Verify the board can be reprogrammed repeatedly, including after a power cycle

If the debugger cannot connect, go back to power, clocks, reset and boot strapping. The cause is almost always there.

## Step 7: bring up interfaces one at a time

With a working debug console, test each peripheral with its own small test:

- **GPIO:** every LED, button, enable and interrupt line
- **I2C and SPI:** scan the bus, read device ID registers, check pull-ups and signal edges on the scope
- **UART, USB, Ethernet, CAN:** loopback where possible, then against a known-good partner
- **ADC inputs:** apply known voltages and compare readings with the expected scaling
- **External memory:** full read and write patterns, not only a single address
- **Radios:** first confirm the module is alive over its host interface; RF performance comes later with the right equipment
- **Sensors and actuators:** basic function, then range and accuracy

Record each result. A peripheral that "seemed to work" is not the same as one that was tested.

## Step 8: thermal and stress checks

Once the board runs its full functional load:

- Measure temperatures of regulators, power stages and processors at maximum load
- Check behavior at minimum and maximum input voltage
- Power-cycle the board many times in a row and watch for failed boots
- Apply brown-out conditions to see whether the board recovers cleanly

These checks often expose startup sequencing and reset problems that a single power-up on the bench never shows.

## Keep a rework and errata log

Every bodge wire, swapped resistor and cut trace goes into the log, with the board serial number and the reason. At the end of bring-up this log becomes the change list for the next revision. Without it, a fix made on one board quietly disappears from the design.

Also log what went right. A confirmed measurement is evidence for the design review and saves re-measuring it after the next respin.

## Design choices that make bring-up easier

The best bring-up decisions are made during schematic and layout:

- Test points on every rail, clock, reset and key bus
- Zero-ohm links or jumpers to isolate power stages
- A debug UART and debug connector that are reachable with the enclosure off
- LEDs on the main rails and a status LED driven by firmware
- Spare footprints for filtering, pull-ups and termination
- Labelled silkscreen for connectors, test points and jumpers

Most of these cost almost nothing on the BOM and save hours on the bench.

## How we help

Embedded Consultants designs [boards](/services/pcb-design/) with bring-up and production test in mind, and brings up hardware together with the [firmware](/services/embedded-firmware/) that runs on it. If you have new boards on the way, or a board that works on some units and not on others, we can help find the cause quickly. See our [PCB design review checklist](/blog/pcb-design-review-checklist/) for what we review before a board is released.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
