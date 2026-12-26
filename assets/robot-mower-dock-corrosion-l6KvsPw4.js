const e=`---
title: "On a robot mower the dock corrodes first, and the mower gets the complaint"
seoTitle: "Robot Mower PCBA: Why the Dock Fails Before the Mower"
description: "The dock sits outdoors for years, cycling through dew every night. Coating, masking and contact plating decide whether the mower still charges in year three."
date: 2026-12-26
tags: Sourcing, Robot Mower, Decision
summary: "The mower is the product and the dock is the accessory, but the dock is where the returns come from. What to specify on the dock board, and the coating mistake that opens a circuit."
cover: "/assets/images/conformal-coating.webp"
coverThumb: "/assets/images/conformal-coating-thumb.webp"
coverAlt: "Conformal coating booth with a board being masked before spraying"
---

A robot mower comes back to its dock hundreds of times a season and sits there for most of its life. The mower itself runs on a battery with a duty cycle; the dock sits outdoors, powered, at ambient temperature, for years. When a customer reports that the mower "stopped charging", the fault is usually in the dock, and the mower takes the complaint.

That asymmetry is worth designing around, because the dock board is the cheapest board in the product and the one that decides whether the product lasts.

## The dock's real environment is dew, not rain

Rain is the obvious hazard and it is the one that gets designed for: gaskets, a hood, a drainage path, an IP rating on the enclosure. Dew is the one that does the damage, and it is not solved by an enclosure.

A sealed enclosure that is warm inside and cold outside condenses on the inside face. Every night. Then it evaporates in the morning and leaves behind whatever was dissolved in it. Over two or three seasons that is a slow accumulation of ionic residue on the board, across the gap between two pads that were never meant to see voltage, and eventually a leakage path that pulls a sense line down or eats a trace.

This is why a dock board that passed a water-spray test can still fail at year three. The test asked about water coming in. The failure was water that never left.

## Coating is the answer, and it is also the mistake

Conformal coating is the standard response and it is available here in acrylic, silicone and urethane to IPC-CC-830, sprayed manually or applied selectively by robot with the connectors and test points masked.

The mistake is nearly always the same one: **coating over a contact surface.**

On a dock board the surfaces that must stay conductive are the charging contacts, the pogo pads, any test point used in production, and the connector pins that mate with the mower. Coating on a pogo pad is an insulator of predictable thickness sitting exactly where the current has to cross. The unit works on the bench, works for a few weeks with a wiping action that slowly breaks through, then fails intermittently in a way nobody can reproduce indoors.

So the mask list is not paperwork. It is the specification. A dock build without a written mask list is a build where whoever is holding the spray gun that shift decides which contacts get insulated.

| Surface | What it needs | What goes wrong if it doesn't get it |
|---|---|---|
| Charging contacts / pogo pads | Masked, or plated and masked | Coating film on the contact, intermittent charging |
| Spring-loaded pins | Masked at the tip, sealed at the barrel | Coating bridges the barrel, pin stops travelling |
| Connector housings | Masked, mating face taped | Coating wicks into the housing, contact resistance rises |
| Test points | Masked if reused, coated if single-use | Probing scrapes through and leaves bare metal to corrode |
| Everything else on the board | Fully coated, both sides | Condensation path across the surface |

The second half of the mistake is coating the wrong side. Coating goes on the side facing the housing, which is where condensation lands, and it goes on both sides if there is any chance of the enclosure breathing.

## Contacts are a plating decision before they are a coating decision

A contact that survives outdoor cycling is plated for it: gold over nickel on the pogo pins and the mating pads, with enough gold thickness that a few hundred wipe cycles do not wear through to the nickel.

That is a component and bare-board specification, not an assembly one, and it is worth naming at the BOM stage. The failure mode when it is skipped is a contact that works all season one and misbehaves all season two, which looks like a firmware bug because the mower reports a dock fault rather than a contact resistance.

Two things are worth asking of whoever supplies the contacts: the plating stack with thicknesses, and the rated wipe cycles. A supplier who cannot state either is selling a part that will be the return reason in eighteen months.

## Potting helps, and it is not free

Potting with a two-part epoxy or polyurethane, vacuum degassed before cure and inspected for voids after, is the right answer for a dock board that will genuinely get wet — a low-mounted dock, a market where the mower runs through winter, a design with no hood.

It is not free, and the costs are not all money:

- **It ends rework.** A potted board with a defect is scrap. That makes the pre-pot test the last gate that matters, and it means test coverage has to be settled before potting rather than after.
- **It changes the thermal path.** A potted board dissipates differently. For a dock board running a charging converter that is usually fine, and it is worth checking rather than assuming.
- **It makes the coating decision moot.** Coating under potting is wasted work on most designs.

The decision rule is simple: pot when the board will see standing water, coat when it will see condensation. Most docks need the second.

## What the mower side still has to get right

The mower's own board is a different problem — a sealed, moving product with a battery, a blade motor and a bump sensor. The test question on that side is the same one a robot vacuum raises, worked through in [do you actually need in-circuit test on a robot vacuum mainboard](/insights/robot-vacuum-ict-decision.html), and the coating argument is made for a handheld in [on a rugged handheld the coating is not a finish, it is the specification](/insights/rugged-radio-coating-is-the-product.html).

The shared part is the boundary: neither board can be proven to be weather-resistant here. Coating and potting are process steps that can be executed and recorded. Whether the product meets IPX4 or IPX6 is an enclosure and test-lab question.

## Where this floor stops

Say it before the inquiry:

- **No IP rating and no ingress testing.** No spray rig, no dust chamber. The coating record shows what was applied and what was masked; it does not certify a rating.
- **No salt-spray or humidity chamber.** The chamber here runs −40 °C to +85 °C and holds a temperature. It does not cycle humidity, so it cannot reproduce the dew mechanism described above.
- **No functional test of the charging path.** ICT and functional test run through a qualified partner as their own line item. The charging handshake between dock and mower is firmware, and it needs a real mower to prove.
- **No EMC testing.** The charging converter's emissions are certified elsewhere.

If your program depends on the dock passing an ingress standard, that test lives with your test lab and your enclosure, and the board's contribution is the mask list and the coating record. Saying that at inquiry is more useful than discovering it at the tooling stage.

## What to send for a quote

The BOM with the contact part numbers and their plating, the board drawings with the mask list drawn on them rather than described in a note, the coating type and thickness target, whether potting is required and to what depth, the enclosure drawing if the board is a drop-in, and the quantity.

The mask list is the one item that gets skipped most often and causes the most returns. A dock board quoted without it is a board that will be built twice.

For the family page covering mower controllers, dock boards and blade driver boards, see [robot mowers](/applications/robot-mower.html). The coating argument for a different outdoor product is in [an off-highway controller is judged in a field six months after it left the line](/insights/off-highway-coating-in-a-casting.html), and the potting-before-test trap is in [potting before test turns a defect into scrap](/insights/parking-sensor-potting-before-test.html).
`;export{e as default};
