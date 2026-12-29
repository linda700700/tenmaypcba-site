const e=`---
title: "IPC-A-610: what the class buys, and the four ways buyers misuse it"
seoTitle: "IPC-A-610 Classes: What Each One Actually Buys"
description: "IPC-A-610 is an acceptance standard, not a process one, and no factory holds an IPC certificate. What Class 1, 2 and 3 change, and four common misuses."
date: 2026-12-29
tags: Sourcing, Quality, Process
summary: "The standard describes what a joint must look like, not how to make one, and it certifies people rather than factories. Both facts change what a purchase order should say."
cover: "/assets/images/final-check-packing.webp"
coverAlt: "Boards at a final visual check station; the inspection shown is representative of acceptance work, not a specific build."
---

IPC-A-610 — usually written IPC A 610 on a drawing, and pronounced letter by letter in every supplier call — is the document most often named in a purchase order and least often read before it is named. It carries the phrase "acceptability of electronic assemblies", which is precise: it describes what a finished joint, termination or assembly has to look like to be accepted. It does not describe how to produce one.

That distinction decides most of the arguments that follow. A supplier asked to "meet IPC-A-610" can comply with every sentence in the document while running a process the buyer would reject, because the document never asked about the process.

## The class is chosen by the buyer, not offered by the supplier

The standard defines three classes of product, and the class sets how strict each acceptance criterion is:

| Class | Product context | What it implies commercially |
|---|---|---|
| 1 | General electronic products; function is the goal | Fewest rejects, fastest route, lowest inspection cost |
| 2 | Dedicated service products; continued performance expected | The working default for most OEM and industrial work |
| 3 | High performance or harsh environment; uninterrupted service is critical, equipment downtime cannot be tolerated | More rework, more inspection time, more operator skill, higher unit cost |

The class is a property of the product and its consequence of failure — a board in a disposable accessory and the same board in a medical monitor are different classes even if the Gerber is identical. It is not a quality tier a supplier upgrades to win work, and it is not a marketing word.

A purchase order that says "IPC-A-610 compliant" without a class is not a specification. When a lot is disputed, neither side can say which criterion applied.

## What actually changes between classes

The criteria differ along a small number of physical dimensions, and it is worth knowing which ones, because they are the ones an inspector marks:

- **Fillet shape and coverage** on a termination — how much of the pad and lead the alloy has to wet, and how concave the resulting surface must be.
- **Barrel fill** in a plated through-hole — how much of the hole the alloy has to occupy, measured vertically.
- **Solder amount on a termination** — a fillet that is acceptable at one class is insufficient at the next.
- **Wetting angle** between alloy and pad, which separates a proper fillet from a ball sitting on the surface.
- **Plating and laminate conditions** — measling, haloing, delamination limits, which tighten as the class rises.
- **Rework acceptability** — what may be reworked, how many times, and what record the rework needs.

The numeric limits for each of these sit in the standard, clause by clause, per class. They are deliberately not reproduced here: a website quoting a percentage out of context is how a wrong number becomes a drawing note. Quote them from the revision that governs your order.

## Four misuses that cost money

**Treating it as a process specification.** The companion document for process requirements is a different standard. A supplier can hold a 610 acceptance position and have no documented reflow profile at all. If you want the process controlled, that has to be asked for separately and named separately.

**Reading a personal certificate as a company certification.** IPC certifies individuals — an operator or trainer who has passed an examination — not factories. There is no "IPC certified factory" status, so a supplier claiming one is either misusing the word or repeating a sales line. What a company can hold is a set of trained people, and the useful question is how many, in what role, and whether the training is current.

**Assuming a higher class is a safer purchase.** Class 3 raises the reject rate on the same build, which raises rework, which raises the chance of a board being touched twice. If the product does not need Class 3, specifying it buys cost and handling, not reliability. The engineering question is where the assembly actually sits in the consequence-of-failure scale, not what the competitor put on their datasheet.

**Using it as a defect shield.** "Within IPC-A-610" is a legitimate answer to a cosmetic complaint and an illegitimate answer to a functional one. A joint can meet every visual criterion at Class 2 and still fail in the field, because the standard accepts appearance and the customer experiences function. Voids inside a ball, contamination under a component and a marginal wetting angle on a thermal pad are all invisible to a 610 inspection.

## What a purchase order should actually say

Four lines turn the standard from a slogan into a specification:

1. **The class**, by number, and the revision of the standard that applies.
2. **The exceptions**, in writing, where the product needs something the class does not cover — a specific fillet on a high-current joint, a masking rule, a prohibited rework on a BGA.
3. **Who judges**, and against what sample. First-article acceptance is the moment to agree what a pass looks like, not the shipment after a rejection.
4. **What record ships**, whether per-lot inspection data, photographs, or the first-article report, and in what form.

Without those four, the class is decoration.

## Where this floor stands

Workmanship follows IPC-A-610 at the class agreed on the order, and the class is written into the quotation so the two documents cannot disagree.

Two things are not held and are stated rather than implied. There is no third-party Class 3 certificate, and no claim of an IPC-certified factory exists anywhere on this site, because that status does not exist to hold. Where a program needs acceptance inside a certified automotive or medical quality system, or needs certified Class 3 operators on the record, that supplier has to be found elsewhere — the gap is listed on [what this plant does not hold](/company.html), which is worth reading before a supplier questionnaire is sent rather than after.

Class 3 criteria can be built to on request, with the acceptance criteria and the inspection record agreed at first article. That is a different promise from holding a certificate, and the difference is worth keeping straight on both sides of the order.

## The short version

IPC-A-610 tells you what an acceptable joint looks like at a class you choose. It does not tell you how to make one, it does not certify a factory, and it does not see inside a joint.

Specify the class, name the exceptions, agree who judges, and ask what record ships. Everything else about the standard is detail that belongs in the drawing.

---

Related: [what AOI and X-ray each prove, and what they miss](/insights/what-aoi-xray-cannot-catch.html) · [the certification line, drawn where it actually falls](/insights/no-iatf-16949.html) · [twelve supplier checks that mean something](/insights/twelve-checks-that-mean-something.html) · [the process limits in full](/capabilities.html) · [board-level EMS scope](/ems.html)
`;export{e as default};
