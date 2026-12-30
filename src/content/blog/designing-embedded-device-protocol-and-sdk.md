---
title: "Designing a Communication Protocol and Device SDK for an Embedded Product"
description: "How to design the protocol between an embedded device and other software: choose messages and framing, handle errors, version the interface, secure access and decide what a device SDK should provide."
date: 2027-01-12T08:00:00+01:00
category: "firmware"
metaTitle: "Designing an Embedded Device Protocol and SDK"
ogImage: "/blog/og/device-protocol-sdk.png"
author: "Embedded Consultants Engineering Team"
tags: ["protocols", "SDK", "firmware", "embedded software", "interfaces"]
definition: "An embedded device protocol is the agreed format and sequence of messages that a device and other software use to exchange commands, data and status; a device SDK is a supporting library that lets other software use that protocol without implementing every message itself."
takeaways:
  - "Define the protocol from the operations the device must support, independently of a single transport where practical."
  - "Specify framing, data types, byte order, units and valid ranges in a written interface document."
  - "Handle timeouts, duplicate commands, errors and partial messages explicitly."
  - "Include version information so devices and software can evolve without breaking each other."
  - "Treat a device SDK as supporting software, and keep its interface smaller than the internal firmware."
faq:
  - q: "When should an embedded product use a standard protocol instead of a custom one?"
    a: "Use an existing standard when it fits the application and other equipment already supports it, for example a common industrial or sensor profile. A custom protocol can be justified when the product needs operations or data that existing standards do not cover well."
  - q: "Does every embedded product need an SDK?"
    a: "No. An SDK is useful when other developers or several applications need to integrate with the device. If only one internal tool communicates with it, a well-documented protocol may be enough."
  - q: "Why does a device protocol need versioning?"
    a: "Deployed devices and the software that communicates with them are not always updated together. Versioning lets each side determine which features the other supports and behave safely when they differ."
  - q: "Should the same protocol work over USB, UART and Bluetooth?"
    a: "It can, if the message format is separated from the transport. Each transport still has different limits for message size, connection behavior and reliability, which the design must account for."
---
A device protocol is easier to maintain when it is designed as a documented interface: a defined set of commands and data, clear error behavior and a way to identify versions. Protocols often begin as a few bytes sent over a serial port during bring-up. Once test fixtures, configuration tools and other software depend on those bytes, changing them becomes difficult, especially after devices have shipped.

Here is a practical approach to designing the protocol, and the optional SDK around it.

## Decide whether a standard protocol fits

Before defining a custom protocol, check whether an existing one meets the need:

- Which systems must communicate with the device?
- Do those systems already support a standard industrial, sensor or wireless protocol?
- How much data is exchanged, and how quickly?
- What memory and processing capacity does the device have?

A standard protocol can reduce integration work. A custom protocol may still be appropriate for a specific product, but it needs the same documentation discipline. On-board buses such as those compared in [SPI vs I2C vs UART](/guides/spi-vs-i2c-vs-uart/) carry data; the application protocol defines what that data means.

## List the operations

Write down what other software needs to do with the device:

- Read identification, hardware revision and firmware version
- Read measurements or current status
- Change configuration
- Start, stop or control a function
- Receive events or periodic data
- Enter diagnostic or update modes

Assign each operation a clear purpose. Avoid commands that combine several unrelated actions, because they are harder to test and to extend.

## Specify the message format

Document every element of the messages:

- How the start and end of a message are recognized
- Maximum message length
- Field types, byte order and encoding
- Units, scaling and valid ranges
- Sequence identifiers used to match responses to requests
- Error detection, where the transport does not already provide it

If the same messages run over several transports, separate the message definition from the transport framing. A byte stream such as UART needs different framing from a packet-based link.

## Define behavior when things go wrong

Normal exchanges are only part of the interface. Specify:

- How long the sender waits for a response
- Whether a request may be retried, and what happens if the device receives it twice
- Error codes for unknown commands, invalid values and states that do not allow the operation
- How the receiver resynchronizes after a corrupted or partial message
- What the device does when the connection is lost during an operation

Commands that change the physical state of the device deserve particular care. If retrying a command could repeat an action, include a way to recognize duplicates or define the command so that repeating it has the same effect as sending it once.

## Plan for versions and compatibility

- Provide a way to read the protocol version and supported capabilities
- Define how a receiver handles unknown fields or unknown commands
- Prefer adding optional features over changing the meaning of existing fields
- Keep compatibility information with firmware release notes

Devices in the field may run different firmware versions. Test new supporting software against older device firmware if that combination will be supported, and the reverse where relevant.

## Control access to operations

Separate operations that any user may perform from those that change configuration, calibration or security settings. Require authentication for sensitive operations, and protect communication where the data or commands need confidentiality or integrity. Do not rely on undocumented commands for protection. Credential handling is discussed in [protecting credentials and device identity](/blog/embedded-device-credentials-and-key-storage/).

Production and service commands should be available only under the conditions the product defines.

## Decide what a device SDK should provide

If external developers or multiple applications will use the device, an SDK can hide message details behind a stable interface.

- Offer the operations users need, with clear names, units and error reporting
- Handle connection, timeouts and protocol versions consistently
- Provide examples and a documented way to discover or connect to devices
- Keep the SDK version mapped to supported protocol versions
- Include tests or reference messages that both firmware and SDK tests use

The device remains the core product. SDKs, companion apps and backend integrations are supporting software, so give them a defined scope and avoid moving essential device behavior into them.

## Test the interface

- Use the same set of valid and invalid reference messages to test both sides
- Test maximum lengths, boundary values and malformed messages
- Interrupt connections and restart devices during exchanges
- Check compatibility across supported versions
- Run protocol tests automatically when firmware changes; see [automated firmware testing](/blog/automated-firmware-regression-testing-ci/)

## A device protocol and SDK checklist

- Standard protocols considered before defining a custom one
- Operations and responsibilities listed
- Framing, data types, units and limits documented
- Timeouts, retries, errors and connection loss handled
- Versioning and compatibility rules defined
- Sensitive operations protected
- SDK scope defined, if an SDK is needed
- Both sides tested against shared reference messages

## How we help

Embedded Consultants designs device interfaces across [embedded firmware](/services/embedded-firmware/), [embedded software](/services/embedded-software/), [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/), with supporting apps and backend software where the product needs them. Our [plug-in team](/plug-in-team/) approach starts with a written view of the design risks.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
