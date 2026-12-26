const e=`---
title: "Which board comes back: reading a portable power station return"
seoTitle: "Portable Power Station Returns: Which Board Fails"
description: "A returned unit is three boards in one box and the RMA note says it will not turn on. The symptom decides which board you inspect first."
date: 2026-12-26
tags: Sourcing, Power Station, Quality
summary: "The display board is the cheapest board and the loudest complaint. The inverter board only fails under load. The RMA description is worth more than a photograph."
cover: "/assets/images/xray-inspection.webp"
coverThumb: "/assets/images/xray-inspection-thumb.webp"
coverAlt: "Grey X-ray image of a BGA array on the inspection workstation"
---

A portable power station that comes back from the field arrives as one box with three boards inside: the battery management board, the inverter board, and the display board. The RMA note usually says the same six words, "will not turn on". Those six words describe a symptom. A diagnosis needs the order the boards are opened in, and that order decides how long the unit sits on a bench.

## The display board is the cheapest board and the loudest complaint

Of the three, the display board carries the lowest build cost and the highest rate of visible complaint. A backlight that dims, a segment that drops out, a ribbon connector that lifts when the enclosure is torqued during final assembly, a firmware revision that does not match the panel variant. Every one of these reads as a dead product to the user, because the user judges a power station by whether the screen lights up.

Open this one first on any "no display" or "wrong numbers" return. It takes minutes and it clears the most common complaint before anyone reaches for a heat gun.

## The BMS reports, and it rarely lies

The battery management board is the honest board. It measures cell voltage, pack current and temperature, and it will tell you what it saw if the log survived. A protection latch that never cleared, a shunt that drifted, a cell harness reading open on one channel: each of these is visible in the data before anything is desoldered.

When the BMS shows a healthy pack and the unit is still dead, the fault has moved to the inverter board or to the harness between the two. That is progress worth having before the unit reaches a technician.

## The inverter board fails under load, not at idle

This is the board that decides whether the product is any good, and it is also the board that passes a bench check and then fails in a customer's hands. A gate resistor that drifted, a bus capacitor fitted with the wrong lead length, a cold joint on a switching device. None of these show up at idle. They show up when a kettle is plugged in.

When the return says "turns on but shuts down under load", the inverter board is the first suspect and the unit needs a load test rather than a visual inspection. This building does not run a load bank or functional test, and the capability pages say so rather than implying otherwise. What it can hand over is the assembly record that shows whether the joint was ever sound.

## What the assembler should have recorded

A return is only as diagnosable as the paperwork behind the build. For power boards, four records do the work: the serial range from that panel, the panel and stencil revision in use at the time, the X-ray image of the power joints, and the first-article result for the run. With those four, a technician separates a build defect from a design limit in an afternoon instead of a week.

Ask for them before you ship boards anywhere. A supplier who cannot produce them is telling you something about the next return as well.

## Where the three boards are described in detail

The assembly side of each board, including the copper weights and the clearances that matter, sits on the [portable power station family page](/applications/power-station.html). The pack-level side, where the BMS sits against the cells, is on [battery storage](/applications/bess.html). If what you need first is the plain figure set, the [capability facts card](/facts.html) puts every limit on one page.
`;export{e as default};
