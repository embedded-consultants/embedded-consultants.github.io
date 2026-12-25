---
title: "Salvage or Rebuild? How to Judge Inherited Firmware and PCBs"
description: "A practical way to decide whether to salvage or rebuild an inherited hardware design: audit criteria for firmware and PCBs, partial-rebuild options and the questions that decide it."
date: 2026-12-09T08:00:00+01:00
category: "strategy"
metaTitle: "Salvage or Rebuild Inherited Firmware and PCBs"
ogImage: "/blog/og/salvage-or-rebuild.png"
author: "Embedded Consultants Engineering Team"
tags: ["strategy", "firmware", "PCB", "project recovery"]
definition: "A salvage-or-rebuild assessment is a structured audit of inherited firmware and PCB designs that decides, with evidence, which parts can be kept and fixed and which should be rewritten or redesigned."
takeaways:
  - "Salvage versus rebuild is rarely all or nothing. Judge each subsystem and layer separately."
  - "Judge by evidence: can it be built, tested and changed safely? Not by whether it currently runs on one bench."
  - "Keep what is verified and understood; rebuild what cannot be reproduced, tested or extended."
  - "The cost of unknowns belongs in the comparison. A rebuild has known scope; a salvage has risk that grows as you dig."
  - "Write the decision and its reasons down, so the next person knows why."
faq:
  - q: "How do you decide whether to rewrite inherited firmware?"
    a: "Check whether it builds reproducibly, has structure you can navigate, has tests or at least a way to verify behavior, and whether the hardware access is separated from application logic. If most changes would need touching everything, a rewrite of that layer is likely cheaper."
  - q: "When is a PCB worth keeping?"
    a: "When the schematic is complete and understood, the layout follows the main parts' recommendations, the board passed bring-up and the relevant pre-compliance checks, and the BOM can actually be bought. A board that needs only a few documented fixes is usually worth a revision, not a redesign."
  - q: "Can you keep the hardware and rewrite only the firmware?"
    a: "Yes, and it is a common outcome. If the board is sound, a firmware rewrite on top of it avoids a respin. The reverse also happens, with a layout revision and firmware kept."
  - q: "What documents do you need for a fair assessment?"
    a: "The full source repository with history, schematics and layout files, BOM, any test results, known issue lists, requirements and the toolchain versions. Missing items are findings in themselves."
---
Whether to salvage or rebuild inherited firmware and PCBs comes down to evidence, not impressions. Audit each part of the design for reproducibility, structure, testability and fit for the product's requirements. Keep what is verified and understood, rebuild what cannot be built, tested or changed safely, and compare both paths with the unknowns priced in. The answer is often a mix: the board is fine and the firmware is not, or the reverse.

This is the framework we use when a project arrives with existing work.

## Why is this decision so hard to make?

Inherited work arrives with sunk cost, partial documentation and optimism on both sides. The previous team usually did real work, and some of it is good. At the same time, the person who knew why things were done is gone or unreachable. That makes both choices risky:

- **Salvaging** can look cheaper, but hidden defects and unknowns keep surfacing, and each fix on a poorly understood base can create two more.
- **Rebuilding** has a clearer scope, but it throws away working parts and can repeat discovery work that was already paid for.

The way out is to turn unknowns into findings before deciding.

## Step 1: can you reproduce the project?

If you cannot build it, you cannot judge it. Start by following only the available instructions:

- Build the firmware from a clean checkout with a pinned toolchain
- Flash a board and confirm basic function
- Open the schematic and layout in the stated tool version and regenerate fabrication and assembly outputs
- Check that the BOM parts are available and match the design

Record every failed step. A design that only builds on one machine, or relies on an unnamed library version, has a reproducibility problem that costs time even if the design itself is good.

## How do you audit inherited firmware?

Judge the firmware on how safely it can change, not on whether it runs today.

**Structure**
- Is hardware access separated from application logic, or scattered through the code?
- Can you find where a given feature lives within minutes?
- Are modules small, with clear responsibilities, or are there very large files and global state everywhere?

**Correctness and robustness**
- Are there tests, even simple ones, or a way to verify behavior on hardware?
- How are errors handled: watchdog, fault handlers, communication timeouts, brown-out recovery?
- Are interrupts and shared data handled carefully, or are there signs of race conditions?

**Maintainability**
- Is the build reproducible, with a version-controlled history that explains changes?
- Are dependencies, vendor libraries and RTOS versions known and updatable?
- Is there a bootloader and update path if the product needs one? Our [OTA architecture guide](/blog/firmware-architecture-ota-updates/) lists what that should include.

**Fit**
- Does the architecture suit the product's real requirements, such as timing, power, memory and security?
- Is there headroom, or is the MCU already nearly full?

Code that is ugly but structured and testable is a good salvage candidate. Code that works but cannot be understood or tested is a liability, because the next change is a gamble.

## How do you audit an inherited PCB design?

**Schematic**
- Is it complete, readable and consistent with the layout?
- Do the main ICs follow the datasheet application circuits and the manufacturer's guidance?
- Are the power tree, reset, clocks, protection and boot configuration clearly designed?

**Layout**
- Stack-up, return paths, decoupling and switching-regulator loops
- Placement for test access, programming and rework
- Board-edge, connector and mechanical fit

**Evidence**
- Were the boards built and brought up? Is there a list of bodges, cut traces and wire fixes that never made it back into the files?
- Were EMC pre-compliance or thermal measurements taken?

**Manufacturability**
- Can the BOM be bought, with alternates for risky parts? See our notes on [component obsolescence](/blog/component-obsolescence-industrial-electronics/).
- Do the files pass a [DFM review](/blog/dfm-pitfalls-prototype-to-mass-production/), with a test strategy and programming access?

A board with a documented, small list of fixes is a good candidate for a revision. A board where the schematic and layout disagree, the BOM cannot be built and bodges are everywhere is closer to a redesign, even if the idea is sound.

## What decides between salvage and rebuild?

Weigh these questions for each layer:

1. **Can we verify it?** If you can test behavior, you can fix defects in a controlled way.
2. **Can we change it safely?** If every change touches everything, the cost of each change is high.
3. **Does it fit the requirements?** A design that does not meet power, timing, safety or cost requirements will need rework anyway.
4. **Do we understand it?** Understanding can be bought through reverse engineering, but at a price that belongs in the comparison.
5. **What is the cost of being wrong?** For a medical or automotive product the cost of a hidden defect is much higher than for a prototype. Our guide to [medical and automotive electronics](/blog/medical-automotive-electronics-design/) explains why evidence matters.

If most answers are yes, salvage. If most are no, rebuild that layer.

## The middle paths are often the best

Few projects need an all-or-nothing choice:

- **Keep the board, rewrite the firmware:** avoids a respin when the hardware is sound
- **Keep the firmware core, replace the drivers and structure around it:** often enough when the logic is good but the hardware layer is tangled
- **Revise the PCB, keep the architecture:** fix layout and errata, keep the schematic concept
- **Stabilize first, then refactor:** build tests around the current behavior before changing it, so improvements are safe

Each path has a different scope, so compare them in writing.

## How should you compare costs honestly?

Put both options on the same page:

- **Scope:** what exactly is delivered, and what is left out
- **Unknowns:** the risks in each path, and what would reduce them
- **Dependencies:** boards to build, parts to buy, certifications that restart
- **What you own at the end:** documented source, files, tests and build instructions

A salvage estimate that ignores unknowns and a rebuild estimate that ignores lost working parts are both unfair. Reasonable estimates carry ranges and name their assumptions.

## Document the decision

Whichever way you go, record the decision, the evidence and what you kept or replaced. It prevents the same debate in six months and gives new engineers a map.

## How we help

Embedded Consultants reviews inherited hardware and firmware across [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/), [embedded software](/services/embedded-software/) and [mechanical design](/services/mechanical-design/), and gives you a written view of what to keep, fix or rebuild. If a project has just changed hands, our [plug-in team](/plug-in-team/) can start with that assessment. You may also want our guide to the [first two weeks after an engineer leaves](/blog/engineer-quit-mid-project-first-two-weeks/).

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
