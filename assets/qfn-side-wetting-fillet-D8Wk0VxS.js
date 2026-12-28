const e=`---
title: "QFN side wetting: what a fillet proves, and what it hides"
seoTitle: "QFN Side Wetting: What the Edge Fillet Proves"
description: "On a QFN the visible fillet is evidence only when the flanks are wettable. Judging the joint by the package edge produces both false rejects and false passes."
date: 2026-12-27
tags: Sourcing, Defects, Inspection
summary: "The joint that matters on a QFN is underneath the body, where no camera can see it. A fillet at the edge is a bonus indicator on some parts and a misleading one on others."
cover: "/assets/images/xray-inspection.webp"
coverAlt: "X-ray inspection of a BGA and QFN assembly on a control board; a representative inspection view, not the specific joint described."
---

Open any QFN inspection standard discussion and you will find the same argument: does the joint need a visible fillet at the package edge? The honest answer is that it depends on the part, and most of the confusion comes from treating all QFN packages as one thing.

There are two kinds on the market and they inspect completely differently.

## Two QFN packages, two inspection logics

**Wettable-flank parts.** The lead frame is cut so that a metal flank is exposed at the package edge, and that flank is plated to accept solder. These parts are designed to show a fillet. If you see a proper concave fillet on the flank, you have positive evidence that solder reached the joint.

**Non-wettable-flank parts.** The cut edge is mould compound or a bare copper that will not wet. There is nothing for solder to climb. These parts will not show a fillet no matter how good the joint is, and an inspector looking for one will reject good boards all day.

The single most useful thing a buyer can know about a QFN line is **which of the two the part is**. Without that, every statement about side wetting is guesswork.

## What the edge can and cannot tell you

| Observation | Wettable flank | Non-wettable flank |
|---|---|---|
| Concave fillet on the edge | Positive evidence of wetting | Should not happen; if it does, suspect excess paste |
| No fillet, flat edge | Inconclusive, look inside | Normal |
| Fillet only on some sides | Paste imbalance or coplanarity issue | Meaningless |
| Solder climbing onto the body | Excess paste or collapse | Excess paste |

The second row is the important one: **on a non-wettable part, "no side fillet" is not a defect.** Treating it as one is the most common source of false rejects on QFN assemblies, and it usually ends with an inspector pressing on a perfectly good board.

## Where the joint actually is

Under the body. The perimeter pads are short and the thermal pad is large, and the failure modes that matter are hidden:

- **Voiding under the thermal pad**, which raises thermal resistance in a way no edge inspection reveals.
- **Bridging between the thermal pad and a perimeter pad**, which can be a short that only shows under X-ray.
- **Insufficient standoff**, where the part sits too low and the perimeter joint has no fillet because there is no room for one.

All three are X-ray or cross-section questions. The visible edge answers none of them.

## The paste side, where most of it is decided

For the thermal pad, full aperture coverage is not the goal. Paste is usually printed in a reduced window-pane pattern so volatiles have escape routes, and the exact percentage is a design decision that should be agreed between the board owner and the assembler rather than assumed by either.

For the perimeter pads, aperture size relative to the pad matters more than at any other package, because the joint is short and there is nowhere for excess to go except up the side or under the body.

## What we will state

We can tell you which packages on your board have wettable flanks, what the X-ray showed under the thermal pad, and whether any board from the lot was sectioned at a partner lab.

We will not pass or fail a QFN on the appearance of its edge alone, and we will not certify void content under a thermal pad from a visual inspection.

## Three questions

1. **Does this QFN have wettable flanks?**
2. **If the edge shows no fillet, what does the X-ray say about the thermal pad?**
3. **What paste pattern was specified for the thermal pad, and who agreed it?**

The third question usually reveals whether anyone actually thought about the thermal pad before the first run.

## FAQ

**Is a side fillet required by IPC?**
The requirement depends on the package type and the class being applied, and it is a common source of argument. The practical rule is: it can be required where the flanks are wettable, and it cannot be required where they are not.

**Can AOI inspect a QFN joint properly?**
It can judge the edge and the body. It cannot see under the part, which is where the joint that matters is.

**Does a fillet mean the thermal pad is fine?**
No. The two are separate joints with separate failure modes. A good perimeter fillet coexists happily with a badly voided thermal pad.

---

Related: [why voids must be reported per ball or per pad](/insights/bga-voids-report-per-ball.html) · [what each station can prove](/insights/what-aoi-xray-cannot-catch.html) · [inspection scope and its limits](/capabilities.html) · [led-driver boards](/applications/led-driver.html) · [dashcam boards](/applications/dashcam.html)
`;export{e as default};
