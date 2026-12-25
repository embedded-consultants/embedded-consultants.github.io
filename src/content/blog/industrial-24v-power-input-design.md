---
title: "Designing a Robust 24 V Power Input for Industrial Electronics"
description: "24 V power input design for industrial electronics: set the voltage range, reverse-polarity path, TVS clamp, inrush control, filtering and brown-out behavior."
date: 2026-12-03T08:00:00+01:00
category: "power"
metaTitle: "24 V Power Input Design for Industrial Electronics"
ogImage: "/blog/og/industrial-24v-input.png"
author: "Embedded Consultants Engineering Team"
tags: ["power", "industrial", "hardware", "EMC"]
definition: "A robust industrial 24 V input is the protection, filtering and conversion stage that lets a device run from a nominal 24 V DC supply while tolerating the wide voltage range, miswiring, surges, fast transients and brown-outs found in real installations."
takeaways:
  - "Design for the full voltage range and transient environment of the installation, not for 24.0 V on the bench."
  - "Order matters: protection, then inrush control, then filtering, then conversion, each rated for the worst case it can see."
  - "Choose a TVS so its standoff voltage is above the maximum operating voltage and its clamping voltage stays below the absolute maximum of everything behind it."
  - "Long cables and ceramic input capacitors can ring well above the supply voltage at hot-plug; test for it."
  - "Brown-out behavior is a firmware requirement as much as a hardware one."
faq:
  - q: "What voltage range should a 24 V industrial input support?"
    a: "It depends on the standard and the installation. For example, IEC 61131-2, which covers programmable controllers, specifies a 24 V DC supply range of 19.2 V to 30 V. Many designs go wider to allow for cable drop and supply tolerance, and the input components must also survive surges above that range."
  - q: "How do you protect an industrial input against reverse polarity?"
    a: "A series Schottky diode is simple but wastes power. A P-channel MOSFET or an ideal-diode controller with an N-channel MOSFET gives much lower losses. The choice depends on current, efficiency and whether reverse current blocking is also needed."
  - q: "Which tests check the robustness of a 24 V input?"
    a: "Typical immunity tests include surge (IEC 61000-4-5), electrical fast transient or burst (IEC 61000-4-4) and conducted RF (IEC 61000-4-6), with levels set by the product standard. Conducted emissions on the DC port are often tested as well."
---
A 24 V input that works on the bench is not the same as one that survives a control cabinet. Industrial supplies sag and overshoot, cables are long, field wiring gets swapped, contactors switch inductive loads next to your device, and installers hot-plug terminals. A robust input stage handles all of this with a clear chain: reverse-polarity protection, surge clamping, inrush limiting, filtering and a converter rated with margin.

Here is how we approach it, stage by stage.

## Which voltage range does a 24 V input really see?

Start with the requirement, not the regulator. "24 V" covers a range:

- **Supply tolerance:** For example, IEC 61131-2 sets the 24 V DC range for programmable controllers at 19.2 V to 30 V. Your product standard or customer specification may define its own.
- **Cable drop:** long, thin field cables at high current can lose a noticeable fraction of a volt or more.
- **Transients:** surges, burst and load-dump-like events from other equipment go far above the nominal range for short periods.
- **Brown-outs and interruptions:** short dips and dropouts during switching or supply faults.

Write down the minimum and maximum steady-state voltage, the transient levels from the applicable immunity standard, and how the device must behave during interruptions. Every component choice after that follows from these numbers.

## How should the protection chain be ordered?

A typical input runs from the connector inward:

1. **Fuse or resettable protection** to limit damage in a fault
2. **Reverse-polarity protection**
3. **Surge and transient clamp** (TVS)
4. **Inrush and overvoltage control** (hot-swap controller, eFuse or surge stopper), where needed
5. **EMI filter**
6. **DC/DC converter**

The exact order varies. A TVS before the reverse-polarity element sees reverse polarity too and must be bidirectional or tolerate it. A surge stopper can reduce the stress on everything after it, so the downstream parts can have lower ratings. Decide deliberately, and check that each component is rated for what reaches it.

## Reverse polarity: diode, P-FET or ideal diode?

Field wiring will eventually be connected backwards. Common options:

- **Series Schottky diode:** simple and robust, but the forward drop costs power and heat at higher currents.
- **P-channel MOSFET:** low loss; the gate needs a Zener clamp so gate-source voltage stays within its rating during surges.
- **Ideal-diode controller with N-channel MOSFET:** lowest loss and fast reverse-current blocking, useful when holdup capacitors must not discharge back into the supply.

Remember the rest of the connector. If a 24 V supply can be wired onto a signal or communication pin, that pin needs protection as well.

## Choosing the TVS diode

The TVS absorbs the energy of surges and fast transients. Two numbers matter most:

- **Standoff voltage** above the maximum operating input voltage, so the TVS does not conduct in normal use
- **Clamping voltage** at the expected surge current below the absolute maximum rating of every part it protects

The surge current depends on the test generator's source impedance and the test level. Size the TVS's power rating for that waveform, not only for its datasheet headline. A common mistake is a TVS whose standoff voltage suits 24 V but whose clamping voltage exceeds the regulator's maximum input. The fix is either a converter with a higher input rating or an active surge stopper.

## Inrush current and hot-plug ringing

Input capacitance draws a current spike at power-up. On a shared supply, this can trip upstream protection or disturb other devices. An inrush limiter, eFuse or hot-swap controller keeps it controlled.

A less obvious problem is hot-plug ringing. A long cable has inductance, and low-ESR ceramic capacitors at the input form a lightly damped resonant circuit with it. When the cable is plugged into a live supply, the input voltage can overshoot well above the supply, in some cases approaching twice its value. Options to tame it:

- Add a bulk electrolytic capacitor with enough ESR to damp the resonance
- Include a series damping element in the input filter
- Choose a converter and TVS that tolerate the overshoot

Measure it during bring-up by hot-plugging the device through a cable of realistic length.

## Filtering for emissions and immunity

A switching converter puts noise back onto the supply wires. A differential-mode LC filter with appropriate damping reduces conducted emissions. A common-mode choke helps where the cable carries common-mode noise or where immunity to burst and conducted RF is a concern.

Two practical points:

- An undamped input filter can interact with the converter's negative input impedance and make the converter unstable. Check the filter's output impedance against the converter's input impedance, and add damping.
- Plan component placement so the filter sits at the connector, before noisy traces can couple around it. A filter placed in the middle of the board loses much of its value.

See our [EMC pre-compliance guide](/blog/emc-pre-compliance-testing/) for how to measure conducted emissions on the bench before formal testing.

## Choosing the DC/DC converter

For 24 V systems, pick a converter whose maximum input rating leaves margin above the TVS clamping voltage, or above the output of the surge stopper. Also consider:

- **Minimum input voltage** at full load, including cable drop and dips
- **Efficiency and heat** at the highest expected input voltage, often the worst case in a sealed enclosure
- **Switching frequency** relative to sensitive bands and to the filter design
- **Whether isolation is needed**, for safety, ground-loop prevention or measurement accuracy

## Isolation: when is it worth it?

Isolation adds cost, size and an extra converter. It earns its place when the device connects to equipment with different ground potentials, when measurement inputs must reject large common-mode voltages, when a safety concept requires it, or when field-bus and I/O ports run long distances. Decide early, because isolation affects the board layout, creepage and clearance distances, and the enclosure.

## Brown-outs, holdup and firmware

A robust input is also about what happens when power goes away:

- **Holdup:** if the device must ride through short interruptions or finish writing data, size a holdup capacitor and protect it from discharging into the input
- **Power-fail detection:** a comparator or ADC monitor gives firmware early warning
- **Firmware response:** stop flash writes, save state, put outputs into a safe condition. That behavior belongs in [embedded firmware development](/services/embedded-firmware/), specified with the hardware.
- **Clean restart:** a supervisor or reset IC that holds reset until rails are valid, so slow ramps and dips do not leave the processor in an undefined state

Test with repeated dips and slow ramps, not only with clean power cycles.

## A 24 V input design checklist

- Steady-state voltage range defined, including cable drop
- Transient levels taken from the applicable product standard
- Reverse polarity handled on the supply and on any pin that could be miswired
- TVS standoff and clamping voltages checked against every downstream rating
- Inrush current controlled and hot-plug overshoot measured
- Input filter damped and placed at the connector
- Converter input rating with margin, thermals checked at maximum input
- Isolation decision recorded with its reason
- Brown-out, holdup and restart behavior specified and tested

## How we help

Industrial electronics is our main focus. We design power inputs, I/O and field interfaces as [PCB design services](/services/pcb-design/), write the [embedded firmware](/services/embedded-firmware/) that handles brown-outs, and review existing designs that fail in the field or at the test lab as part of complete [hardware and firmware development](/plug-in-team/). If your input stage has a question mark over it, a review before the next build is far cheaper than a field return.

**[Get your free First Look](/contact/)**: a free 30-minute call, then a one-page written assessment of the biggest risks and gaps within one business day. NDA first on request.
