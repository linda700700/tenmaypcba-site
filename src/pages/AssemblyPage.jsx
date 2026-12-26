import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Check, Flag, Download, MessageCircle } from 'lucide-react';
import IconTile from '../components/IconTile';
import { COMPANY, waLink, DEFAULT_WA_TEXT } from '../data/company';
import { FileCheck2, ClipboardList, PackageCheck, Cpu, ScanEye, Truck, Flame, Wrench, Boxes, Layers } from 'lucide-react';
import { imgAttrs } from '../lib/imageSize';

const TABS = [
  {
    id: 'smt',
    label: 'SMT assembly',
    intro:
      'Paste print, placement and reflow, run as one continuous line with SPI before placement and AOI straight after reflow.',
    steps: [
      { icon: FileCheck2, title: 'Files received', detail: 'Gerber, BOM, centroid checked for completeness' },
      { icon: ClipboardList, title: 'DFM review', detail: 'Aperture ratio, panelization, test-point access' },
      { icon: PackageCheck, title: 'Kit and stencil', detail: 'Reels kitted to the program, laser stencil cut' },
      { icon: Cpu, title: 'Print and place', detail: 'SPI, then Yamaha YSM20 / YSM10 placement' },
      { icon: Flame, title: 'Reflow', detail: 'Profile run on a coupon each shift, archived' },
      { icon: ScanEye, title: 'AOI and X-ray', detail: 'Every board inspected, BGA joints radiographed' },
    ],
    aside: {
      title: 'What to send for an SMT build',
      provide: [
        'Gerber (RS-274X or ODB++)',
        'BOM with MPN, reference and quantity',
        'Centroid / pick-and-place file',
        'Stackup drawing if impedance matters',
      ],
      checks: [
        'Aperture area ratio below 0.66 is flagged before stencil cut',
        'Board size and panel layout against the 800 × 480 mm window',
        'Component spacing for nozzle clearance and reflow shadowing',
        'Any part outside 01005 / 0.3 mm pitch goes to an engineer',
      ],
      output: 'Itemized quote, written DFM note, first-article photographs, per-lot AOI record.',
    },
  },
  {
    id: 'tht',
    label: 'THT & box build',
    intro:
      'Through-hole, hand and selective soldering for the parts that cannot go through reflow — then enclosure, harness and test.',
    steps: [
      { icon: Wrench, title: 'Fixture and pallet', detail: 'Masking and support agreed at DFM' },
      { icon: PackageCheck, title: 'THT insertion', detail: 'Manual with optical template, or sequenced' },
      { icon: Flame, title: 'Wave or selective', detail: 'Nitrogen nozzle for connectors near SMT parts' },
      { icon: Layers, title: 'Hand and post solder', detail: 'Workmanship to IPC-A-610, tips checked daily' },
      { icon: Boxes, title: 'Box build', detail: 'Enclosure, harness, torque and screw records' },
      { icon: ScanEye, title: 'Final check', detail: 'Continuity, function if a rig exists, serial bound' },
    ],
    aside: {
      title: 'What to send for a THT build',
      provide: [
        'Assembly drawing with polarity and torque notes',
        'Enclosure drawing or sample if box build is included',
        'Harness drawing and connector part numbers',
        'Test specification, or the fixture if you already have one',
      ],
      checks: [
        'Connector clearance to neighboring SMT parts',
        'Whether selective soldering is cheaper than wave for this volume',
        'Masking areas before conformal coating',
        'Packing method if the unit ships retail',
      ],
      output: 'Assembly drawing marked up, torque records, serial-to-lot mapping, packed and labelled units.',
    },
  },
  {
    id: 'coating',
    label: 'Coating & finishing',
    intro:
      'Conformal coating, potting, depanelizing and programming — the steps between a working board and a shippable unit.',
    steps: [
      { icon: ClipboardList, title: 'Masking plan', detail: 'Connectors, test points and contacts agreed' },
      { icon: Layers, title: 'Coating', detail: 'Selective spray or dip, acrylic / silicone / urethane' },
      { icon: Flame, title: 'Cure', detail: 'Cure schedule recorded per material' },
      { icon: Cpu, title: 'Programming', detail: 'Checksum verified against the released file' },
      { icon: Wrench, title: 'Depaneling', detail: 'Router or V-score, edge quality checked' },
      { icon: Truck, title: 'Packing', detail: 'ESD bag, desiccant, carton marks agreed' },
    ],
    aside: {
      title: 'What to send for coating & finishing',
      provide: [
        'Keep-out drawing: what must stay uncoated',
        'Coating material and thickness requirement',
        'Firmware file plus checksum or version string',
        'Panel drawing if the board is still in a panel',
      ],
      checks: [
        'Whether the coating reaches under a tall component',
        'Programming order relative to coating, so ICs stay accessible',
        'Depaneling stress on thin boards',
        'Label position and serial format before packing',
      ],
      output: 'Coated and cured boards, programming log, depanelled units, packing photos on request.',
    },
  },
];

export default function AssemblyPage() {
  const [tab, setTab] = useState(0);

  return (
    <div data-component="assembly-page">
      {/* page hero */}
      <section className="relative overflow-hidden bg-[#062A1E] py-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[12.5px] text-brand-200">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">Assembly</span>
          </nav>
          <h1 className="mt-3 max-w-[720px] text-[30px] font-bold leading-tight tracking-tight text-white sm:text-[40px]">
            PCBA assembly, from paste print to packed unit
          </h1>
          <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-brand-100/90">
            Eight lines under one roof, with every SMT step run on this floor. Pick a stage below to see what
            happens in it and what we need from you before it starts.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/rfq.html"
              className="inline-flex items-center gap-2 rounded bg-brand-500 px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-brand-400"
            >
              Send Gerber &amp; BOM
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={waLink(DEFAULT_WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-white/30 px-4 py-3 text-[13.5px] font-semibold text-white hover:border-white/60"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>

          {/* Assembly Quick Spec Snapshot (GEO / AI & Buyer Friendly) */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-[960px]">
            <div className="rounded-lg bg-white/10 p-3.5 backdrop-blur-sm border border-white/15">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-300">SMT Capacity</span>
              <span className="mt-1 block text-[14.5px] font-bold text-white">5M pts/day · 8 Lines</span>
            </div>
            <div className="rounded-lg bg-white/10 p-3.5 backdrop-blur-sm border border-white/15">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-300">Fine Pitch Placement</span>
              <span className="mt-1 block text-[14.5px] font-bold text-white">01005 & 0.30 mm IC</span>
            </div>
            <div className="rounded-lg bg-white/10 p-3.5 backdrop-blur-sm border border-white/15">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-300">Production Batches</span>
              <span className="mt-1 block text-[14.5px] font-bold text-white">MOQ 50 to 5,000+ pcs</span>
            </div>
            <div className="rounded-lg bg-white/10 p-3.5 backdrop-blur-sm border border-white/15">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-300">Standard Lead Time</span>
              <span className="mt-1 block text-[14.5px] font-bold text-white">3 Working Days</span>
            </div>
          </div>
        </div>
      </section>

      {/* tabbed process */}
      <section id="process-tabs" className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-brand-200/50 bg-white">
            {/* tabs */}
            <div className="grid grid-cols-1 border-b border-brand-200/50 sm:grid-cols-3">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(i)}
                  aria-pressed={i === tab}
                  className={`border-b-2 px-5 py-4 text-[15px] font-bold transition-colors sm:border-b-2 ${
                    i === tab
                      ? 'border-brand-600 text-brand-700'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Every stage stays in the DOM. Only the active one is shown, so the
                crawler and the prerendered HTML see all three instead of one. */}
            {TABS.map((t, i) => (
              <div
                key={t.id}
                className={i === tab ? 'grid grid-cols-1 gap-0 lg:grid-cols-12' : 'hidden'}
              >
                {/* flow */}
                <div className="p-5 sm:p-7 lg:col-span-8">
                  <h2 className="text-[19px] font-bold tracking-tight text-slate-900">{t.label}</h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{t.intro}</p>

                  <ol className="mt-6 space-y-2.5">
                    {t.steps.map((step, j) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.title} className="relative">
                          <div className="flex items-center gap-3.5 rounded-lg border border-brand-200/50 bg-slate-50/70 px-4 py-3">
                            <IconTile icon={Icon} size="sm" tone="brand" />
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-bold text-slate-900">{step.title}</div>
                              <div className="text-[13px] leading-snug text-slate-600">{step.detail}</div>
                            </div>
                            <span className="ml-auto text-[12px] font-bold text-slate-300">0{j + 1}</span>
                          </div>
                          {j < t.steps.length - 1 && (
                            <div aria-hidden="true" className="ml-[26px] h-3 w-px bg-brand-300" />
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* aside */}
                <aside className="border-t border-brand-200/50 bg-slate-50/60 p-5 sm:p-7 lg:col-span-4 lg:border-l lg:border-t-0">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
                    <Flag className="h-4 w-4 text-brand-600" />
                    {t.aside.title}
                  </h3>

                  <div className="mt-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wide text-slate-500">You provide</div>
                    <ul className="mt-1.5 space-y-1">
                      {t.aside.provide.map((x) => (
                        <li key={x} className="flex items-start gap-1.5 text-[13px] leading-snug text-slate-700">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand-600" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wide text-slate-500">We check before quoting</div>
                    <ul className="mt-1.5 space-y-1">
                      {t.aside.checks.map((x) => (
                        <li key={x} className="flex items-start gap-1.5 text-[13px] leading-snug text-slate-700">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-slate-400" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 rounded-lg border border-brand-200/50 bg-white p-3">
                    <div className="text-[11.5px] font-bold uppercase tracking-wide text-slate-500">You receive</div>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-700">{t.aside.output}</p>
                  </div>

                  <a
                    href="/rfq.html"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-[14px] font-bold text-white transition-colors hover:bg-brand-700"
                  >
                    Get an itemized quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/capabilities.html"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300/80 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    See the process limits
                  </a>
                </aside>
              </div>
            ))}
          </div>

          {/* the three stages, as they actually look */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['/assets/images/feeder-kitting.webp', 'SMT', 'Reels kitted to the program before the first panel goes in'],
              ['/assets/images/tht-selective-solder.webp', 'THT', 'Through-hole and selective solder on the same floor'],
              ['/assets/images/conformal-coating.webp', 'Finish', 'Masking, coating and cure checked against the drawing'],
            ].map(([src, tag, line]) => (
              <figure key={tag} className="group overflow-hidden rounded-xl border border-brand-200/50 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={src}
                    {...imgAttrs(src, '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px')}
                    alt={line}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 rounded bg-white/85 px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-800 backdrop-blur-sm">
                    {tag}
                  </span>
                </div>
                <figcaption className="px-4 py-3 text-[12.5px] leading-snug text-slate-600">{line}</figcaption>
              </figure>
            ))}
          </div>

          {/* numbers */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['8', 'production lines'],
              ['5M', 'points per day'],
              ['01005', 'smallest part'],
              ['3', 'day standard build'],
            ].map(([big, label]) => (
              <div key={label} className="rounded-lg border border-brand-200/50 bg-white px-4 py-3.5">
                <div className="text-[22px] font-bold leading-none text-brand-700">{big}</div>
                <div className="mt-1 text-[12.5px] font-semibold uppercase tracking-wide text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* the batch, as one continuous route */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[860px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[24px] font-bold leading-snug tracking-tight text-slate-900 sm:text-[30px]">
            What a fifty-piece order actually goes through
          </h2>

          <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-slate-700">
            <p>
              Eight Yamaha YSM20 and YSM10 lines sit in one building. Between them they place 5,000,000
              points a day, roughly 625,000 per line. A fifty-piece order runs on those lines rather than
              on a separate small-batch cell, and the itemised quote separates setup, stencil and placement
              so you can see the line item that fifty pieces actually costs.
            </p>
            <p>
              The route is the same for every batch. Files arrive and an assembly engineer reads them before
              anything is priced: aperture area ratio against the 0.66 floor for the stencil, board outline
              against the 800 × 480 mm placement window, component spacing for nozzle clearance and reflow
              shadowing, and any part finer than 01005 or tighter than 0.30 mm pitch put in front of a person.
              Reels are then kitted to the program and the laser stencil is cut.
            </p>
            <p>
              Print, place, reflow. Paste inspection runs before placement; AOI runs after reflow on every
              board, and BGA joints go to X-ray. Boards that pass leave SMT for whatever the assembly drawing
              asks for: through-hole and selective solder where a connector cannot survive reflow, masking to
              the keep-out drawing, conformal coating, cure, programming with a checksum read back against the
              released file, depaneling, and packing to the carton marks agreed at DFM.
            </p>
            <p>
              Three working days is the standard build once the kit is complete. The clock starts at kitted
              parts, because that is the first moment the floor controls the schedule. Component lead time is
              a separate line in the quote, stated with a date against it.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-brand-200/60 bg-slate-50/70 p-5 sm:p-6">
            <h3 className="text-[16px] font-bold text-slate-900">Why small batches cost more per board</h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.75] text-slate-700">
              Setup is the fixed part: feeder loading, nozzle selection, stencil, first-article check,
              programming. Spreading that across fifty boards instead of five thousand is most of the
              difference in unit price, and it is the number a quote can show you rather than explain away.
              The placement rate for repeat runs drops once the setup is proven, which is why the second
              order of the same revision usually prices below the first.
            </p>
          </div>

          <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-slate-700">
            <p>
              The company was registered in Shenzhen on 9 January 2008 and has run contract electronics
              assembly continuously since. In the middle of that period it built and sold its own LED
              lighting line, then closed it so the floor could concentrate on boards. LED driver boards are
              still assembled here today, as boards, for customers who build the fixtures.
            </p>
            <p>
              Workmanship is held to ISO 9001:2015 under certificate 38822Q00487R0S, with IPC-A-610 as the
              acceptance reference and a first-article check photographed and filed with every lot.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/rfq.html"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-[15px] font-bold text-white transition-colors hover:bg-brand-700"
            >
              Send Gerber &amp; BOM for a price
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/capabilities.html"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300/80 bg-white px-5 py-3 text-[15px] font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700"
            >
              Line limits and equipment list
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
