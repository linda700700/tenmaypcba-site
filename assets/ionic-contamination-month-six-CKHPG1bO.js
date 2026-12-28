const e=`---
title: "Ionic contamination: the failure that arrives in month six"
seoTitle: "Ionic Contamination on PCBA: The Six-Month Failure"
description: "Residue that conducts only when wet is invisible at final test and fatal in the field. What leaves ions behind, and the three measurements that find them."
date: 2026-12-27
tags: Sourcing, Defects, Quality
summary: "A board can pass every electrical test, ship, and fail six months later because a film of salt stayed on it. Nothing about that film is visible, and nothing about it shows up until humidity does."
cover: "/assets/images/hero-line-aisle.webp"
coverAlt: "Production floor aisle between SMT lines; a representative view of the assembly environment, not the contamination test described."
---

Most defects announce themselves at inspection. Ionic contamination does not. The board is clean to the eye, passes functional test, passes final inspection, and ships. Months later, in a humid warehouse or a warm enclosure, two nets that should be isolated start to leak.

The mechanism is not mysterious once stated: **a thin film of ionic residue, plus moisture, plus a voltage, equals a conductive path.** Remove any one of the three and nothing happens. That is why the defect is a field failure rather than a line reject.

## What leaves ions behind

| Source | What it contributes |
|---|---|
| Flux residue, incompletely cleaned | Activators, halides, organic acids |
| Water-soluble paste without adequate cleaning | The most aggressive case, by design |
| Plating and etchant residues from the board house | Chlorides, sulfates |
| Handling without gloves | Sodium chloride from skin |
| Cleaning water that is not pure enough | Minerals deposited as it dries |
| Conformal coating over a contaminated surface | Seals the problem in place |

The last row is the one people miss. **Coating does not clean anything.** It traps whatever was there, and it removes the drying path that might otherwise have let the residue stay dry.

## Three measurements, three different questions

**Resistivity of solvent extract (ROSE).** Dissolve the residue off the board into a solvent and measure how conductive the solvent became. Fast, cheap, gives one number for the whole board. Useful as a process monitor, blunt as a diagnostic.

**Ion chromatography.** Identifies which ions are present and in what quantity — chloride, bromide, sulphate, weak organic acids. Slower and more expensive, and the only one that tells you what the contaminant actually is.

**Surface insulation resistance under bias and humidity.** Puts a voltage across a test pattern in a humid chamber and measures leakage over time. This is the closest of the three to the failure mode you actually care about, because it reproduces all three ingredients.

A board can pass the first and fail the third. That is not a contradiction; they are answering different questions.

## The process decisions that cause it

- **Choosing water-soluble paste and then not cleaning properly.** Water-soluble flux is designed to be removed. Incomplete cleaning is worse than no cleaning, because the residue is spread over a larger area.
- **No-clean paste in a humid climate.** "No-clean" means the residue is benign under the conditions the specification assumes. It does not mean the board is clean.
- **Handling before coating.** Bare hands, ungloved, at a station where boards are stacked.
- **Rework without re-cleaning.** A touched-up joint leaves flux exactly where the iron went.

## What this shop will and will not claim

We can state which paste chemistry ran, whether the board was cleaned, and what the process controls were for the cleaning bath. Where a customer requires a cleanliness measurement, the test is specified in the purchase order and run to that specification.

We do not present "visual inspection shows a clean board" as evidence of ionic cleanliness, because it is not one.

## Three questions worth asking

1. **Is this board no-clean or cleaned, and to what specification?**
2. **What is the conductivity of the final rinse water, and who records it?**
3. **Has surface insulation resistance ever been measured on this design, or only ROSE?**

The third question separates suppliers who have thought about the failure mode from suppliers who have a certificate.

## FAQ

**Can a contaminated board be washed later?**
Sometimes, if the residue is under a component and the coating can be removed. It is a rework operation with its own risk, not a routine fix.

**Does conformal coating solve it?**
Only if the board was clean before coating. Otherwise it stabilises the contamination and makes the eventual failure harder to diagnose.

**Is this a problem for lead-free only?**
No. It is a chemistry and cleaning question. Lead-free processes often use more aggressive activators, which raises the risk, but the mechanism is the same.

---

Related: [delamination and what moisture does to a board](/insights/delamination-measling-white-spots.html) · [what visual inspection cannot prove](/insights/what-aoi-xray-cannot-catch.html) · [coating and cleaning scope](/capabilities.html) · [medical boards](/applications/medical.html) · [evse boards](/applications/evse.html)
`;export{e as default};
