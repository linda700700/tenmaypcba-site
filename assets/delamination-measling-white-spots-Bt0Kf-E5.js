const e=`---
title: "Delamination and measling: white spots that predict failure"
seoTitle: "PCB Delamination and Measling: What the White Spots Mean"
description: "Measling is cosmetic until it is not. How moisture, heat and lamination quality produce the spots, and when a cross-section is the only answer."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "A halo inside the laminate is resin separating from glass. Sometimes it stops there, sometimes it grows into a path for moisture — and the difference is not visible from above."
cover: "/assets/images/conformal-coating.webp"
coverAlt: "Conformal coating applied over an assembled board surface; a representative process view, not the laminate defect described."
---

A white spot inside a board is either the least important thing on the inspection report or the most, and the appearance does not tell you which. Measling — small pale areas within the laminate — is routinely accepted as cosmetic. Delamination, where layers separate, is not cosmetic at all.

Both start the same way: resin and glass stopped being bonded.

## What actually separates

A laminate is glass fabric saturated with resin, cured under heat and pressure, with copper bonded to the surface. Three things break that bond:

**Moisture.** Resin absorbs water from the air. When the board hits reflow, that water turns to steam faster than it can escape. The result is a local separation, sometimes with a visible blister — the same mechanism as popcorn in a plastic package.

**Thermal excursion.** Every reflow pass is a shock. A board with a marginal lamination survives the first pass and separates on the second or third, which is why the defect often appears on the side that was assembled last.

**Mechanical work.** Drilling, routing, and depanelisation stress the laminate at the edges. Separations that begin there spread inward under thermal load.

The first cause is the one buyers control most cheaply: **a board stored in a humid climate needs a bake before assembly**, and that instruction is usually missing from the purchase order.

## Cosmetic or structural

| Observation | Reading |
|---|---|
| Small pale spots, no copper visible under them | Measling; cosmetic unless it grows |
| Clear boundary following a glass weave | Resin-glass separation, watch it |
| Blister with a raised surface | Delamination; moisture almost certainly involved |
| Separation at a drilled hole wall | Drill damage, and a plating reliability question |
| Whitening that appears only after reflow | Moisture absorbed in storage |

The last row is worth its own sentence: **if the spot was not there before assembly and is there after, the board absorbed water somewhere between the board house and the oven.** That is a storage and handling question, and the answer is a bake schedule rather than a supplier argument.

## Why the visual answer is not enough

A surface inspection shows the spot. It does not show how deep it goes, whether it reaches a copper plane, or whether it has created a path between two nets that will fail under bias and humidity six months later.

For that, a cross-section is the honest instrument. Sectioning is destructive and is done at a partner lab here, so the useful thing we can state from our own floor is whether the spots were present before reflow, after reflow, and on which side.

## What this shop will and will not say

We will report what we saw, at which stage, and on how many boards. We will apply a bake schedule you specify before assembly, and we will say if a lot looks like it needs one.

We do not fabricate boards, so a lamination problem belongs to the board house. Our contribution is evidence with a stage attached: before, after first pass, after second pass.

## Three questions

1. **Were the spots present before reflow, and who checked?**
2. **How was the board stored between the board house and the line?**
3. **Is there a bake specified in the purchase order?**

The third question costs nothing to add and prevents most of this.

## FAQ

**Is measling always acceptable?**
It is often accepted as cosmetic when it is small, stable, and away from holes and fine features. Whether it is acceptable on your product is a decision for the applicable standard and your customer, not a general rule.

**Can delamination be repaired?**
Not really. Resin that has separated cannot be re-bonded reliably, and a repair would sit under a copper plane where no inspection can confirm it.

**Does conformal coating prevent it?**
Coating protects the surface from contamination and humidity after assembly. It does not remove moisture already inside the laminate, and it does not stop separation that starts during reflow.

---

Related: [board warp and the same thermal history](/insights/board-warp-measure-not-argue.html) · [what each inspection can prove](/insights/what-aoi-xray-cannot-catch.html) · [coating and process scope](/capabilities.html) · [rugged-radio boards](/applications/rugged-radio.html) · [medical boards](/applications/medical.html)
`;export{e as default};
