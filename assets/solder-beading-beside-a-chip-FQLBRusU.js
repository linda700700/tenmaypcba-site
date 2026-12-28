const e=`---
title: "Solder beading: the spheres that appear beside a chip"
seoTitle: "Solder Beading: Why Balls Appear Beside Chip Components"
description: "A bead is paste that left the pad before it melted. Gasketing, slump and ramp rate decide whether you get spheres beside the part or a fillet on it."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "Solder beads are not splatter from the joint. They are paste that was pushed off the pad while still powder, then melted on its own somewhere it had no business being."
cover: "/assets/images/macro-joints.webp"
coverAlt: "Macro view of a row of fine-pitch joints on a control board; a representative surface view, not the beading defect described."
---

Two or three small spheres sitting beside a chip, each one round and shiny, is one of the most common defects on a fine-pitch board and one of the most misunderstood. The instinct is to blame the reflow oven, because the spheres look like something that splashed.

They did not splash. Each bead is a quantity of solder paste that left the pad while it was still powder and flux, landed where it landed, and then melted there in the same reflow pass. Nothing threw it. It was pushed.

## The three ways paste leaves a pad

**Through the gasket gap.** Paste is printed into an aperture and sits on a pad. If the aperture is larger than the pad, or offset, part of that paste has no pad under it and no solder mask to hold it. During preheat it slumps sideways, and once it is off the pad it will never wet back.

**Through the mask dam.** Solder mask between two pads acts as a wall only if it is thick enough and properly cured. A thin dam, or a dam that was over-cured and shrank, lets paste bridge or creep. This is why beading often appears between two pads rather than outside them.

**Through the via.** A via in or near the pad gives volatiles somewhere to expand into. Paste is lifted, displaced and deposited beside the component. The bead then sits near the via, not near the part, which is a useful clue.

## Reading the bead

| Where the bead sits | What it suggests |
|---|---|
| Between two pads of the same part | Mask dam too thin, or paste printed oversized |
| Outside the part, near a via | Outgassing from an unfilled via |
| Ring of tiny beads around a connector | Paste slump plus a slow, wet preheat |
| One large bead at a corner | Aperture offset on the stencil |
| Beads only on the ground-pad side | Paste volume too high on a large aperture |

The first and the last rows are stencil conversations. The middle row is a board design conversation, and it is the one buyers least expect: **if the drawing has vias in the thermal pads and does not require them filled and capped, the beads are designed in.**

## What actually fixes it

Stencil work first, because it is cheap and reversible:

- Reduce the aperture, or split a large aperture into a window pane pattern, so paste has less room to slump.
- Move the aperture inward so no paste overhangs the pad edge.
- Specify a mask-defined pad where the dam is doing structural work.

Then the profile: a preheat that is too fast boils the flux before the paste has a chance to settle, and a soak that is too short leaves volatiles to escape in the reflow zone where everything is liquid.

Then the board: vias in pads need fill and cap if beading matters on that product. That is a drawing change, and it is the buyer's decision, not the assembler's.

## What this shop will say and will not say

We will tell you where the beads sat, how many boards in the lot, and what the stencil drawing specified for that aperture. We can change the stencil and the profile.

We will not redesign the pad geometry or the via treatment, because we do not do design work. If the fix requires that, we will say so before you commit to a run rather than after.

## Three questions worth asking

1. **Where exactly were the beads — between pads, or outside the part?**
2. **What does the stencil drawing say for that aperture, and is it pad-defined or mask-defined?**
3. **Are there vias in the thermal pads, and are they filled and capped?**

The third question decides whether the fix is a stencil revision or a board revision, which is the difference between a week and a quarter.

## FAQ

**Are beads a reliability problem?**
A loose sphere on a coated board can move later and bridge two joints. On a conformally coated board the risk is lower but not zero; on an uncoated board with a fine pitch, it is a real escape path.

**Can AOI catch them?**
Usually yes on a bare board, because a sphere has a distinct silhouette. After coating, they are much harder to see.

**Does lead-free make beading worse?**
The higher liquidus and tighter soak window make slump less forgiving, but the dominant cause is still paste volume and where the paste was allowed to sit.

---

Related: [why an 0402 stands up](/insights/tombstoning-why-0402-stands-up.html) · [what inspection can and cannot see](/insights/what-aoi-xray-cannot-catch.html) · [the stencil and paste specification](/capabilities.html) · [evse boards](/applications/evse.html) · [power-tool boards](/applications/power-tool.html)
`;export{e as default};
