const e=`---
title: "Board warp after reflow: measure it, do not argue about it"
seoTitle: "PCB Warpage After Reflow: How It Is Measured"
description: "Warp is a percentage of diagonal measured on a flat surface, hot or cold. Most arguments about it turn on which of the two was measured."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "A warped board is not a matter of opinion, but the argument usually is: one party measured at room temperature, the other at reflow temperature, and neither said so."
cover: "/assets/images/final-check-packing.webp"
coverAlt: "Final inspection and packing station with assembled boards; a representative production view, not the warp measurement described."
---

"Your boards are warped" is one of the least productive sentences in electronics manufacturing, because it is almost always true and almost never specific. Every board warps a little. The question is how much, measured how, at what temperature.

Two people can measure the same board, get different numbers, and both be right.

## What warp actually is, in numbers

Warpage is expressed as the maximum deviation from a reference plane, divided by a length, and quoted as a percentage. For a rectangular board the length used is normally the diagonal, which is why two boards of the same size can carry the same percentage and look different.

Two shapes are distinguished:

- **Bow** — the board curves along one axis, like a shallow arch.
- **Twist** — opposite corners lift, and the board rocks on a flat surface.

A board can have both, and twist is the one that ruins assembly into an enclosure, because the chassis does not care about the arch but does care about a corner that will not sit down.

## The measurement nobody states

| Question being asked | Where and how to measure |
|---|---|
| Will it print and place on the next build? | On the printer's support pins, at the machine's own clamping condition |
| Will it assemble into the enclosure? | Room temperature, on a granite flat, gap under the lowest point |
| Will the BGA coplanarity hold at reflow? | At reflow temperature, which is a different measurement entirely |
| Is the bare board within specification? | Per the applicable standard, on the bare board, before assembly |

The third row is where most supplier arguments come from. **A board that is flat at 25 °C can be warped at 240 °C**, and that is exactly the condition under which a BGA either sits down properly or produces a head-in-pillow defect.

So when someone says "measured, it is fine", the only useful follow-up is: fine at what temperature.

## What makes a board warp

| Cause | Where it shows |
|---|---|
| Copper imbalance between layers | Consistent bow along the heavier axis |
| Asymmetric stackup | Warp that appears only after reflow, not before |
| Large panel, thin board | Twist, and handling damage at the corners |
| Heavy copper on one side only | Local hump near the copper, not global bow |
| Moisture absorbed before reflow | Popcorning and delamination as well as warp |
| Uneven reflow heating | Warp that changes with board position in the oven |

The second row is the expensive one: a stackup that is asymmetric passes incoming inspection flat and fails after the first reflow. Nothing in the bare-board paperwork predicts it. Only the assembled result shows it.

## Why the assembler's numbers are limited

We can measure a board on a flat surface at room temperature, and we can state the profile and support arrangement used. What we cannot do is tell you the board is flat at reflow temperature without measuring it there, and that is a laboratory exercise rather than a production check.

We also do not fabricate boards. If the warp originates in the stackup, the conversation belongs with the board house, and our useful contribution is the evidence rather than an opinion.

Board thickness here runs 0.8 mm to 3.2 mm and the assembly window goes to 800 × 480 mm. Thin and large is the combination that warps most, which is worth knowing before choosing 0.8 mm for a big panel.

## Three questions

1. **At what temperature was the warp measured?**
2. **Is the number a percentage of diagonal, and what limit is being applied?**
3. **Is the deviation bow or twist, and which corner lifts?**

The third question is the practical one. A twist tells you the enclosure will not close; a bow tells you the printer will complain on the next build. Different problems, different owners.

## FAQ

**Is warp always the board house's fault?**
No. Asymmetric stackups and heavy copper are design choices; reflow gradients are process choices. The measurement tells you how much, not whose.

**Can warp be corrected after assembly?**
Mechanically flattening an assembled board stresses joints. It is a workaround, not a fix, and it should be documented if it is done.

**Does a thinner board always warp more?**
It is more sensitive to the same imbalance, which is not the same as always worse. A 1.6 mm board with a badly asymmetric stackup can beat a 0.8 mm board with a balanced one.

---

Related: [head-in-pillow, the defect warp helps create](/insights/head-in-pillow-bga-invisible.html) · [why QFN edges mislead](/insights/qfn-side-wetting-fillet.html) · [board size and thickness limits](/capabilities.html) · [bess boards](/applications/bess.html) · [evse boards](/applications/evse.html)
`;export{e as default};
