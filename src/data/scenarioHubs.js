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
    /* One line for the index card and the footer column; the kicker before the
       middot is the label those two places print. */
    tagline:
      'Four board families inside one system: which link of the safety chain a PCB decides, and which approvals this floor does not hold.',
    faqHeading: 'The questions a storage programme asks first',
    footerLine: 'four families, and where the safety chain is decided',
    sidebarHeading: 'Programme questions, in order',
    wrongShopCaption:
      'Conditions a storage programme can be checked against before a quote is requested',
    sendList: [
      'Gerber or ODB++ with the drill file',
      'BOM with manufacturer part numbers',
      'Coating or masking drawing, if the board is coated',
      'Quantity, target date, and any certificate the contract names',
    ],
    questions: [
      'Does the safety case lean on a certificate — 9540A, 1741, EN 54, UN38.3? If yes, this floor is the wrong one and the panel above says why.',
      'Which board is the one the failure would be traced to, and is its gap or its cleanliness already drawn?',
      'What is the board count per unit, and is the batch band per unit or per board?',
      'What has to be coated, masked, potted or shielded — and is that a drawing rather than a message?',
      'Which inspection record has to survive the audit, and for how many years?',
    ],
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

  /* ------------------------------------------------------------------------
   * Drives and motion. The second hub, and the test of whether the component
   * above is really data-driven: it asks a question from a third direction —
   * not "what certificate do you hold" (defence) and not "which link of the
   * safety chain is a PCB" (storage), but "which acceptance test never happens
   * in this building". Every drive family on the site answers that the same
   * way: the load is somebody else's. */
  '/industrial-drives': {
    slug: 'industrial-drives',
    members: ['vfd', 'servo', 'amr-agv', 'induction-drive'],

    kicker: 'Industrial drives & motion · four board families',
    h1: 'Drive and motion boards: the test that decides the job is not run in this building',
    lede:
      'A drive is accepted with a motor on it, a mobile robot with a chassis under it, and an induction board with a pan standing on it. None of those three loads exists on this floor, and no wording here should be read as a claim that it does. What this page does is sort the four families by where their acceptance test actually happens, state what is built and inspected here, and name the certificates and qualifications that are not.',
    tagline:
      'Four drive families, one shared gap: the motor, the chassis and the pan are the test bench, and none of the three is in this building.',
    faqHeading: 'The questions a drive programme asks first',
    footerLine: 'four families, and the test none of them runs here',
    sidebarHeading: 'The acceptance question, in order',
    wrongShopCaption:
      'Conditions that put a drive programme outside this floor, checkable before a quote is asked for',
    sendList: [
      'Gerber or ODB++ with the drill file',
      'BOM with manufacturer part numbers',
      'Coating or masking drawing, if the board is coated',
      'Stack-up and copper weight on a power board, and any thermal-pad requirement',
    ],
    questions: [
      'Where does the acceptance test happen — in your plant, at a test house, or did you expect it here?',
      'Which board carries the current, and is its copper weight and thermal pad already on the drawing?',
      'How many boards make one shippable unit, and does the set ship together or board by board?',
      'What has to be soldered by hand — terminal blocks, bus bars, busbars to a laminate — and is that priced as its own line?',
      'Which standard does the contract name, and is it a board requirement or a machine requirement?',
    ],

    standards: [
      {
        standard: 'ISO 9001:2015',
        held: true,
        detail:
          'Held, and it is what the build record rests on: one stencil, one programme and one profile fixed per lot, with paste-print and reflow data kept with the batch.',
      },
      {
        standard: 'IATF 16949',
        held: false,
        detail:
          'Not held. This floor holds ISO 9001 only, so a Tier supply position into a vehicle manufacturer is outside what it can support.',
      },
      {
        standard: 'Functional safety — ISO 13849 / IEC 61508',
        held: false,
        detail:
          'Not held, and no PL or SIL claim is made. A safety function is certified on the machine, with a test house, not on the board that carries it.',
      },
      {
        standard: 'EMC — pre-compliance or compliance',
        held: false,
        detail:
          'Not tested. There is no chamber here and no pre-scan, so a programme that puts EMC on the critical path before the first batch is planning around a gap.',
      },
      {
        standard: 'CE / CCC / UL marks on the finished unit',
        held: false,
        detail:
          'Granted to the appliance or the machine, not to a board. The board is built to the drawing; the declaration is the brand owner’s to make.',
      },
    ],

    intro: {
      heading: 'One gap is shared by all four, and it is a test bench',
      paras: [
        'Everything in this group is judged by what happens when current is pushed into something that moves, heats or resonates: a motor on a load bank, a chassis on a floor, a coil under a pan. That test is not run in this building on any of the four families, and no wording on this site should be read as a claim that it is.',
        'That single gap shapes the quote more than any placement capability does. If the acceptance test lives at your plant, the board arrives as a sub-assembly with inspection evidence attached and the test is a line in your build, not a dispute. If a purchase order quietly assumes the assembler proves the drive, the gap surfaces after tooling, and both sides lose a month on a conversation that could have happened at the enquiry.',
        'What is held is the part before the test: ISO 9001:2015, a defined build record per lot, heavy-copper power stages reflowed to a profile developed per board rather than reused, through-hole terminals and bus bars soldered in-house, and X-ray on the joints where voiding is invisible from the surface. That is the evidence the acceptance test is built on. It is not the test.',
      ],
    },

    deciding: [
      {
        slug: 'vfd',
        deciding: 'Reflow profile decides the power board, not placement accuracy',
        here:
          'A thick-copper ground pour and a row of electrolytics heat unevenly, so the profile is developed per board; terminal blocks and bus bars soldered in-house; X-ray on the IGBT and thermal-pad joints',
        yours:
          'Load-bank and motor test, firmware validation, EMC, and the CE or UL declaration on the drive',
      },
      {
        slug: 'servo',
        deciding: 'The same stack in a smaller frame, and the loop closes somewhere else',
        here:
          'Gate drive and current-sense front end placed and inspected at a finer pitch, encoder or fieldbus connector seated and pull-checked on the first article',
        yours:
          'Encoder alignment, loop tuning, motor-coupled functional test and the machine-level safety function',
      },
      {
        slug: 'amr-agv',
        deciding: 'Tens of amps per wheel through a connector, on a board that then moves',
        here:
          'Isolation respected in layout, heavy-copper drive stage built, connectors and coating to a drawing rather than to a message',
        yours:
          'Motor-load test on a running chassis, vehicle-level safety certification and the standards file',
      },
      {
        slug: 'induction-drive',
        deciding: 'The board is judged at the pan, and the pan is never connected here',
        here:
          'IGBT half-bridge and resonant capacitors placed and reflowed to a per-board profile, X-ray on the bridge joints, coating with the coil-side masked',
        yours:
          'Output power, efficiency and temperature rise under a real load, EMC, and CCC, CE or UL for the appliance',
      },
    ],

    wrongShop: [
      {
        condition: 'The motor, the chassis or the pan is part of the acceptance test',
        needs: 'A load bank, a running chassis or a resonant load — and somebody to sign the result',
        here: 'Not here. The board is proven by inspection, never by running a load, and no test report is issued from this floor.',
      },
      {
        condition: 'The contract names IATF 16949',
        needs: 'Automotive-grade process control and a Tier supply position',
        here: 'Not held. ISO 9001 only; the status panel above says so before the price does.',
      },
      {
        condition: 'A functional-safety claim sits on the board itself — a PL or a SIL',
        needs: 'ISO 13849 or IEC 61508 certification of the safety function',
        here: 'Not held and not claimed. The function is certified on the machine, with a test house.',
      },
      {
        condition: 'EMC has to be pre-scanned or certified before the first batch ships',
        needs: 'A chamber or a test house on the critical path, and a report that goes with the unit',
        here: 'No EMC testing of any kind here. The declaration belongs to the brand owner.',
      },
      {
        condition: 'The board has to be potted, encapsulated or bonded to a heat spreader',
        needs: 'Potting, encapsulation and thermal bonding as process steps, not as a note on a drawing',
        here: 'Not done here. Conformal coating is the only protection applied on this floor.',
      },
    ],

    quantity: {
      heading: 'Board count per unit, and the two order shapes underneath it',
      lede:
        'This group is not one purchasing problem. A drive cabinet takes three boards at a few hundred sets and is dominated by setup and first-article work; an appliance board takes one to three boards at a thousand and up, where a high-mix floor stops being the cheapest option. Both are honest lines on the same page.',
      columns: ['Board family', 'Boards per unit', 'Typical batch', 'What the process leans on'],
    },

    closing: {
      heading: 'What a drive programme asks for that a board shop cannot answer alone',
      paras: [
        'Three things, and all three are boundary questions rather than capability questions. The first is where the acceptance test sits, because a drive that has not seen a motor has not been accepted, only assembled. The second is who owns the declaration — the mark on the unit, the EMC report, the safety function — because none of those is issued to an assembler and a contract that assumes otherwise is a contract with a hole in it.',
        'The third is the hand-soldered content. A power board is not a placement job: terminal blocks, bus bars, relays and the joints that carry the current are soldered by hand or selectively, and that labour is a real line on the quote rather than a rounding error. Asking for it to be broken out is the fastest way to compare two quotes that look different for a reason.',
        'None of that is a claim about capability. It is a description of where the boundary sits, and every line of it can be checked on a first article rather than taken on a promise.',
      ],
    },

    faq: [
      {
        q: 'Which acceptance test in a drive programme can this floor not run?',
        a: 'The one with a motor on it. There is no load bank, no running chassis and no resonant load here, so output power, efficiency, temperature rise under load and the commutation boundary are all unmeasured at this stage. What is provided instead is the evidence the acceptance test is built on: SPI before reflow, AOI after it, X-ray on the power joints where voiding is invisible from the surface, the reflow profile used, and material lot traceability for that build.',
      },
      {
        q: 'Do you hold IATF 16949?',
        a: 'No. This floor holds ISO 9001 with a scope of processing and assembly of digital electronics. An equipment maker or an aftermarket supplier is unaffected by that. A Tier supply position into a vehicle manufacturer is outside what the certificate supports, and that is worth knowing before an audit discovers it rather than after.',
      },
      {
        q: 'Can you measure efficiency or temperature rise on a power stage?',
        a: 'No. Both need the board loaded, and loading a power stage means the load, the instrumentation and the thermal environment — none of which exist here. What can be done is the part that decides whether the measurement will be repeatable later: the power joints X-rayed for voiding, the thermal pad area verified against the drawing, and one reflow profile fixed for the lot so the hundredth board is built like the first.',
      },
      {
        q: 'How do four families with bands from fifty sets to ten thousand pieces sit on one floor?',
        a: 'They sit on it as two different problems, and the page does not pretend otherwise. At fifty to five hundred sets the setup, the stencil and the first-article work dominate the price, so a high-mix floor with an in-house hand-solder step is the right shape. At a thousand pieces and upward the same work is dominated by hourly rate and line time, a dedicated line starts to win, and the honest answer is that the reason to be here weakens. Both bands are stated on the family pages and neither is averaged away here.',
      },
      {
        q: 'On a three-board drive, what does the assembler actually own?',
        a: 'One set, one ship date and three process profiles. The control board is the dense side with isolated gate drive, the power board is heavy copper with a thermal mass that needs its own profile, and the keypad board is small until a wrong footprint turns it into hand rework — so each gets its own first-article check rather than one check for the set. A drive missing one board is not shippable, which is why the three are quoted as three lines and built as one set.',
      },
      {
        q: 'Who owns the CE mark, the EMC report and the safety function?',
        a: 'The brand owner, with a test house. The CE or CCC or UL mark is granted to the appliance or the machine, the EMC declaration follows the finished unit, and a functional-safety claim is certified on the machine rather than on the board that carries it. What this floor provides is a board built to the drawing, with the inspection record that a test house or an auditor will ask to see.',
      },
    ],

    notes: [
      [
        'vfd-three-boards-one-quote',
        'Why a drive is quoted as three lines and built as one set, and what that does to a spare-board order.',
      ],
      [
        'induction-tank-never-connected',
        'The resonant half-bridge that behaves differently for every pan — the clearest case of a board this floor can build and cannot judge.',
      ],
      [
        'no-iatf-16949',
        'What the certificate does and does not cover, written for a buyer who has just been asked for one.',
      ],
      [
        'what-aoi-xray-cannot-catch',
        'What each inspection station proves, and what it still cannot — the honest substitute for a load test.',
      ],
    ],

    up: [
      { label: 'All board families by application', href: '/applications.html' },
      { label: 'Line capabilities and equipment', href: '/capabilities.html' },
      { label: 'Company record and licence', href: '/company.html' },
    ],
  },

  /* ------------------------------------------------------------------------
   * Instruments, medical and telecom. Third vertical, third direction: not
   * "what certificate do you hold" and not "which test never happens", but
   * "who produces the number that goes on the certificate". On all three the
   * answer is somebody else: a metrology lab, a test house, a notified body.
   * They are also the three families on this site whose order shape is set by
   * revision churn rather than by volume, which is why they share a hub. */
  '/medical-instruments': {
    slug: 'medical-instruments',
    members: ['instruments', 'medical', 'telecom'],

    kicker: 'Instruments, medical & telecom · three board families',
    h1: 'Instrument, medical and telecom boards: the number on the certificate is not produced here',
    lede:
      'A front end that sets a noise floor, an acquisition board that becomes a lot record, a line card that has to hold an impedance — three different boards, one shared boundary. On all three, the figure that ends up on a calibration certificate, a validation report or an operator approval is produced somewhere else. This page names that boundary first, then states what is built and inspected here.',
    tagline:
      'Three families whose certificate number is produced elsewhere: a front end, a lot record and a controlled stackup.',
    faqHeading: 'The questions an instrument or device programme asks first',
    footerLine: 'three families, and who produces the number on the certificate',
    sidebarHeading: 'What to settle before a sample is built',
    wrongShopCaption:
      'Conditions that put an instrument, device or line-card programme outside this floor',
    sendList: [
      'Gerber or ODB++ with the drill file',
      'BOM with manufacturer part numbers',
      'Stackup and impedance targets, if the board is controlled-impedance',
      'Masking drawing for connectors and sensor faces, if the board is coated',
    ],
    questions: [
      'Which figure on the certificate is produced here, and which one is metrology at your end or a lab’s?',
      'Is the contract asking for ISO 13485, NEBS, or an EMC and safety approval — and is that a board requirement or a product requirement?',
      'Who runs the functional test of the finished instrument or line card, and where does a failing board go back to?',
      'Is the guard ring, the keep-out and the masking drawn, or is it still in a message thread?',
      'How often does the revision change, and is the batch sized to the revision or to the forecast?',
    ],

    standards: [
      {
        standard: 'ISO 9001:2015',
        held: true,
        detail:
          'Held, and it is what the lot record rests on: paste-print and reflow data kept with the batch, inspection results traceable to a serial, non-conforming material that cannot re-enter a kit.',
      },
      {
        standard: 'ISO 13485',
        held: false,
        detail:
          'Not held. This floor holds ISO 9001 with a scope of processing and assembly of digital electronics, so a device programme that requires a certified medical QMS is outside what the certificate supports.',
      },
      {
        standard: 'Calibration with an uncertainty statement',
        held: false,
        detail:
          'Not produced here on any of the three families. Calibration and any accuracy or uncertainty statement are metrology, not assembly, and no calibration certificate is issued from this floor.',
      },
      {
        standard: 'NEBS / carrier qualification',
        held: false,
        detail:
          'Not performed. Operator approval testing and NEBS qualification belong to the equipment maker and the operator, not to the board supplier.',
      },
      {
        standard: 'EMC or safety qualification of the finished unit',
        held: false,
        detail:
          'Not tested. There is no chamber and no safety test here, so an EMC or safety file on an instrument or a device is the brand owner’s, with a test house.',
      },
    ],

    intro: {
      heading: 'Which figure is produced here, and which one is not',
      paras: [
        'On these three families the question that decides a programme is not placement capability. It is who signs the number. A front end has a noise floor, an acquisition chain has an accuracy, a line card has an impedance and a return loss — and every one of those figures is measured after the board leaves this building, on equipment this floor does not own.',
        'That is not a limitation to be talked around, because the two halves of the job are separable. Assembly decides whether the measurement will be repeatable: whether the guard ring is intact, whether the keep-out survived coating, whether the connector face stayed clean, whether the stackup was respected in reflow and handling rather than only in the fabrication order. Metrology decides what the number is. A programme that assigns both to one supplier is buying a promise; a programme that splits them correctly gets a board it can calibrate once and trust for a decade.',
        'What is held here is the first half, with a record attached: ISO 9001:2015, per-lot inspection data traceable to a serial, cleanliness treated as a process step rather than a habit, and masking defined as a drawing before the first board is coated. None of that produces a certificate. All of it is what a certificate is later built on.',
      ],
    },

    deciding: [
      {
        slug: 'instruments',
        deciding: 'The front end is where assembly sets the noise floor',
        here:
          'Guarded analog front end placed and cleaned to a defined process, relays and BNCs hand-soldered, coating applied with connector faces and test points masked',
        yours:
          'Calibration and the uncertainty statement, functional test of the finished instrument, EMC and safety qualification',
      },
      {
        slug: 'medical',
        deciding: 'The board is ordinary; the lot record is the product',
        here:
          'Per-lot inspection data kept with the batch and traceable to a serial, cleanliness controlled as a step, sensor faces and connectors masked before any coating',
        yours:
          'ISO 13485 system and its audit trail, sterilisation and biocompatibility, packaging validation, the regulatory submission, any test that touches patient safety',
      },
      {
        slug: 'telecom',
        deciding: 'Impedance is decided in the stackup, and assembly can still spoil it',
        here:
          'Controlled-impedance boards handled to the stackup, shield cans and coax fitted in a fixed order, coating applied with the shielding and test coupons masked',
        yours:
          'Carrier qualification and NEBS, RF alignment and calibration, in-circuit or functional test of the line card',
      },
    ],

    wrongShop: [
      {
        condition: 'The contract names ISO 13485',
        needs: 'A certified medical QMS and the audit trail that runs under it',
        here: 'Not held. ISO 9001 only; the panel above says so before the price does.',
      },
      {
        condition: 'A calibration certificate with an uncertainty statement has to ship with the boards',
        needs: 'A metrology lab, calibrated references and an accredited calibration route',
        here: 'Not here. Calibration and any accuracy statement are metrology, not assembly, and nothing of that kind is issued from this floor.',
      },
      {
        condition: 'The line card needs RF alignment or a functional test before it ships',
        needs: 'RF test equipment, a golden unit and somebody to sign the result',
        here: 'No in-circuit or functional test on any of the three families, and no RF alignment. Inspection evidence is what travels with the boards.',
      },
      {
        condition: 'EMC, safety or NEBS approval is on the critical path before the first batch',
        needs: 'A chamber, a test house, or an operator qualification programme',
        here: 'None of it is performed here. The declaration or the approval belongs to the brand owner.',
      },
      {
        condition: 'Sterilisation, biocompatibility or packaging validation is part of the order',
        needs: 'A validated sterilisation process and a packaging validation file',
        here: 'Not held, and outside what this floor can sign. It sits with the device maker and their notified body.',
      },
    ],

    quantity: {
      heading: 'Board count per unit, and why these three are revision-led',
      lede:
        'Two or three boards per unit, a few hundred sets, and a revision that moves faster than the forecast. On these families the batch is sized to the revision rather than to the year, which is why the band sits where it does and why a three-day repeat build matters more than a lower price at ten times the volume.',
      columns: ['Board family', 'Boards per unit', 'Typical batch', 'What the process leans on'],
    },

    closing: {
      heading: 'What these three ask for that other sectors do not',
      paras: [
        'The first is a record that outlives the people who built the lot. A device file or an instrument accuracy claim is examined years later, by somebody who was not on the floor, and the only defence is per-lot data traceable to a serial rather than a summary written afterwards. That is a real, checkable difference between two quotes that otherwise look alike.',
        'The second is that the measurements these boards exist for are made by somebody else, on purpose. Buyers who have run this before do not ask an assembler for a calibration certificate; they ask for the cleanliness, the masking and the handling that make their own calibration hold. A supplier that offers the certificate instead is usually describing a service it subcontracts and cannot control.',
        'The third is revision churn. Fifty boards at revision C followed by a hundred at revision D is normal here, and it changes what a good quote looks like: stencil and programme reuse, a stated first-article step per revision, and a build time measured from kitted parts. Every one of those can be checked on a first article rather than accepted on a promise.',
      ],
    },

    faq: [
      {
        q: 'Do you hold ISO 13485?',
        a: 'No. This floor holds ISO 9001:2015 with a scope of processing and assembly of digital electronics, and a device programme that requires a certified medical QMS is outside what that supports. What a device maker can still use here is the part that is assembly: a per-lot record traceable to a serial, cleanliness controlled as a process step, masking held as a drawing, and non-conforming material that cannot re-enter a kit. The regulatory submission, the validation and anything touching patient safety stay with you.',
      },
      {
        q: 'Can a calibration certificate ship with the boards?',
        a: 'No. Calibration and any accuracy or uncertainty statement are metrology, not assembly, and no calibration certificate is issued from this floor. What ships instead is the evidence calibration rests on: SPI before reflow, AOI after it, X-ray on hidden joints, the reflow profile used for that lot, material lot traceability, and inspection results tied to the serial. A buyer who needs an accredited figure needs a metrology lab, and the useful question for an assembler is whether the board will still measure the same after a year in the field.',
      },
      {
        q: 'Which of the three is the hardest to keep quiet?',
        a: 'The instrument front end, because the noise floor is set by things assembly controls and drawings often leave implicit: a guard ring interrupted by a via, flux residue across a high-impedance node, a connector face wetted by coating, a cleaning chemistry chosen for speed rather than for what it leaves behind. The medical acquisition chain raises the same problem with a lower bar. The line card is a different problem — its figure is impedance and return loss, which is a stackup question that assembly can still spoil in reflow and handling.',
      },
      {
        q: 'What can assembly do to a controlled-impedance board?',
        a: 'Spoil a stackup that was ordered correctly. The impedance is designed in by the fabricator, then disturbed by reflow that shifts the dielectric, by handling that damages test coupons before they can be measured, by coating applied over a coupon that was supposed to stay bare, and by reworking a shielded section without recording it. The countermeasures are unglamorous: coupons kept maskable, one profile per stackup, a fixed order for shield cans and coax so nothing is reflowed twice, and any rework written into the record rather than done quietly.',
      },
      {
        q: 'Can you run a functional test on the finished instrument or line card?',
        a: 'No. There is no in-circuit or functional test on any of the three families, and no RF alignment. The board is proven by inspection and by process data, and the finished unit is tested by you or by a test house. That boundary is worth pricing explicitly: a programme that assumes the assembler finds a dead channel before shipment is buying a test step it has not ordered.',
      },
      {
        q: 'What batch sizes are honest for these three families?',
        a: 'Fifty to five hundred sets for instruments, and one hundred to one thousand sets for medical and telecom boards. The floor minimum on any family is fifty pieces and a standard build is three working days from kitted parts. Above a few thousand sets a month a dedicated line wins on unit price, and on all three of these families the more common pattern is a smaller batch per revision, more often.',
      },
    ],

    notes: [
      [
        'instrument-front-end-noise-floor',
        'Why a guard ring, a residue and a masked connector face decide an instrument’s noise floor long before calibration does.',
      ],
      [
        'medical-board-ordinary-record-is-not',
        'The board is an ordinary board. What a device programme is actually buying here is the lot record behind it.',
      ],
      [
        'telecom-impedance-and-shield-cans',
        'Impedance is a stackup decision and shielding is an assembly one — what assembly can still spoil, and in which order to do it.',
      ],
      [
        'in-circuit-test-outsourcing',
        'Where the test step sits when it is not in this building, and how to price a programme that assumes it is.',
      ],
    ],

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

/*
 * The reverse direction of `members`, derived rather than typed.
 *
 * A hub already links down to its families. Nothing linked back up, so the hubs
 * sat behind a footer link and nothing else: every page on the site pointed at
 * them from the same boilerplate block, which reads as navigation rather than as
 * a relationship. A family page saying "this board is one of four in the storage
 * programme" is a different kind of link, and it is the one that tells a crawler
 * which page owns the programme question.
 *
 * Deriving it from `members` means a hub cannot claim a family that does not
 * point back, and adding a member to the array fixes both directions in one edit.
 */
export function hubsForFamily(slug) {
  return Object.values(SCENARIO_HUBS)
    .filter((hub) => hub.members.includes(slug))
    .map((hub) => ({
      href: `/${hub.slug}.html`,
      /* the kicker's label half: "Energy storage · four board families" */
      label: hub.kicker.split('·')[0].trim(),
      line: hub.footerLine,
    }));
}
