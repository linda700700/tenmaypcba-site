const e=`---
title: "BGA voids: report per ball, or the number means nothing"
seoTitle: "BGA Void Percentage: Why Per-Ball Reporting Matters"
description: "An average void figure across a package hides the one ball that matters. Where voids sit, why location changes the risk, and what to ask for in the report."
date: 2026-12-27
tags: Sourcing, Defects, Inspection
summary: "A package averaged at eight percent void can hold one ball at forty. The ball is the unit of failure, so the ball should be the unit of reporting — position included."
cover: "/assets/images/bga-void-xray-illustration.webp"
coverAlt: "Stylised X-ray view of a BGA footprint showing solder balls as circles, several with darker voids offset inside them."
---

Ask for the void figure on a BGA lot and you will usually get one number for the package. That number is an average, and an average is the one statistic that cannot describe a joint.

A package where every ball sits at eight percent void behaves differently from one where most balls are clean and two are at forty. Same average. Different product.

## Why the ball is the unit

A solder joint fails at its weakest plane. A void removes cross-section from that plane. So the question is never "how much void does this package contain" but "does any single ball contain enough void, in the right place, to start a crack".

Two variables decide the answer:

**Fraction of the joint.** A large void reduces the load-bearing area directly.

**Position.** A void in the middle of the joint is surrounded by material. A void at the interface — where the ball meets the pad or the package — is a crack starter, because that is where thermal fatigue begins anyway.

An average erases both variables at once.

## Where voids come from

| Source | Where the void appears |
|---|---|
| Flux volatiles leaving during reflow | Dispersed, often central |
| Paste oxidation or expired paste | Irregular, often at the interface |
| Profile too fast through preheat | Large, central, sometimes connected |
| Via-in-pad without fill | Directly above the via, at the pad interface |
| Contaminated pad finish | At the interface, thin and flat |

The fourth row is worth its own sentence: **an unfilled via under a ball produces a void in the one place that matters most**, and it is a design decision rather than a process drift. If a board has vias in the thermal pads and the drawing does not require fill and cap, the void is coming.

## What a usable report contains

| Field | Why it is needed |
|---|---|
| Per-ball void percentage | The actual unit of failure |
| Ball position (row/column or map) | Outer rows and corner balls carry different stress |
| Void location within the joint | Interface voids are not equivalent to central ones |
| Scan method and resolution | 2D, 3D CT, and slice thickness change what is visible |
| Acceptance basis | Class and standard, agreed before the lot, not after |

Without the fifth field, the first four cannot be judged. The limit belongs to the customer's class and the applicable standard — not to the assembler's preference, and not to a number invented in a quotation.

## The honest limits of the measurement

X-ray sees density. It does not see bonding. A ball can be void-free and still be a head-in-pillow contact, which is a separate defect with a separate test.

Resolution also sets a floor. Small voids below the scan's resolving power are simply not reported, so "no voids detected" always means "none above the threshold this scan can see" — a statement about the instrument as much as the joint.

## What this shop will and will not say

We report void percentage per ball against the applicable standard, not as a package average. Where a customer's class sets a limit, that limit is quoted in the report so the number can be checked rather than trusted.

We do not certify a joint as bonded on the basis of an X-ray image, and we do not run destructive cross-sections in-house — those go to a partner lab.

## Three questions to ask

1. **Is the void figure per ball or per package?**
2. **Can I see the ball map, so I know whether the outer rows were included?**
3. **What acceptance basis is being applied, and who set it?**

The second question catches the most. A scan that covers the centre of the package and crops the perimeter has not inspected the joints most likely to fail.

## FAQ

**Is a lower average always better?**
Not necessarily. A uniform eight percent is usually a healthier population than a mostly-clean package with two bad balls, even though the second may score lower on average.

**Does 3D CT replace cross-sectioning?**
It answers more questions than 2D, and it is non-destructive. It still cannot establish that two surfaces are metallurgically joined.

**Who sets the acceptance limit?**
The customer's class and the applicable standard, agreed before production. An assembler who quotes a limit without naming its basis has given you a preference, not a specification.

---

Related: [why head-in-pillow passes X-ray](/insights/head-in-pillow-bga-invisible.html) · [what each inspection station proves](/insights/what-aoi-xray-cannot-catch.html) · [the inspection scope and its limits](/facts.html) · [ai-power boards](/applications/ai-power.html) · [uav boards](/applications/uav.html)
`;export{e as default};
