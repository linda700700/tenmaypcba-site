const e=`---
title: "How many boards to order for a sample run, and what to send so the reply is a price"
seoTitle: "Sample PCBA Orders: How Many Boards, and What to Send"
description: "Five boards cannot show a defect rate. What each quantity can actually decide, why the floor here is fifty, and the four items to freeze before you ask."
date: 2026-12-09
tags: NPI, Sourcing, Cost
summary: "A sample order is sized by what you need to learn from it, and the smallest useful number is larger than most buyers expect. What each quantity can decide, and what to send so the first reply is a price."
cover: "/assets/images/aoi-inspection.webp"
coverThumb: "/assets/images/aoi-inspection-thumb.webp"
coverAlt: "Operator reviewing the first boards from a run at the AOI station"
---

The quote request that costs a week usually looks like this: a Gerber, a BOM, and the line "we need about 10 pieces for testing, please quote". It comes back with questions — which parts are consigned, is the revision final, what test is expected — and by the time those are answered the week is gone.

Two things cause it. The quantity was chosen by feel rather than by what the run has to prove, and the package was missing the four items a price actually depends on. This note is about both, in that order.

## A sample quantity is sized by what you need to learn

A sample run is usually bought for one of three reasons, and each one sets a different number:

**To confirm the design works in a real assembly.** Two boards will do this, and it is the only case where a small number is the right answer. If the question is "does the circuit survive reflow and does the connector fit", two boards answer it.

**To find the assembly's repeatable defects.** This is where quantity stops being a matter of taste. A defect that appears once in twenty boards is invisible in a batch of five, and it is exactly the defect that will appear 250 times in a 5,000-piece order. If the board has fine pitch, 01005 passives, a BGA, a press-fit connector or a heavy-copper power section, the sample has to be large enough for a second occurrence to be possible.

**To hand units to a customer, an investor or a certification lab.** Now the number is set outside the factory: how many the lab needs to keep, how many the customer will burn, how many you must hold back. Sample orders that arrive as "ten pieces" and turn out to need fourteen are common, and the extra four are the expensive ones.

A useful test before you send the inquiry: name the question the sample has to answer, then ask whether the number you chose could answer it. If the question is about defect rates, five boards is not a small order, it is a wasted one.

## What each quantity can and cannot tell you

| Quantity | What it can decide | What it cannot |
|---|---|---|
| 2–5 | That the design assembles and the connector fits | Any defect rate, any process repeatability |
| 10–20 | That the process runs twice with the same result | Whether a rare defect exists; anything about yield |
| 50 | That an ordinary shift can build it, and what the first-pass result looks like | Volume economics, or how the process holds across weeks |
| 500 | That the process is stable, and whether the fixture pays back | Field reliability, which no build quantity establishes |

The jump from 20 to 50 is the one buyers resist and the one that matters most. Twenty boards are a sample of the process; fifty boards are a shift. That is the difference between knowing the board can be built and knowing it can be built on a Tuesday by somebody who is not the engineer who set it up.

## Why the floor here is fifty

The minimum on this floor is 50 pieces, and it is a real minimum rather than a negotiating position. Below it, the per-job work — stencil, machine program, feeder kitting, first article, and the panel — is spread over too few boards to price sensibly, which is the same arithmetic described in [why fifty pieces cost more per board](/insights/fifty-piece-run-cost.html).

Two consequences follow, and they are worth stating before you send files rather than after:

- **If you need five boards, a prototype service is the right supplier.** Those shops are built for one board and one engineer, and their price per board reflects it. They are a poor choice for the batch after.
- **If you need 50 but only want to test 10, order 50 and test 10.** The other 40 are not waste: they are the repeat build that tells you whether the process holds, and they cost far less per board than a second small order would.

The [fifty-piece order models](/insights/fifty-piece-pcba-order.html) note covers what a 50-piece order looks like across turnkey, partial turnkey and consigned kit, since that choice changes what you have to send.

## The four items to freeze before you ask for a price

A quote is only as specific as the package behind it. These four, settled first, are the difference between a price and a question:

1. **One board revision.** One Gerber revision, one BOM revision, dated. If the design still has an open question, say which one — an assembler can quote around a known open item, and cannot quote around an unknown one.
2. **The BOM's buying status.** Which parts you already hold, which are consigned, and which the assembler is expected to buy. A BOM with no manufacturer part numbers is not quotable; it is a request for a BOM review, which is a different service and usually a faster one.
3. **The test expectation.** Whether you need AOI and X-ray only, or electrical test as well. Electrical test here is built and run by a qualified partner and quoted as its own line, so a package that leaves this out gets a quote that leaves it out. The [outsourcing note](/insights/in-circuit-test-outsourcing.html) sets out what each arrangement costs you in time.
4. **Coating, potting and the mask drawing.** Where the board is coated, the keep-out drawing is a document with dimensions. A coating requirement described in an email becomes a rework conversation later, and it always adds elapsed time because a cure cannot be hurried.

## What a sample quotation should come back with

Four things, and a supplier who cannot produce all four has not quoted the job:

- **An itemized price**, with bare board, components, placement, tooling and test as separate lines, so you can see which line moves when you change the quantity.
- **A stated minimum and lead time**, measured from a defined point. Here it is 50 pieces and three working days from a complete kit with the first article approved, and both halves of that sentence matter.
- **A DFM note**, even a short one. If nothing in the package is worth commenting on, that itself is information.
- **The revision the price was built on.** A quote without a revision on it is a number that will be re-litigated.

## Four questions buyers ask before a sample order

**Can I get fewer than 50 for a first look?** Not on this floor. A prototype service is the right answer for five boards, because the setup work does not fit into the price below 50.

**Should I order the sample and the production batch together?** Keep them separate, even on the same revision and panel. A sample order that is really the first shipment has no room to absorb what the sample teaches you.

**What if the design changes after I order?** Then the change has a cut-in point, and the operations it reaches first decide the cost. [Where an ECN lands](/insights/ecn-cut-in-point-mid-build.html) is the note to read before that happens rather than after.

**How fast can a sample order come back?** Three working days from a complete kit on an unchanged revision. The clock is set by [four separate waits](/insights/four-clocks-in-a-pcba-lead-time.html), and the parts are almost always the longest one.

The rest of this group follows the same order of decisions. [What a pilot run proves at 50, 500 and 5,000](/insights/pilot-run-before-mass-production.html) is the step after the sample. [What three working days covers](/insights/quick-turn-pcba-three-days.html) is the schedule once the kit is complete. And [adding a second source](/insights/second-source-transfer-reorder.html) is a first order again, with every per-job step paid for twice.

Send the Gerber, the BOM, the centroid and the quantity you are considering, and the reply should tell you whether that quantity can answer the question you are asking — or which larger number would.
`;export{e as default};
