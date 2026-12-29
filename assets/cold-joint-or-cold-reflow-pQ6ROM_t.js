const e=`---
title: "Cold solder joint or cold reflow: telling two dull joints apart"
seoTitle: "Cold Solder Joint vs Cold Reflow: How to Tell Them Apart"
description: "A cold solder joint and an under-reflowed joint look identical but have different causes. One is heat, one is movement, and each fix makes the other worse."
date: 2026-12-27
tags: Sourcing, Defects, Process
summary: "A dull joint has two possible histories: the solder never became properly liquid, or it became liquid and was disturbed while freezing. The surface keeps the difference."
cover: "/assets/images/aoi-inspection.webp"
coverAlt: "Automated optical inspection of assembled boards under a camera head; a representative inspection station, not the specific joint described."
---

Two joints come back from a lot looking wrong in similar ways: dull instead of bright, grainy instead of smooth, with a fillet that sits too high or spreads too little. Both get written up as a "cold solder joint" and both get the same instruction, which is to raise the reflow temperature. The phrase covers two different failures, and a lot rejected as a cold solder joint usually contains only one of them.

That instruction is right for one of them and wrong for the other, and the wrong case is common enough to be worth separating.

## Two histories, one appearance

**Insufficient melt.** The paste never reached a proper liquid state, or reached it for too short a time. The powder particles softened and stuck together but their original boundaries survive. Under magnification the surface looks sandy — you can still see the shapes of individual particles.

**Disturbed joint.** The solder did become liquid, formed a proper fillet, and then was moved while it was freezing. The surface is rough in a different way: continuous, but with flow lines, steps or a torn look, as if something dragged across it while soft.

A third case gets confused with both: **contaminated or oxidised surfaces**, where the solder melted properly but never wetted the pad, so it balled up and sat on top with a high contact angle. That is a wetting failure and it looks different again — smooth, round, and clearly not attached.

## The table that separates them

| Surface | Most likely history | First thing to change |
|---|---|---|
| Sandy, particle shapes visible | Never fully liquid | Profile: peak temperature and time above liquidus |
| Continuous but torn or stepped | Disturbed while freezing | Conveyor vibration, board support, fan or handling |
| Smooth, round, sitting on the pad | Wetting failure | Pad finish, paste activity, oxidation, contamination |
| Dull only on heavy copper areas | Local thermal mass | Soak time, or a thermal relief in the copper |
| Dull on the second side only | Second-pass heat history | Profile for the second pass, not the first |

The fifth row is the one that catches experienced people: the same profile that works on side one can under-fire side two, because side two has already been through one thermal cycle and is sitting on a different thermal mass.

## Why raising the temperature is the wrong default

If the joint was disturbed, more heat makes it worse — the solder stays liquid longer, so there is a larger window for the same vibration to leave a mark.

If the joint was a wetting failure, more heat does nothing at all, because the problem is at the interface, not in the bulk.

Only the first case responds to a profile change, and even there the answer is usually the time above liquidus rather than the peak.

## What a section shows

A cross-section settles the argument quickly: un-melted particles are visible as distinct spheres inside the joint, while a disturbed joint shows a continuous structure with a coarse grain and sometimes a crack at the fillet toe where the movement happened.

Sections are destructive and are done at a partner lab here. What we can state from our own floor is the profile that ran, on which shift, with the thermocouple data for that product — and whether the board was on a support fixture at that station.

## Boundary

We do not redesign pads or change copper distribution. If a joint is under-fired because of a thermal mass the design created, the options are a profile change within the process window or a design change outside our scope, and we will say which one it is rather than quietly pushing the peak temperature up.

## Three questions

1. **Is the surface sandy or torn?**
2. **Which shift and which profile built this lot, and can I see the thermocouple data?**
3. **Was this the first pass or the second side?**

The second question is the one that separates suppliers who keep records from suppliers who keep opinions.

## FAQ

**Can a cold joint be invisible?**
A properly disturbed joint usually shows something at the fillet. A joint that never wetted can hide under a component, which is why X-ray and sectioning exist.

**Does lead-free make this more common?**
It narrows the process window, so the same profile error produces a visible defect more often than it did with tin-lead.

**Is a dull joint always a defect?**
No. Some fluxes and some finishes produce a duller surface by design. The defect is the geometry and the wetting, not the shine.

---

Related: [tombstoning and the two ends that tell the story](/insights/tombstoning-why-0402-stands-up.html) · [what AOI and X-ray each prove](/insights/what-aoi-xray-cannot-catch.html) · [the reflow and inspection scope](/capabilities.html) · [power-tool boards](/applications/power-tool.html) · [jump-starter boards](/applications/jump-starter.html)
`;export{e as default};
