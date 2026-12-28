import React from 'react';
import { ArrowLeft, ArrowRight, Mail, MessageCircle, FileCheck2 } from 'lucide-react';
import { COMPANY, waLink, DEFAULT_WA_TEXT } from '../data/company';
import { FOUNDER } from '../data/people';
import { imgAttrs } from '../lib/imageSize';

/*
 * /team — the person record.
 *
 * One page, one person, and the same reasoning as /company: state the fields a
 * third party can check, in the order they check them, and stop where the record
 * stops.
 *
 * Why this page exists at all: every note on the site is signed by the same
 * person, and until now that signature was a string in a byline with nothing
 * behind it. An answer engine that finds an author name with no page, no
 * footprint and no role treats the authorship as decoration. The Person node in
 * JSON-LD already carried the @id; this page gives it a URL.
 *
 * Two things are deliberately absent. There is no portrait, because the only
 * photographs available show machinery and boards, and a stock face next to a
 * real name is the one thing worse than no face. There is no first-person
 * narrative, because a biography written by someone else is not a source. Both
 * belong here when the material exists.
 */

const recordRows = [
  ['Name on the business card', 'Debin Qin', 'Quotations, invoices, this site'],
  ['Name on the business license', '秦德斌 (Qin Debin)', 'Business license'],
  ['Role', FOUNDER.jobTitle, 'Organization record'],
  ['Recorded as', 'Legal representative', 'Business license'],
  ['Years in the trade', 'Twenty years in PCB assembly and electronics manufacturing', 'Stated here, not audited'],
  ['Based', `${COMPANY.city}, ${COMPANY.region}, China`, 'Company record'],
  ['Working on', 'SMT assembly, through-hole assembly, conformal coating, electronics manufacturing services', 'Organization record'],
];

const signedNotes = [
  {
    href: '/insights/pcba-supplier-audit-checklist.html',
    title: 'How to audit a PCBA supplier in China without visiting the factory',
    why: 'The five documents to read before the building, starting with the one mismatch that identifies a trading company.',
  },
  {
    href: '/insights/four-clocks-in-a-pcba-lead-time.html',
    title: 'The four clocks inside a PCBA lead time',
    why: 'Build, material, engineering and transit, and why a single quoted number hides the one that slips.',
  },
  {
    href: '/insights/what-aoi-xray-cannot-catch.html',
    title: 'What SPI, AOI and X-ray can catch — and what they cannot',
    why: 'Three inspection stations covering three different moments, and the defects that pass all of them.',
  },
  {
    href: '/insights/counterfeit-parts-and-cmrt.html',
    title: 'A counterfeit part passes incoming inspection, and the paper decides it before that',
    why: 'What incoming quality control can prove about a reel, and why provenance is settled by the purchasing channel.',
  },
  {
    href: '/insights/pcba-since-2008.html',
    title: 'PCBA since 2008: what a founding date proves, and what it does not',
    why: 'The company record behind the claim, and the two stale listings that contradict it.',
  },
  {
    href: '/insights/what-is-pcba.html',
    title: 'What is PCBA? PCB vs PCBA, and what the extra letter buys you',
    why: 'The distinction this shop depends on: bare boards are bought in, assembly happens on the floor.',
  },
];

export default function TeamPage() {
  return (
    <div className="bg-white" data-component="team">
      {/* Header */}
      <div className="border-b border-slate-100 bg-brand-50/60">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-700 hover:text-brand-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to tenmaypcba.com
          </a>
          <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[34px]">
            {FOUNDER.name}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            {FOUNDER.jobTitle} of {COMPANY.shortName}. Every note published on this site carries his
            name, so this page is where that name is defined: what the license prints, what the
            business card prints, and which notes he has signed.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        {/* Record */}
        <section className="mt-10">
          <h2 className="text-[19px] font-bold leading-snug text-slate-900">The record</h2>
          <div className="mt-4 overflow-hidden border border-slate-200">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="bg-slate-50 text-[12px] uppercase tracking-wide text-slate-500">
                  <th className="px-4 py-2.5 font-semibold">Field</th>
                  <th className="px-4 py-2.5 font-semibold">Value</th>
                  <th className="px-4 py-2.5 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {recordRows.map(([field, value, source]) => (
                  <tr key={field} className="border-t border-slate-100 align-top">
                    <td className="px-4 py-3 font-medium text-slate-900">{field}</td>
                    <td className="px-4 py-3 text-slate-700">{value}</td>
                    <td className="px-4 py-3 text-slate-500">{source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Name forms */}
        <section className="mt-10">
          <h2 className="text-[19px] font-bold leading-snug text-slate-900">
            Why the name appears in two orders
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600">
            <p>
              Buyers outside China write the given name first, so the byline reads Debin Qin. The
              license prints the same person in Chinese order, family name first: 秦德斌.
            </p>
            <p>
              The one field on this page a third party can check without asking us is the legal
              representative. It is printed on the business license, and the license resolves from
              the unified social credit code {COMPANY.creditCode}, which is published on the{' '}
              <a href="/company.html" className="font-semibold text-brand-700 hover:underline">
                company record
              </a>
              . That is the same code used to check the ISO 9001 certificate, so the person and the
              certificate hang off one identifier rather than two claims.
            </p>
          </div>
        </section>

        {/* Signed notes */}
        <section className="mt-10">
          <h2 className="text-[19px] font-bold leading-snug text-slate-900">What he has signed</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Six of the notes on this site, chosen because each one states a limit rather than a
            capability.
          </p>
          <ul className="mt-4 space-y-3">
            {signedNotes.map((note) => (
              <li key={note.href} className="border-l-2 border-brand-200 pl-4">
                <a
                  href={note.href}
                  className="text-[15px] font-semibold text-slate-900 hover:text-brand-700 hover:underline"
                >
                  {note.title}
                </a>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{note.why}</p>
              </li>
            ))}
          </ul>
          <a
            href="/insights.html"
            className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-700 hover:text-brand-800"
          >
            All notes <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Who answers */}
        <section className="mt-10">
          <h2 className="text-[19px] font-bold leading-snug text-slate-900">
            Who answers when you write
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            Two people read the enquiries. Debin Qin signs the technical notes on this site, because
            the twenty years in them are his. Linda Qin handles overseas correspondence and the
            writing done for trade publications: second generation in the business, and usually the
            person who answers a first email.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            If a note here is signed by one of them and the reply arrives from the other, that is the
            division of labour rather than a discrepancy. The engineering judgement is his. The
            conversation is hers.
          </p>
        </section>

        {/* Where the record stops */}
        <section className="mt-10">
          <h2 className="text-[19px] font-bold leading-snug text-slate-900">
            Where this page stops
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600">
            <p>
              One engineer is named on this site because one person can stand behind the process
              limits, the quotation structure and the failure modes. A second byline appears here
              when there is a second engineer whose work can be checked the same way. Until then the
              byline on every note points at the same person, and the section above says who answers
              the email when it is not him.
            </p>
          </div>
          <figure className="mt-6">
            <img
              src="/assets/images/hero-line-aisle.webp"
              alt="Aisle between the SMT lines at the Shenzhen plant, with feeder carts staged for the next changeover"
              className="w-full border border-slate-200 object-cover"
              loading="lazy"
              {...imgAttrs('/assets/images/hero-line-aisle.webp', '(max-width: 768px) 92vw, 720px')}
            />
            <figcaption className="mt-2 text-[12.5px] leading-relaxed text-slate-500">
              The floor, one site in {COMPANY.city}: eight Yamaha YSM20 / YSM10 lines, 5,000,000
              placement points a day.
            </figcaption>
          </figure>
        </section>

        {/* Contact */}
        <section className="mt-10 border-t border-slate-200 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[16px] font-bold text-slate-900">
                {FOUNDER.name} ({FOUNDER.alternateName[0]}), {FOUNDER.jobTitle}, {COMPANY.shortName}
              </div>
              <p className="mt-1 text-[14px] text-slate-600">
                Questions on any note go to the same inbox as quotations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={waLink(DEFAULT_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 bg-[#126B3F] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2A1C]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="/rfq.html"
                className="inline-flex shrink-0 items-center gap-2 border border-slate-300 px-5 py-2.5 text-[14px] font-semibold text-slate-900 transition-colors hover:border-brand-400"
              >
                <FileCheck2 className="h-4 w-4" />
                Send files
              </a>
            </div>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[13.5px] text-slate-600">
            <Mail className="h-4 w-4 text-slate-400" />
            <a href={`mailto:${COMPANY.email}`} className="font-medium text-slate-700 hover:underline">
              {COMPANY.email}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
