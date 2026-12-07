const e=`---
title: "The pilot run before mass production: what changes at 50, 500 and 5,000 pieces"
seoTitle: "Pilot Run PCBA: What Changes at 50, 500 and 5,000 Pieces"
description: "A pilot run answers three questions and leaves one open. What to freeze before it, which costs stop moving as quantity rises, and what carries forward."
date: 2026-12-08
tags: NPI, Sourcing, Cost
summary: "A pilot run is the build where the process stops being an experiment. Three quantities buy three different things, and only one of them is a lower unit price."
cover: "/assets/images/final-check-packing.webp"
coverThumb: "/assets/images/final-check-packing-thumb.webp"
coverAlt: "Completed boards being checked against paperwork and packed into trays before dispatch"
---

A pilot run is the build where the process stops being an experiment. By the time you order one, the design has usually been proven on a bench somewhere, so the interesting question is no longer whether the circuit works. It is whether the same board can come off a line, twice, at the revision you signed, with paperwork that survives an audit.

That question has three answers, and they arrive at three different quantities. This note is about what each quantity actually buys, what has to be frozen before the first one, and which of the pilot's artefacts are worth keeping.

## Three things a pilot proves, and one it does not

**It proves the tooling is real.** The stencil was cut from your aperture data, the machine program was generated from your centroid, the panel was agreed. A pilot that runs on a "close enough" revision proves nothing about the revision you will produce.

**It proves the process is repeatable on a normal shift.** Not on the day the engineer stands at the machine, on an ordinary shift with an ordinary operator and the normal handover. This is the part a prototype service cannot give you, because a prototype house is optimised for one board and one engineer.

**It proves the record exists.** First-article photos, the AOI and X-ray results, the certificate of conformance, the lot and serial mapping. If those do not exist at 50 pieces, they will not exist at 5,000.

**It does not prove field reliability.** Fifty boards in a chamber for a week is a different programme from fifty boards on a line for a week. Thermal cycling, vibration, ingress and life test belong to the product qualification, and none of them happen because a build ran cleanly.

## What each quantity is buying

The unit price falls as quantity rises, which everyone knows. What is less obvious is that the *shape of the order* changes twice on the way up, and each change is engineering rather than price.

| | 50 pieces | 500 pieces | 5,000 pieces |
|---|---|---|---|
| **What it is for** | Proving the tooling and the record | A first production batch, or a bridge to volume | A volume programme |
| **Setup cost per board** | Large, because it is divided by 50 | Small | Negligible |
| **Panelisation** | Agreed at DFM, and worth arguing over | Same panel | Same panel, and now worth a second look at utilisation |
| **Component buying** | Reel and order multiples put a floor under the cost | Reels consumed once | Allocation and scheduled deliveries become the constraint |
| **Test** | Fixture economics rarely justify ICT | The fixture starts to pay back | Fixture is assumed |
| **Revision control** | Cheap to change, because little is built | Expensive to change | Very expensive to change |
| **What you learn** | Whether the process works at this revision | Whether it works repeatedly | Whether the supply chain holds |

The row worth reading twice is revision control. At 50 pieces a change costs a stencil and a first article. At 5,000 it costs a lot record that no longer matches its label, plus whatever was already reflowed. That is the reason to over-invest in the pilot's DFM review and under-invest in nothing at the 500 mark.

## What to freeze before the pilot starts

Four things, and each one has an owner:

1. **The revision.** One Gerber revision, one BOM revision, dated, and a named person who can authorise a change. If the answer is "the engineer will decide", the pilot will drift.
2. **The panel.** Board size, panel size, how many up, where the break-away tabs sit, and which edges the machine grips. Panelisation decides the per-board price more than the placement count does.
3. **The mask drawing.** If the board is coated, the keep-out drawing is a document with dimensions, agreed before the first run. A coating mask agreed verbally during the run becomes a rework argument later.
4. **The test specification.** What is measured, on which points, to what limit, and who signs the result. On a family where electrical test is outsourced, this also settles which partner and whose fixture.

A pilot with those four settled is a production rehearsal. A pilot without them is a more expensive prototype.

## Where pilot runs actually go wrong

**Running the pilot on a revision you already know you will change.** The most common version: the design has a known issue, the team intends to fix it after the pilot, and the pilot is ordered anyway to "get boards in hand". What comes back is 50 boards that validate a design nobody will build. Fix first, then pilot, and the pilot's output is transferable.

**Skipping the first article.** The first article is the step where the stencil, the program, the feeder load and the drawing are checked against each other before the rest of the batch is built. It is not a formality and it is not the same as AOI. A pilot that jumps straight to the run produces boards whose defects are only discovered when someone tries to use them.

**Buying the pilot's parts on the grey market to save six weeks.** A broker part shortens the clock and lengthens the risk, and on a pilot it does something worse: it makes the build unrepeatable, because the second batch will not have that part. If a line on the BOM is genuinely unavailable, the honest move is an approved alternate with the substitution written down, which is a DFM conversation rather than a purchasing shortcut.

**Treating the pilot's yield as the production yield.** Fifty pieces is a small sample. A clean pilot says the process is capable; it does not tell you the number will hold across a shift pattern, a holiday week or a new operator.

## What carries from the pilot into production

The value of a pilot is in what it leaves behind. Five artefacts, in the order they matter:

- **The agreed panel and aperture set**, so the next order does not re-litigate the stencil.
- **The machine program**, tied to a revision, so a reorder starts from a known state.
- **The first-article record**, photographed and signed, which is what an auditor asks for and what makes a dispute short.
- **The test specification and its results**, per serial where the programme needs traceability.
- **The deviations list** — every place the build departed from the drawing, with who approved it. A pilot with an empty deviations list is usually a pilot where nobody wrote them down.

On an unchanged revision, the second order is cheaper precisely because those five things already exist. That is the same mechanism described in [why the second run costs less](/insights/why-the-second-run-costs-less.html), and it is why a pilot is worth running properly rather than quickly.

## Four questions buyers ask at this stage

**How small can the pilot be?** Fifty pieces is the minimum on this floor, and it is a real minimum rather than a negotiating position: below it, setup is a larger share of the price than the boards are.

**Can the pilot and the production batch be the same order?** They can be the same revision and the same panel, but keep them as separate quantities. A pilot that is really the first shipment has no room to absorb what the pilot teaches you.

**What if the pilot finds a problem?** Then the useful output is the disposition: which boards are scrapped, which are reworked, which are shipped under a written concession, and what changes before the next run. A pilot that finds nothing is worth a second look at what was inspected.

**When should the volume plant take over?** When the board is simple enough that nobody needs to argue about it, and the price is the only variable left. At 20,000 pieces the same board is usually cheaper at a volume plant, and saying so before the enquiry is cheaper for both sides than saying it after the quote.

Three notes sit either side of this one. [How to size a sample order](/insights/sample-order-how-many-boards.html) covers the quantity decision that comes before a pilot. [What three working days covers](/insights/quick-turn-pcba-three-days.html) is the schedule the pilot actually runs on. And [adding a second source](/insights/second-source-transfer-reorder.html) is the same pilot work repeated in a different building, priced as a first order.

Send the Gerber, the BOM, the centroid and the quantity you are planning, and the reply should tell you which band you are in and what the pilot would have to contain at that revision.
`;export{e as default};
