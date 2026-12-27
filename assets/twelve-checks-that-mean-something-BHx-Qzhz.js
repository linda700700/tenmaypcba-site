const e=`---
title: "Choosing a PCBA manufacturer: 12 checks that mean something"
seoTitle: "How to Choose a PCBA Manufacturer: 12 Checks"
description: "Most supplier checklists tell you what to ask. This one adds the column that matters: what each answer proves, and what it leaves unproven."
date: 2026-12-27
tags: Sourcing, Supplier Selection
summary: "Every checklist says what to ask. The useful part is knowing which answers are evidence and which are reassurance, because most of these questions can be answered well by a company that will still fail you."
cover: "/assets/images/aoi-inspection.webp"
coverAlt: "An AOI station on a production line, reviewing a populated board before it leaves the line."
---

Most supplier checklists tell you what to ask. Almost none tell you what the answer is worth. That is the gap this page fills: each check below carries three columns, and the third one is the reason to read it.

## The twelve checks, and what each one actually proves

| Check | What a good answer proves | What it does not prove |
|---|---|---|
| Legal entity name on the quotation matches the name on the certificate | Someone at the company knows its own registration | That the entity invoicing you is the one building |
| Certificate number can be looked up in the issuing body's register | The certificate exists and is in the name claimed | That your product is inside its scope |
| Factory address matches the registered address, or the difference is explained | The place exists on paper | That the line you saw is the line assigned to you |
| Which line will run your board, by name or number | Scheduling is real, not improvised | That the line is free in your week |
| First-article report from that line, dated last month | Inspection happens on a schedule | That the report describes your design |
| SPI, AOI and X-ray are in-house, or named as partners | Nobody is guessing where the data comes from | That the operators read the results |
| Rework station exists, with records | Rework is controlled rather than hidden | That rework rates are low |
| Components sourced through franchised distribution, with a stated path for the rest | The supply route is describable | That every part on your BOM is genuine |
| MOQ and lead time broken into stages rather than one number | The supplier knows where the time goes | That the estimate is achievable this quarter |
| Who signs the certificate of conformance, by role | Accountability has a name | That the signature means the data was checked |
| Traceability: serial to lot to panel to stencil version | Records are structured, not reconstructed later | That the records survive four years |
| A written list of what the factory does not do | The supplier has a boundary and will say it | Nothing — this one is the most useful answer on the page |

Read the table from the bottom up if you only have five minutes. The last row is the one that separates suppliers, because it is the only row a company cannot answer without having thought about it.

## The three checks people skip

**The certificate scope, not just the certificate.** A quality management certificate covers the activities named in its scope. Ask for the scope sentence, then compare it with what you are buying. A certificate for the assembly of digital electronics is not the same document as one covering a safety-related product, and the number alone will not tell you which you have.

**The first-article report's date.** A report with no date, or one from two years ago, is a sample of a document rather than evidence of a practice. The version dated last month is the only one that says anything about this quarter.

**The stencil version on the traceability record.** This is the detail that catches a supplier who tracks serial numbers but not tooling. If the record cannot say which stencil revision built a given lot, then a paste-related defect cannot be traced back to its cause, and every argument about it becomes an opinion.

## What no checklist can tell you

Three things sit outside every list on this page, and any supplier who claims their checklist covers them is selling reassurance.

**Whether the factory will still be there in three years.** Nothing in a tour or a certificate speaks to balance sheet, ownership or succession. The only proxy available to a buyer is order history with that supplier, or a reference you can call.

**Whether the people will still be there.** A line is a set of trained operators more than it is a set of machines. Ask how long the line supervisor has been in the role. The number is more informative than the machine list, and it is rarely offered.

**Whether the culture hides bad news.** This one shows up in how a supplier answers a question about a defect they caused. A supplier with a real quality system will describe a specific failure and what changed afterwards. One without will describe their system instead.

## Turn it into four questions

If the twelve rows are too many to carry into a meeting, compress them into four questions:

1. Which line will build this board, and can I see that line's work orders for this week?
2. What is the scope sentence on your certificate, and does it name what I am buying?
3. Can you send last month's first-article report, and the stencil revision on it?
4. What do you not do — where is the edge of what you will quote?

The fourth question is the one to save for last. It is also the one that most reliably separates a factory that has thought about itself from one that has thought about its website.

None of these questions is unusual. What is unusual is asking them in an order where each answer constrains the next, and writing the answers down before the deposit.

## Related

The twelve checks are about the supplier. Four of them are about the board itself, and those are worked through in [how a sample board becomes a build](/board-analysis.html) and in the defect notes, beginning with [tombstoning](/insights/tombstoning-why-0402-stands-up.html). Where the numbers behind the capability claims live is on [the facts page](/facts.html).

## FAQ

**Is a longer checklist better?**
No. Twelve checks that produce an answer you can act on beat forty that produce a box ticked. The purpose is to eliminate suppliers cheaply, not to document diligence.

**Should I ask these before or after the quotation?**
Before. A supplier who will not answer the four questions has saved you the work of reading their price.

**What if a supplier answers everything perfectly?**
Then the answers were prepared for buyers rather than drawn from the system. Ask for the artefacts behind two of them — the dated report, the scope sentence — and see whether they arrive without a second request.
`;export{e as default};
