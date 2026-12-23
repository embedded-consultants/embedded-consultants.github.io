---
title: "Watchdog Timers and Firmware Reliability: Designing Products That Recover on Their Own"
description: "How to use watchdog timers for reliable embedded firmware: hardware vs software watchdogs, windowed watchdogs, what must be checked before a refresh, reset cause handling and recovery behavior."
date: 2027-01-04T08:00:00+01:00
category: "firmware"
metaTitle: "Watchdog Timers for Reliable Embedded Firmware"
ogImage: "/blog/og/watchdog-reliability.png"
author: "Embedded Consultants Engineering Team"
tags: ["firmware", "watchdog", "reliability", "embedded", "reset"]
definition: "A watchdog timer is a hardware or software timer that resets a microcontroller if firmware does not refresh it within a set time, so that a hung or crashed system can restart instead of staying unresponsive."
takeaways:
  - "A watchdog only helps if firmware refreshes it from a point that proves the system is healthy, not from an interrupt or a loop that keeps running after a failure."
  - "Choose between internal, external and windowed watchdogs based on the failure modes the product must recover from."
  - "In multitasking firmware, each critical task should report health before the watchdog is refreshed."
  - "Record and check the reset cause at startup, so repeated watchdog resets are detected and handled."
  - "Define what the product does after a watchdog reset, including outputs, stored data and communication."
faq:
  - q: "What does a watchdog timer do?"
    a: "A watchdog timer counts down and resets the microcontroller if firmware does not refresh it in time. If firmware hangs, crashes or gets stuck in a loop that does not refresh the watchdog, the reset restarts the system."
  - q: "Where should firmware refresh the watchdog?"
    a: "From a place that runs only when the important parts of the firmware are working, such as the main loop or a supervising task that checks other tasks. Refreshing from a timer interrupt can hide failures, because the interrupt may keep running while the main application is stuck."
  - q: "What is a windowed watchdog?"
    a: "A windowed watchdog must be refreshed within a defined time window. Refreshing too early or too late triggers a reset, which can catch firmware that refreshes the watchdog in an unintended, overly frequent way."
  - q: "Is an internal watchdog enough?"
    a: "An internal watchdog covers many firmware failures, but it shares the microcontroller's clock and power. An external watchdog can add independence, which may be useful where reliability requirements are higher."
---
A watchdog timer makes embedded firmware more reliable when it is refreshed only by a system that is actually working, and when the product has a defined, safe behavior after the reset it triggers. A watchdog that is refreshed from a timer interrupt, or from a loop that keeps running while the real work has stopped, gives a false sense of reliability. The product stays unresponsive, and the watchdog never fires.

Here is how to design watchdog behavior deliberately.

## Decide which failures the watchdog must catch

Watchdogs address a specific class of failures: firmware that stops making progress. Typical causes include:

- Deadlocks between tasks or interrupts
- Infinite loops caused by unexpected inputs or states
- Corrupted memory or stack overflow
- Peripheral operations that never complete
- Disturbances from noise or electrostatic discharge

Other failures, such as wrong but consistent behavior, need different checks. List the failure modes that matter for the product, and decide which ones the watchdog should cover.

## Choose the type of watchdog

- **Internal watchdog:** built into the microcontroller, simple to use, but dependent on the same clock and supply
- **Independent internal watchdog:** often clocked from a separate internal oscillator, so it can still run if the main clock fails
- **Windowed watchdog:** requires a refresh within a time window, catching refreshes that happen too early
- **External watchdog:** a separate device that resets the microcontroller, independent of its internal clocks

The choice depends on the reliability needs, the microcontroller features and the cost. Microcontroller selection is discussed in [how to choose a microcontroller](/blog/how-to-choose-a-microcontroller/).

## Refresh the watchdog only when the system is healthy

The most common mistake is refreshing the watchdog from a place that does not reflect system health:

- A timer interrupt that runs even when the main application is stuck
- A loop that waits for a peripheral and refreshes the watchdog while waiting
- A single task that refreshes the watchdog regardless of other tasks

Better approaches:

- Refresh from the main loop after all required work has completed
- In multitasking firmware, let each critical task report that it is alive, and refresh only when all have reported
- Add timeouts to waits for peripherals and communication, so a stuck wait leads to a reset or recovery

Task structure is discussed in [bare-metal vs RTOS](/guides/bare-metal-vs-rtos/).

## Set the timeout deliberately

The timeout must be:

- Long enough for the longest legitimate path through the firmware, including startup, flash operations and slow communication
- Short enough that a failure is detected within an acceptable time for the product
- Checked against worst-case timing, not only typical behavior

Flash writes and firmware updates can pause execution. Make sure these operations do not cause unintended resets, or handle them explicitly. Update behavior is covered in [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/).

## Handle the reset cause

Most microcontrollers report why they reset. At startup:

- Read and store the reset cause
- Distinguish power-on, external reset, watchdog reset, brownout and software reset
- Count watchdog resets, and detect repeated resets in a short time
- Decide whether repeated failures should lead to a safe state, a fallback image or a diagnostic mode

Repeated resets after an update can be used to trigger rollback, as described in the OTA architecture article linked above.

## Define behavior after a watchdog reset

A reset is only useful if the product returns to a known state:

- Outputs and actuators should go to a safe state during and after reset
- Stored configuration and data should be checked for integrity
- Communication partners should handle a device that restarts
- The product should indicate faults where users or service staff need to know

Power supply behavior during startup also matters; input protection and supply design are covered in [industrial 24 V power input design](/blog/industrial-24v-power-input-design/).

## Add checks beyond the watchdog

A watchdog is one part of firmware reliability. Others include:

- Brownout detection and supply monitoring
- Stack monitoring and memory checks
- Assertions and error handling for unexpected states
- Communication timeouts and retries
- Logging of faults for diagnosis

Disturbances from outside, such as ESD, are discussed in [ESD protection for electronics products](/blog/esd-protection-electronics-product-design/).

## Test watchdog behavior

- Deliberately hang the firmware and confirm that the watchdog resets it
- Check behavior during long operations, such as flash writes
- Check reset cause reporting and repeated reset handling
- Check outputs and stored data after a reset
- Record results during bring-up; see the [hardware bring-up checklist](/blog/hardware-bring-up-checklist/)

## A watchdog reliability checklist

- Failure modes the watchdog must catch identified
- Watchdog type chosen for the reliability needs
- Refresh only from a point that proves system health
- Critical tasks monitored in multitasking firmware
- Timeout checked against worst-case timing and long operations
- Reset cause read, stored and monitored for repeated resets
- Safe behavior after reset defined for outputs, data and communication
- Watchdog behavior tested by deliberately causing failures

## How we help

Embedded Consultants develops firmware and hardware together across [embedded firmware](/services/embedded-firmware/), [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/), so recovery behavior is designed in rather than added after field failures. Our [plug-in team](/plug-in-team/) approach starts with a written view of the design and firmware risks.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
