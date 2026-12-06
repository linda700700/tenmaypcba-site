const e=`---
title: "An ECN that lands mid-build: where the cut-in point goes, and what has to be re-run"
seoTitle: "ECN Mid-Build: Cut-In Point and What Gets Re-Run"
description: "A change order has one useful question: which operation it reaches first. Cut-in point by change type, what each re-runs, and who signs for work in progress."
date: 2026-12-06
tags: BOM, Quality, Sourcing
summary: "An engineering change is cheap or expensive depending on which operation it reaches first. Here is the cut-in point for each kind of change, what each one re-runs, and who signs for the work already on the floor."
cover: "/assets/images/final-check-packing.webp"
coverThumb: "/assets/images/final-check-packing-thumb.webp"
coverAlt: "Completed boards being checked against paperwork and packed into trays before dispatch"
---

An engineering change is not one decision. It is a cut-in point plus a disposition for everything already in the building. The cut-in point is decided by whichever operation the change reaches first — paste apertures, the machine program, the feeder load, the first article, the X-ray program, the coating mask — and it is that operation which sets the cost, whatever the change was. A revision that arrives before the stencil is cut costs a file edit. The same revision, arriving after 400 boards are reflowed, costs a lot record that no longer matches its label.

So the useful question on any change order is not "can you do it" but "where does it land". Everything below is organised around that.

## Three revision numbers that drift apart

Before the cut-in point can be agreed, the numbers have to be reconciled. A single change usually touches three of them, and they are tracked by different people:

- **The assembly revision**, the letter in the filename and on the drawing that the floor builds to.
- **The BOM revision**, which can move on its own when a part number changes without a board change.
- **The component revision**, which arrives from upstream in a product change notice and silently changes a footprint, a die revision or a moisture-sensitivity level.

A build that reconciles two of the three produces the failure that is hardest to trace six months later: the board matches the drawing, and the part is not the part the design was validated with. Where a programme has a serial number, the lot record has to carry all three, because that is the only way the question "which revision is in the field" gets an answer instead of a meeting.

## Cut-in point by change type

The table is the useful part of this note. Read the left column as "what changed" and the right as "what has already been paid for that now repeats".

| The change | Cut-in point | What is re-run |
|---|---|---|
| Part substitution, same footprint, same ratings | Before feeder kitting | Incoming inspection on the new part; first article; no program change |
| Part substitution, different footprint | Before stencil and program | New stencil, new program, new first article, X-ray program if the package changed |
| Passive or IC package change to a finer pitch | Before stencil, program and inspection setup | Aperture design, placement verification, SPI limits, X-ray or AOI recipe |
| Aperture or panelisation change | Before the stencil is cut | Stencil, print parameters, panel program, first article |
| Mechanical change: connector, height, keep-out | Before coating and box build | Coating mask, fixture clearance, assembly sequence, first article |
| Coating or masking change | Before the coating step opens | Mask drawing, cure profile, an inspection sample from the first coated lot |
| Firmware or programmed-part change | Before programming, which can be after reflow | Programming file control, verification read-back, and a lot split at that step |

Two rows deserve a warning. A finer-pitch package change is the expensive one, because it is the only row where the inspection recipe changes as well as the build: SPI limits, AOI library and X-ray program are all developed against a package, and a new package invalidates all three. A programmed-part change is the quiet one, because it arrives after the boards look finished, so the lot can be split into two programming states with nothing on the outside to tell them apart.

## Dispositioning what is already on the floor

Three options exist for work in progress, and only one of them needs a signature:

1. **Scrap.** Clean, expensive, and the right answer when the change affects a rated parameter — a voltage, a creepage distance, a thermal path.
2. **Rework.** Possible when the change is a part swap on a reachable footprint. It carries its own risk: a reworked joint is a second thermal cycle on the same pad.
3. **Use as is, with a written concession.** A concession is a document with an owner and a scope; a message agreeing to "ship it" is neither. Without one, the mixed lot reaches the field and the first return is untraceable.

The default here, and the reason it is stated on the RFQ page rather than buried: nothing is substituted or re-engineered without written approval. A build follows the files supplied. Where a line cannot be bought as written, the line is named, the options are given, and the decision stays with the buyer. That is also what keeps a build record defensible if the programme is audited a year later.

## The upstream version of the same problem

Every ECN has a twin arriving from the other direction. A component maker issues a product change notice, and the part number stays the same while the die, the finish or the moisture-sensitivity level changes underneath it. Two consequences follow, and both are worth handling before the first order rather than during a production run:

- **Ask for the change-notice history of any part with a long programme life** at the quotation stage, where it still changes a decision.
- **Treat an obsolete notice as a scheduling event.** A last-time buy has to be sized against the programme's remaining life, and it commits storage, shelf life and a date-code question that outlives the order.

The lifecycle side of this is covered in the [BOM substitution checklist](/insights/bom-substitution-checklist.html), which is the note to read before the ECN rather than after it.

## What a build record has to carry

The record is the product of all of the above. For a programme that will be audited, or that has a serial number in the field, one document per lot should tie together:

- the assembly, BOM and component revisions built on that date;
- the first-article result for that revision, with the measurement values rather than a pass mark;
- the inspection results at SPI, post-reflow AOI and X-ray where the drawing calls for it;
- any concession, with its scope and the name of whoever granted it.

The quality system behind the record is ISO 9001, certificate 38822Q00487R0S, with IPC-A-610 as the workmanship reference at the class agreed on the order. Where a programme needs the record inside a certified automotive or medical quality system, that is a different supplier — the gap is named on [what this floor does not hold](/company.html) rather than discovered during an audit.

## Questions this note gets asked

**Can you hold a revision and switch at a quantity we choose?** Yes, where the two revisions can be kitted and programmed separately. The lot split is agreed in writing, and each side of the split carries its own first article, because an unattended switch is exactly how a mixed lot reaches a customer.

**What does a mid-build change cost?** It depends on the row it lands in. A substitution before kitting is a first article. A package change after the stencil exists is a new stencil, a new program and a new inspection recipe. The quotation names those as separate lines so the cost of the decision is visible before it is made.

**Who decides whether existing stock can be used as is?** The buyer, in writing. The floor can report what differs and what it can measure; it cannot accept a rated-parameter change on the buyer's behalf.

**How fast can a new revision be built?** Three working days from the point the kit is complete, which is the same clock as any build here. The change does not add line time; it adds the setup work in the table above, and that is where the schedule moves.
`;export{e as default};
