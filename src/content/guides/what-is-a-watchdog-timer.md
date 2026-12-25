---
title: "What Is a Watchdog Timer in Embedded Systems?"
description: "A watchdog timer is a timer that resets a microcontroller if firmware does not refresh it within a set period. It lets an embedded system recover on its own when firmware hangs, crashes or gets stuck, provided it is refreshed only when the system is working correctly."
metaDescription: "A watchdog timer resets a microcontroller if firmware does not refresh it within a set period, so an embedded system can recover from hangs and lock-ups."
metaTitle: "What Is a Watchdog Timer in Embedded Systems?"
date: 2026-12-23T08:00:00+01:00
updated: 2026-12-23T08:00:00+01:00
definition: "A watchdog timer is a countdown timer, inside or outside a microcontroller, that triggers a reset or other recovery action if firmware fails to refresh it before it expires."
takeaways:
  - "A watchdog detects firmware that stops making progress and restarts the system."
  - "Refreshing the watchdog is often called kicking or petting it."
  - "Watchdogs can be internal, independent, windowed or external."
  - "A watchdog helps only if it is refreshed from code that runs when the system is healthy."
  - "The product needs a defined, safe behavior after a watchdog reset."
faq:
  - q: "What happens when a watchdog timer expires?"
    a: "Typically it resets the microcontroller, which restarts firmware from the beginning. Some external watchdogs can instead signal an interrupt or control other circuitry, depending on the design."
  - q: "What is the difference between an internal and an external watchdog?"
    a: "An internal watchdog is part of the microcontroller. An external watchdog is a separate device that monitors the microcontroller and can reset it, adding independence from the microcontroller's own clocks and power."
  - q: "What is a windowed watchdog?"
    a: "A windowed watchdog must be refreshed within a defined time window. A refresh that comes too early or too late triggers a reset."
  - q: "Can a watchdog catch every firmware failure?"
    a: "No. A watchdog catches cases where firmware stops refreshing it. Firmware that keeps refreshing the watchdog while behaving incorrectly will not be detected, so refresh points and additional checks matter."
tags: ["firmware", "watchdog", "reliability", "definition"]
related:
  - href: /services/embedded-firmware/
    label: Embedded firmware
  - href: /services/embedded-software/
    label: Embedded software consulting
  - href: /guides/bare-metal-vs-rtos/
    label: Bare-metal vs RTOS
  - href: /blog/firmware-architecture-ota-updates/
    label: Firmware architecture for OTA updates
  - href: /blog/hardware-bring-up-checklist/
    label: Hardware bring-up checklist
  - href: /plug-in-team/
    label: Plug-in hardware team
---
## How a watchdog timer works

1. The watchdog starts counting down, at startup or when enabled
2. Firmware refreshes the watchdog periodically while it is working correctly
3. If firmware hangs or gets stuck and stops refreshing, the timer expires
4. The watchdog resets the microcontroller
5. Firmware restarts and can check why the reset happened

## Types of watchdog timers

| Type | Description | Typical reason to use |
|---|---|---|
| Internal watchdog | Built into the microcontroller | Simple recovery from firmware hangs |
| Independent watchdog | Internal watchdog with its own clock source | Keeps running if the main clock fails |
| Windowed watchdog | Must be refreshed within a time window | Detects refreshes that occur too early |
| External watchdog | Separate device that resets the microcontroller | Independence from the microcontroller |

## Common mistakes

- Refreshing the watchdog from a timer interrupt that runs even when the application is stuck
- Refreshing the watchdog inside a wait loop for a peripheral
- Setting a timeout shorter than legitimate long operations, such as flash writes
- Ignoring the reset cause at startup
- Leaving outputs in an undefined state after reset

## Watchdogs in multitasking firmware

In firmware with several tasks, one task can keep running while another is stuck. A supervising task can check that critical tasks are alive and refresh the watchdog only when all are healthy. Task structure is discussed in [bare-metal vs RTOS](/guides/bare-metal-vs-rtos/).

## Watchdogs and firmware updates

After a firmware update, repeated watchdog resets can indicate that the new image is faulty. Bootloaders can use this to revert to a previous image; see [firmware architecture for OTA updates](/blog/firmware-architecture-ota-updates/).

## Checklist for using a watchdog

- Failures the watchdog should catch identified
- Watchdog type chosen
- Refresh only from healthy execution paths
- Timeout checked against worst-case timing
- Reset cause read and recorded at startup
- Safe behavior after reset defined
- Watchdog tested by deliberately causing a hang
