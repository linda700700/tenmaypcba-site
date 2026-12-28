const e=`---
title: "Press-fit holes and solder: the joint that must not exist"
seoTitle: "Press-Fit Hole Solder Wicking: Why It Ruins the Joint"
description: "Press-fit is a spring by design; solder makes it rigid. How wicking happens, why pin-in-paste logic does not apply, and how to prevent it."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "Press-fit is a mechanical connection by design. Solder in the hole is not an improvement — it removes the compliance that the pin was chosen for, and it can stop the pin going in at all."
cover: "/assets/images/tht-selective-solder.webp"
coverAlt: "Selective soldering of through-hole components on an assembled board; a representative process view, not the press-fit defect described."
---

A compliant press-fit pin is a spring. It is pressed into a plated hole that is slightly smaller than the pin's widest section, the pin deforms elastically, and the resulting contact pressure makes a gas-tight connection that survives thermal cycling without solder.

That design assumption is why solder in the hole is a defect rather than a bonus. Filling the hole converts a spring into a rigid joint, removes the compliance, and — if the solder is thick enough — prevents the pin from being inserted at all.

## How solder gets into a hole it was never meant for

**Paste printed too close.** A stencil aperture placed near a press-fit hole lets paste slump or be dragged into it during printing, and reflow does the rest.

**Wave or selective soldering nearby.** Solder drawn by capillary action into an adjacent open hole is normal physics, not a mistake in the machine — which is why the sequence matters.

**Pin-in-paste thinking applied to the wrong part.** Pin-in-paste is a legitimate technique for conventional through-hole connectors. Applied to a press-fit connector it produces exactly the defect described, because the two parts are designed for opposite assembly methods.

**Vias that share the hole.** An unfilled via near the press-fit location gives solder a path and gives flux volatiles a route.

**Rework.** A soldering iron used near the connector for an unrelated touch-up, with solder already on the bit.

## Reading the evidence

| What you find | What it suggests |
|---|---|
| Solder ring inside the hole, pin not yet inserted | Paste contamination during print or reflow |
| Solder on one side only, hole partially clear | Wave or selective solder splash from the adjacent row |
| Pin inserted but hole filled | Wicking happened before insertion, or during a subsequent pass |
| Cracked or deformed pin barrel | Forced insertion into a restricted hole |
| Intermittent contact under thermal cycling | Compliance lost; the joint is now load-bearing |

The fourth row is the expensive one, because a deformed pin may pass at final test and fail later. **A press-fit connector that needed force to insert should be treated as suspect, not as a success.**

## Prevention, in order of cost

1. **Mask the hole.** Solder mask or a plug on press-fit locations during printing is the cheapest control and the most reliable.
2. **Sequence the operations.** Press-fit after all soldering, not before, and not interleaved.
3. **Keep the stencil away.** Aperture placement and a defined keep-out around press-fit holes in the drawing.
4. **Fill and cap vias near the connector** if the design has them.
5. **Decide who inserts.** If the customer inserts the connector, the shipping requirement is a clean hole, and that has to be stated — it is not a default assumption.

The fifth point causes most arguments. **A board with press-fit holes can be a perfectly good delivery with no connector in it.** If nobody wrote that down, the receiving inspection may reject it.

## What this shop will state

We can tell you whether the holes were masked, what the stencil keep-out was, and in what sequence the soldering and the press-fit happened. We can inspect hole condition before shipment and say what we saw.

We will not claim a press-fit connection is reliable on the basis of a visual check, and we do not run the insertion-force or retention measurements that a compliant-pin specification would call for — those belong to a test house or to the customer's incoming process.

## Three questions

1. **Were the press-fit holes masked during paste printing?**
2. **In what order did soldering and press-fit happen?**
3. **Is the connector shipped inserted or loose, and who wrote that requirement?**

The third question is the one that prevents a rejected shipment over a decision nobody made.

## FAQ

**Can wicking be cleaned out?**
Solder can be removed with wick and a controlled iron, but the plating and the hole diameter may no longer meet the press-fit requirement. Removal is a rework with a re-inspection, not a reset.

**Is a small solder fillet at the top of the hole acceptable?**
That is a question for the connector specification and the applicable standard. It is not a decision an assembler should make silently.

**Does this apply to all through-hole parts?**
No. Conventional through-hole connectors are designed to be soldered. The distinction is the connector type, not the hole.

---

Related: [what selective soldering does and does not reach](/insights/what-aoi-xray-cannot-catch.html) · [why QFN edges mislead](/insights/qfn-side-wetting-fillet.html) · [through-hole and selective solder scope](/capabilities.html) · [evse boards](/applications/evse.html) · [bess boards](/applications/bess.html)
`;export{e as default};
