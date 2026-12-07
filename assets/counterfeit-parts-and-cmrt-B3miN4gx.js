const e=`---
title: "A counterfeit part passes incoming inspection, and the paper decides it before that"
seoTitle: "Counterfeit Components: What IQC Proves, What CMRT Asks"
description: "Incoming inspection catches packaging, marking and date-code faults. It cannot prove provenance. What IQC checks, and who answers the minerals declaration."
date: 2026-12-06
tags: Quality, Procurement, Compliance
summary: "Incoming inspection is a screen, while provenance is decided by the channel. What IQC actually checks, where each check fails, and why the conflict-minerals declaration is answered by the component maker."
cover: "/assets/images/tht-selective-solder.webp"
coverThumb: "/assets/images/tht-selective-solder-thumb.webp"
coverAlt: "Selective solder nozzle working on through-hole terminals on a power board"
---

Two questions arrive on almost every supplier questionnaire, and they are usually put in the same section as if they were the same kind of question. One asks how you stop counterfeit parts. The other asks for a conflict-minerals declaration. The first is a screening problem that belongs at the door. The second is a paper chain that is already decided three steps upstream, at a smelter nobody in the assembly building has met.

Getting the two mixed up is how buyers end up with a certificate that says nothing. Here is what each one can actually be answered with.

## What incoming inspection really checks

Goods arrive as reels, trays, tubes and cut tape, and the first check happens against the BOM before anything is allowed near a line:

| Check | What it catches | What it cannot catch |
|---|---|---|
| Part number and marking on the reel and on the part | A wrong part, a mislabelled reel, a substituted grade | A re-marked part inside a correct reel |
| Quantity against the order | Short or padded reels | — |
| Date code | Mixed-date lots, old stock sold as new | A forged date code |
| Packaging integrity | Re-reeled or hand-counted material | A professionally repackaged counterfeit |
| Moisture-sensitivity level | MSL parts that would need baking and a floor-life clock | — |
| Solderability, on request | Terminations that have oxidised or been re-tinned | A die that is not the die on the label |
| Decapsulation, on request | A die or marking that does not match the part number | Anything, if the sample was not drawn from the suspect lot |

Rejected lots are quarantined and reported rather than returned to the shelf, which is the part of the process a buyer should ask about. A screening step without a quarantine rule is a screening step that quietly becomes a use-as-is decision.

The honest limit is in the right-hand column. Every method in that table inspects the part's surface, its packaging or a sample of its dice. None of them establishes where it came from, and provenance is the actual counterfeit question.

## Provenance is decided by the purchasing decision

A part is authentic because of the channel it travelled. The checks applied at the end of that channel only tell you whether something went wrong on the way. Three things decide that, and all three are set before a purchase order is placed:

1. **Which channel the part is bought through**, and whether that channel is authorised for the manufacturer in question.
2. **Whether brokers are permitted at all.** A file that allows brokered stock is a file that accepts a provenance risk, which is a commercial decision and a legitimate one for a mature, well-understood part.
3. **Whether the requirement is written down.** A verbal "only authorised" is not a control, because the person placing the order has a lead-time problem and no document to weigh against it.

So the useful instruction to put in an RFQ is not "use genuine parts". It is: authorised channel required for these line items, no brokered stock without written approval, date code within a stated window, certificate of conformance retained and retrievable by lot. The first version cannot be audited. The second can.

Where a part is genuinely unobtainable through an authorised channel, the choice is between a longer lead time, a design change and a documented concession. Those are three different prices, and a supplier who presents all three is more useful than one who quietly picks the cheapest.

## The CMRT is answered upstream

The conflict-minerals declaration, usually requested as a CMRT, asks a company to state which smelters its tin, tantalum, tungsten and gold came from. The chain is:

- a smelter refines the metal and appears on a published conformant list;
- a component maker buys that metal, makes a part, and issues a declaration covering what it used;
- the assembler buys the part and can pass on what the component maker issued;
- the buyer rolls those declarations up for its own customer.

Each link can only declare what the link above it declared. An assembly floor therefore cannot generate a smelter list for a BOM it did not design and does not own the component relationships for. What it can do is tell you which parts it bought, from whom, and hand over the declarations it received.

That distinction decides how to ask. A request for "your CMRT" often gets an organisation-level statement that says nothing about your BOM. A request for the declarations mapped to your line items is answerable, and it is the version that survives an audit.

## What this floor holds, stated once

Incoming quality control runs against the BOM on arrival: part number, quantity, date code, packaging integrity, and moisture-sensitive parts into dry storage before they reach a line. Bare boards from partner fabs are checked for thickness, warpage, surface finish, hole registration and mask alignment, with out-of-spec lots quarantined and reported. Counterfeit screening is an incoming visual and packaging check, with decapsulation and solderability testing on request.

The quality system is ISO 9001, certificate 38822Q00487R0S, with IPC-A-610 as the workmanship reference at the class agreed on the order. Where a programme needs the screening inside a certified automotive or medical quality system, or needs a Class 3 workmanship certificate, that supplier has to be found elsewhere: the gap is listed on [what this floor does not hold](/company.html), and it is worth reading before a questionnaire is sent rather than after.

## Questions this note gets asked

**Can you guarantee the parts are genuine?** No supplier can guarantee that by inspection. What can be guaranteed is the channel the part was bought through, the checks applied on arrival, and that a rejected lot is quarantined and reported rather than used. Ask for those three in writing and they are auditable.

**Do you provide a CMRT?** The declarations come from the component makers, so what can be provided is the set received for the parts actually bought on your BOM, mapped to your line items. An organisation-level statement is available from any supplier and carries less information.

**What does decapsulation cost?** It is a destructive, sample-based test quoted as its own line when a lot is suspect or when a programme requires periodic verification. It answers one question, whether the die matches the marking, and only for the parts actually sampled.

**Is a date-code window worth insisting on?** Yes, where the part has a shelf-life or a moisture-sensitivity class, because the failure it prevents is a baking step and a floor-life clock nobody planned for. The window is cheapest to set at the quotation stage.
`;export{e as default};
