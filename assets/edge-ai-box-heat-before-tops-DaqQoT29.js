const e=`---
title: "An edge AI box is decided by heat and power, before anyone argues about TOPS"
seoTitle: "Edge AI Box PCBA: Thermal and Power Come Before TOPS"
description: "TOPS is a ceiling set by the module vendor. What ships is a board that throttles, warps or voids under load, and those are assembly decisions."
date: 2026-12-26
tags: Sourcing, Edge AI, Decision
summary: "Edge gateways and on-device inference boxes fail on thermal path and power delivery, not on compute. What to specify at the board, and what this floor cannot prove."
cover: "/assets/images/aoi-inspection.webp"
coverThumb: "/assets/images/aoi-inspection-thumb.webp"
coverAlt: "Operator in a blue gown and hair net seated at an AOI machine, a green PCB with highlighted placements on the monitor, board magazine at the right"
---

Every edge AI box is specified the same way. The buyer picks a compute module, reads the TOPS figure off the datasheet, compares three of them, and picks one. Then the first production unit goes into a sealed aluminium case, runs inference for forty minutes, and settles at a clock speed well below the one on the datasheet.

The compute did not get worse. The thermal path and the power delivery did, and both of those are board decisions that were made months earlier, by whoever laid out the board and whoever assembled it.

This is not an argument against the module. It is an argument about which questions belong at the assembly stage, because that is where they are still cheap to answer.

## The module's number is a ceiling, not a specification

A module vendor quotes TOPS at a stated power and a stated junction temperature, usually in a bench environment with a heatsink attached to a bare evaluation board. None of those three conditions survive contact with a product: the case is smaller, the ambient is warmer, and the board is populated on both sides and screwed to a housing that was designed for appearance.

What follows is a design margin problem that shows up as a build problem. Three mechanisms, in the order they usually appear:

- **Thermal throttling.** The SoC reaches its limit and reduces clock. Nothing fails, nothing logs, and the customer reports that the box "gets slow after a while". No assembly defect is involved, and no assembly fix exists.
- **Solder joint fatigue under thermal cycling.** A large BGA that heats and cools every day is a fatigue part. Void percentage and underfill decide how long it lasts, not how well it worked on day one.
- **Board warp.** A thin board under a heavy thermal solution, with a stiffener on one side and a heatsink clamped on the other, bows. BGA joints at the corner of the package take the load.

Only the second and third are ours. Saying so plainly is more useful than claiming all three.

## Where the assembly actually changes the outcome

**Voiding under the thermal pad.** A ground pad under an exposed-pad package is both an electrical connection and the heat path out of the die. Voids there are not cosmetic: they are missing heat pipe. X-ray reporting here is done per ball or per pad against IPC-7095 and never averaged across the package, because an average hides exactly the failure that matters — one corner with 40% void and the rest clean passes an average and fails in the field.

**Underfill at the package edge.** A 0.40 mm or 0.35 mm pitch BGA on a board that flexes gets underfill or edge bond, dispensed by jet and verified by X-ray rather than assumed from the dispense program. The decision is not "does underfill help" — it does — but whether the specific board needs it, which depends on package size, board thickness and how the housing clamps it.

**Board thickness and stiffening.** Thin boards need a carrier through the line and often a stiffener after it. A 0.8 mm board carrying a large package and a clamped heatsink is a warp problem waiting for a warm room; 1.6 mm is the boring answer that usually works.

**Via-in-pad fill and planarisation.** A power-delivery path under a compute module wants vias in the pad, filled and capped. That is a bare-board process, purchased from a partner fab and inspected on arrival — not something an assembler can add later.

## The power side is less interesting and fails more often

A compute module pulls current in steps, not smoothly. The board's job is to deliver that without letting the rail droop below the module's brown-out threshold, and most of that is layout — plane integrity, decoupling placement, and the distance between the regulator and the load.

Two assembly-level things still matter:

| Item | What goes wrong | What to check |
|---|---|---|
| Bulk capacitor placement | Caps placed for layout convenience instead of loop area | Distance from regulator output to load, stated on the drawing |
| Solder joints on power inductors | Thermal mass plus a large pad plus a small aperture — the classic cold joint | Aperture ratio above 0.66, reflow profile per product, not per oven |

An edge box that reboots under load is usually diagnosed as firmware for two weeks before anyone X-rays an inductor joint.

## What a soak actually proves

There is a burn-in chamber here that runs −40 °C to +85 °C with logging, quoted at 8, 24 or 48 hours. What that buys is evidence that a board survives a temperature excursion and comes back working.

What it does not buy:

- **It is not a thermal design validation.** The chamber heats the air, not the die. A board that passes a 48-hour soak can still throttle in a sealed case, because the case is the problem and the chamber never modelled it.
- **It is not a reliability prediction.** Passing once says the build is not obviously defective. It says nothing about joint fatigue at year three.
- **It does not replace EMC testing.** There is no EMC chamber and no pre-compliance scan here. Emissions and immunity are certified elsewhere, and the board that passes a soak has proven nothing about either.

If your program needs thermal modelling of the assembled unit, that work belongs with your mechanical engineer or a thermal lab, before the board is laid out. By the time it reaches an assembler, the housing is usually fixed.

## What to send, and what to say at inquiry

Send the stack-up with the layer count and the impedance callouts, the BOM with the module part number and its heatsink or thermal solution named, the board thickness and any stiffener requirement, the underfill callout with the packages it applies to, and the quantity.

Then state the environment in one line: ambient range, whether the case is sealed, and whether the unit runs continuously or intermittently. That single line changes the void limit, the underfill decision and whether 0.8 mm board is acceptable.

Say the certification path too. If the product needs CE or FCC, the EMC work is not here, and knowing that at inquiry prevents a schedule built on a wrong assumption.

## Where this floor stops

- **No EMC or pre-compliance testing.** No chamber, no scan.
- **No thermal simulation.** We can report voids and we can soak a board; we cannot tell you the junction temperature inside your case.
- **No functional test of the inference pipeline.** ICT and functional test run through a qualified partner and are quoted as their own line item. Whether the model runs at the expected frame rate is your firmware team's question, on your bench.
- **No bare-board fabrication.** Layer counts up to 32 with HDI are purchased from partner fabs and inspected on arrival.

None of those are gaps to be argued around. A supplier who says they cover all four is describing a different company.

## The short version

Pick the module on TOPS if you like. But the number your customer experiences is set by the thermal path, the power delivery and the joints under the package, and two of those three are decided at the assembly stage by people who never see the datasheet.

For the family page covering gateways, industrial compute and on-device inference boards, see [edge gateways and edge AI](/applications/edge-gateway.html). The joint-level companion is [what AOI and X-ray still cannot catch](/insights/what-aoi-xray-cannot-catch.html), and the thermal-part argument is made for a different product in [a 1U rectifier is a thermal part with a circuit attached](/insights/1u-rectifier-thermal-joint.html).
`;export{e as default};
