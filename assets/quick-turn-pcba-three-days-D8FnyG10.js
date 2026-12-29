const e=`---
title: "Quick turn PCB assembly: what three working days covers, and what breaks it"
seoTitle: "Quick Turn PCB Assembly: What Three Days Covers"
description: "A quick turn PCB assembly quote counts three working days from a complete kit. What those days contain, what stops the clock, and what nothing can compress."
date: 2026-12-08
tags: Lead time, Sourcing, DFM
summary: "Three working days is a real number on this floor, measured from kitted parts and an approved first article. Here is what it covers, what stops the clock, and what nothing can speed up."
cover: "/assets/images/hero-line-aisle.webp"
coverThumb: "/assets/images/hero-line-aisle-thumb.webp"
coverAlt: "The SMT aisle at Tenmay, with placement lines running behind floor marking"
---

Three working days is a real number for quick turn PCB assembly here, and it is worth being precise about what it measures. The clock starts when the kit is complete and the first article has been approved, and it covers a production run on an unchanged revision. Everything before that point is a different clock, and most of the disappointment in a quick-turn conversation comes from mixing the two.

So this note separates them. What the three days physically contain, what stops them, and what no turnaround promise on any quotation can compress.

## The clock starts at a complete kit, for a reason

A run cannot start on a partial kit. If a reel of 100 nF 0402 is missing, the line does not build 90% of the board and finish it later — the panel waits, and the machine time that was reserved for it either goes to another job or sits idle. Both are real costs, and both are why the kitting date, rather than the order date, is the start of the schedule.

The same applies to the first article. The first board off the line is checked against the drawing — stencil, program, feeder positions, polarity, the coating mask — before the rest of the batch follows it. On an unchanged revision where that check has already been done and signed, the run proceeds. On a new design, the first article is a gate, and a gate that gets skipped is how fifty boards end up sharing one mistake.

## What fits inside the three days

The operations below have to happen inside the window, in this order. Which calendar day each falls on depends on the shift pattern and the queue, so treat the list as the content of the three days rather than a timetable:

- **Stencil and program verification** against the revision being built
- **Solder paste printing**, with the first prints measured rather than eyeballed
- **Placement** across the eight Yamaha lines
- **Reflow** to the profile developed for that board, which on heavy copper is a per-board profile
- **AOI** after reflow, with **X-ray** on BGA, QFN and power devices
- **Depanelling**, and any hand or selective solder step the design needs
- **Coating and masking**, where the drawing calls for it, including cure time
- **Final check and packing** against the paperwork

Two of those items deserve a warning. Coating adds a cure that cannot be shortened by working faster, and a potting step adds longer still. A design that needs either is a design where "three days" means three days of elapsed time as well as three days of work.

## The five things that break the clock

**An incomplete kit.** Short a part, and the run waits. The most common version is a consigned kit that arrives in four shipments, with the fourth holding the one component the panel needs first.

**No approved first article.** On a new revision the gate is real. A buyer who has not signed the first article, or has signed it against a different revision, is waiting on their own approval loop.

**A revision that arrives mid-build.** A change order has a cut-in point, and the operations it reaches first decide the cost. A change that lands after the stencil is cut re-opens the stencil, the program and the first article, and the three days restart from the approval. The mechanics are set out in [where an ECN's cut-in point goes](/insights/ecn-cut-in-point-mid-build.html).

**A part on a long lead.** Component time is its own clock, and it is usually the longest one. A part on a twelve-week lead makes the assembly window irrelevant, whatever the quotation says about the line. This is the single most common reason a "quick" order is not quick, and it is visible at the BOM review rather than at the machine.

**Outsourced test with its own queue.** Electrical test on this floor is built and run by a qualified partner and quoted as its own line. That partner has a queue. A program that needs ICT results before shipment is therefore scheduling two operations, and only one of them is on this site. The note on [in-circuit test and what outsourcing changes](/insights/in-circuit-test-outsourcing.html) covers what to agree before the first lot.

## The four clocks, and which one you are actually waiting on

Build time, material time, engineering time and transit time are four independent waits, and a single delivery date quoted as one number hides all four. A realistic date is the longest of the first three plus the fourth. The full breakdown is in [the four clocks inside a PCBA lead time](/insights/four-clocks-in-a-pcba-lead-time.html), and it is the note to read before promising a date to your own customer.

The practical consequence for a quick-turn request is this: ask which clock is binding. If the answer is material, no amount of line capacity helps. If the answer is engineering — a DFM question still open, an aperture set not agreed — the fastest possible action is to close that question today, and it costs nothing.

## What quick cannot be

A turnaround cannot compress a component lead time, a bare-board fab queue, a customer's own approval loop, or a cure. Each of those has a floor set outside this building. What a well-run floor can do is refuse to add waiting of its own: answer the DFM review in a day, keep the stencil and program tied to a revision, and start the run the day the kit is complete rather than the day after the paperwork catches up.

That is a narrower promise than "24-hour turnaround", and it is the one that holds.

## Four questions buyers ask

**Is three days from the order or from the parts?** From the parts, plus the first article on a new revision. The order date starts procurement and engineering, which are separate clocks.

**Does a reorder take the same three days?** Yes, on an unchanged revision where the stencil, program and first article already exist. That is why a reorder is cheaper as well as faster.

**Can the run start before the kit is complete?** No. Partial kitting moves the wait, it does not remove it.

Two notes in this group are worth reading next. [How many boards a sample order needs](/insights/sample-order-how-many-boards.html) settles the quantity that makes a first run meaningful, and [what a pilot run has to prove](/insights/pilot-run-before-mass-production.html) is what changes as that quantity rises. If the wait you are trying to remove is a supplier rather than a schedule, [the second-source transfer](/insights/second-source-transfer-reorder.html) explains what gets rebuilt.

**What if I need boards faster than that?** Then the honest answer is that the assembly time is not what is standing in the way, and the conversation should be about the BOM, the revision and the test plan. Send the Gerber, the BOM and the target date, and the reply should name which of the four clocks is binding rather than quoting a number.
`;export{e as default};
