const e=`---
title: "Verifying a Chinese PCBA factory before the deposit"
seoTitle: "How to Verify a Chinese PCBA Factory Before Paying"
description: "Five checks that can be done from a desk, two that cannot, and one that only a sample order will answer. What each one rules out, and what it leaves standing."
date: 2026-12-27
tags: Sourcing, Supplier Selection
summary: "Verification is not a feeling about a video call. It is a short list of things that either resolve against a public record or do not, and knowing which of the five you actually completed."
cover: "/assets/images/hero-line-aisle.webp"
coverAlt: "A production aisle between SMT lines, showing the line layout a buyer would walk during a factory visit."
---

A deposit is the first moment money is at risk. Everything before it is cheap to check, which is why the order of these five checks matters more than their depth.

## One: the legal entity

Ask for the unified social credit code, the eighteen-character identifier on the business licence. It resolves against the national enterprise credit register, and it carries the registered address, the establishment date and the registered scope of business.

| What this rules out | What it leaves standing |
|---|---|
| A name invented for a website | Whether the entity assembles boards at all |
| A company registered last year describing itself as long-established | Whether the plant you visited belongs to that entity |

## Two: the certificate number

Take the number off the certificate and look it up with the issuing body. A certificate that cannot be found is either mistyped or not real, and both are worth knowing before a deposit rather than after.

The detail that matters is the **scope sentence**, not the standard. A quality certificate names the activities it covers. If the scope describes the assembly of a different class of product, the certificate is real and does not cover what you are buying.

## Three: the address across three places

Compare the registered address, the address on the website, and the address a courier is told to deliver a sample to. All three, not two.

| Pattern | Usual explanation |
|---|---|
| Registered address is an office tower, delivery address is a plant | Normal for a company with a sales office, worth one question |
| Delivery address changes when you ask for a sample | The sample came from somewhere else |
| Registered scope names trading, not manufacturing | The entity is a trading company, which may be entirely legitimate |

## Four: the video call, done specifically

A tour proves a workshop exists. To get more than that out of fifteen minutes, ask for three things in one call:

1. A walk to the loading bay without cutting away
2. A look at the SMT line's production screen showing today's work orders
3. The first-article report from last month, held up to the camera, dated and signed

Each of these is hard to stage and cheap to show, which is what makes them useful.

## Five: the sample order with a known defect

This is the only check that tests the system rather than the story. Send files for a small order and include one deliberate question in the package — a component on the BOM that is end-of-life, or a pad that is tighter than the process window allows.

A supplier with a real engineering review will raise it before building. One without will build it and invoice you.

## What cannot be verified from a desk

Two things, and pretending otherwise wastes the checks above.

**Whether the line assigned to you is the line that was shown.** Only a work-order screen tied to your order number closes this, and only after the order exists.

**Whether the yield is real.** Yield claims are unfalsifiable without production records, and production records are not something a buyer normally sees. The substitute is a first-article report that matches your design, plus a willingness to discuss a specific past failure.

## Related

What the twelve checks on a supplier actually prove is set out in [choosing a PCBA manufacturer](/insights/twelve-checks-that-mean-something.html). If the board has no files at all, the path is [sample board to build](/board-analysis.html). The capability figures these checks are compared against are on [the facts page](/facts.html).

## FAQ

**Is a factory audit necessary before a first order?**
Not for a small order. The five checks above cost nothing and remove most of the risk. An audit is worth paying for when the order is large enough that a failed first build would matter more than the audit fee.

**Does a trading company fail these checks?**
No. A trading company can pass all five honestly. The point of the checks is to know which kind of supplier you are buying from, so that the price and the responsibility match.

**How long does this take?**
An afternoon for the first three, fifteen minutes for the call, and the sample order timeline on top of that.
`;export{e as default};
