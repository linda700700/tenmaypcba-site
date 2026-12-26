const e=`---
title: "LCSC parts or consigned parts: who should own the BOM"
seoTitle: "LCSC Parts or Consigned Parts: Who Owns the BOM"
description: "LCSC stocks 760,000 parts with no minimum. What changes when you buy the parts yourself instead of letting the assembler consign, and who owns the risk."
date: 2026-12-27
tags: Sourcing, Components, BOM
summary: "Buying your own parts looks like control and is closer to liability. Three costs move the moment the BOM changes hands, and only one of them arrives as an invoice."
cover: "/assets/images/feeder-kitting.webp"
coverThumb: "/assets/images/feeder-kitting-thumb.webp"
coverAlt: "Hands loading a reel of 0402 resistors into a feeder cart"
---

There is a moment in most projects where someone asks why the assembler's parts cost more than the same part number on LCSC, and whether the company should just buy the parts itself. The price difference is real and the question is reasonable. What follows is what actually changes when the BOM changes hands, because the answer is not "you save the margin".

LCSC's own site, read on 26 December 2026, states **760,000+ parts in stock**, **670+ authorised brands**, a 30-day return guarantee, and describes **alternative Asian brands at up to 35% cost savings** as their claim, not an independently verified figure. That breadth is the reason the question gets asked: for a prototype, a single-unit part that no distributor will break, or an obsolete part the assembler dropped from its list, a catalogue that sells by the piece is the only thing that works.

## The three costs that move, and only one is on the invoice

**Incoming inspection becomes yours.** When a part arrives at the assembler, someone has to decide whether it is what the label says. When you buy it, that decision is yours, and it is not a glance at the reel. Authenticity in this industry is decided by channel rather than by inspection, which is why authorised-distribution paperwork matters more than a visual check.

**Shortage handling becomes yours.** Production is planned against parts on the shelf. If the reel arrives short, or arrives with the wrong package and the build has already started, the line stops and the recovery is a purchase order you now have to raise, not one the assembler raises for you.

**The warranty boundary moves.** This is the one people miss. If a board fails and the assembler supplied the part, the assembler owns the question of whether it was a bad part or a bad joint. If you supplied the part, the assembler's reasonable answer is that the joint was fine and the part was yours. That conversation is expensive in a way that no unit price reflects.

## Where the catalogue genuinely wins

None of the above argues against buying your own parts. It argues for choosing per phase.

For a prototype or a pilot, self-sourcing from a catalogue is usually the right call. You need one of something, you need it this week, and the alternative is a distributor minimum you will never consume. Cut tape is fine when you are building five boards by hand or on a short run.

For production, the calculus inverts. Reels and full packaging, date-code control, moisture-sensitive storage, and a per-batch provenance record are all things a catalogue selling by the piece is not built to supply, and all things an assembler's incoming process exists to handle. This is not a criticism of the catalogue; it is a difference in what each side is designed to do.

## What to ask before you decide

1. **If I consign, what does the incoming inspection cover, and what do you do when a part fails it?**
2. **If I self-source, what handling fee applies, and who owns a shortage found mid-build?**
3. **For moisture-sensitive parts, where are they stored, and what is the floor life after opening?**

The third question is the one that separates a shop with a drying cabinet from a shop without one, and it is answerable in one sentence by anyone who actually runs the process.

## What this shop's position is

TENMAY builds from fifty pieces, so both models get used here. Parts can be consigned against your BOM, or sourced through authorised channels, and the pricing basis for each is on the [capability facts card](/facts.html) rather than behind a sales call.

What is stated plainly: incoming parts are checked against the BOM and the packaging, storage follows the moisture sensitivity level of the part, and the channel is what decides provenance. What this building does not do is caliper-test its way to a counterfeit verdict, and the [capabilities page](/capabilities.html) says so where the sourcing section sits.

The useful version of the original question is therefore not "why is your part more expensive than LCSC". It is **which phase am I in, and which of the three costs above can I actually carry**. For five boards, self-sourcing wins. For five hundred, the invoice you avoid is not the only one you are paying.

*LCSC figures quoted here are taken from lcsc.com's public homepage and category pages, accessed 26 December 2026, and reproduced as published. The 35% cost-saving figure is LCSC's own claim. Figures may change; check the source before relying on them.*
`;export{e as default};
