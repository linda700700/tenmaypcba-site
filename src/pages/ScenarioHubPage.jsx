import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
  CheckCircle2,
  MinusCircle,
  ShieldCheck,
  Table2,
  ArrowLeftRight,
  Layers,
} from 'lucide-react';
import { familyBySlug } from '../data/applicationFamilyIndex';
import { familyFacts, familyFirstHeading } from '../data/familyCards';
import { ISO_CERT, waLink, DEFAULT_WA_TEXT } from '../data/company';
import { SITE_URL, canonicalFor } from '../seo/routes';
import { articleBySlug } from '../lib/insights';
import { imgAttrs } from '../lib/imageSize';

/*
 * One vertical scenario hub, e.g. /energy-storage.
 *
 * The component is generic on purpose: the argument lives in data/scenarioHubs.js,
 * so a second hub is a data edit rather than a second 600-line page that drifts
 * from the first. What the component owns is the shape the argument has to take:
 *
 *   status panel  →  what is held, stated once, before any fit is claimed
 *   deciding table →  one row per family, restating the linked page
 *   wrong-shop table →  conditions a buyer can check themselves, as conditions
 *   quantity table →  boards per unit and batch band, read from the family records
 *   family cards  →  the pages this hub is an index over
 *   visible FAQ   →  the same array that feeds the FAQPage node
 *
 * Every visible string comes from the hub record — headings, the sidebar
 * question list, the send list and the FAQ heading included. Nothing sector
 * specific is typed into this file, so a second hub cannot inherit a sentence
 * that belongs to the first.
 *
 * Two rules the markup follows, both inherited from the defence index:
 *
 *  1. The batch band and boards-per-unit cells are read from familyFacts(), not
 *     retyped. A hub that disagrees with the page it links to is worse than no
 *     hub.
 *  2. The visible FAQ and the FAQPage node come from one array, so the markup
 *     can never claim a question the page does not show.
 */

function CollectionJsonLd({ hub }) {
  const url = canonicalFor(hub.slug ? `/${hub.slug}` : '');
  const members = hub.members.map((s) => familyBySlug(s)).filter(Boolean);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: hub.h1,
    description: hub.lede,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: { '@type': 'Thing', name: hub.kicker },
    hasPart: members.map((f) => ({
      '@type': 'WebPage',
      '@id': canonicalFor(`/applications/${f.slug}`),
      url: canonicalFor(`/applications/${f.slug}`),
      name: f.name,
      description: f.lede,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function FaqJsonLd({ hub }) {
  const url = canonicalFor(`/${hub.slug}`);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: hub.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* A fact cell by label, so the quantity table follows the family record even
 * when the wording of a label is edited there. */
function factOf(slug, pattern) {
  const row = familyFacts(slug).find(([k]) => pattern.test(k));
  return row ? row[1] : '';
}

/* The last column is the process character of a family, and families name that
 * row differently — Characteristic, Largest board, Power stage, Coating. Taking
 * the first label that matches leaves a silently blank cell on any family whose
 * wording is not the one assumed, so the candidates are tried in order. */
const CHARACTER_LABELS = [/characteristic/i, /largest board/i, /power stage/i, /coating/i];

function characterOf(slug) {
  for (const pattern of CHARACTER_LABELS) {
    const value = factOf(slug, pattern);
    if (value) return value;
  }
  return '';
}

function Cell({ children, className = '' }) {
  return <td className={`py-3 pr-4 align-top text-slate-700 ${className}`}>{children}</td>;
}

export default function ScenarioHubPage({ hub }) {
  if (!hub) throw new Error('ScenarioHubPage rendered without a hub definition');

  const members = hub.members.map((s) => familyBySlug(s)).filter(Boolean);

  return (
    <div data-component="scenario-hub-page" data-hub={hub.slug}>
      <CollectionJsonLd hub={hub} />
      <FaqJsonLd hub={hub} />

      {/* hero */}
      <section className="relative isolate overflow-hidden bg-brand-900 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="relative mx-auto max-w-[1240px] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16">
          <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-brand-200">
            <a href="/" className="hover:text-white">Home</a>
            <ChevronRight className="h-3.5 w-3.5 text-brand-400" />
            <a href="/applications.html" className="hover:text-white">Applications</a>
            <ChevronRight className="h-3.5 w-3.5 text-brand-400" />
            <span className="text-white">{hub.kicker}</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-brand-300">
                {hub.kicker}
              </div>
              <h1 className="mt-2 max-w-[780px] text-[30px] font-bold leading-[1.14] tracking-[-0.02em] text-white sm:text-[42px]">
                {hub.h1}
              </h1>
              <p className="mt-4 max-w-[660px] text-[16px] leading-relaxed text-brand-100">
                {hub.lede}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="/rfq.html"
                  className="inline-flex items-center justify-center gap-2 rounded bg-brand-500 px-6 py-3.5 text-[15.5px] font-bold text-white transition-colors hover:bg-brand-400"
                >
                  Send files for a quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={waLink(DEFAULT_WA_TEXT)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded border border-white/35 px-5 py-3.5 text-[15.5px] font-semibold text-white transition-colors hover:border-white/70"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask about a board
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-5">
                <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-300">
                  <ShieldCheck className="h-4 w-4" />
                  {`${hub.standards.length} status lines`}
                </div>
                <ul className="mt-4 space-y-3">
                  {hub.standards.map((s) => (
                    <li key={s.standard} className="flex items-start gap-2.5">
                      {s.held ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      )}
                      <div>
                        <div className="text-[14.5px] font-bold text-white">{s.standard}</div>
                        <div className="text-[12.5px] leading-snug text-brand-200">
                          {s.held ? 'Held' : 'Not held'}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-white/10 pt-3 text-[12.5px] leading-snug text-brand-200">
                  Exact wording and evidence are in the table below. Nothing on this page claims a
                  standard that is not on this list.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the argument */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-9 lg:col-span-8">
              <section>
                <h2 className="text-[22px] font-bold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
                  {hub.intro.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[16px] leading-[1.75] text-slate-700">
                  {hub.intro.paras.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500">
                  <span>Certificate on file:</span>
                  <span className="font-mono text-slate-700">{ISO_CERT.number}</span>
                  <span className="text-slate-300">·</span>
                  <a href="/company.html" className="font-semibold text-brand-700 hover:underline">
                    Company record and licence
                  </a>
                </p>
              </section>

              {/* table 1 — the deciding step, per family */}
              <figure>
                {/* A real h2 for anything that reads the outline: the small
                    uppercase line below is the visual label, not the heading,
                    and a table with no heading above it is a table an answer
                    engine has to guess the subject of. */}
                <h2 className="sr-only">
                  {`Each of the ${hub.deciding.length} families, the step that decides the job, and what stays with the buyer`}
                </h2>
                <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-700">
                  <Table2 className="h-4 w-4" />
                  {`${hub.deciding.length} families, ${hub.deciding.length} different deciding steps`}
                </div>
                <div className="-mx-4 mt-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                  <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
                    <caption className="sr-only">
                      Each board family in this sector, the step that decides the job, what is done
                      on this floor, and what stays with the buyer
                    </caption>
                    <thead>
                      <tr className="border-b-2 border-[#126B3F]/30">
                        <th scope="col" className="py-2.5 pr-4 font-bold text-slate-900">Family</th>
                        <th scope="col" className="py-2.5 pr-4 font-bold text-slate-900">The step that decides the job</th>
                        <th scope="col" className="py-2.5 pr-4 font-bold text-slate-900">What is done here</th>
                        <th scope="col" className="py-2.5 font-bold text-slate-900">What stays with you</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hub.deciding.map((row) => {
                        const f = familyBySlug(row.slug);
                        return (
                          <tr key={row.slug} className="border-b border-slate-200 align-top">
                            <td className="py-3 pr-4">
                              <a
                                href={`/applications/${row.slug}.html`}
                                className="font-semibold text-brand-700 hover:underline"
                              >
                                {f ? f.cardName : row.slug}
                              </a>
                            </td>
                            <Cell>{row.deciding}</Cell>
                            <Cell>{row.here}</Cell>
                            <Cell className="!pr-0">{row.yours}</Cell>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
                  Each row restates the linked family page. The right-hand column is the part no
                  assembler takes on, whichever shop you choose.
                </figcaption>
              </figure>

              {/* table 2 — wrong shop, as conditions */}
              <figure>
                <h2 className="sr-only">
                  {`${hub.wrongShop.length} programme conditions that put a build outside this floor`}
                </h2>
                <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-amber-700">
                  <MinusCircle className="h-4 w-4" />
                  {`${hub.wrongShop.length} conditions that put a programme outside this floor`}
                </div>
                <div className="-mx-4 mt-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                  <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
                     <caption className="sr-only">
                       {hub.wrongShopCaption ||
                         'Conditions a programme can be checked against before a quote is requested'}
                     </caption>
                    <thead>
                      <tr className="border-b-2 border-amber-500/40">
                        <th scope="col" className="py-2.5 pr-4 font-bold text-slate-900">If your programme says…</th>
                        <th scope="col" className="py-2.5 pr-4 font-bold text-slate-900">…it needs</th>
                        <th scope="col" className="py-2.5 font-bold text-slate-900">Where that sits</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hub.wrongShop.map((row) => (
                        <tr key={row.condition} className="border-b border-slate-200 align-top">
                          <td className="py-3 pr-4 font-semibold text-slate-900">{row.condition}</td>
                          <Cell>{row.needs}</Cell>
                          <Cell className="!pr-0">{row.here}</Cell>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
                  Read this as a self-check: if none of the rows applies, keep reading. If none of the rows applies, the
                  question that decides the quote is process fit — and that is a conversation this
                  floor can have immediately.
                </figcaption>
              </figure>

              {/* table 3 — boards per unit and batch band, read from the records */}
              <figure>
                <h2 className="sr-only">{hub.quantity.heading}</h2>
                <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-600">
                  <Layers className="h-4 w-4" />
                  {hub.quantity.heading}
                </div>
                <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.7] text-slate-600">
                  {hub.quantity.lede}
                </p>
                <div className="-mx-4 mt-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                  <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
                    <caption className="sr-only">
                      Boards per unit, stated batch band and process character for each family,
                      taken from the family pages
                    </caption>
                    <thead>
                      <tr className="border-b-2 border-slate-300">
                        {hub.quantity.columns.map((c, i) => (
                          <th
                            key={c}
                            scope="col"
                            className={`py-2.5 font-bold text-slate-900 ${i === 0 ? 'pr-4' : 'pr-4'} ${i === hub.quantity.columns.length - 1 ? '!pr-0' : ''}`}
                          >
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {hub.members.map((slug) => {
                        const f = familyBySlug(slug);
                        if (!f) return null;
                        return (
                          <tr key={slug} className="border-b border-slate-200 align-top">
                            <td className="py-3 pr-4">
                              <a
                                href={`/applications/${slug}.html`}
                                className="font-semibold text-brand-700 hover:underline"
                              >
                                {f.cardName}
                              </a>
                            </td>
                            <Cell>{factOf(slug, /boards per unit/i)}</Cell>
                            <Cell>{factOf(slug, /batch/i)}</Cell>
                            <Cell className="!pr-0">{characterOf(slug)}</Cell>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <figcaption className="mt-3 text-[13px] leading-relaxed text-slate-500">
                  Every cell is the figure stated on the linked family page; nothing here is a
                  second set of numbers to keep in step. The smallest batch on any family is fifty
                  pieces, and a standard build is three working days from kitted parts.
                </figcaption>
              </figure>

              <section>
                <h2 className="text-[22px] font-bold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
                  {hub.closing.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[16px] leading-[1.75] text-slate-700">
                  {hub.closing.paras.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </section>

              {/* family cards */}
              <section>
                <h2 className="text-[22px] font-bold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
                  {`The ${members.length} families, each with its own page`}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {members.map((f) => (
                    <a
                      key={f.slug}
                      href={`/applications/${f.slug}.html`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-brand-200/60 bg-white transition-shadow hover:shadow-[0_18px_44px_-30px_rgba(10,61,38,0.6)]"
                    >
                      <span className="block aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img
                          src={f.image}
                          {...imgAttrs(f.image, '(max-width: 640px) 100vw, 360px')}
                          alt={f.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </span>
                      <span className="flex flex-1 flex-col p-4">
                        <span className="text-[15.5px] font-bold leading-snug text-slate-900">
                          {f.name}
                        </span>
                        <span className="mt-1.5 flex-1 text-[13.5px] leading-snug text-slate-600">
                          {familyFirstHeading(f.slug) || f.keyword}
                        </span>
                        <span className="mt-3 block font-mono text-[11px] uppercase tracking-[0.09em] text-slate-500">
                          {familyFacts(f.slug)[1] ? `Batch ${familyFacts(f.slug)[1][1]}` : ''}
                        </span>
                        <span className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-bold text-brand-700">
                          Read the page
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </section>

              {/* notes */}
              <section>
                <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-700">
                  <ArrowLeftRight className="h-4 w-4" />
                  {`${hub.notes.length} notes that apply to all of them`}
                </div>
                <ul className="mt-4">
                  {hub.notes.map(([slug, why]) => {
                    const a = articleBySlug(slug);
                    if (!a) return null;
                    return (
                      <li key={slug} className="border-t border-slate-200 py-4 first:border-t-0 first:pt-0">
                        <a href={a.href} className="group block">
                          <h3 className="text-[16.5px] font-semibold leading-snug text-slate-900 group-hover:text-[#126B3F]">
                            {a.title}
                          </h3>
                          <p className="mt-1 text-[14px] leading-relaxed text-slate-600">{why}</p>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-[150px]">
                <div className="rounded-xl border border-brand-200/60 bg-slate-50 p-5">
                  <h2 className="text-[15px] font-bold text-slate-900">
                    {hub.sidebarHeading || 'Programme questions, in order'}
                  </h2>
                  <ol className="mt-3 space-y-3">
                    {hub.questions.map((q, i) => (
                      <li key={q} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-700 font-mono text-[11px] font-bold text-white">
                          {i + 1}
                        </span>
                        {q}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl bg-brand-900 p-6 text-white">
                  <div className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brand-300">
                    What to send
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {hub.sendList.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-[14.5px] leading-snug text-brand-50">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/rfq.html"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded bg-brand-500 px-4 py-3 text-[15px] font-bold text-white transition-colors hover:bg-brand-400"
                  >
                    Send the pack
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="mt-3 text-[12.5px] leading-snug text-brand-200">
                    A written DFM answer comes back inside one working day. Nothing is cut before you
                    approve it.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* visible FAQ — the same array feeds the FAQPage markup */}
      <section className="border-y border-brand-200/50 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[24px] font-bold tracking-tight text-slate-900 sm:text-[28px]">
            {hub.faqHeading || 'The questions this programme asks first'}
          </h2>
          <div className="mt-6 space-y-3">
            {hub.faq.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-brand-200/60 bg-white px-5 py-4"
                open={false}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15.5px] font-bold text-slate-900">
                  {f.q}
                  <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* up-links */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-[14.5px]">
            {hub.up.map((u, i) => (
              <React.Fragment key={u.href}>
                {i > 0 ? <span className="text-slate-300">·</span> : null}
                <a href={u.href} className="font-bold text-brand-700 hover:underline">
                  {u.label}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
