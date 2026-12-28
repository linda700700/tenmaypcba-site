const e=`---
title: "Head-in-pillow: the BGA defect X-ray shows and hides"
seoTitle: "Head-in-Pillow BGA: Why X-Ray Looks Clean"
description: "A head-in-pillow joint is round in plan view and unbonded inside. Why it survives X-ray, why it passes a bench test, and which four checks find it."
date: 2026-12-27
tags: Sourcing, Defects, Inspection
summary: "The ball contacted the paste and the paste never coalesced, so the joint conducts under pressure and opens under heat. Nothing about that is visible from above, which is why it reaches the field."
cover: "/assets/images/head-in-pillow-cross-section.webp"
coverAlt: "Cross-section illustration of a head-in-pillow joint: the ball wetted properly to the package above but rests on a granular layer of paste on the board pad that never melted."
---

Head-in-pillow is the defect that makes inspection claims awkward. The ball is where it should be, the footprint is where it should be, and the joint is round when viewed from above. Inside, the ball is sitting on a layer of paste that softened but never merged into it.

Electrically it often works. Mechanically it is a contact, not a joint.

## Why it hides

Three reasons, and they compound:

**The geometry is coplanar.** An X-ray looks through the board in plan view. A horizontal seam inside a sphere does not change the silhouette. You see a full circle either way.

**It conducts under pressure.** The two surfaces touch. A bench test with the board flat on a fixture passes. Put the same board in an enclosure with a heat source and a fan, and the joint opens as things expand at different rates — which is why the failure shows up in the field, not in production.

**Intermittent faults read as firmware.** A device that reboots when warm gets escalated as a software problem for weeks before anyone suspects a joint.

## What produces it

| Cause | Mechanism |
|---|---|
| Paste volume too low | The ball touches paste but there is not enough material to form a continuous joint |
| Package warp at reflow | The ball and the paste separate as the package relaxes, then meet again on cooling |
| Oxidised paste or ball surface | The two surfaces wet individually but not to each other |
| Soak too short | Volatiles leave before the ball settles, and the paste skins over |
| Long storage before reflow | Paste loses activity; the surface no longer reduces |

The second row is the one buyers underestimate: **a package that warps during reflow can produce head-in-pillow on the outer rows only**, because the corners lift furthest. A centre-only inspection misses it entirely.

## Four checks that actually find it

| Method | Destructive | What it shows |
|---|---|---|
| Cross-section | Yes | The seam itself, in profile |
| Dye-and-pry | Yes | Which balls were bonded and which merely touched |
| Shear or bend under load | Sometimes | Joints that open when the board flexes |
| Thermal cycling before test | No | Turns an intermittent into a repeatable failure |

A 3D CT scan helps more than 2D X-ray, because the seam has a shape in depth — but it is still an interpretation, and a clean scan is not proof of a metallurgical bond.

## The uncomfortable part

If a supplier reports "X-ray passed, no voids, no bridging", they have told you the balls are in the right place. They have not told you the joints are bonded. Those are different statements, and only one of them is about reliability.

That is why the honest scope statement on this site separates the stations: X-ray is reported per ball for voids and position. It is not a bond-integrity test, and calling it one is how a defect like this reaches a customer's field.

## Boundary

Cross-sectioning and dye-and-pry are destructive and are not run here; they go to a partner lab, and the board does not come back. What we can state from our own floor is what the X-ray showed, at what resolution, and whether the outer rows were in the field of view.

We will not certify a joint as bonded on the strength of a plan-view image.

## Three questions for a supplier

1. **Was the whole package in the X-ray field, including the outer rows?**
2. **Was any board from this lot sectioned, or only scanned?**
3. **If a unit fails warm and passes cold, what is your first hypothesis?**

The third separates a supplier who has seen this from one who has read about it.

## FAQ

**Can head-in-pillow exist with zero voids?**
Yes. Void percentage and bond integrity are unrelated measurements. A joint can be free of voids and still unbonded.

**Does lead-free make it worse?**
Higher liquidus and tighter process windows make it less forgiving, which is why the soak and the paste condition matter more than they did with tin-lead.

**Can it be screened out electrically?**
Only if the test loads or heats the joint. A static continuity check at room temperature is exactly the test this defect passes.

---

Related: [what each inspection station proves](/insights/what-aoi-xray-cannot-catch.html) · [why voids are reported per ball](/insights/bga-voids-report-per-ball.html) · [the inspection scope in full](/capabilities.html) · [ai-power boards](/applications/ai-power.html) · [thermal-imaging boards](/applications/thermal-imaging.html)
`;export{e as default};
