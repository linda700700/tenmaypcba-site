import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { ARTICLES, formatDate } from '../lib/insights';
import { TOPICS, topicSlugs } from '../data/topics';
import { imgAttrs } from '../lib/imageSize';

/*
 * Article index. The list is generated from src/content/insights/, so adding a
 * Markdown file is all it takes to publish. Nothing here is paginated: at this
 * length a single index reads better and gives every article one hop from the
 * root instead of three.
 */
export default function InsightsPage() {
  const [lead, ...rest] = ARTICLES;

  return (
    <div data-component="insights-index">
      <section className="border-b border-brand-200/50 bg-brand-50">
        <div className="mx-auto max-w-[1100px] px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
            Insights
          </div>
          <h1 className="mt-3 max-w-[760px] text-[32px] font-bold leading-[1.15] text-[#0A2A1C] sm:text-[40px] lg:text-[46px]">
            Notes from the line, not from the brochure
          </h1>
          <p className="mt-4 max-w-[680px] text-[15.5px] leading-relaxed text-slate-700">
            Process limits, quoting arithmetic and BOM problems, written by the people who
            build the boards. Where a limit exists we say where it is, including the parts
            of a job we cannot inspect.
          </p>
        </div>
      </section>

      {/* Four routes in, one per hub. The list below is an archive; these are the
          entry points, each answering a question the archive cannot. Counted from
          TOPICS rather than typed, so adding a fifth hub cannot leave this line
          claiming three again — which is what it said until now. */}
      <section className="mx-auto max-w-[1100px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-3">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#126B3F]">
            Start with a question
          </h2>
          <span className="text-[12.5px] text-slate-500">
            {ARTICLES.length} notes, grouped {TOPICS.length} ways
          </span>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t) => (
            <a
              key={t.slug}
              href={t.href}
              className="group flex flex-col border border-slate-200 p-5 transition-colors hover:border-[#126B3F]/50 hover:bg-brand-50/40"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                {topicSlugs(t).length} notes
              </div>
              <h3 className="mt-2 text-[17px] font-bold leading-snug text-slate-900 group-hover:text-[#126B3F]">
                {t.h1}
              </h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                {(t.tables && t.tables[0] ? t.tables[0].caption : t.lede).split('.')[0] + '.'}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#126B3F]">
                Open the topic
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-3">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Everything, newest first
          </h2>
        </div>
        {ARTICLES.length === 0 ? (
          <p className="text-[15px] text-slate-600">No articles published yet.</p>
        ) : (
          <>
            <a
              href={lead.href}
              className="group block border border-slate-200 p-6 transition-colors hover:border-[#126B3F]/50 hover:bg-brand-50/40 sm:p-8"
            >
              {lead.cover ? (
                <img
                  src={lead.cover}
                  {...imgAttrs(lead.cover, '(max-width: 1024px) 92vw, 780px')}
                  alt={lead.coverAlt || ''}
                  className="mb-5 w-full rounded object-cover ring-1 ring-slate-200"
                />
              ) : null}
              <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500">
                <span className="font-semibold uppercase tracking-wide text-[#126B3F]">
                  Latest
                </span>
                <span>{formatDate(lead.date)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {lead.minutes} min read
                </span>
              </div>
              <h2 className="mt-3 text-[24px] font-bold leading-snug text-slate-900 group-hover:text-[#126B3F] sm:text-[28px]">
                {lead.title}
              </h2>
              <p className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-slate-700">
                {lead.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#126B3F]">
                Read the note
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>

            {rest.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {rest.map((a) => (
                  <a
                    key={a.slug}
                    href={a.href}
                    className="group flex flex-col border border-slate-200 p-6 transition-colors hover:border-[#126B3F]/50 hover:bg-brand-50/40"
                  >
                    <div className="flex items-start gap-4">
                      {a.coverThumb || a.cover ? (
                        <img
                          src={a.coverThumb || a.cover}
                          {...imgAttrs(a.coverThumb || a.cover, '120px')}
                          alt={a.coverAlt || ''}
                          loading="lazy"
                          decoding="async"
                          className="hidden h-[62px] w-[93px] shrink-0 rounded object-cover ring-1 ring-slate-200 sm:block"
                        />
                      ) : null}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500">
                          <span>{formatDate(a.date)}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {a.minutes} min
                          </span>
                        </div>
                        <h2 className="mt-2 text-[18px] font-bold leading-snug text-slate-900 group-hover:text-[#126B3F]">
                          {a.title}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-slate-600">
                      {a.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#126B3F]">
                      Read
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <section className="border-t border-brand-200/50 bg-brand-50">
        <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2 className="text-[18px] font-bold text-[#0A2A1C]">
              Have a board that does not fit the general case?
            </h2>
            <p className="mt-1 text-[14.5px] text-slate-700">
              Send the Gerber, BOM and centroid. A DFM note and an itemised price come back in
              writing.
            </p>
          </div>
          <a
            href="/rfq.html"
            className="inline-flex shrink-0 items-center gap-2 bg-[#126B3F] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2A1C]"
          >
            Request a quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
