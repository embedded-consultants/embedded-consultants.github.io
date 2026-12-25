---
title: "SPI vs I2C vs UART: Choosing a Serial Interface"
description: "SPI is best for fast, short-distance links to a few peripherals, using separate chip-select lines; I2C suits many low-speed peripherals on two shared wires with addressed devices; UART is best for simple point-to-point links, including debug consoles and modules."
metaDescription: "SPI vs I2C vs UART: SPI suits fast links to a few peripherals, I2C suits many addressed devices on two wires, and UART suits simple point-to-point links."
metaTitle: "SPI vs I2C vs UART: Choosing a Serial Interface"
date: 2026-12-23T08:00:00+01:00
updated: 2026-12-23T08:00:00+01:00
definition: "SPI, I2C and UART are serial communication interfaces used to connect microcontrollers to peripherals and other devices; they differ in wiring, speed, addressing, direction of data flow and the number of devices they connect."
takeaways:
  - "SPI uses separate clock, data and chip-select lines and supports high speeds over short distances."
  - "I2C connects many addressed devices on two shared lines, with lower speed and pull-up resistors."
  - "UART is an asynchronous point-to-point link with transmit and receive lines and an agreed baud rate."
  - "Choose based on speed, number of devices, pin count, distance and the interfaces the peripherals support."
  - "Signal integrity, pull-ups, voltage levels and routing matter for reliable communication on all three."
faq:
  - q: "What is the main difference between SPI and I2C?"
    a: "SPI uses a clock line, separate data lines and a chip-select line per device, which supports high speeds. I2C uses two shared lines, clock and data, and addresses each device in the protocol, which saves pins but usually limits speed."
  - q: "When should I use UART?"
    a: "UART suits simple point-to-point links, such as debug consoles, GPS or cellular modules, and communication between two processors, where an asynchronous link with agreed settings is enough."
  - q: "Why does I2C need pull-up resistors?"
    a: "I2C lines are driven open-drain, so devices pull the line low and resistors pull it high. The resistor values affect rise times and depend on bus capacitance and speed."
  - q: "Can SPI, I2C and UART be used between boards or over cables?"
    a: "They are mainly intended for connections on a board or within a product. Over longer cables they become sensitive to noise and signal quality, and interfaces designed for longer distances may be more suitable."
tags: ["interfaces", "firmware", "hardware", "comparison"]
related:
  - href: /services/pcb-design/
    label: Hardware and PCB design
  - href: /services/embedded-firmware/
    label: Embedded firmware
  - href: /services/embedded-software/
    label: Embedded software consulting
  - href: /blog/pcb-design-review-checklist/
    label: PCB design review checklist
  - href: /plug-in-team/
    label: Plug-in hardware team
---
## SPI vs I2C vs UART at a glance

| | SPI | I2C | UART |
|---|---|---|---|
| Signals | Clock, data out, data in, chip select per device | Clock and data, shared | Transmit and receive |
| Clock | Synchronous, from controller | Synchronous, from controller | Asynchronous, agreed baud rate |
| Addressing | Chip-select line per device | Address in protocol | None, point-to-point |
| Data flow | Full duplex | Half duplex | Full duplex |
| Speed | High | Low to moderate | Low to moderate |
| Pin count | Grows with number of devices | Two lines for many devices | Two lines per link |
| Best fit | Fast peripherals such as memories, displays, ADCs | Many low-speed sensors and configuration devices | Consoles, modules, processor-to-processor links |

## When is SPI the better choice?

- The peripheral needs high data throughput, such as flash memory or a display
- Only a few devices are connected
- Full-duplex transfer is useful
- Pins are available for chip-select lines

SPI has several modes defined by clock polarity and phase, so controller and peripheral settings must match.

## When is I2C the better choice?

- Many low-speed peripherals must share a bus
- Pin count is limited
- Devices support I2C addressing
- Speed requirements are modest

I2C needs care with addresses, which can conflict between devices, and with pull-up resistors and bus capacitance. Stuck buses need recovery handling in firmware.

## When is UART the better choice?

- Two devices communicate point to point
- A simple asynchronous link is enough
- Debug logging or a console is needed
- A module uses a serial command interface

Both ends must use the same baud rate and frame settings. Flow control can be added where needed.

## Design points for reliable serial links

- Match voltage levels between devices, or use level shifting
- Keep traces short and away from noisy signals where possible
- Check timing at the chosen speed
- Plan firmware drivers, timeouts and error handling
- Provide test access for debugging

Interface checks are part of a design review; see the [PCB design review checklist](/blog/pcb-design-review-checklist/).

## Questions to ask before deciding

- Which interfaces does each peripheral support?
- How much data must be transferred, and how fast?
- How many devices share the bus?
- How many pins are available?
- Are devices on the same board or connected by cable?
- Do devices use different voltage levels?
