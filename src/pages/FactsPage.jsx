import {
  smtTable,
  thtTable,
  testTable,
  sourcingTable,
  bareBoardTable,
} from './CapabilitiesPage';

/* Every figure on this page is read from the same arrays the capabilities page
 * renders. Nothing here is typed twice, so the two pages cannot drift apart and
 * quietly contradict each other on a number a buyer is comparing. */

const PICK = (rows, labels) =>
  labels.map((label) => {
    const row = rows.find((r) => r[0] === label);
    if (!row) throw new Error(`FactsPage: no row labelled "${label}"`);
    return row;
  });

const groups = [
  {
    id: 'placement',
    title: 'SMT placement and board geometry',
    rows: PICK(smtTable, [
      'Minimum component size',
      'BGA ball pitch',
      'Placement throughput',
      'Production lines',
      'Minimum board size',
      'Maximum board size',
      'Board thickness range',
      'Component height',
      'Feeder positions',
    ]),
  },
  {
    id: 'print',
    title: 'Printing, reflow and batch terms',
    rows: PICK(smtTable, [
      'Stencil',
      'Solder paste',
      'Minimum order quantity',
      'Standard lead time, SMT build',
    ]),
  },
  {
    id: 'through-hole',
    title: 'Through-hole, coating and box build',
    rows: PICK(thtTable, [
      'Wave soldering',
      'Selective soldering',
      'Conformal coating',
      'Potting & encapsulation',
      'Enclosure integration',
      'Standard lead time, with through-hole',
    ]),
  },
  {
    id: 'inspection',
    title: 'Inspection and test',
    rows: PICK(testTable, [
      'Solder paste inspection',
      'Post-reflow AOI',
      'X-ray inspection',
      'BGA void acceptance',
      'In-circuit test',
      'Functional test',
      'Burn-in / thermal cycling',
      'Quality documentation',
    ]),
  },
  {
    id: 'sourcing',
    title: 'Component sourcing',
    rows: PICK(sourcingTable, [
      'Authorized channels',
      'Moisture-sensitive storage',
      'Counterfeit screening',
      'Pricing basis',
    ]),
  },
  {
    id: 'bare-board',
    title: 'Bare boards, inspected on arrival',
    rows: PICK(bareBoardTable, [
      'Layer count',
      'Base material',
      'Surface finish',
      'Minimum trace / space',
      'Impedance control',
      'Acceptance criteria',
    ]),
  },
];

const th = 'px-4 py-3 text-left text-[12px] font-bold uppercase tracking-wider text-slate-700';
const td = 'px-4 py-3 align-top text-[13.5px] leading-relaxed';

function FactsTable({ rows }) {
  return (
    <div className="overflow-x-auto border border-brand-200/50 rounded-sm">
      <table className="w-full min-w-[760px] border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-brand-200/50">
            <th scope="col" className={`${th} w-[26%]`}>Item</th>
            <th scope="col" className={`${th} w-[30%]`}>Standard</th>
            <th scope="col" className={`${th} w-[26%] text-[#126B3F]`}>Advanced or on request</th>
            <th scope="col" className={`${th} w-[18%]`}>How it is held</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row[0]}
              className={`border-b border-slate-100 last:border-0 ${i % 2 ? 'bg-[#F4F7FA]' : 'bg-white'}`}
            >
              <th scope="row" className={`${td} font-semibold text-slate-900`}>{row[0]}</th>
              <td className={`${td} text-slate-700`}>{row[1]}</td>
              <td className={`${td} font-medium text-slate-900`}>{row[2]}</td>
              <td className={`${td} text-slate-500`}>{row[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FactsPage() {
  const rows = groups.reduce((n, g) => n + g.rows.length, 0);

  return (
    <div data-component="facts-page">
      <div className="bg-slate-50 border-b border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-1.5 text-[13px] text-slate-500">
          <a href="/" className="hover:text-[#126B3F]">Home</a>
          <span>/</span>
          <span className="text-slate-800">Capability facts</span>
        </div>
      </div>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="text-[12px] font-bold uppercase tracking-widest text-[#126B3F]">Reference</div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          Every capability figure on one page
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-600">
          {rows} entries, in the same order a quote is built: what the line places, what the board
          may measure, how the paste and the stencil are chosen, what the batch and the lead time
          are, and what is inspected before anything ships. Each figure is held to the process that
          enforces it, so a number can be traced back instead of taken on trust.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-600">
          The long-form explanations, the tolerance bands and the list of tests this floor does not
          run itself are on <a href="/capabilities.html" className="text-[#126B3F] font-semibold hover:underline">the capabilities page</a>.
          This page is the card you can quote from.
        </p>
        <p className="mt-2 text-[13px] text-slate-500">Reviewed December 2026.</p>
      </section>

      <nav aria-label="On this page" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="px-3 py-1.5 text-[13px] font-medium border border-brand-200/60 rounded-sm text-slate-700 hover:border-[#126B3F] hover:text-[#126B3F]"
            >
              {g.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-10">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 pb-3 border-b border-brand-200/50">
              {g.title}
            </h2>
            <div className="mt-4">
              <FactsTable rows={g.rows} />
            </div>
          </section>
        ))}

        <section className="border-t border-brand-200/50 pt-8">
          <h2 className="text-lg font-bold text-slate-900">How to use these numbers</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-slate-600">
            Send the board dimensions, the smallest component and the stackup with your enquiry, and
            the DFM report comes back against these limits rather than against an assumption. If a
            design sits outside one of them, the report says which row and what would move it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/rfq.html" className="px-5 py-2.5 bg-[#126B3F] text-white text-[14px] font-semibold rounded-sm hover:bg-[#0f5a34]">
              Send a BOM for review
            </a>
            <a href="/capabilities.html" className="px-5 py-2.5 border border-brand-200/70 text-slate-800 text-[14px] font-semibold rounded-sm hover:border-[#126B3F] hover:text-[#126B3F]">
              Full capability detail
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
