/*
 * The EMS page.
 *
 * Buyers search "EMS" and "electronic manufacturing services" as a category,
 * not as a service name. Most of what ranks for those words is either a
 * directory or a company claiming to do everything. The honest position is
 * narrower and more useful: board-level EMS, with the things this plant does
 * not do named in the same breath.
 *
 * Every claim here is one the rest of the site already makes: fifty pieces,
 * three working days from kitted parts, eight Yamaha lines, turnkey or
 * consigned material. Nothing is added because it would read well.
 */

const eyebrow = 'text-[13px] font-bold uppercase tracking-wider text-[#126B3F]';
const h2 = 'mt-2 text-[26px] font-bold leading-snug text-slate-900';
const h3 = 'text-[16px] font-bold text-slate-900';
const body = 'mt-3 max-w-[820px] text-[15px] leading-relaxed text-slate-700';
const cell = 'px-4 py-3 text-[14px] leading-relaxed text-slate-700 align-top';

const INCLUDED = [
  ['SMT assembly', 'Eight Yamaha YSM20 / YSM10 lines, 01005 passives, 0.30 mm IC pitch, 0.35 mm BGA, boards to 800 × 480 mm double-sided.'],
  ['Through-hole and mixed technology', 'Manual insertion to an optical template, dual-wave or programmable selective soldering with nitrogen shielding.'],
  ['Inspection', 'In-line 3D SPI before placement, 3D AOI after reflow every shift, X-ray on BGA, QFN and power-device joints read by an operator.'],
  ['Coating and potting', 'Conformal coating to a documented masking drawing; potting and encapsulation quoted as their own line.'],
  ['Programming', 'Device programming on site with the checksum bound to the lot and serial range.'],
  ['Board packing', 'ESD bag and tray, desiccant where required, carton drop-tested to your spec.'],
];

const NOT_INCLUDED = [
  ['Enclosure fitting / box build', 'The board leaves as a board. Putting it into a housing is your step, or a third supplier\'s.'],
  ['Cable harness assembly', 'No cutting, stripping, crimping or harness testing on this floor. We do not quote it.'],
  ['Final unit integration', 'No assembled unit, no unit-level ageing, no retail-ready product.'],
  ['ICT / FCT fixtures', 'Flying-probe and bed-of-nails fixtures are built and run by a qualified test partner we manage, quoted separately.'],
  ['PCB fabrication', 'Bare boards come from partner fabs. We are an assembly house, not a board house.'],
  ['Burn-in under load', 'Chamber time under load is not available here.'],
];

export default function EmsPage() {
  return (
    <main className="bg-white">
      {/* hero */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className={eyebrow}>EMS · electronic manufacturing services</div>
        <h1 className="mt-3 max-w-[900px] text-[30px] sm:text-[36px] font-bold leading-tight text-slate-900">
          Board-level EMS: the electronic manufacturing services this plant actually performs
        </h1>
        <p className="mt-4 max-w-[820px] text-[16px] leading-relaxed text-slate-700">
          EMS stands for electronics manufacturing services — the arrangement where you own the
          product and someone else owns the machines, the operators and the process control. Plenty
          of suppliers answer that definition by claiming everything. This page separates the part
          we do from the part we do not, because a buyer who discovers the difference after the
          purchase order has already lost a quarter.
        </p>
        <p className="mt-3 max-w-[820px] text-[15px] leading-relaxed text-slate-600">
          We are a board-level EMS supplier: SMT, through-hole, inspection, coating, programming and
          board packing. We are not a box-build house. There is no enclosure line, no harness bench
          and no final integration here.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/rfq"
            className="inline-flex items-center gap-2 bg-[#126B3F] text-white text-[14px] font-semibold px-5 py-3 rounded-sm hover:bg-[#0E5733]"
          >
            Send a BOM and Gerber
          </a>
          <a
            href="/capabilities"
            className="inline-flex items-center gap-2 border border-slate-300 text-slate-800 text-[14px] font-semibold px-5 py-3 rounded-sm hover:border-[#126B3F] hover:text-[#126B3F]"
          >
            Process limits, table by table
          </a>
        </div>
      </section>

      {/* scope */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className={eyebrow}>Scope</div>
        <h2 className={h2}>What is inside the contract, and what is not</h2>
        <p className={body}>
          The left column is the whole service. If a requirement is not on it, asking us to quote it
          wastes a week and produces a number you cannot compare with anyone else&apos;s.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="border border-brand-200/60 rounded-sm">
            <div className="bg-[#126B3F] text-white px-4 py-2.5 text-[14px] font-bold">In scope</div>
            <table className="w-full border-collapse">
              <tbody>
                {INCLUDED.map(([k, v]) => (
                  <tr key={k} className="border-t border-brand-200/40">
                    <td className={`${cell} w-[38%] font-semibold text-slate-900`}>{k}</td>
                    <td className={cell}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-slate-300 rounded-sm">
            <div className="bg-slate-700 text-white px-4 py-2.5 text-[14px] font-bold">Out of scope</div>
            <table className="w-full border-collapse">
              <tbody>
                {NOT_INCLUDED.map(([k, v]) => (
                  <tr key={k} className="border-t border-slate-200">
                    <td className={`${cell} w-[38%] font-semibold text-slate-900`}>{k}</td>
                    <td className={cell}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500">
          The out-of-scope list is not modesty. A board-level supplier that also quietly assembles
          enclosures usually does it on a bench with no torque records, no incoming inspection on the
          housing and no plan for the cosmetic reject rate. Naming the boundary is what makes the
          in-scope column verifiable. The numbers behind that column — board size, minimum pitch,
          layer count, thickness, lead time by build — sit on the{' '}
          <a className="text-[#126B3F] font-semibold underline" href="/capabilities">
            process capability tables
          </a>
          , one table per process rather than one paragraph of adjectives.
        </p>
      </section>

      {/* three ways in */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>Starting point</div>
          <h2 className={h2}>Three ways a program arrives, and none of them requires a full file set</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ['Complete files', 'Gerber, BOM and assembly drawing with revisions that match. This is the fastest path: DFM note and quote usually the same working day.'],
              ['A physical board only', 'You own a board and have no files. Send the board. Most reverse documentation is free; hard boards are quoted and credited back on the first production order.'],
              ['Files with gaps', 'Gerber but no BOM, or a BOM with six lines marked "alternate". We document the gap, propose substitutes and quote what the substitute list changes.'],
            ].map(([t, d]) => (
              <div key={t} className="bg-white border border-brand-200/60 rounded-sm p-5">
                <div className={h3}>{t}</div>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-700">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[14px] leading-relaxed text-slate-700">
            The middle path has its own page, because it needs more explaining than a paragraph:{' '}
            <a className="text-[#126B3F] font-semibold underline" href="/board-analysis">
              what we can and cannot recover from a sample board
            </a>
            .
          </p>
        </div>
      </section>

      {/* material models */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={eyebrow}>Material</div>
        <h2 className={h2}>Three ways to handle parts, and who carries the risk in each</h2>
        <div className="mt-6 overflow-x-auto border border-brand-200/60 rounded-sm">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-brand-200/50">
                <th className="px-4 py-3 text-left text-[13px] font-bold uppercase tracking-wide text-slate-600">Model</th>
                <th className="px-4 py-3 text-left text-[13px] font-bold uppercase tracking-wide text-slate-600">Who buys the parts</th>
                <th className="px-4 py-3 text-left text-[13px] font-bold uppercase tracking-wide text-slate-600">What changes for you</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Turnkey', 'We do, from franchised distributors, against the BOM revision you approved.', 'One number per board. Allocation and long-lead parts are named in the quote, never discovered later.'],
                ['Partial turnkey', 'We buy the passives and standard ICs; you consign the programmed, calibrated or allocated parts.', 'Lower material risk on your side, but the consigned kit has to arrive complete — a missing reel stops the line.'],
                ['Consigned kit', 'You supply everything, kitted and labelled by reference designator.', 'Cheapest material cost, highest schedule risk. We inspect the kit on arrival and report shortages before setup, not after.'],
              ].map((r) => (
                <tr key={r[0]} className="border-t border-brand-200/40">
                  <td className={`${cell} font-semibold text-slate-900`}>{r[0]}</td>
                  <td className={cell}>{r[1]}</td>
                  <td className={cell}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500">
          Sixty to eighty percent of what a buyer calls &quot;the EMS price&quot; is material. That is why the
          model has to be chosen before the quote, not after.
        </p>
      </section>

      {/* what EMS buyers ask that we cannot answer */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>The uncomfortable part</div>
          <h2 className={h2}>Four questions a full-service EMS supplier answers yes to, and we do not</h2>
          <div className="mt-6 space-y-4">
            {[
              ['Can you ship a finished unit?', 'No. You get tested, coated, packed boards. If your business model needs a boxed product from one supplier, this is the wrong supplier and finding that out now costs nothing.'],
              ['Can you also make the cables?', 'No. Harness assembly needs crimp tooling, pull-force sampling and its own inspection standard. It is a different floor.'],
              ['Can you run the functional test in-house?', 'Not with our own rig. Boundary scan, programming and board-level power-on checks are here; ICT and FCT run through a test partner we manage, and the fixture is quoted as its own line.'],
              ['Can you hold IPC Class 3 certification?', 'We build to IPC-A-610 with the acceptance class agreed per order. Certified Class 3 training is not held, and we will not print a certificate we do not have.'],
            ].map(([q, a]) => (
              <div key={q} className="bg-white border border-brand-200/60 rounded-sm p-5">
                <div className={h3}>{q}</div>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-700">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* how a program starts */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={eyebrow}>Getting to a number</div>
        <h2 className={h2}>What an EMS quote needs before it can be a number instead of a range</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <div className={h3}>Send these</div>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-slate-700">
              {[
                'Gerber with the revision you want built',
                'BOM with manufacturer part numbers and reference designators',
                'Assembly drawing with polarity, and any part that must not be substituted',
                'Quantity for the first order and the expected annual volume',
                'Test specification, or the fixture if you already own one',
                'Coating callout and masking areas, if the board is coated',
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-[#126B3F] font-bold">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className={h3}>What comes back</div>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-slate-700">
              {[
                'An itemized quote: material, assembly, stencil, test, packing',
                'A written DFM note naming what will fail and what it costs to avoid',
                'Lead time from kitted parts — three working days standard, not from PO date',
                'Minimum order of fifty pieces, stated as a number rather than "flexible"',
                'First-article photographs and a per-lot AOI record with the shipment',
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-[#126B3F] font-bold">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-[14px] leading-relaxed text-slate-700">
          If you are weighing a prototype house against a contract assembler, that comparison is its
          own note:{' '}
          <a className="text-[#126B3F] font-semibold underline" href="/insights/jlcpcb-or-contract-assembler.html">
            JLCPCB or a contract assembler
          </a>
          . If you are choosing between assemblers, the questions that separate them are here:{' '}
          <a className="text-[#126B3F] font-semibold underline" href="/insights/twelve-checks-that-mean-something.html">
            twelve checks that mean something
          </a>
          .
        </p>
      </section>

      {/* closing */}
      <section className="bg-[#0E5733]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-[24px] font-bold text-white">Board-level EMS, from fifty pieces</h2>
          <p className="mt-3 max-w-[820px] text-[15px] leading-relaxed text-white/85">
            Send the files or send one board. We will tell you what we can build, what we cannot, and
            what the boundary costs before you commit to a tooling order.
          </p>
          <a
            href="/rfq"
            className="mt-6 inline-flex items-center gap-2 bg-white text-[#0E5733] text-[14px] font-semibold px-5 py-3 rounded-sm hover:bg-slate-100"
          >
            Start an RFQ
          </a>
        </div>
      </section>
    </main>
  );
}
