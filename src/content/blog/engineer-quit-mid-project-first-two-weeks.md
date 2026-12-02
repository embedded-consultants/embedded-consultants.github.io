---
title: "Your Engineer Quit Mid-Project: What to Do in the First Two Weeks"
description: "A practical two-week plan for when a hardware or firmware engineer leaves mid-project: secure the files, rebuild the project, map the knowledge gaps and choose how to keep going."
date: 2026-12-08T08:00:00+01:00
category: "strategy"
metaTitle: "Engineer Quit Mid-Project? A Two-Week Recovery Plan"
ogImage: "/blog/og/engineer-quit.png"
author: "Embedded Consultants Engineering Team"
tags: ["strategy", "hardware teams", "firmware", "project recovery"]
definition: "A mid-project engineer departure is a knowledge and continuity risk: the design files, build process, test setups and the reasons behind decisions may exist only in one person's head, and the first two weeks decide how much of that can be recovered."
takeaways:
  - "Week one is about securing and reproducing: collect every file, credential and tool, then prove the project builds from a clean machine."
  - "Week two is about mapping: write down what is done, what is half done, what is unknown, and what the next milestone really needs."
  - "Undocumented knowledge is the biggest loss. Capture it from the departing engineer while you still can, even in a short, structured session."
  - "Do not decide between hiring, a freelancer and an external team until the gap is written down, because the answer depends on which skills are missing."
  - "Keep the product date and the project reality separate until the audit is finished."
faq:
  - q: "What is the first thing to do when a key engineer leaves?"
    a: "Secure access and assets: source repositories, design files, signing keys, cloud accounts, licenses, lab equipment configurations and supplier accounts. Then check that nothing exists only on a personal laptop or in someone's email."
  - q: "How do you know whether the project can be rebuilt without the engineer?"
    a: "Try it. On a clean machine, follow only the written instructions to build the firmware, open the schematic and layout, and regenerate production files. Every step that fails or needs a guess is a documented gap."
  - q: "Should you hire a replacement or bring in outside help?"
    a: "It depends on the audit result and the date. A hire fits when the role is permanent and you can wait for the search. Outside help fits when the project has a near deadline or needs several disciplines at once. Many teams use outside help to bridge until the hire arrives."
  - q: "Can a departing engineer still help?"
    a: "Often yes, if the handover is structured. A few focused sessions on architecture, known bugs, open decisions and test procedures recover more than a general wiki dump. Record the sessions with the engineer's consent."
---
When a key engineer leaves in the middle of a hardware project, the first two weeks matter more than the next two months. In week one, secure every file, account and tool, and prove that the project builds from a clean machine. In week two, map what is finished, what is half done and what nobody knows. Only then decide how to keep going: hire, bring in a freelancer, or plug in an outside team. Deciding earlier means deciding without the facts.

Here is the plan we would follow, day by day.

## Days 1 to 3: what must be secured immediately?

Start with access and ownership. Do this before anything else, ideally while the person is still reachable.

- **Source control:** all firmware, software and scripts in a repository you control, with full history. Check every branch, not just main, and any local-only work.
- **Design files:** schematics, layout, libraries, 3D models and manufacturing outputs, plus the exact ECAD and MCAD versions used.
- **Credentials and keys:** debug access, signing keys, certificates, cloud and OTA accounts, license servers, supplier and distributor accounts.
- **Hardware:** development boards, programmers, debuggers, special cables, jigs, and any prototypes with rework that is not in the files.
- **Documents:** requirements, datasheets, meeting notes, test results, supplier quotes and emails with the contract manufacturer.

Look for single points of failure. A signing key that exists only on one laptop, or a toolchain licence tied to one account, can stop a release even if every file is safe.

## Days 3 to 5: can the project be rebuilt from scratch?

This is the most revealing test. Ask someone else, or use a clean machine, to follow only the written instructions and:

1. Check out the firmware and build it with the documented toolchain
2. Flash a board and confirm it boots
3. Open the schematic and layout and regenerate Gerbers, BOM and assembly files
4. Run any existing tests

Every step that needs a guess, a missing file or a message to the departed engineer is a gap. Write each one down with a severity. A firmware project that only builds on one personal machine is not a project you own yet.

## What knowledge do you lose when an engineer leaves?

Files are the easy part. The harder loss is the knowledge that never reached a file:

- Why a part was chosen and what alternatives were rejected
- Which bugs are known and which workarounds are in place
- Which measurements were taken and what they showed
- Which parts of the design are fragile, and which are solid
- Which suppliers, tools and test setups behave in surprising ways
- What was promised to the customer or a colleague that is not in writing

If the engineer is still available, even for a few hours, use a structured handover. Sessions on architecture, known issues, open decisions and test procedures recover more than a general request to document everything. Record the sessions with consent, and have a second engineer ask questions from the outside; the questions are often more valuable than the answers.

## Days 6 to 10: audit what is really done

Replace the optimistic status with a written inventory. For each subsystem in hardware, firmware, software and mechanical, record:

- **Done and verified:** with the evidence, such as a measurement, a test log or a review
- **Done but not verified:** it exists and looks right, but nobody has proved it
- **In progress:** what is missing, and who knows
- **Not started:** with a rough size
- **Unknown:** things you cannot judge yet

The "done but not verified" and "unknown" columns are where schedule risk hides. Be honest here. A project reported as 80 percent complete often turns out to be done in the easy places and not started in the hard ones.

Pair this with a quick look at the code and design quality. Is the firmware structured, or a single large file? Does the layout follow the manufacturer's recommendations for the main parts? Are there open errata on the boards already built? If you find a large amount of inherited problems, the next step is deciding what to keep and what to rebuild, layer by layer.

## Days 8 to 12: separate the date from the project

Customers, investors and managers will ask about the date. Resist answering until the audit exists. Prepare two things:

- **What the next milestone really needs:** the tasks, the skills required and the lead times, such as board fabrication, parts and certification slots
- **What you can say now:** a short, honest statement that continuity work is under way, with a date when you will have a plan

An early, accurate message is easier to manage than a late correction.

## Days 10 to 14: choose how to continue

With the gap written down, the choice becomes concrete:

- **Hire a replacement:** right for a permanent role, but the search, notice period and ramp-up take time. It rarely closes a near-term gap on its own, and one hire seldom covers hardware, firmware and mechanical together.
- **Bring in a freelancer:** useful for a clearly bounded task. The risk is a single person again, with the same continuity problem you just lived through.
- **Plug in an outside team:** fits when several disciplines are missing, the date is near, or you want documentation and a clean handover built into the work.
- **A mix:** an outside team keeps the project moving and documents it, while you hire the permanent engineer who inherits a working system.

Whichever route you choose, write the scope, the deliverables and who owns the files before work starts.

## Prevent the next one

After the recovery, fix what made it painful:

- A written bring-up and build guide for every board and firmware image
- Design decisions logged, even in a short text file
- At least two people who can build, flash and test the product
- Keys and accounts owned by the company, not individuals
- A regular design review where a second engineer reads the work

None of this needs a heavy process. It needs a habit.

## How we help

Embedded Consultants covers hardware, [PCB design](/services/pcb-design/), [embedded firmware](/services/embedded-firmware/) and [mechanical design](/services/mechanical-design/), so one team can take over a project that lost its engineer, rebuild the picture and keep it moving. Our [plug-in team](/plug-in-team/) approach starts with a written assessment of the gap before any large commitment.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
