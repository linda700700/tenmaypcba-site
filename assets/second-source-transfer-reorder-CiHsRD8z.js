const e=`---
title: "Adding a second source for a board that already runs: what transfers, and what a reorder really costs"
seoTitle: "PCBA Second Source: What Transfers, What Gets Rebuilt"
description: "A reorder is cheap because the fixed work is done. A second source starts from zero on that work: what transfers, what gets rebuilt, how to qualify one."
date: 2026-12-10
tags: Sourcing, NPI, Cost
summary: "The drawing is yours and the recipe belongs to whoever built the board. A second source starts from the drawing, which means it repeats every per-job step your current supplier has already paid for once."
cover: "/assets/images/feeder-kitting.webp"
coverThumb: "/assets/images/feeder-kitting-thumb.webp"
coverAlt: "Feeder carts kitted for a job, waiting to be loaded onto a placement line"
---

A reorder is the cheapest order a buyer ever places, and the reason is boring: the stencil is cut, the program exists, the feeder positions are known, the first article is signed, and the inspection recipes have already been tuned to that board. Two of the four things that make a reorder cheap are tooling and process knowledge, and neither of them travels with you.

That last point is the whole subject of this note. Adding a second source is a risk decision that most programmes should make at some volume, and it is priced by what has to be rebuilt rather than by what the new supplier charges per board.

## Why a reorder is cheap, in one line

The fixed work is already done. Everything a first order pays for once — the stencil, the machine program, the feeder kitting, the first article, the AOI and X-ray recipes, the coating mask — is amortised across the first batch and then runs free on the next one, provided the revision does not move. The [reorder note](/insights/why-the-second-run-costs-less.html) lists the four things that have to stay unchanged for that to hold.

So when someone says a second source quoted "the same unit price", check what is inside it. If the second source quoted a unit price that already assumes the tooling exists, that price is a guess.

## What transfers, and what does not

This distinction causes more friction than any other part of a dual-source project, and it is not a negotiating position — it is how the work is owned.

| Item | Whose it is | Does it transfer? |
|---|---|---|
| Gerber, BOM, centroid, stack-up | Yours | Yes, immediately |
| Panelisation and aperture set | Agreed with the first supplier, derived from your files | Yes as a decision, and it has to be re-cut |
| Stencil, test fixture, programming jig | Paid as per-job tooling | Stays where it was made |
| Machine program and feeder positions | Built by the first supplier from your centroid | Stays, and is rebuilt in a different format |
| AOI library, SPI limits, X-ray recipe | Tuned to your board on that line | Stays |
| First-article record, lot records, deviations list | Yours to request, contractually and practically | Should transfer as a document |
| Coating mask drawing | Yours if you wrote it, theirs if they did | Transfers only in the first case |

The pattern is simple: **the drawing is yours, the recipe belongs to whoever built the board.** A second source starts from the drawing. Everything after the drawing has to be produced again, and the price of a second source's first order reflects that.

Two practical consequences follow. Ask your current supplier for the documents you own — the drawing package, the approved-alternate list, the deviations history, the first-article photographs — and expect a plain yes on those. Ask for the stencil and the machine program, and expect a no; they are that supplier's tooling, built at your expense once, for that line. A buyer who plans for the second answer gets a realistic transfer schedule. A buyer who plans for the first answer loses three weeks.

## What the second source has to rebuild

Each item below is a real step with a real cost, and none of them can be skipped by sending the new supplier your old supplier's paperwork:

- **A new stencil**, cut from your aperture data, and an aperture set re-derived if the new line prefers a different area ratio.
- **A new machine program**, generated from your centroid, then verified against the actual feeder load.
- **A new first article**, photographed and signed, before the rest of the batch follows.
- **New inspection recipes**: SPI limits, the AOI library and the X-ray program are all developed against a package on a specific machine, and a different machine means a different recipe.
- **A test decision**, because electrical test here is built and run by a qualified partner and quoted as its own line. If your current supplier owns a fixture, that fixture does not move either. The [outsourcing note](/insights/in-circuit-test-outsourcing.html) covers the three arrangements.
- **A new coating mask**, if the board is coated, agreed with dimensions before the first run.

On an unchanged revision with the first article approved, a production run is three working days from a complete kit. What that number does not include is any of the work above, which is why the first order at a new source is scheduled as a first order.

## Qualifying the second source without splitting the programme

The failure mode in dual sourcing is not a bad second supplier. It is an undefined acceptance test: two suppliers building the same board to two slightly different readings of the same drawing, and nobody able to say which one drifted.

Four things, agreed before the first lot rather than after:

1. **One revision, both sides.** The second source builds the revision the first one is building. A "cleaner" revision on either side destroys the comparison.
2. **One record set, compared field by field.** The five artefacts from a pilot — panel and aperture set, program, first-article record, test specification with results, deviations list — become the baseline. The second source's records are compared against that baseline.
3. **Acceptance criteria in numbers.** Voiding against IPC-7095, first-pass yield, a defined set of cosmetic criteria, and the specific parameters you consider functional. Written down as a number rather than a description.
4. **A parallel window.** Run both for two or three lots before moving volume. One lot proves the second source can build the board; three lots prove it can build it repeatedly, which is the thing you are buying.

A useful discipline for the comparison: define what would make you reject the second source *before* it builds anything. A programme that only discovers its rejection criteria after seeing the first lot will accept whatever arrives.

## When a second source is not worth it

Dual sourcing has a fixed overhead of its own — a second first article, a second record set, two inspection regimes to keep current, and a revision that now has to be released twice. On a board that runs at 200 pieces a year with a stable revision, that overhead is usually larger than the risk it removes. The right answer in that case is one source, a documented last-time-buy position on the long-lead parts, and a habit of keeping your own drawing package current.

The case for a second source is strongest in three situations: a part or process with a single point of failure, a programme where a line stoppage costs more than the qualification, and a buyer whose own customer requires demonstrated dual sourcing. All three are about consequence.

## Four questions buyers ask when switching

**Does the second source need its own tooling?** Yes. Stencils, fixtures and machine programs are built per job and stay with the supplier that made them, so a transfer pays for them a second time.

**Can I avoid paying for setup twice?** Not on tooling, but the design side is free: the same Gerber, BOM and centroid serve both suppliers, and a DFM note from the first build is a document you can hand over.

**How long does a transfer take?** It depends on what has to be re-cut and whether test is involved. The clock that matters is a new first article plus a complete kit, and the parts are usually the longer wait, as set out in [the four clocks inside a lead time](/insights/four-clocks-in-a-pcba-lead-time.html).

**Should the second source start at the same quantity as the first?** Start with a quantity that can show a repeat, and treat it as a first order rather than a top-up. [How to size a sample order](/insights/sample-order-how-many-boards.html) covers the arithmetic of why a very small first lot proves very little.

Two related notes: [what a pilot run has to prove](/insights/pilot-run-before-mass-production.html) is the same set of artefacts a transfer has to reproduce, and [what three working days covers](/insights/quick-turn-pcba-three-days.html) explains why a new supplier's first order is scheduled as a first order.

Send the Gerber, the BOM, the centroid and the revision you are running now, and the reply should state which of the per-job steps are being rebuilt and what the first order therefore costs — rather than quoting a reorder price for a job nobody has set up yet.
`;export{e as default};
