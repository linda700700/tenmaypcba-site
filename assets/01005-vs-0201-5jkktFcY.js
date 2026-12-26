const e=`---
title: "01005 vs 0201: which package should your design use?"
seoTitle: "01005 vs 0201: Use 0201 Unless the Board Forces 01005"
description: "01005 is 0.4 x 0.2 mm, 0201 is 0.6 x 0.3 mm. 0201 is cheaper and reflows cleaner. What actually forces the smaller part, plus the 0603 naming trap."
date: 2026-11-07
tags: SMT, DFM, Fine-pitch
summary: "The gap is 0.2 mm in each direction and a measurable defect rate. Use the largest package the layout allows, and go smaller only when the board forces it."
cover: "/assets/images/macro-joints.webp"
coverThumb: "/assets/images/macro-joints-thumb.webp"
coverAlt: "Macro photograph of chip resistors on a green PCB, beside an IC with visible solder joints"
---

01005 measures 0.4 x 0.2 mm and 0201 measures 0.6 x 0.3 mm. The difference is 0.2 mm in each direction — and in production it is the difference between a routine part and one that eats yield. Use the largest package the layout allows; specify 01005 only when board area or signal integrity forces it.

## First, a naming trap worth clearing up

Package codes are imperial, in hundredths of an inch. That means "0201" is 0.02 x 0.01 inch, which converts to **0.6 x 0.3 mm**. The metric name for the same part is 0603 — which collides with the imperial 0603 (1.6 x 0.8 mm).

So a BOM that says "0603" is ambiguous unless the standard is stated. Ask which one you are getting before the stencil is cut. This single confusion causes more re-quotes than any other line on a BOM.

## How the common sizes compare

| Imperial | Metric | Size (mm) | Placement | Stencil aperture | Typical use |
| --- | --- | --- | --- | --- | --- |
| 0402 | 1005 | 1.0 x 0.5 | Routine | Comfortable | Default for most boards |
| 0201 | 0603 | 0.6 x 0.3 | Standard, needs good paste | Tight | Dense consumer, modules |
| 01005 | 0402 | 0.4 x 0.2 | Demanding | Near area-ratio limit | Wearables, implantable, space-critical |

## What actually gets harder at 01005

The placement machine is rarely the limit. Four other things are:

- **Paste volume.** The stencil aperture becomes small enough that the aperture's area-to-wall-area ratio decides whether paste releases at all. This pushes toward thinner stencils and finer paste classification.
- **Tombstoning and skew.** Less solder, less self-alignment force during reflow. The part has to land right rather than being pulled right.
- **Handling.** Parts this size are difficult to rework by hand, so a single defect is often a scrap decision rather than a repair.
- **Inspection.** Optical inspection needs enough contrast and resolution to judge a fillet measured in tens of microns.

None of these are reasons to avoid 01005. They are reasons to pay for them only when the design earns it.

## When is 0201 the better answer?

Almost always, unless one of these is true:

1. **The board is area-constrained** — a module, a [wearable or hearable](/applications/wearables.html), an implant, where the enclosure is the requirement.
2. **Loop inductance matters** — decoupling placed closer to the pin, which is a real electrical reason, not a cosmetic one.
3. **The assembly is already dense** — if you are at 0.3 mm IC pitch, the passives are no longer the hardest thing on the board.

If none apply, moving from 0201 to 0402 usually lowers cost and defect rate without changing function. That is a design decision worth making explicitly rather than inheriting from a reference design.

## What to confirm with the manufacturer before you commit

- Can they place it, and on which line? A capability claim without a line assignment is not a commitment.
- What paste and stencil combination do they use for it?
- What is their first-article process for a package this size — is it inspected optically, by X-ray, or both?

At Shenzhen Tenmay Technology the placement floor runs down to 01005 on Yamaha YSM20/YSM10 lines with in-line SPI, AOI and X-ray, and the [capabilities page](/capabilities.html) states the 0.3 mm pitch and 800 x 480 mm board limits that decide whether a design fits. If your question is about yield at that size rather than package choice, [this note on 01005 yield limits](/insights/01005-placement-what-limits-yield.html) goes through the stencil and paste side in more detail.

*Last reviewed: 2026-11-17 · Send the BOM and Gerber for a DFM read: [WhatsApp](https://wa.me/8617361058693)*
`;export{e as default};
