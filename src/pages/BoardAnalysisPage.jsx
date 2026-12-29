import { useState } from 'react';

/*
 * The positioning page: "we do not design boards, we build them".
 *
 * Everything on this page exists to answer one of two questions a buyer asks
 * before sending anything: "what do you actually do with my board" and "what
 * happens to my design". The Do/Don't pair answers both at once, and the three
 * entry paths exist so a visitor does not have to guess which queue they are in.
 *
 * Two figures are inline SVG rather than images: the path split and the
 * timeline. Both carry information a photograph cannot, both stay legible at
 * 360 px, and neither adds a request.
 *
 * Figures on this page are limited to what the company actually holds: eight
 * Yamaha lines, 5,000,000 points a day, 50-piece MOQ, three working days for
 * SMT. The documentation step is stated as one working day typical / three to
 * five complex, then three working days for the pack.
 */

const IMG = '/assets/images';

const eyebrow = 'text-[12px] font-bold uppercase tracking-widest text-[#126B3F]';
const h2 = 'mt-2 text-2xl sm:text-[1.75rem] font-bold text-slate-900 leading-snug';
const body = 'mt-3 text-[15px] leading-relaxed text-slate-600';
const th = 'px-4 py-3 text-left text-[12px] font-bold uppercase tracking-wider text-slate-700';
const td = 'px-4 py-3 align-top text-[13.5px] leading-relaxed';

/* ------------------------------------------------------------------ figures */

function PathSplit() {
  const box = { fill: '#F4F7FA', stroke: '#CBD8C6', strokeWidth: 1 };
  return (
    <svg
      viewBox="0 0 880 260"
      role="img"
      aria-label="Three entry paths: complete files, a sample board only, or partial files with gaps. All three converge on assembly."
      className="w-full h-auto"
    >
      <rect x="8" y="18" width="212" height="64" rx="3" {...box} />
      <text x="24" y="44" fontSize="13" fontWeight="700" fill="#0F172A">A · Files complete</text>
      <text x="24" y="64" fontSize="12" fill="#475569">Gerber · BOM · centroid</text>

      <rect x="8" y="98" width="212" height="64" rx="3" fill="#E8F2EA" stroke="#126B3F" strokeWidth="1.4" />
      <text x="24" y="124" fontSize="13" fontWeight="700" fill="#0F172A">B · Sample only</text>
      <text x="24" y="144" fontSize="12" fill="#126B3F">No files · documented first</text>

      <rect x="8" y="178" width="212" height="64" rx="3" {...box} />
      <text x="24" y="204" fontSize="13" fontWeight="700" fill="#0F172A">C · Files with gaps</text>
      <text x="24" y="224" fontSize="12" fill="#475569">No BOM · or half the parts EOL</text>

      <path d="M220 50 H300" stroke="#94A3B8" strokeWidth="1.4" fill="none" />
      <path d="M220 130 H300" stroke="#126B3F" strokeWidth="1.8" fill="none" />
      <path d="M220 210 H300" stroke="#94A3B8" strokeWidth="1.4" fill="none" />
      <path d="M300 50 V210" stroke="#94A3B8" strokeWidth="1.4" fill="none" />
      <path d="M300 130 H360" stroke="#126B3F" strokeWidth="1.8" fill="none" />
      <path d="M352 126 L362 130 L352 134" fill="#126B3F" />

      <rect x="366" y="86" width="188" height="88" rx="3" fill="#0F172A" />
      <text x="382" y="118" fontSize="13" fontWeight="700" fill="#FFFFFF">Assembly</text>
      <text x="382" y="140" fontSize="12" fill="#CBD5E1">SMT · THT · coating</text>
      <text x="382" y="158" fontSize="12" fill="#CBD5E1">test · packing</text>

      <path d="M554 130 H640" stroke="#0F172A" strokeWidth="1.6" fill="none" />
      <path d="M632 126 L642 130 L632 134" fill="#0F172A" />
      <text x="656" y="124" fontSize="13" fontWeight="700" fill="#0F172A">Finished</text>
      <text x="656" y="142" fontSize="13" fontWeight="700" fill="#0F172A">boards</text>
      <text x="656" y="166" fontSize="12" fill="#475569">3 working days</text>
      <text x="656" y="182" fontSize="12" fill="#475569">from build start</text>
    </svg>
  );
}

function Timeline() {
  const seg = [
    { x: 20, w: 190, label: 'Sample inspected', big: '1', unit: 'working day', note: '3–5 if the board is hard' },
    { x: 230, w: 210, label: 'Documentation pack', big: '3', unit: 'working days', note: 'BOM · route · quote' },
    { x: 460, w: 190, label: 'SMT build', big: '3', unit: 'working days', note: '5–8 with through-hole' },
    { x: 670, w: 180, label: 'Finished boards', big: '7–8', unit: 'days total', note: 'tested and packed' },
  ];
  return (
    <svg
      viewBox="0 0 880 200"
      role="img"
      aria-label="Timeline from sample arrival to finished boards: one working day inspection, three working days documentation, three working days SMT build, about seven to eight working days in total."
      className="w-full h-auto"
    >
      {seg.map((s, i) => (
        <g key={s.label}>
          <rect
            x={s.x}
            y="44"
            width={s.w}
            height="86"
            rx="3"
            fill={i === 3 ? '#0F172A' : i === 1 ? '#E8F2EA' : '#F4F7FA'}
            stroke={i === 1 ? '#126B3F' : '#CBD8C6'}
            strokeWidth="1.2"
          />
          <text x={s.x + 16} y="70" fontSize="12" fontWeight="700" fill={i === 3 ? '#FFFFFF' : '#0F172A'}>
            {s.label}
          </text>
          <text x={s.x + 16} y="104" fontSize="26" fontWeight="800" fill={i === 3 ? '#FFFFFF' : '#126B3F'}>
            {s.big}
          </text>
          <text x={s.x + 16 + String(s.big).length * 16} y="104" fontSize="12" fill={i === 3 ? '#CBD5E1' : '#475569'}>
            {s.unit}
          </text>
          <text x={s.x + 16} y="122" fontSize="11" fill={i === 3 ? '#CBD5E1' : '#64748B'}>
            {s.note}
          </text>
        </g>
      ))}
      <path d="M210 87 H228" stroke="#94A3B8" strokeWidth="1.4" />
      <path d="M440 87 H458" stroke="#94A3B8" strokeWidth="1.4" />
      <path d="M650 87 H668" stroke="#94A3B8" strokeWidth="1.4" />
      <text x="20" y="160" fontSize="11" fill="#64748B">
        Straightforward board, parts in stock. The two numbers are confirmed in writing after inspection.
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------- tables */

const paths = [
  {
    id: 'A',
    name: 'Files complete',
    you: 'Gerber, BOM, centroid and assembly drawing.',
    we: 'DFM review, parts, SMT, test. The fastest and cheapest route.',
    start: 'Clock starts when the files and BOM are confirmed.',
    tone: 'plain',
  },
  {
    id: 'B',
    name: 'Sample board only',
    you: 'Two or three physical boards. No files at all.',
    we: 'Document the board, propose substitutes for what is gone, quote the build.',
    start: 'Clock starts when the parcel arrives and inspection is done.',
    tone: 'accent',
  },
  {
    id: 'C',
    name: 'Files with gaps',
    you: 'Gerber without BOM, BOM without centroid, or a BOM half out of production.',
    we: 'Name every gap, agree which ones you fill and which we fill, then build.',
    start: 'Clock starts when the gap list is signed off.',
    tone: 'plain',
  },
];

const deliverables = [
  ['Board documentation', 'Layer count, stackup, thickness, surface finish, key nets and connectivity, component list with silkscreen identification.', 'PDF + sheet'],
  ['BOM and substitutes', 'Every line identified. NRND, end-of-life and single-source lines flagged with alternates and the risk each carries.', 'XLSX'],
  ['Process route', 'Which steps the board needs and which one is the real constraint — 01005, 0.35 mm BGA, heavy copper, press-fit, potting.', 'PDF'],
  ['Buildability notes', 'What in the original design will fight volume production, stated before you commit to a run.', 'PDF'],
  ['Quote, three tiers', '50 / 500 / 5,000 pieces with the cost driver named for each tier.', 'PDF'],
  ['First-article plan', 'What is inspected, what is tested, what goes to a partner lab.', 'PDF'],
];

const categories = [
  ['Portable power station', 'BMS, inverter and display boards; heavy copper busbars, paralleled MOSFETs, NTC sensing', 'Thick copper is slow to section; the BMS controller is often locked; a substitute MOSFET changes the thermal path', 'Will it still carry the same current?'],
  ['Drone / UAV', 'Flight controller, ESC, gimbal, video link; fine lines across many layers, IMU, barometer', 'Calibration data lives in the MCU and does not come out; RF sections can only be documented', 'Do we have to recalibrate after a rebuild?'],
  ['Laser cutter / engraver', 'Laser head board, stepper or servo drive, high-voltage supply', 'Isolation spacing at high voltage; noise in the photodiode signal chain', 'Can you reproduce the high-voltage side?'],
  ['Robot mower', 'Main board plus docking station; BLDC drive, hall sensing, charging contacts', 'The dock sits outdoors for years — coating and contact plating decide its life; potting makes parts unreadable', 'Can the dock be built as well?'],
  ['E-bike / scooter controller', 'High-current MOSFETs, hall interface, low-voltage MCU', 'Joints and copper weight at high current; waterproof potting', 'Will it take 72 V?'],
  ['Solar / storage inverter', 'High-voltage DC, isolated gate drive, sensing', 'Safety spacing at high voltage; few substitutes exist for isolation parts', 'Does a substitute part break the certification?'],
  ['Industrial HMI / touch panel', 'Display interface, touch controller, dense connectors', 'Press-fit and FPC bonding; mechanical fit', 'Can you assemble the display too?'],
  ['Payment terminal / POS', 'Secure element, SAM slots, tamper detection', 'The secure element cannot be copied — hardware only', 'Does this void the security certification?'],
];

const steps = [
  ['1', 'Describe the job', 'What the product is, why the supplier is changing, target quantity.', 'We say which path you are on and send the checklist and an NDA.'],
  ['2', 'Send files or boards', 'Path A: files. Paths B and C: two or three physical boards.', 'Authorisation signed, parcel logged in.'],
  ['3', 'Inspection', 'For path B, confirm the inspection result and whether sectioning is allowed.', 'One working day typical; three to five for a hard board.'],
  ['4', 'Documentation and quote', 'Approve the deliverables and the price.', 'Three working days, then a three-tier quote.'],
  ['5', 'Order', 'Place the order and the deposit.', 'Parts, stencil, programming, first article.'],
  ['6', 'Build', 'Approve the first article, take delivery.', 'Three working days for SMT, then test and packing.'],
];

const terms = [
  ['Minimum order', '50 pieces'],
  ['SMT lead time', '3 working days'],
  ['With through-hole', '5–8 working days'],
  ['Dense double-sided build', '8–15 working days'],
  ['Board size, assembly', '50 × 50 mm to 800 × 480 mm'],
  ['Board thickness', '0.8–3.2 mm'],
  ['Stencil', 'Laser-cut stainless, 0.10–0.15 mm, area ratio above 0.66'],
  ['Payment', 'Deposit of 50–100% depending on the product; the split is agreed before the order'],
  ['Stencils and tooling', 'Quoted as a separate line and remain your property'],
  ['Documentation fee', 'Most boards free; hard boards quoted, then credited in full against the first production order'],
];

const faqs = [
  ['Can you design the board for us?', 'No. We are a contract manufacturer. If you need a design, a design house is the right call — we will tell you what they will ask you for, but the design is not our work.'],
  ['Can you quote from a photo or a model number?', 'No, and we would rather say so than send a number that changes later. Two boards that look identical outside can differ in layer count, copper weight and via structure, and that is most of the cost.'],
  ['Is reproduction from a sample legal?', 'When the design is yours or you are licensed to reproduce it, yes. We ask for a signed confirmation before work starts and we decline jobs where the design belongs to someone else and is still in production.'],
  ['What if the microcontroller is locked?', 'We document everything around it and build the hardware. The firmware has to come from you, from the original supplier, or from a design house. We say which is realistic at step one, not at step six.'],
  ['Do you need Gerber files?', 'For path A, yes, and that is the fastest route. For path B, no — that is the point of this page.'],
  ['Will the sample come back?', 'Not always. Sectioning to read inner layers is destructive. Nothing is sectioned until you confirm in writing, and we say so before the parcel is opened.'],
];

export default function BoardAnalysisPage() {
  const [open, setOpen] = useState(0);

  return (
    <div data-component="board-analysis-page">
      <div className="bg-slate-50 border-b border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-1.5 text-[13px] text-slate-500">
          <a href="/" className="hover:text-[#126B3F]">Home</a>
          <span>/</span>
          <span className="text-slate-800">Manufacturing paths</span>
        </div>
      </div>

      {/* hero */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className={eyebrow}>Contract manufacturing</div>
        <h1 className="mt-2 text-3xl sm:text-5xl font-bold text-slate-900 leading-[1.1]">
          A sample board is enough.
        </h1>
        <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-slate-700">
          <strong className="text-slate-900">We do not design boards. We build them</strong> — from
          your files, or from a sample you own. Most boards reach us with no Gerber and no BOM; the
          information is still there, trapped inside the hardware. We read it, price it, and run it
          on our own lines.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/rfq"
            className="inline-flex items-center gap-2 bg-[#126B3F] text-white text-[14px] font-semibold px-5 py-3 rounded-sm hover:bg-[#0E5733]"
          >
            Send us the board
          </a>
          <a
            href="#terms"
            className="inline-flex items-center gap-2 border border-slate-300 text-slate-800 text-[14px] font-semibold px-5 py-3 rounded-sm hover:border-[#126B3F] hover:text-[#126B3F]"
          >
            Terms and lead times
          </a>
        </div>
        <p className="mt-4 text-[13px] text-slate-500">
          Documentation needs the physical board. A photo or a model number cannot be quoted, and we
          would rather say that now than revise a number later.
        </p>
      </section>

      {/* do / don't */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-[15px] font-bold uppercase tracking-wider text-[#126B3F]">What we do</h2>
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-slate-700">
              {[
                'SMT and through-hole assembly on eight Yamaha lines',
                '01005 parts, 0.30 mm IC pitch, 0.35 mm BGA',
                'Conformal coating, potting, press-fit, board packing',
                'Programming, boundary scan, burn-in, X-ray and AOI',
                'Documenting a board you own so it can be built again',
                'Sourcing every part, or building from your consigned BOM',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#126B3F]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[15px] font-bold uppercase tracking-wider text-slate-500">What we do not do</h2>
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-slate-600">
              {[
                'Schematic or PCB layout design',
                'Firmware development, or extracting code from a locked MCU',
                'Industrial or mechanical design',
                'EMC pre-compliance testing and redesign — that goes to a partner lab',
                'Bare board fabrication — boards come from qualified fabs',
                'Reproducing a design that is not yours',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="border-l-2 border-[#126B3F] bg-white px-5 py-4">
            <p className="text-[14.5px] leading-relaxed text-slate-800">
              <strong>We decline work on boards we are not authorised to reproduce.</strong> If a
              design is still in production and belongs to someone else, we say no — even when the
              enquiry is well paid. An assembler that will copy a competitor&rsquo;s board will copy
              yours.
            </p>
          </div>
        </div>
      </section>

      {/* paths */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12" id="paths">
        <div className={eyebrow}>Three ways in</div>
        <h2 className={h2}>Start from whatever you actually have</h2>
        <p className={body}>
          Most factories publish two options and lose the third group of buyers — the ones holding
          half a set of files. All three routes end in the same place.
        </p>
        <div className="mt-6 border border-brand-200/50 rounded-sm bg-white p-3 sm:p-5">
          <PathSplit />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {paths.map((p) => (
            <div
              key={p.id}
              className={`border rounded-sm p-5 ${p.tone === 'accent' ? 'border-[#126B3F] bg-[#F6FBF7]' : 'border-brand-200/50 bg-white'}`}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-[12px] font-bold text-[#126B3F]">{p.id}</span>
                <h3 className="text-[15.5px] font-bold text-slate-900">{p.name}</h3>
              </div>
              <dl className="mt-3 space-y-2 text-[13.5px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-500">You have</dt>
                  <dd className="text-slate-800">{p.you}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-500">We do</dt>
                  <dd className="text-slate-800">{p.we}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-500">Clock starts</dt>
                  <dd className="text-slate-700">{p.start}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>Speed, stated as three numbers</div>
          <h2 className={h2}>About a week and a half, sample to finished boards</h2>
          <p className={body}>
            &ldquo;Fast turnaround&rdquo; means nothing on its own. These are the three numbers it is
            made of, and the third one is the same three working days every order on this site gets.
          </p>
          <div className="mt-6 border border-brand-200/50 rounded-sm bg-white p-3 sm:p-5">
            <Timeline />
          </div>
          <p className="mt-4 text-[13.5px] leading-relaxed text-slate-600">
            A hard board — stacked microvias, heavy copper, potted assemblies — moves the first number
            to three to five working days, and the total to roughly three weeks. Both numbers are
            confirmed in writing before you commit.
          </p>
        </div>
      </section>

      {/* deliverables */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12" id="deliverables">
        <div className={eyebrow}>What path B produces</div>
        <h2 className={h2}>The documentation pack</h2>
        <p className={body}>
          Six documents, each one something you would otherwise have to guess. Turnaround is three
          working days after inspection.
        </p>
        <div className="mt-6 overflow-x-auto border border-brand-200/50 rounded-sm">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-brand-200/50">
                <th scope="col" className={`${th} w-[22%]`}>Deliverable</th>
                <th scope="col" className={`${th} w-[62%]`}>What it contains</th>
                <th scope="col" className={`${th} w-[16%]`}>Format</th>
              </tr>
            </thead>
            <tbody>
              {deliverables.map(([name, desc, fmt], i) => (
                <tr key={name} className={`border-b border-slate-100 last:border-0 ${i % 2 ? 'bg-[#F4F7FA]' : 'bg-white'}`}>
                  <th scope="row" className={`${td} font-semibold text-slate-900`}>{name}</th>
                  <td className={`${td} text-slate-700`}>{desc}</td>
                  <td className={`${td} text-slate-500`}>{fmt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <figure>
            <img
              src={`${IMG}/xray-inspection.webp`}
              alt="X-ray inspection of BGA joints, void percentage read per ball against IPC-7095 rather than averaged across the package."
              loading="lazy"
              className="w-full h-48 object-cover rounded-sm border border-brand-200/50"
            />
            <figcaption className="mt-2 text-[12.5px] text-slate-500">
              Joint voids are reported perball, because one bad ball is the failure mode.
            </figcaption>
          </figure>
          <figure>
            <img
              src={`${IMG}/feeder-kitting.webp`}
              alt="Reels kitted against a BOM before a run, so substitution decisions are made before the line starts."
              loading="lazy"
              className="w-full h-48 object-cover rounded-sm border border-brand-200/50"
            />
            <figcaption className="mt-2 text-[12.5px] text-slate-500">
              Parts are kitted against the BOM, not against a best guess at the BOM.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* categories */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>Where it gets hard</div>
          <h2 className={h2}>The boards that arrive, and what each one fights</h2>
          <p className={body}>
            These are the technical characteristics of each category, not a list of customers. We do
            not name clients on this page.
          </p>
          <div className="mt-6 grid gap-3 grid-cols-2 lg:grid-cols-4">
            <figure>
              <img
                src={`${IMG}/case-board-power-station.webp`}
                alt="A portable power station BMS board: paralleled MOSFETs under an aluminium bar, cell tabs entering along one edge, and a potted section."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Portable power station</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-board-drone.webp`}
                alt="A drone flight controller: a dense fine-pitch layout, an IMU under a metal can, ESC signal headers and motor-phase pads."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Drone / UAV</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-laser-cutter.webp`}
                alt="A laser cutter control board: creepage slots and an encapsulated transformer on the high-voltage side, socketed stepper drivers opposite."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Laser cutter / engraver</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-robot-mower.webp`}
                alt="A robot mower control board: heatsinked power stage, a conformal-coated edge and sealed docking connectors."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Robot mower</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-board-ebike.webp`}
                alt="An e-bike controller board: six power MOSFETs clamped to a spreader bar, a shunt, hall-sensor leads and a potted section."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">E-bike / scooter controller</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-solar-inverter.webp`}
                alt="A solar inverter power board: DC-bus capacitor bank, heatsinked IGBT module, tin-plated busbars and an isolated gate-driver section."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Solar / storage inverter</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-board-hmi.webp`}
                alt="An industrial HMI controller board: a fine-pitch FPC connector, touch controller, LVDS display connector and sealed field connectors."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Industrial HMI / touch panel</figcaption>
            </figure>
            <figure>
              <img
                src={`${IMG}/case-board-pos.webp`}
                alt="A payment terminal main board: a shielded secure element at the centre, SAM sockets, and a tamper-detection mesh around the security zone."
                loading="lazy"
                className="w-full h-32 sm:h-40 object-cover rounded-sm border border-brand-200/50"
              />
              <figcaption className="mt-1.5 text-[12px] font-semibold text-slate-700">Payment terminal / POS</figcaption>
            </figure>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
            Illustrative boards of each category, not customer products.
          </p>
          <div className="mt-6 overflow-x-auto border border-brand-200/50 rounded-sm bg-white">
            <table className="w-full min-w-[860px] border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-brand-200/50">
                  <th scope="col" className={`${th} w-[19%]`}>Category</th>
                  <th scope="col" className={`${th} w-[30%]`}>What is usually on the board</th>
                  <th scope="col" className={`${th} w-[33%]`}>Where it gets hard</th>
                  <th scope="col" className={`${th} w-[18%]`}>The question that always comes</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(([c, on, hard, q], i) => (
                  <tr key={c} className={`border-b border-slate-100 last:border-0 ${i % 2 ? 'bg-[#F4F7FA]' : 'bg-white'}`}>
                    <th scope="row" className={`${td} font-semibold text-slate-900`}>{c}</th>
                    <td className={`${td} text-slate-700`}>{on}</td>
                    <td className={`${td} text-slate-700`}>{hard}</td>
                    <td className={`${td} italic text-[#126B3F]`}>{q}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={eyebrow}>Process</div>
        <h2 className={h2}>Six steps, and who does what</h2>
        <ol className="mt-6 space-y-3">
          {steps.map(([n, title, you, we]) => (
            <li key={n} className="grid gap-2 sm:grid-cols-[44px_1fr_1fr] sm:gap-4 border border-brand-200/50 rounded-sm bg-white p-4">
              <div className="text-[18px] font-bold text-[#126B3F]">{n}</div>
              <div>
                <div className="text-[14.5px] font-bold text-slate-900">{title}</div>
                <div className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{you}</div>
              </div>
              <div className="text-[13.5px] leading-relaxed text-slate-700 sm:border-l sm:border-slate-100 sm:pl-4">
                {we}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-slate-500">
          Path B is not quoted until step 3 is done. Seven of the nine figures that decide the price
          can only be read from the board itself.
        </p>
      </section>

      {/* terms */}
      <section className="bg-slate-50 border-y border-brand-200/50" id="terms">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>Terms</div>
          <h2 className={h2}>The numbers you would ask for on a call</h2>
          <div className="mt-6 overflow-hidden border border-brand-200/50 rounded-sm bg-white">
            <table className="w-full border-collapse">
              <tbody>
                {terms.map(([k, v], i) => (
                  <tr key={k} className={`border-b border-slate-100 last:border-0 ${i % 2 ? 'bg-[#F4F7FA]' : 'bg-white'}`}>
                    <th scope="row" className={`${td} w-[38%] font-semibold text-slate-900`}>{k}</th>
                    <td className={`${td} text-slate-700`}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13.5px] leading-relaxed text-slate-600">
            <strong>What turnkey covers:</strong> board fabrication, component sourcing, SMT and
            through-hole, programming, coating, test and board packing — quoted as one number per board,
            not a labour rate plus a parts bill you have to chase. Three things sit outside that
            number and are named in the quote, never discovered later: stencils, parts on allocation
            that a distributor will not release without a forecast, and anything that must be bought
            at a reel size far above your order quantity.
          </p>
        </div>
      </section>

      {/* limits */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={eyebrow}>Limits</div>
        <h2 className={h2}>What a board cannot give us</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ['Firmware', 'If the microcontroller is locked, the code inside does not come out. We rebuild the hardware; the software comes from you or from a design house — and rewriting it is design work, which we do not do.'],
            ['Exact electrical equivalence', 'Substituting an obsolete part changes something. We say what changes before you order, but "identical" is a claim we will not make.'],
            ['Certification', 'We do not run EMC or safety testing here. If the rebuilt product needs a mark, a partner lab is part of the plan, not an afterthought.'],
            ['Design improvement', 'We reproduce what is on the board. If we see a flaw, we will tell you what we see — fixing it is a design job for someone else.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-brand-200/50 rounded-sm bg-white p-5">
              <h3 className="text-[15px] font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
        <figure className="mt-6">
          <img
            src={`${IMG}/macro-joints.webp`}
            alt="Macro photograph of a fine-pitch joint row on a control board, the view used to judge wetting before sectioning."
            loading="lazy"
            className="w-full h-56 object-cover rounded-sm border border-brand-200/50"
          />
          <figcaption className="mt-2 text-[12.5px] text-slate-500">
            Wetting is judged at this scale before anything is cut open.
          </figcaption>
        </figure>
      </section>

      {/* shipping */}
      <section className="bg-slate-50 border-y border-brand-200/50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className={eyebrow}>Sending a sample</div>
          <h2 className={h2}>What to put in the parcel</h2>
          <div className="mt-6 overflow-hidden border border-brand-200/50 rounded-sm bg-white">
            <table className="w-full border-collapse">
              <tbody>
                {[
                  ['Quantity', 'Two or three boards. One working and one failed if you have both — the burn marks tell us about the current path.'],
                  ['Packing', 'Static bag, bubble wrap, rigid box. Not an envelope; a crushed board destroys the information we need.'],
                  ['Customs description', 'Printed circuit board sample, no commercial value. Your broker has the final say on the wording.'],
                  ['Paperwork', 'Company name, contact, project reference, what the product is used for.'],
                  ['NDA', 'Ours or yours. We sign before the parcel is opened.'],
                  ['Return of the original', 'Not guaranteed. Reading inner layers means sectioning the board, and that cannot be undone.'],
                  ['Sectioning consent', 'Written, every time. Nothing is cut until you confirm.'],
                ].map(([k, v], i) => (
                  <tr key={k} className={`border-b border-slate-100 last:border-0 ${i % 2 ? 'bg-[#F4F7FA]' : 'bg-white'}`}>
                    <th scope="row" className={`${td} w-[30%] font-semibold text-slate-900`}>{k}</th>
                    <td className={`${td} text-slate-700`}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12" id="faq">
        <div className={eyebrow}>Questions</div>
        <h2 className={h2}>The six that come up first</h2>
        <div className="mt-6 border-t border-slate-200">
          {faqs.map(([q, a], i) => (
            <div key={q} className="border-b border-slate-200">
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="w-full flex items-start justify-between gap-4 py-4 text-left"
              >
                <span className="text-[15px] font-semibold text-slate-900">{q}</span>
                <span className="mt-1 text-[#126B3F] text-[18px] leading-none">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <p className="pb-5 pr-8 text-[14px] leading-relaxed text-slate-600">{a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="bg-[#0F172A]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">Send the board.</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-300">
            Two or three units, one working and one failed if you have both. Registered post is
            fine. We sign an NDA before it lands, tell you in writing whether sectioning is needed,
            and answer within one working day of arrival on most boards.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/rfq"
              className="inline-flex items-center bg-[#126B3F] text-white text-[14px] font-semibold px-5 py-3 rounded-sm hover:bg-[#0E5733]"
            >
              Start a quote
            </a>
            <a
              href="/facts"
              className="inline-flex items-center border border-slate-600 text-slate-200 text-[14px] font-semibold px-5 py-3 rounded-sm hover:border-white hover:text-white"
            >
              See every capability figure
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
