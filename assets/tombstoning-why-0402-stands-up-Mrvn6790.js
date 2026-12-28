const e=`---
title: "Tombstoning: why an 0402 stands up, and what the stencil did"
seoTitle: "Tombstoning: Why 0402 Capacitors Stand Up After Reflow"
description: "A tombstoned chip is a wetting-force argument, not a placement error. How paste volume, pad geometry and heat decide which end lifts, and what to check first."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "One end of a 0402 lifts during reflow when the two terminations stop melting at the same moment, or stop pulling with the same force. Both are decided before the board reaches the placer."
cover: "/assets/images/tombstone-cross-section.webp"
coverAlt: "Cross-section illustration of a tombstoned 0402: a full fillet on the end still down, and a solidified solder blob left on the pad under the raised end."
---

A tombstoned component is not a placement failure. The machine put it down flat. It stood up afterwards, during reflow, because one end wet to its pad before the other and the surface tension of the molten solder pulled the body upright.

That distinction matters, because it tells you where to look. If the part was placed correctly — and AOI or the placer's own log will confirm that — the cause is in the paste, the pads or the heat, all of which were fixed before the first board went down the line.

## What actually pulls the part upright

Two forces act on a chip during reflow: the wetting force at each termination, and gravity. For an 0402 the mass is around a milligram, so gravity contributes almost nothing. The wetting forces do not have to be very different for the part to rotate.

Three things make them different:

**Paste volume.** If one pad gets more paste, it melts into a taller fillet and pulls harder and earlier. This is the most common cause, and it is a stencil decision — aperture size, aperture shape, and whether paste was reduced on one side deliberately.

**Heat arrival.** If one termination reaches liquidus before the other, it wets while the other is still solid paste. On a board with a heavy copper plane on one side, or a connector nearby acting as a heat sink, this is entirely normal unless the profile accommodates it.

**Pad geometry.** Pads that are wider than the termination, or offset so that paste extends beyond the metallisation, produce a moment arm the part did not ask for.

## The table you can work from

| What you see | What it points to | What to change first |
|---|---|---|
| The end still on the board carries a full fillet; the raised end has a solder blob sitting on its pad, with the part clear of it | Paste volume heavily unbalanced | Stencil aperture on the low-paste side |
| Both ends show paste, one is dull and grainy | The dull end never fully reflowed | Soak time, or a local heat sink |
| Tilt rather than a clean stand-up | Placement offset combined with paste imbalance | Placer offset and aperture together |
| Only parts near a connector or a large via field | Thermal asymmetry | Profile, or a thermal relief in the copper |
| Only parts over a via-in-pad | Outgassing pushing the part | Via fill and cure before assembly |

The first row is the one worth remembering: **a tombstone leaves evidence of which end won.** The end still on the board carries the full fillet, because it wetted first and pulled the part down onto itself. The raised end left its solder behind as a rounded blob on the pad, with nothing joining it to the termination. Reading the two ends tells you whether you are arguing with the stencil or with the oven.

## The stencil side, in numbers we can state

Stencil thickness here runs 0.10 mm to 0.15 mm, laser-cut stainless, and aperture area ratio is reviewed above 0.66 before a fine-pitch job is accepted. Those three numbers matter more than the placer's accuracy claim at this size, because at 0402 and below the aperture is what controls how much paste lands where.

Two practical consequences:

- **Reducing paste on one pad is a legitimate fix, not a hack.** It is used deliberately on parts that tombstone by design, and it is visible on the stencil drawing — which is why the drawing should be part of the job file, not an internal document.
- **Aperture area ratio below 0.66 means paste release becomes erratic**, and erratic release on two pads of the same part produces exactly the imbalance being described. If a stencil is at the edge of the window, the same job can tombstone on Monday and run clean on Wednesday.

## What we cannot tell from the board alone

A tombstoned board tells you which end lifted. It does not tell you whether the cause was paste, heat or geometry — those need the stencil drawing, the reflow profile and the copper layout side by side.

We do not design boards, so we will not propose a layout change. What we can do is state what the stencil asked for, what the profile delivered, and which of the two is out of family.

## The three questions worth asking a supplier

1. **Can I see the stencil drawing for this part, with the aperture dimensions?**
2. **Is the reflow profile run per product, and do you have it for the shift that built my boards?**
3. **When a tombstone appears, what do you change first — the stencil, the profile, or the placer?**

The third question is the useful one. A supplier who answers "we re-check placement" has not understood the failure.

## FAQ

**Is tombstoning more common on smaller parts?**
Yes. Mass falls faster than wetting force as packages shrink, so the same paste imbalance that is harmless on an 0805 will stand an 0402 upright.

**Can AOI catch it?**
Usually, because a standing part has an obvious silhouette. It will not tell you why it happened, and on a dense board the neighbouring shadows can hide a subtle tilt.

**Does 01005 make it worse?**
It changes the mechanism rather than simply worsening it. At that size the aperture is doing almost all of the work, which is why the stencil specification is quoted on this site at 0.10–0.15 mm with an area-ratio review, rather than as a single "we can place 01005" claim.

---

Related: [what SPI, AOI and X-ray each prove](/insights/what-aoi-xray-cannot-catch.html) · [the limits that actually bind at 01005](/insights/01005-placement-what-limits-yield.html) · [the full process window](/capabilities.html) · [smart-glasses boards](/applications/smart-glasses.html) · [hmi boards](/applications/hmi.html)
`;export{e as default};
