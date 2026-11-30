const e=`---
title: "How PCBA cost is calculated: open-book BOM, SMT points, and NRE"
seoTitle: "PCBA Cost Breakdown: Open-Book BOM, SMT Rates & NRE"
description: "How a transparent PCBA quote is built: bare board sourcing, pass-through BOM pricing, SMT points calculation, stencil tooling, and QA test costs."
date: 2026-11-26
tags: Sourcing, Cost, Buying
summary: "A PCBA quote is not a lump-sum guess. It is an open-book equation of bare-board fabrication, pass-through component BOM, SMT placement points, and one-off setup tooling."
cover: "/assets/images/macro-joints.webp"
coverThumb: "/assets/images/macro-joints-thumb.webp"
coverAlt: "Macro close-up of soldered SMT joints and passive components on a circuit board"
---

When overseas hardware engineering teams and procurement managers ask for a PCBA quotation, they frequently encounter two extremes: an opaque lump-sum number from a trading agent, or a complex spreadsheet with twenty hidden multipliers. 

A transparent, production-ready contract manufacturing quote is built from an open-book formula where every variable can be audited against your CAD data and BOM. If an assembler cannot show you the line items below, the price will almost certainly change between the prototype run and the production batch.

\`\`\`text
Unit PCBA Price = (Bare PCB Cost / Panel Yield) 
                + Component BOM Pass-Through 
                + (SMT Points × Point Rate) 
                + (THT Pin Count × THT Rate) 
                + (Setup & Stencil Tooling / Order Quantity) 
                + In-line QA Inspection & Packaging
\`\`\`

## 1. Bare PCB fabrication: panel utilisation and copper weight

Tenmay does not fabricate bare circuit boards in-house. Like most specialised SMT assembly houses in Shenzhen, bare boards are procured from audited, ISO-certified fabrication partner plants and inspected upon receipt.

The bare board price quoted to you is governed by three physical drivers:
- **Panel utilisation**: Standard production panels are typically 400 × 500 mm or 500 × 600 mm. If your rectangular board or panel array leaves 30% waste margin at the rail edges, you pay for that unutilised FR4.
- **Layer count and laminate**: A standard 4-layer FR-4 board with 1 oz copper (35 µm) sets the pricing baseline. High-Tg laminates (Tg 170°C+), Rogers high-frequency substrates, or heavy copper (2 oz / 3 oz) for power stages increase base laminate cost proportionally.
- **Surface finish**: Lead-free HASL is the most economical finish; ENIG (electroless nickel immersion gold) adds roughly 10% to 15% to bare board fabrication costs, but is mandatory for 0.30 mm fine-pitch ICs, BGAs, and 01005 passives to maintain planar pad coplanarity.

## 2. Component BOM pass-through pricing

In a full-turnkey model, component procurement makes up between 65% and 85% of the total finished assembly cost. 

An open-book quotation breaks BOM procurement into:
- **Direct authorised distributor pass-through**: Components sourced from franchised distributors (such as Digi-Key, Mouser, Element14, or domestic primary agents) are priced at actual invoice cost.
- **Procurement & handling overhead**: Standard industry margins for sourcing, warehousing, incoming component verification, and inventory financing range between 5% and 10% depending on order volume.
- **Attrition and scrap allowance**: High-speed pick-and-place feeders require leader tape and component clearance. For passives in 0402 or 0201 packages, an attrition buffer (typically 1% to 3%, with minimum excess counts for cut tape) must be factored in so your line run does not starve mid-batch.

If you prefer to consign critical ICs or proprietary ASICs yourself, our minimum build starts at 50 pieces with identical 3-working-day lead times from the moment your kitted parts clear warehouse intake.

## 3. SMT placement: how points are counted

SMT placement pricing is traditionally calculated per "point" (or per joint). The definition of an SMT point on our floor:
- One two-terminal passive (01005, 0201, 0402 resistor or capacitor) = **1 point** (or 2 solder joints, counted as 1 component placement).
- Transistors and SOT packages = **1 to 1.5 points** depending on pin count.
- Integrated circuits (SOP, QFP, QFN) = calculated by lead count (typically 4 leads = 1 point).
- Fine-pitch BGAs (down to 0.35 mm pitch) and complex sensors = custom-weighted points to account for slower optical alignment camera passes and mandatory post-reflow X-ray inspection.

On our 8 Yamaha YSM20 / YSM10 high-speed placement lines, the total plant capacity is **5,000,000 points per day** (averaging ~625,000 points per line per day). For small batches (50 to 500 pieces), the point rate covers setup calibration; for repeat batch runs above 1,000 units, the point rate drops because the feeder setup and nozzle programming are already proven.

## 4. Setup, stencils, and one-off NRE tooling

For a first build (NRE - Non-Recurring Engineering), fixed setup charges appear as discrete lines:
- **Laser-cut stainless steel stencil**: Typically $50 to $120 depending on whether electro-polishing or nanocoating is required for fine apertures (01005 passives or 0.30 mm IC pitch).
- **SMT feeder and vision setup**: Covers line programming, CAD centroid data import, optical fiducial registration, and solder paste printer squeegee tuning.
- **Wave / selective soldering pallets**: If your board features heavy through-hole connectors mixed with bottom-side SMT, a custom titanium or composite solder pallet is billed once on the first build.

Because these costs are fixed per production batch, spreading $200 in tooling over 50 pieces adds $4.00 per unit; spreading that same $200 over 1,000 pieces adds only $0.20 per unit. This arithmetic—and not assembly labour—is why small batches carry a higher unit price.

## 5. Inspection and quality verification

Every quote on our floor includes mandatory in-line quality controls:
- **In-line 3D SPI (Solder Paste Inspection)** before pick-and-place: verifies solder paste height, volume, and aperture alignment.
- **Automated Optical Inspection (AOI)** after reflow on every production shift: checks component presence, orientation, polarity, skew, and tombstoning.
- **X-ray inspection**: sampled and verified on all BGA, QFN, and power pad thermal joints against IPC-A-610 Class 2 or Class 3 standards.

What is not included in the standard assembly quote is specialized electrical In-Circuit Test (ICT) fixtures or custom end-of-line functional testing (FCT). As stated in our capability boundary, ICT and functional testing fixtures are built in collaboration with qualified tooling partners and quoted as a distinct, optional engineering line.

## Summary checklist: what to verify on your quotation

Before confirming a purchase order with any Chinese PCBA manufacturer, check whether the quote answers these four questions:

1. Are bare board costs and component BOM costs separated from the assembly labour?
2. Are stencil and programming NRE charges explicitly one-off, or are they baked into recurring unit costs?
3. What is the attrition percentage added to cut-tape reels?
4. Are 3D SPI, post-reflow AOI, and X-ray verification included in the assembly price, or billed as separate inspection add-ons?

For a line-by-line open-book quote on your current revision, submit your BOM and Gerber files through our [RFQ intake page](/rfq.html). You will receive an engineering review and itemised quotation within one business day.
`;export{e as default};
