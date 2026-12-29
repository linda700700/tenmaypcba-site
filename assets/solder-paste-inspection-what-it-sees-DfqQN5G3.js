const e=`---
title: "Solder paste inspection: what it catches before reflow, and what it cannot see"
seoTitle: "Solder Paste Inspection: What SPI Catches"
description: "Solder paste inspection measures paste on every pad before placement. What a fail means, what it cannot see, and what to ask a supplier who has it."
date: 2026-12-29
tags: Defects, Process, Sourcing
summary: "SPI reads the printed paste, not the finished joint. That makes it the earliest useful check on a line and the most misread report a buyer receives."
cover: "/assets/images/aoi-inspection.webp"
coverAlt: "Optical inspection head above assembled boards; a representative inspection station, not the specific print described."
---

Solder paste inspection is a measurement taken between two steps that both matter more to the customer: the print and the reflow. It looks at wet paste sitting on pads, before any component has been placed, and it reports a number per pad rather than a verdict per board.

That position in the sequence is the whole point, and it is also the source of most confusion about what a passing report proves.

## Why the paste is measured instead of the joint

By the time a joint can be looked at, every decision that shaped it has already been made. The stencil aperture, the print pressure, the separation speed, the placement force, the reflow profile and the cooling rate all leave their mark, and a joint that comes out wrong gives you the symptom without the history.

The printed deposit carries about the same information, one step earlier. Paste volume on a pad predicts how much alloy will be available to form a fillet. Too little and the joint is starved: a weak fillet, an open on a fine-pitch lead, a void that starts as a dry area. Too much and the excess has somewhere to go — under a gull wing it lifts the lead, beside a chip it forms a bead, under a QFN it spreads onto neighbouring pads.

So SPI exists to catch a volume error while correcting it is still cheap. Once the board is reflowed, the same error becomes a rework decision on finished hardware.

## What the machine actually reports

A 3D paste inspection system projects a structured light pattern onto the deposit and reconstructs its height, from which it derives area and volume. Per pad, a typical report carries:

| Field | What it tells you | What it does not |
|---|---|---|
| Height | Whether the print is thick or thin at that aperture | Whether the paste is fresh, or how it will slump |
| Area | Whether coverage matches the aperture shape | Whether a component will sit flat on it |
| Volume | The single number most limits are set against | Whether the alloy will wet the pad and the lead |
| Offset | Whether the deposit sits off-centre on the pad | Whether placement will pull it back into line |

The last column is the part buyers skip. Every one of these fields describes paste on copper. None of them describes metallurgy.

## What it catches, and what it leaves to the next station

| Failure mode | Caught by SPI? | Caught later by |
|---|---|---|
| Insufficient paste on a fine-pitch lead | Yes, as low volume | AOI, or a customer return |
| Bridging risk from excess paste | Yes, as high volume or area overrun | AOI after reflow |
| Paste smeared across a mask opening | Yes, as area | AOI |
| Component shifted off its pads | No — nothing is placed yet | AOI, X-ray |
| Tombstoning | No | AOI |
| Voiding inside a BGA ball | No | X-ray, and only then by cross-section |
| Head-in-pillow | No | Nothing on the line, reliably |
| Cold joint from a disturbed freeze | No | Visual plus profile review |
| Contamination under a component | No | Ionic testing, or a field failure |

The pattern is consistent: SPI sees the print, AOI sees the surface and the placement, X-ray sees inside a joint. Each station answers a different question, and a supplier who describes one of them as "full inspection" is describing a gap.

## How to read a report without being misled

Two numbers matter more than the pass rate.

**Where the failures cluster.** A single aperture failing on every board is a stencil problem — an area ratio below what that aperture can release, a damaged wall, or a coating that has worn through. A single pad failing on one board in fifty is a print problem: a paste roll that ran low, a squeegee pressure change, a board that sat too long between print and placement. The first is fixed in stencil design and will not recur; the second is fixed in process control and will recur unless the parameter is held.

**Whether the limit was chosen or inherited.** A volume window set as a default percentage of the nominal aperture volume is a different instrument from a window agreed at first article on that specific board. The default will pass prints that cannot form a joint on a 0.4 mm pitch and reject prints that are fine on a 2 mm pad. Ask which one is in force, and ask to see the first-article record that set it.

A report that shows only a percentage of pads within limits answers neither question. That is why the per-aperture trend is worth more than the headline number: a line drifting from nominal toward the low limit will still read as passing until the day it does not.

## Where the volume error comes from

Most low-volume events on a mature line trace back to the stencil rather than the printer. Paste release depends on the ratio between the aperture opening and the wall area that the paste has to slide down — a small aperture in a thick foil has a long, narrow well, and the paste prefers to stay in it. Nano-coatings and electroformed foils change where that limit sits, which is why two suppliers with the same printer and the same paste can hold different minimum apertures.

The rest trace back to the print itself: squeegee pressure, speed, separation velocity, and the dwell between print and placement. Paste that sits too long before reflow loses solvent and prints differently on the next pass, which is one reason a line that runs a board every four minutes and a line that runs one every forty behave differently on the same stencil.

## What SPI cannot tell a buyer

A passing SPI report is not evidence that the joints are good. It is evidence that the print was within a window that someone chose.

Three consequences follow. A supplier can pass 100 percent on SPI and still ship head-in-pillow, because the defect forms at reflow on a ball that was placed correctly on a correct deposit. A supplier can pass SPI and still ship tombstoned 0402s, because the imbalance that lifts one end is created in the placement and the reflow, after the paste report is already closed. And a supplier can fail SPI on a board that would have built fine, because the limit was set for a different aperture population.

Read it as an early-warning instrument on the print, not as a quality certificate on the product.

## Four questions that separate real SPI from a presentation slide

**Is it in line or offline?** An in-line system inspects every board in the flow and stops the printer's feedback loop within the same run. An offline system inspects the boards someone chose to carry to it, which is a sample, and a sample is a different claim.

**Is the data kept per lot, or only as a daily average?** A per-lot record can be matched to the boards that shipped. An average cannot, and the difference shows up the first time a customer returns a board.

**Does the printer close the loop automatically, or does an operator adjust?** Both work. Only one behaves the same on a night shift.

**What happens on a fail?** Wipe and reprint, adjust a parameter, or scrap. The answer tells you whether the machine is a control or a report.

## The short version

Solder paste inspection buys you the earliest possible look at the one variable that most limits set are written about. It does not see a joint, it does not see placement, and it does not see inside a ball.

Used as a trend against an agreed window, it prevents defects. Used as a pass rate quoted in a supplier presentation, it prevents nothing.

---

Related: [what AOI and X-ray each prove, and what they miss](/insights/what-aoi-xray-cannot-catch.html) · [cold solder joint or disturbed reflow, and how to tell them apart](/insights/cold-joint-or-cold-reflow.html) · [BGA voids, reported per ball](/insights/bga-voids-report-per-ball.html) · [the inspection scope in full](/capabilities.html) · [HMI boards](/applications/hmi.html) · [dashcam boards](/applications/dashcam.html)
`;export{e as default};
