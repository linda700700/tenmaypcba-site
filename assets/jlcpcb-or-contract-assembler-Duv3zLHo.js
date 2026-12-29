const e=`---
title: "JLCPCB or a contract assembler? The $8 setup fee tells you which one you need"
seoTitle: "JLCPCB Alternative: What the $8 Setup Fee Tells You"
description: "JLCPCB prices assembly from $8 setup plus $0.0016 per joint. What that model optimises, and the batch size where a contract assembler wins instead."
date: 2026-12-26
tags: Sourcing, Pricing, Comparison
summary: "A per-joint price is a statement about which costs were absorbed. It holds while your BOM resolves inside a catalogue, and stops holding when the cost of a bad batch exceeds the saving on a good one."
cover: "/assets/images/hero-line-aisle.webp"
coverThumb: "/assets/images/hero-line-aisle-thumb.webp"
coverAlt: "Aisle view down three inline SMT placement machines with feeder carts"
---

If you are choosing an assembly partner and JLCPCB is on your list, the useful question is not whether they are good. They are. The useful question is what their pricing model is optimised for, because a price is a statement about which costs the supplier has decided to absorb and which it has pushed onto you.

Their PCB assembly page, read on 26 December 2026, states assembly pricing from **$8 setup plus $0.0016 per solder joint**, a turnaround as fast as 24 hours, and a minimum of **2 boards**. Those three numbers together describe a specific machine, and it is worth knowing what that machine is good at before comparing it to anything else.

## What $8 setup plus a per-joint rate actually prices

A per-joint rate means the supplier has decided the variable cost of your job is the number of joints, and everything else is close to fixed. That only holds if the process is standardised far enough that two customers' boards travel the same path: same stencil handling, same paste, same reflow window, same inspection routine, same panel conventions.

It is a real achievement, and it is why the parts library matters so much. Their page quotes **680,000+ in-stock components** in one place and **730,000+** in another, and either way the point stands: when your BOM resolves inside that library the sourcing step disappears and the per-joint price stays honest. The library is not a convenience feature. It carries the pricing model.

So the first question is not who is cheaper. It is whether your BOM resolves inside a catalogue, or needs someone to go and find parts.

## Where the per-joint model stops being the right tool

Three situations, and none of them are criticisms of the platform.

**Your BOM does not resolve.** Long-lead semiconductors, a part with a date-code requirement, an obsolete part that has to be brokered, a connector only one distributor stocks. Their page mentions pre-order and consigned parts, so this is not a wall, but it moves the job off the standard path, and the standard path is where the price came from.

**The board needs an engineering conversation rather than a DFM pass.** An automated DFM check answers whether a design violates a rule. It cannot answer whether a 01005 density is buying eight percent of board area while costing yield at this batch size. That needs someone who has run the line, and it needs to happen before gerbers are released.

**The product is more than a board.** Conformal coating, potting, press-fit, box build, serialisation, a test plan that matches how the unit fails in the field. Each is a separate process with its own setup, and a per-joint price has no line item for them.

## The question that decides it

At what batch size does the cheapest quote stop being the cheapest outcome?

For a two-layer board, five pieces, a BOM that resolves in a catalogue and a design already frozen, the online platform is very likely faster and cheaper than any contract assembler, including this one. Saying otherwise would be dishonest, and one order would settle it.

The economics flip when the cost of a bad batch exceeds the saving on a good one. On a fifty-piece run of a power board with heavy copper and a mixed through-hole and SMT build, a single re-run costs more than the entire difference in assembly price. That is the regime where you stop buying joints and start buying someone's attention before the batch begins.

## What this shop is, stated plainly

TENMAY is a contract assembler in Shenzhen, building since 2008, high-mix low-volume from fifty pieces on eight SMT lines. Every figure, including the awkward ones, sits on one page at [the capability facts card](/facts.html).

Three differences that are real, and one that is not.

**Real:** each order gets a DFM report written against your stackup and your batch size, by an engineer, before tooling.

**Real:** SMT, through-hole, selective solder and conformal coating sit on one chain, so four processes do not become four suppliers, four shipments and four first-article cycles. Enclosure fitting and harness assembly are not on that chain — they are the customer's own step, or a third supplier's.

**Real:** what this building does not run is published, not discovered later. [The capability page](/capabilities.html) lists the processes held elsewhere.

**Not real:** that we are cheaper. At five pieces of a simple board we are not, and the platform is the right answer.

## Three questions that sort any supplier

Whoever you choose, these separate a catalogue from a partner.

1. What does my DFM report say about my specific batch size, rather than about my design in general?
2. Which of my processes need a separate setup, and what does each setup cost at my quantity?
3. Which tests are not performed in-house, and who performs them instead?

A platform answers the first with an automated pass, and the second and third with a support ticket. An assembler answers all three with a person. Neither answer is wrong. They answer different questions, and the $8 setup fee is the clearest signal of which one you are asking.

*Competitor figures quoted here are taken from jlcpcb.com's public PCB assembly and rigid PCB capability pages, accessed 26 December 2026, and reproduced as published. They may change; check the source before relying on them.*
`;export{e as default};
