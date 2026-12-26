const e=`---
title: "PCBWay's 250 x 500 mm board limit: what it actually decides"
seoTitle: "PCBWay's 250 x 500 mm Board Limit: What It Decides"
description: "PCBWay assembles boards up to 250 x 500 mm. Above that the order cannot be placed, and the comparison stops being about price. Published figures, dated."
date: 2026-12-26
tags: Sourcing, Comparison, Assembly
summary: "Two quotes for one BOM are only comparable if both shops can physically run the board. PCBWay publishes 250 x 500 mm as its assembly limit; that single row decides more orders than price does."
cover: "/assets/images/hero-line-aisle.webp"
coverThumb: "/assets/images/hero-line-aisle-thumb.webp"
coverAlt: "Aisle view down three inline SMT placement machines with feeder carts"
---

Two quotes for the same BOM, and one is a third of the other. Before asking why, check whether both shops can physically run the board, because a price is only meaningful for a job that can be accepted.

PCBWay publishes its assembly capability in a table. Read on 26 December 2026, the row that decides more orders than any other is board dimension: **minimum 10 x 10 mm, maximum 250 x 500 mm**, with anything smaller needing panelisation. That is not a marketing figure, it is the working envelope of their line, and it is honest of them to publish it.

## Where PCBWay is simply the stronger answer

Being clear about this first is what makes the rest worth reading.

Their published figures show an order minimum of **five pieces**, assembly quoted from **$29 for 20 pieces**, lead time from 3 to 5 days with a free stencil, and a component range down to **01005** passives with **0.3 mm BGA pitch** on rigid boards and **0.25 mm fine pitch**. In-house fabrication covers up to 14 layers with 0.1 mm track and space. Test and finish services listed include **ICT, functional test, ageing, salt spray, drop, vibration, temperature cycling, potting, conformal coating, box build and IC programming**. They state IPC-A-610 Class 2 and Class 3, and quote a pass rate of 99.5% or better with a complaint rate under 0.1% as their own figures.

That is a one-stop shop. If you need five boards, a bare board and an assembled board from the same order, and a functional test result in the box, they are built for exactly that and a shop like ours is not.

## The row that ends the comparison

250 x 500 mm. That is the ceiling.

If the board is 600 mm long, the quote cannot be placed. Not "costs more" — cannot be placed. The same applies to a 520 mm industrial backplane, a long LED driver strip, or a power board panelised two-up on a 700 mm frame.

This shop runs boards to **800 x 480 mm**, with a thickness range of 0.8 to 3.2 mm and a minimum of 50 x 50 mm. The difference is not generosity, it is a different machine envelope and a different conveyor, and it is the reason the two quotes are not comparable for that job.

## Why board size is not just a bigger table

A longer board changes three things before placement is considered.

**Printing.** The stencil has to span the panel, and paste release has to stay even across that span. A print that is perfect at the near edge and starved at the far edge produces a fault pattern that looks random and is not.

**Reflow.** A long board crosses the oven with a bigger thermal gradient along its length, so the profile has to be set for the slowest region rather than the average, and heavy copper on one end changes it again.

**Panel and conveyor.** The panel has to be handled, supported and clamped. Beyond a certain span, board support becomes a fixture question, and a fixture is a one-off cost that has to be amortised over the batch.

None of this makes a large board better. It makes it a different job, and one where the working envelope decides who can quote at all.

## What this means for the quote you are holding

The practical sequence is short.

1. Check the board dimension against the published maximum of every shop you are comparing.
2. Check the thickness range, since 0.8 to 3.2 mm excludes thin flex and thick heavy-copper stacks in both directions.
3. Check whether the assembly and the bare board come from the same supplier, because that changes who owns a defect that sits between the two.

If your board is inside 250 x 500 mm, needs five to fifty pieces with a functional test, and you want one invoice, the large platform is the correct answer and this article is not for you.

If the board is outside that envelope, the platform cannot quote and the decision is already made. What remains is choosing between shops that can, and there the questions are different: what the DFM report says about your specific stackup, which processes need a separate setup at your quantity, and which tests the shop does not run itself.

The capability card for this shop, including the figures that do not flatter it, is at [tenmaypcba.com/facts.html](/facts.html). The process detail behind each row is on [the capabilities page](/capabilities.html).

*PCBWay figures quoted here are taken from pcbway.com's public PCB assembly and assembly capability pages, accessed 26 December 2026, and reproduced as published. They may change; check the source before relying on them. Pass rates and complaint rates are quoted as PCBWay's own claims, not as independently verified figures.*
`;export{e as default};
