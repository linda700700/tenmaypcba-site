/*
 * Vertical scenario hubs: one page per way of grouping board families that the
 * family pages cannot answer alone.
 *
 * Why this file exists. /defence-robotics proved the shape: a buyer shopping a
 * whole programme asks a question that spans families — "what standard can you
 * hold" — and wants it answered once, in a form they can forward to whoever
 * signs off. Energy storage raises the same kind of question from the other end:
 * not "what certificate do you hold" but "where in this system is the safety
 * chain actually decided, and which link of it is a PCB".
 *
 * The rule every hub in this file follows, copied from the defence index:
 *
 *  1. The gap is stated before the fit. A standard that is not held is named,
 *     with no wording that softens it into "experience in the sector".
 *  2. Nothing here introduces a claim its member family page does not already
 *     make. The deciding table restates those pages; it does not extend them.
 *  3. Every number comes from the family record — boards per unit, batch band
 *     and build time are read from applicationFamilyCards.json through
 *     familyFacts(), so a hub cannot drift from the page it links to.
 *
 * Adding a hub is a data edit plus one line in ROUTE_HEADS. The component
 * (pages/ScenarioHubPage.jsx) is generic and reads only the fields below.
 */

export const SCENARIO_HUBS = {
  '/energy-storage': {
    slug: 'energy-storage',
    /* members are family slugs; the order is the order the page argues in */
    members: ['bess', 'residential-storage', 'storage-safety', 'power-station'],

    kicker: 'Energy storage · four board families',
    h1: 'Energy storage boards: where the safety chain is decided, and which link is a PCB',
    lede:
      'A storage system is a safety argument with boards inside it. The cell, the pack, the rack, the cabinet and the grid connection each have a claim to make, and most of those claims are not an assembler’s to make. This page sorts the four board families by which link of the chain each one actually decides, states what is held here, and names the certificates that are not.',

    /* The status panel. `held` drives the tick and the colour, nothing else. */
    standards: [
      {
        standard: 'ISO 9001:2015',
        held: true,
        detail:
          'Held, and it is what the build record rests on: per-lot inspection data, paste-print and reflow data kept with the batch, and a coating process defined well enough to survive an audit.',
      },
      {
        standard: 'UL 9540 / UL 9540A',
        held: false,
        detail:
          'Not held, and not testable here. The cell-level fire test is run on a pack this floor never sees.',
      },
      {
        standard: 'UL 1741 / grid-code approval',
        held: false,
        detail:
          'Not tested, not certified. Anti-islanding and interconnection approval belong to the brand owner and a certified laboratory.',
      },
      {
        standard: 'EN 54 / ATEX for detection',
        held: false,
        detail:
          'Not held. A detection or suppression board can be built to specification; the EN 54 approval and any Ex rating for a hazardous-area version are not issued here.',
      },
      {
        standard: 'UN38.3 / UL 2743 (portable units)',
        held: false,
        detail:
          'Not held. Finished-unit transport and product safety certification for a portable power station sit with the brand owner.',
      },
    ],

    intro: {
      heading: 'What is held, and what is not',
      paras: [
        'One line, before anything else: this floor holds ISO 9001:2015. It does not hold UL 9540A, does not issue a UL 1741 or grid-code approval, and holds no EN 54 or ATEX approval. None of those is a paperwork gap that a purchase order closes, and none is claimed anywhere on this site.',
        'That sentence is worth saying first because the storage sector is the one where a certification question arrives before a technical one. A programme that discovers the gap after a tooling order has been placed loses more than an enquiry costs. Said early, it lets the majority of buyers who are not asking for those certificates move straight to the part that matters — whether the board is built the way the safety case assumes it is.',
        'What ISO 9001 buys a storage buyer here is not a badge. It is the record: a defined build record per lot, inspection results traceable to a serial, coating and masking kept as a drawing rather than a habit, and non-conforming material that cannot quietly re-enter a kit. On this sector the record is the product, because the audit asks for it years later.',
      ],
    },

    /* One row per family: the step that decides the job, what is actually done
     * on this floor, and what the buyer still owns. Restates the family pages. */
    deciding: [
      {
        slug: 'bess',
        deciding: 'The rack master is an isolation board, not a computing board',
        here:
          'Creepage and clearance respected through layout, contactors and terminal blocks soldered in-house, and the coating masking drawing fixed before the first board so nothing bridges the gap',
        yours:
          'Pack and container assembly, high-voltage wiring, fire suppression, thermal management, unit-level certification and grid-code approval',
      },
      {
        slug: 'residential-storage',
        deciding: 'Standby current is set by process residue, not by the circuit',
        here:
          'Cleanliness controlled as a process step, the isolated sensing chain placed and inspected, the stack interconnect written into the drawing rather than agreed in a message',
        yours:
          'Anti-islanding and interconnection approval, microamp standby measurement, calibration of the voltage and current sensing chain',
      },
      {
        slug: 'storage-safety',
        deciding: 'A logic board that has to be boring until the one second it is not',
        here:
          'Dormant logic built and inspected like any other board, the one-shot output joints X-rayed, and the sealed trigger connector kept out of every wash and every coat',
        yours:
          'Firing the device, dormancy and ageing soak, gas-sensor calibration and cross-sensitivity, EN 54 and UL 9540A',
      },
      {
        slug: 'power-station',
        deciding: 'Three boards, one ship date, and the largest one is 800 × 480 mm',
        here:
          'BMS, inverter control and display quoted as three lines and built to one ship date, with X-ray on the inverter and BMS power joints',
        yours:
          'Functional test with a pack and a load bank, UN38.3, UL 2743 and finished-unit certification',
      },
    ],

    /* Conditions, not refusals: a buyer can check their own programme against
     * them in a minute and self-select out before a sample is paid for. */
    wrongShop: [
      {
        condition: 'The safety case rests on a cell-level fire test',
        needs: 'UL 9540A or the local equivalent, run on the pack',
        here: 'Not held, not testable here. The fire test happens on a pack this floor never sees.',
      },
      {
        condition: 'The unit has to be grid-approved',
        needs: 'UL 1741, VDE-AR-N 4105 or the local equivalent, including anti-islanding',
        here: 'Neither tested nor certified here. The board can be built to the design; the approval is not ours to issue.',
      },
      {
        condition: 'Detection has to carry EN 54, or the version is for a hazardous area',
        needs: 'EN 54 for detection and an Ex rating for the enclosure',
        here: 'No EN 54 and no ATEX. ISO 9001 only, stated on the panel above.',
      },
      {
        condition: 'Standby current, accuracy or response time has to be measured and signed',
        needs: 'A microamp bench, long-duration logging and calibrated reference instruments',
        here: 'None held. There is no microamp-level bench, no soak logging and no calibration of the sensing chain.',
      },
      {
        condition: 'The suppression device has to be fired to prove the chain works',
        needs: 'A live aerosol or valve actuator, a discharge test and post-discharge inspection',
        here: 'Never done here. End-to-end proof from detector to actuator to notification is yours.',
      },
    ],

    /* Batch bands and board counts, read from the family records rather than
     * retyped. The `factsOf` keys are matched against each family's own fact
     * table, so a change there shows up here. */
    quantity: {
      heading: 'Board count per unit, and the batch band that follows from it',
      lede:
        'The order shape on this sector is set by how many identical boards one unit swallows. A cabinet of BMUs and a portable power station with three boards are the same industry and opposite purchasing problems.',
      columns: ['Board family', 'Boards per unit', 'Typical batch', 'What the process leans on'],
    },

    closing: {
      heading: 'What a storage programme asks for that other sectors do not',
      paras: [
        'Two things, and both are about consistency rather than capability. The first is that a board which looks perfect can be two millivolts off on one cell, so the ask is not unit price but repeatability across a run: one stencil, one programme, one profile, and inspection data that proves the five-hundredth board was built like the first.',
        'The second is that the record has to survive an audit two or three years later, when nobody who built the lot is still on the floor. That is why the masking drawing, the reflow profile and the per-lot inspection data matter more here than on a consumer board where a failure is a return rather than a recall.',
        'Neither of those is a claim about certification. They are claims about what a build record contains, and a buyer can check them on the first article rather than on a promise.',
      ],
    },

    faq: [
      {
        q: 'Do you hold UL 9540A, UL 1741 or EN 54?',
        a: 'No. This floor holds ISO 9001:2015 and nothing on that list. UL 9540A is a cell-level fire test run on a pack, UL 1741 is an interconnection approval, and EN 54 is a detection-product approval — none of the three is issued to an assembly floor, and none is claimed here. A programme that needs them still needs a board built to specification, and that is the part this floor can do.',
      },
      {
        q: 'How many BMU boards does one rack order actually become?',
        a: 'Dozens per cabinet, which is the point: the BMU is small, identical and numerous, so the order is many repeats of one board rather than a few difficult ones. The standard build band for commercial and utility storage here is 100 to 1,000 board sets, and at dozens of BMUs per rack that maps to a manageable number of racks rather than to a container fleet. The floor minimum on any family is fifty pieces.',
      },
      {
        q: 'Which board in a storage system is the hardest to build, and why?',
        a: 'The rack master, because it is an isolation board and not a computing board. Contactor drive with pre-charge, insulation monitoring and an isolated bus put creepage and clearance back at the centre of the layout, and assembly then has to respect the gap — no solder splash across it, no coating bridging a masked area, no flux residue tracking between the field side and the logic side. That is a process question, not a placement question.',
      },
      {
        q: 'Can you test a board against a real pack and a load bank?',
        a: 'No. There is no pack, no load bank and no cell chemistry here, and the pass criteria live in your control firmware. What is provided is the evidence the test is built on: SPI before reflow, AOI after it, X-ray on the power joints where voiding is invisible from the surface, the reflow profile used, and material lot traceability for that build.',
      },
      {
        q: 'How do you keep five hundred identical BMUs identical?',
        a: 'By treating the run as one job rather than five hundred. One stencil, one machine programme and one reflow profile are fixed for the lot, paste-print data is trended per panel so drift appears before a board fails, and inspection results are kept per lot rather than summarised. A sensing error that shows up as a phantom balancing alarm in the container controller is usually a process drift that a trend line shows days earlier.',
      },
      {
        q: 'What is the smallest batch you will take on a storage board?',
        a: 'Fifty pieces, the same floor minimum as every other family. Above that the bands differ by family: 100 to 1,000 sets for BESS boards, 200 to 2,000 pieces for residential and stackable storage, 300 to 3,000 for safety and detection boards, and 100 to 500 sets for a portable power station, where the three boards are quoted together and built to one ship date.',
      },
    ],

    /* Notes that a storage buyer should read before a quote is compared. Kept
     * to four and drawn from the existing library rather than written here. */
    notes: [
      [
        'what-aoi-xray-cannot-catch',
        'Because an inspection claim gets read as a specification on a safety board. This note says exactly what each station proves, and what it still cannot.',
      ],
      [
        'evse-audit-record-set',
        'The same record question asked on the charging side: whether one serial can be tied to one build lot is the audit’s first ask, not the unit price.',
      ],
      [
        'pcba-supplier-audit-checklist',
        'Five documents settle most audits before anyone visits: licence, certificate holder, bank beneficiary, address and the numbers on the certificate.',
      ],
      [
        'four-clocks-in-a-pcba-lead-time',
        'A three-day build is not a three-day delivery. On a programme with a commissioning date, the four clocks matter more than the average order.',
      ],
    ],

    /* The up-links at the foot. */
    up: [
      { label: 'All board families by application', href: '/applications.html' },
      { label: 'Line capabilities and equipment', href: '/capabilities.html' },
      { label: 'Company record and licence', href: '/company.html' },
    ],
  },
};

export const SCENARIO_PATHS = Object.keys(SCENARIO_HUBS);

export function hubFor(path) {
  return SCENARIO_HUBS[path] || null;
}
