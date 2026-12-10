import React from 'react';
import { ArrowRight, FileText, Ruler, Layers, FlaskConical, ScanEye, Wrench, AlertTriangle } from 'lucide-react';

/*
 * The HTML home for the DFM rules.
 *
 * Until this page existed, the design rules were published only as
 * /dfm-guidelines.md — a plain-text file linked from the footer of every page.
 * Search engines index HTML with a title, a heading structure and a canonical;
 * they treat a lone .md as text, so the most specific engineering content on the
 * site could not rank for the questions it answers, and the across-site anchors
 * pointing at it ended somewhere that earns no result.
 *
 * The Markdown file stays exactly where it is, and remains the copy an answer
 * engine should read: this page and that file state the same figures, and every
 * figure here matches /capabilities.html, which is the page of record.
 */

const window = [
  ['Placement lines', '8 × Yamaha YSM20 / YSM10', 'Asset log, available at audit'],
  ['Placement capacity', '5,000,000 points per day — about 625,000 per line', 'MES production tracking'],
  ['Smallest passive', '01005 — 0.4 × 0.2 mm (0402 metric)', '3D SPI before reflow, 3D AOI after'],
  ['Fine-pitch IC', '0.30 mm minimum pitch, QFP / QFN / DFN', '3D AOI, optical scope on first article'],
  ['BGA ball pitch', '0.50 mm standard, 0.40 mm in series, 0.35 mm on request', '100% X-ray, voids reported per ball'],
  ['Board size', '800 × 480 mm maximum, 50 × 50 mm minimum', 'Panelised below 50 mm'],
  ['Board thickness', '0.8 – 3.2 mm standard; thinner stock runs on a carrier', 'Confirmed against the stackup at DFM'],
  ['Solder paste', 'SAC305 lead-free, Type 4; Type 3 or 5 for fine apertures', 'Incoming batch test'],
  ['Standard lead time', '3 working days from a complete kit', 'Component lead time excluded and flagged'],
  ['Minimum order', '50 pieces — turnkey, partial turnkey or consigned', 'No tooling charge on an unchanged revision'],
];

const rails = [
  ['Rail width', '5.0 mm clear on two opposite parallel edges, where the conveyor grips'],
  ['Rail content', 'Free of SMT parts, through-hole leads, test pads and copper'],
  ['Tooling holes', 'Two non-plated, 3.0 mm ± 0.05 mm, diagonally opposite, inset 5.0 mm from the corner'],
  ['Global fiducials', 'Three per panel in an L pattern — an L measures rotation as well as offset'],
  ['Fiducial size', '1.0 mm solid copper pad inside a 2.0 mm mask opening, leaving a 0.5 mm clear ring'],
  ['Local fiducials', 'Two, diagonally opposite, for QFP at 0.50 mm pitch and below and BGA at 0.80 mm and below'],
  ['Fiducial finish', 'ENIG or flat HASL. Measured as an optical height reference, so a domed finish distorts it'],
];

const separation = [
  ['V-score web', 'One third of the board thickness remaining, typically 0.4 – 0.5 mm'],
  ['V-score clearance', '3.0 mm from the score line to any pad, MLCC or trace'],
  ['Mouse-bite holes', '0.5 – 0.8 mm diameter on a 1.0 – 1.2 mm pitch'],
  ['Routed edge clearance', '1.5 mm from the routed edge to any component body or solder joint'],
];

const footprints = [
  [
    'Passives — 01005, 0201, 0402',
    'Thermal symmetry is what keeps a part on its pads. Traces leaving both terminals of an 01005 or 0201 pad carry the same width, and a connection into a ground or power plane arrives through thermal-relief spokes of 0.15 – 0.20 mm. A part that heats and cools unevenly lifts one end, and the reflow oven is where that shows.',
  ],
  [
    'QFN and DFN thermal pads',
    'A large exposed centre pad is broken into a window-pane array of smaller apertures at 50% – 70% total coverage. The gaps give flux volatiles somewhere to go, which is what stops the part floating on a gas pocket or balling.',
  ],
  [
    'Vias inside a thermal pad',
    'Plugged and capped, or tented on the secondary side. An open via wicks paste away from the joint during reflow and leaves a void where the joint should be.',
  ],
  [
    'BGA pad definition',
    'Non-solder-mask-defined pads at 0.50 mm pitch and above — more copper in contact with the ball. Solder-mask-defined pads below 0.50 mm, where the mask wall carries the load instead of a thin copper ring.',
  ],
];

const stencil = [
  ['Foil thickness', '0.10 mm for 01005 passives and 0.30 mm pitch ICs; 0.12 – 0.15 mm for high-mix boards carrying 0201, 0402 and standard BGA'],
  ['Nanocoating', 'Applied whenever the design carries 01005 parts or IC pitch at 0.40 mm and below'],
  ['Aspect ratio', 'Aperture width ÷ foil thickness ≥ 1.5'],
  ['Area ratio', 'Aperture area ÷ wall area ≥ 0.66. Below that the paste clings to the wall instead of transferring'],
  ['Step stencil', 'Used when a large power connector and a fine-pitch IC share one board, so each gets the paste volume it needs'],
  ['Mask dam', '0.08 mm minimum web between adjacent pads'],
];

const gates = [
  {
    icon: ScanEye,
    name: 'Solder paste inspection',
    when: 'Before placement, 100% of boards',
    detail:
      '3D optical profilometry measures paste volume, height, area, bridge risk and positional offset against the aperture file. Height outside ±20% or volume outside 70% – 140% sends the board back to be washed and reprinted.',
  },
  {
    icon: Wrench,
    name: 'First article inspection',
    when: 'Before the line is released for the batch',
    detail:
      'An automated first-article tester probes every passive value, diode polarity and IC orientation against the BOM and centroid file. The batch starts only after that comparison passes.',
  },
  {
    icon: FlaskConical,
    name: 'Reflow profile',
    when: 'Every product, re-profiled per build',
    detail:
      'Ten-zone ovens with nitrogen. A SAC305 profile of 150 – 190 °C preheat over 60 – 100 s, 45 – 75 s above 217 °C, peak 235 – 245 °C and cooling below 3 °C per second. The profile is run on a coupon and archived with the lot.',
  },
  {
    icon: Layers,
    name: 'Post-reflow optical inspection',
    when: '100% of boards',
    detail:
      'Multi-angle lighting with 3D height mapping catches tombstoning, billboarding, reversed polarity, missing parts, skew, bridging and fillet volume.',
  },
  {
    icon: Ruler,
    name: 'X-ray on hidden joints',
    when: 'Every BGA, LGA, QFN and power-pad package',
    detail:
      'Total void area is held below 15% under a BGA ball and reported per ball. Radiographs are archived under the production lot number, so a question six months later is answered from the image rather than from memory.',
  },
];

const package_ = [
  ['Gerber', 'RS-274X or ODB++, with copper layers, mask, silkscreen, paste mask and drill'],
  ['BOM', 'XLSX or CSV: reference designators, manufacturer, full part number, description, package, and approved alternates where you have them'],
  ['Centroid file', 'ASCII or CSV: designator, side, X, Y and rotation from 0° to 360°'],
  ['Assembly drawing', 'PDF with the board outline, polarity marks, special soldering notes and coating keep-outs'],
];

const outside = [
  'Bare boards come from qualified partner fabs, tested and inspected on arrival. This plant assembles; it does not fabricate.',
  'IATF 16949 is not held, so under-hood and safety-critical automotive powertrain programmes sit outside the scope here.',
  'ISO 13485 is not held. Class III and implantable devices are outside the scope here.',
  'Workmanship is built to IPC-A-610. Third-party Class 3 certification of the factory is not held.',
  'In-circuit and functional test fixtures are built and run by a qualified partner we manage, quoted as their own line item.',
];

const questions = [
  [
    'What decides whether a 01005 design yields?',
    'The stencil and the pad, before the machine. Foil at 0.10 mm with nanocoating, an area ratio at or above 0.66, a 0.08 mm mask dam and symmetric thermal paths into both terminals. A placement machine can put a 0.4 × 0.2 mm part down accurately; paste that released badly will move it during reflow.',
  ],
  [
    'How tight does a BGA pitch have to be before it changes the process?',
    'Below 0.50 mm the pad definition changes to solder-mask-defined, local fiducials become mandatory, and every joint is radiographed. At 0.35 mm the design is reviewed before it is quoted, because escape routing and via-in-pad decisions at that pitch usually matter more than the assembly itself.',
  ],
  [
    'Can a 0.8 mm board be assembled?',
    'Yes, on a carrier. Standard conveyance covers 0.8 – 3.2 mm; thinner stock is mounted to a fixture so it neither sags in the oven nor jams the rail. Say so at RFQ, because it changes the tooling line.',
  ],
  [
    'What does the DFM review actually return?',
    'A written list of the specific apertures, clearances, fiducials or stackup items that will cost yield on this design, against the files you sent. Not a checklist with ticks — the items that apply to your board, and what each one changes.',
  ],
];

const th = 'px-4 py-3 text-left text-[12px] font-bold uppercase tracking-wider text-slate-700';
const td = 'px-4 py-3 align-top text-[13.5px] leading-relaxed';

function SpecTable({ rows, head }) {
  return (
    <div className="overflow-x-auto border border-brand-200/50 rounded-sm">
      <table className="w-full min-w-[680px] border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-brand-200/50">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`${th} ${i === 0 ? 'w-[26%]' : i === 1 ? 'w-[40%]' : 'w-[34%]'}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-brand-200/40 last:border-0 hover:bg-slate-50/60">
              <th scope="row" className={`${td} font-semibold text-slate-900`}>
                {row[0]}
              </th>
              <td className={`${td} text-slate-700`}>{row[1]}</td>
              <td className={`${td} text-slate-600`}>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PairTable({ rows }) {
  return (
    <div className="overflow-x-auto border border-brand-200/50 rounded-sm">
      <table className="w-full min-w-[560px] border-collapse">
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-brand-200/40 last:border-0 hover:bg-slate-50/60">
              <th scope="row" className={`${td} w-[30%] font-semibold text-slate-900`}>
                {row[0]}
              </th>
              <td className={`${td} text-slate-700`}>{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionTitle({ id, kicker, children }) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#126B3F]">{kicker}</p>
      <h2 id={id} className="text-xl sm:text-2xl font-bold text-[#0B1E36] tracking-tight">
        {children}
      </h2>
    </div>
  );
}

export default function DfmGuidelinesPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-brand-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-[12px] text-slate-500 mb-5">
            <a href="/" className="hover:text-[#126B3F]">Home</a>
            <span className="mx-2">/</span>
            <a href="/capabilities.html" className="hover:text-[#126B3F]">Capabilities</a>
            <span className="mx-2">/</span>
            <span className="text-slate-700">Design rules</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-[42px] font-bold text-[#0B1E36] tracking-tight leading-[1.12]">
              PCBA design rules this floor builds to
            </h1>
            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              The clearances, apertures and gate limits that decide whether a design yields here — written for the
              engineer laying out the board, not for the buyer reading a brochure. Every figure below matches the one
              published on the <a href="/capabilities.html" className="text-[#126B3F] underline decoration-brand-300 underline-offset-2">capabilities page</a>,
              which is the record. Where a design sits outside these windows, the DFM review says so before the quote,
              in writing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/rfq.html"
                className="inline-flex items-center gap-2 bg-[#126B3F] hover:bg-[#0e5a34] text-white px-5 py-2.5 rounded text-sm font-bold transition-colors"
              >
                Send files for a DFM review
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/dfm-guidelines.md"
                className="inline-flex items-center gap-2 border border-brand-300 hover:border-[#126B3F] text-slate-700 px-5 py-2.5 rounded text-sm font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" />
                Plain-text version for your tooling
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[245px_1fr] gap-8 lg:gap-12">
          {/* Side nav */}
          <aside className="lg:sticky lg:top-24 h-fit hidden lg:block">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">On this page</p>
            <ul className="space-y-2 text-[13px] border-l border-brand-200/60 pl-4">
              {[
                ['#window', 'The process window'],
                ['#panel', 'Panelisation and rails'],
                ['#footprint', 'Footprints that hold'],
                ['#stencil', 'Stencil and paste'],
                ['#gates', 'Inspection gates'],
                ['#secondary', 'Through-hole and coating'],
                ['#package', 'What to send'],
                ['#boundaries', 'Scope boundaries'],
                ['#questions', 'Questions engineers ask'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-slate-600 hover:text-[#126B3F] transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-14 min-w-0">
            {/* Window */}
            <div className="space-y-5">
              <SectionTitle id="window" kicker="What the equipment covers">The process window</SectionTitle>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                These are the limits the eight lines are set up around. A design inside them runs on a standard
                changeover; one outside them is quoted separately, with the reason stated.
              </p>
              <SpecTable rows={window} head={['Parameter', 'Figure', 'How it is verified']} />
            </div>

            {/* Panelisation */}
            <div className="space-y-5">
              <SectionTitle id="panel" kicker="Before the board is placed">Panelisation and rails</SectionTitle>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                A panel that cannot be conveyed cannot be built, and most panel problems are decided in layout rather
                than on the floor. The rail is the part the machine grips; the fiducial is the part the camera believes.
              </p>
              <PairTable rows={rails} />
              <h3 className="text-base font-bold text-[#0B1E36] pt-2">De-paneling keep-outs</h3>
              <PairTable rows={separation} />
            </div>

            {/* Footprints */}
            <div className="space-y-5">
              <SectionTitle id="footprint" kicker="Where yield is won or lost">Footprints that hold through reflow</SectionTitle>
              <div className="space-y-4">
                {footprints.map(([title, text]) => (
                  <div key={title} className="border-l-2 border-[#126B3F]/40 pl-4">
                    <h3 className="text-[14px] font-bold text-slate-900">{title}</h3>
                    <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stencil */}
            <div className="space-y-5">
              <SectionTitle id="stencil" kicker="The step that gates everything after it">Stencil and solder paste</SectionTitle>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                Paste that did not release cleanly cannot be rescued downstream — placement accuracy only decides where
                a part lands on the paste that is already there. These are the numbers the stencil is cut to.
              </p>
              <PairTable rows={stencil} />
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Laser-cut SUS304 foil, electro-polished. The area-ratio floor of 0.66 is the single figure most often
                missed at layout stage, and it is the reason a 0.30 mm pitch design that looks fine on paper needs a
                thinner foil than the standard build.
              </p>
            </div>

            {/* Gates */}
            <div className="space-y-5">
              <SectionTitle id="gates" kicker="Five gates, in order">Inspection gates</SectionTitle>
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                Each gate exists because the defect it catches becomes unaffordable at the next one. The sequence runs
                across all eight production lines.
              </p>
              <ol className="space-y-3">
                {gates.map(({ icon: Icon, name, when, detail }, i) => (
                  <li key={name} className="grid grid-cols-[36px_1fr] gap-4 border border-brand-200/50 rounded-sm p-4 bg-white">
                    <div className="w-9 h-9 rounded-sm bg-[#126B3F]/10 flex items-center justify-center">
                      <Icon className="w-[18px] h-[18px] text-[#126B3F]" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-[14px] font-bold text-slate-900">
                          {i + 1}. {name}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{when}</span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Secondary */}
            <div className="space-y-5">
              <SectionTitle id="secondary" kicker="After the SMT line">Through-hole and secondary operations</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ['Selective soldering', 'For mixed boards where a wave would heat bottom-side SMT parts a second time. Titanium nozzles are made to the board geometry.'],
                  ['Hand soldering', 'ESD-safe stations, calibrated temperature-controlled irons, operators trained to IPC-A-610.'],
                  ['Conformal coating', 'Selective spray and precision brush, in acrylic, polyurethane or silicone with a UV tracer. Keep-outs are verified on test points, connectors, micro-switches, MEMS microphones and RF shield frames.'],
                  ['Programming', 'Gang programming before assembly, or in-circuit flashing over SWD, JTAG or UART. The checksum is bound to the lot and serial range.'],
                ].map(([title, text]) => (
                  <div key={title} className="border border-brand-200/50 rounded-sm p-4 bg-white hover:border-[#126B3F] transition-colors">
                    <h3 className="text-[13.5px] font-bold text-slate-900">{title}</h3>
                    <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Package */}
            <div className="space-y-5">
              <SectionTitle id="package" kicker="For a quote and a written DFM reply inside one working day">What to send with an RFQ</SectionTitle>
              <PairTable rows={package_} />
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Send these through the <a href="/rfq.html" className="text-[#126B3F] underline decoration-brand-300 underline-offset-2">quote form</a>,
                which issues a one-time upload link, or by email. An incomplete package is still answered — with the
                list of what is missing rather than a placeholder price.
              </p>
            </div>

            {/* Boundaries */}
            <div className="space-y-5">
              <div className="border border-amber-200 bg-amber-50/60 rounded-sm p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-[18px] h-[18px] text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h2 id="boundaries" className="text-base font-bold text-[#0B1E36]">What sits outside this scope</h2>
                    <p className="mt-1.5 text-[13.5px] text-slate-600 leading-relaxed">
                      Stated here so a programme manager can rule this supplier in or out before spending a week on
                      documents. The <a href="/company.html" className="text-[#126B3F] underline decoration-brand-300 underline-offset-2">company page</a>{' '}
                      carries the same list.
                    </p>
                    <ul className="mt-3 space-y-2">
                      {outside.map((item) => (
                        <li key={item} className="text-[13.5px] text-slate-700 leading-relaxed flex gap-2">
                          <span className="text-amber-600 shrink-0">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-5">
              <SectionTitle id="questions" kicker="Four that come up at layout review">Questions engineers ask</SectionTitle>
              <div className="divide-y divide-brand-200/40 border-y border-brand-200/50">
                {questions.map(([q, a]) => (
                  <div key={q} className="py-5">
                    <h3 className="text-[14px] font-bold text-slate-900">{q}</h3>
                    <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-[#0B1E36]">Read next</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  ['/insights/dfm-review-before-the-stencil.html', 'What a DFM review catches before the stencil is cut'],
                  ['/insights/01005-placement-what-limits-yield.html', 'What actually limits yield on 01005 placement'],
                  ['/insights/what-aoi-xray-cannot-catch.html', 'What AOI and X-ray cannot catch'],
                  ['/capabilities.html', 'The capabilities page — figures of record'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="group border border-brand-200/50 rounded-sm p-4 bg-white hover:border-[#126B3F] transition-colors flex items-start justify-between gap-3"
                  >
                    <span className="text-[13.5px] font-semibold text-slate-800 group-hover:text-[#126B3F] leading-snug">{label}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#126B3F] shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-[#0B1E36] rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white">Have a layout that sits outside this page?</h2>
                <p className="text-[14px] text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                  Send the Gerber, BOM and centroid file. An assembly engineer replies with the specific items that
                  will cost yield on this board, and an itemised quote including stencil, fixture and coating.
                </p>
              </div>
              <a
                href="/rfq.html"
                className="shrink-0 inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0B1E36] px-6 py-3 rounded text-sm font-bold transition-colors"
              >
                <span>Start Your Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
