---
title: "Working With an Embedded Software Consultant: Scope, Deliverables and Acceptance"
description: "How to scope an embedded software consulting engagement: define the device software to be delivered, agree interfaces with hardware, split work into reviewable stages, and set acceptance criteria."
date: 2027-01-02T08:00:00+01:00
category: "firmware"
metaTitle: "Working With an Embedded Software Consultant"
ogImage: "/blog/og/embedded-software-consulting.png"
author: "Embedded Consultants Engineering Team"
tags: ["embedded software", "firmware", "consulting", "process", "handover"]
definition: "An embedded software consulting engagement is a defined piece of work in which an external engineering team designs, develops, reviews or takes over the software that runs on a device, against agreed deliverables and acceptance criteria."
takeaways:
  - "Describe the problem in terms of device behavior and hardware, not a list of preferred tools."
  - "Separate device software from supporting work such as companion apps and backend services."
  - "Split the engagement into stages with deliverables that can be demonstrated on hardware."
  - "Keep source code in a repository you control, and verify that the build works from a clean machine."
  - "Agree acceptance criteria and the change process before development starts."
faq:
  - q: "What should I prepare before contacting an embedded software consultant?"
    a: "A short description of the device, its functions and interfaces, the current state of the hardware, any existing code, and the constraints on timing and delivery. State clearly what is still unknown. Access to confidential material can wait until confidentiality terms are agreed."
  - q: "Should development start before the custom hardware exists?"
    a: "Parts of it can. Architecture, application logic, protocol definitions and tests can start on a development board or with simulated inputs. Code that depends on specific peripherals, pins or timing still needs verification on the custom board."
  - q: "What deliverables should an embedded software consultant hand over?"
    a: "Typically the source code, build and programming instructions with pinned tool versions, architecture and interface documentation, test procedures and results, and a record of third-party components. Agree the exact list in the scope."
  - q: "How do you accept embedded software?"
    a: "Check each agreed requirement against a demonstration or a recorded test on the intended hardware. Include error conditions such as power loss, missing peripherals and communication failures, as well as normal operation."
---
An embedded software consulting engagement goes well when both sides agree, before development starts, what the device must do, what will be delivered, and how each delivery will be accepted. A vague brief such as "write the firmware for this board" leaves the hard questions open: who defines the interface to the host system, what happens when the hardware changes, and whether anyone else can rebuild the result. Those questions tend to surface late, when changing the agreement is expensive.

This article covers how to set up the engagement itself. Choosing between an outside partner and your own team is a separate decision, discussed in [outsourcing vs in-house hardware team](/blog/outsourcing-vs-in-house-hardware-team/).

## Start with a brief about the device

A useful first brief is short and concrete:

- The device and its main functions
- The processor or microcontroller, if selected, and the state of the hardware
- External interfaces, sensors, actuators and communication links
- Existing code, tools and documentation
- Power, timing and memory constraints that are already known
- The result you need, and how you will recognize it

Separate mandatory behavior from preferences. If the design is still open, say so; the consultant may be able to flag a hardware choice that makes the software harder. Our article on [writing hardware requirements](/blog/hardware-requirements-specification-electronics/) explains how to turn needs into verifiable requirements.

## Draw the boundary of the work

Embedded software often touches several other systems. Mark what is inside the engagement:

- Boot process, drivers and hardware abstraction
- Application logic and control loops
- Communication protocols
- Configuration storage, logging and updates
- Production programming and test modes

List adjacent work separately. A companion app, a desktop configuration tool or a backend service may be needed to use the product, but these are supporting pieces with their own scope. Whatever the split, define the interface between them and who owns each side.

## Use an initial assessment to reduce uncertainty

If there is existing code or unfinished hardware, a short, bounded assessment before the main development work can clarify the risks. Its output should be written:

- What exists and what can be built today
- Technical risks and missing information
- Proposed architecture or changes
- Assumptions behind the estimate

Assessment findings should feed into the scope. If the project was left without its original developer, the priorities are covered in [your engineer quit mid-project](/blog/engineer-quit-mid-project-first-two-weeks/).

## Split development into reviewable stages

Divide the work into stages that each end with something you can inspect:

1. **Architecture:** modules, boot flow, interfaces and the choice of bare-metal, RTOS or Linux, with reasons
2. **Hardware interfaces:** drivers and peripheral communication on a development board or custom hardware
3. **Application behavior:** the main functions, error handling and recovery
4. **Release preparation:** production programming, diagnostics, testing and handover

Tie each stage to the hardware schedule. Early software can run on a development board, but timing, power and peripheral behavior must be confirmed on the product hardware. Agree in advance how a board revision changes the plan: who updates the software, and how the change is recorded.

## Define acceptance criteria that can be tested

For each stage, write criteria that another engineer could check:

- Required inputs, outputs and behavior
- Timing or resource limits, where they matter
- Behavior under faults and invalid inputs
- The hardware revision and firmware version used for the check
- The evidence to be recorded: a test log, a demonstration or a report

Avoid criteria such as "works reliably" or "code is clean". If code quality matters, specify the review practice, static analysis or tests that will be applied.

## Keep control of the code during the project

- Work in a repository your team can access from the start
- Review changes regularly, or have someone on your side follow them
- Record architecture decisions and the reasons for them
- Track third-party libraries and their licenses

A handover at the end is easier if it rehearses what already happened during development. Ask for a build on a clean machine from the repository alone. If that build fails, some dependency exists only on one developer's computer.

## Plan for changes and the end of the engagement

Hardware and product requirements change. Agree how a requested change is evaluated, written down and approved before work on it begins. At the end, the team that takes over should receive:

- Tagged source code matching the released firmware
- Build, programming and debug instructions
- Interface documentation
- Test procedures and open issues
- A list of known limitations

If the next step is manufacturing, include programming and test information in [the design handover package](/blog/design-handover-package-manufacturing/).

## A checklist for the engagement

- Device brief covers functions, hardware state, interfaces and constraints
- Boundary between device software and supporting systems is written down
- Existing code and hardware assessed where relevant
- Stages and deliverables aligned with hardware availability
- Acceptance criteria defined for each stage
- Repository access and clean-machine build agreed
- Change process and final handover documented

## How we help

Embedded Consultants provides [embedded software consulting](/services/embedded-software/) and [embedded firmware](/services/embedded-firmware/) alongside [PCB design](/services/pcb-design/) and [mechanical design](/services/mechanical-design/). Our [plug-in team](/plug-in-team/) approach starts with a written view of the risks in your device software.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
