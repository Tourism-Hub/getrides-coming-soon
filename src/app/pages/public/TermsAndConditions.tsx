import React from 'react';
import { useTranslation } from 'react-i18next';

interface Step {
  label: string;
  desc: string;
}

interface Subsection {
  title: string;
  content?: string;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
}

interface Section {
  id: string;
  title: string;
  content?: string;
  bullets?: string[];
  steps?: Step[];
  warning?: string;
  note?: string;
  subsections?: Subsection[];
}

export default function TermsAndConditions() {
  const { t } = useTranslation('landing');

  const SECTIONS: Section[] = [
    { id: '1', title: t('termsPage.s1title'), content: t('termsPage.s1content') },
    {
      id: '2',
      title: t('termsPage.s2title'),
      content: t('termsPage.s2content'),
      bullets: t('termsPage.s2bullets', { returnObjects: true }) as string[],
    },
    {
      id: '3',
      title: t('termsPage.s3title'),
      subsections: [
        { title: t('termsPage.s31title'), content: t('termsPage.s31content') },
        { title: t('termsPage.s32title'), content: t('termsPage.s32content') },
      ],
    },
    {
      id: '4',
      title: t('termsPage.s4title'),
      content: t('termsPage.s4content'),
      steps: t('termsPage.s4steps', { returnObjects: true }) as Step[],
    },
    {
      id: '5',
      title: t('termsPage.s5title'),
      bullets: t('termsPage.s5bullets', { returnObjects: true }) as string[],
    },
    {
      id: '6',
      title: t('termsPage.s6title'),
      bullets: t('termsPage.s6bullets', { returnObjects: true }) as string[],
    },
    {
      id: '7',
      title: t('termsPage.s7title'),
      subsections: [
        {
          title: t('termsPage.s71title'),
          table: {
            headers: t('termsPage.s71tableHeaders', { returnObjects: true }) as string[],
            rows: t('termsPage.s71tableRows', { returnObjects: true }) as string[][],
          },
        },
        {
          title: t('termsPage.s72title'),
          content: t('termsPage.s72content'),
          bullets: t('termsPage.s72bullets', { returnObjects: true }) as string[],
        },
      ],
    },
    { id: '8', title: t('termsPage.s8title'), content: t('termsPage.s8content') },
    {
      id: '9',
      title: t('termsPage.s9title'),
      content: t('termsPage.s9content'),
      bullets: t('termsPage.s9bullets', { returnObjects: true }) as string[],
      warning: t('termsPage.s9warning'),
    },
    {
      id: '10',
      title: t('termsPage.s10title'),
      content: t('termsPage.s10content'),
      bullets: t('termsPage.s10bullets', { returnObjects: true }) as string[],
      note: t('termsPage.s10note'),
    },
    {
      id: '11',
      title: t('termsPage.s11title'),
      bullets: t('termsPage.s11bullets', { returnObjects: true }) as string[],
    },
    {
      id: '12',
      title: t('termsPage.s12title'),
      content: t('termsPage.s12content'),
      bullets: t('termsPage.s12bullets', { returnObjects: true }) as string[],
    },
    { id: '13', title: t('termsPage.s13title'), content: t('termsPage.s13content') },
    { id: '14', title: t('termsPage.s14title'), content: t('termsPage.s14content') },
    { id: '15', title: t('termsPage.s15title'), content: t('termsPage.s15content') },
    { id: '16', title: t('termsPage.s16title'), content: t('termsPage.s16content') },
  ];

  return (
    <main className="pt-20 min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2361DD]/10 text-[#2361DD] text-xs font-bold uppercase tracking-widest mb-5">
            {t('termsPage.badge')}
          </span>
          <h1 className="text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-tight mb-4">
            {t('termsPage.title')}
          </h1>
          <p className="text-slate-400 text-sm">{t('termsPage.lastUpdated')}</p>
          <p className="text-slate-500 leading-relaxed mt-4 max-w-2xl">{t('termsPage.intro')}</p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
        <div className="bg-[#F4F7FF] rounded-2xl p-6 lg:p-8">
          <h2 className="text-xs font-black text-[#2361DD] uppercase tracking-widest mb-4">
            {t('termsPage.tocTitle')}
          </h2>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#section-${s.id}`}
                  className="text-sm text-slate-600 hover:text-[#2361DD] transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sections */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 pb-20 flex flex-col gap-10">
        {SECTIONS.map((s) => (
          <div
            key={s.id}
            id={`section-${s.id}`}
            className="border-t border-slate-100 pt-8 scroll-mt-24"
          >
            <h2 className="text-lg font-black text-[#0B1F3A] mb-4">{s.title}</h2>

            {s.content && <p className="text-slate-600 leading-relaxed mb-4">{s.content}</p>}

            {s.bullets && (
              <ul className="flex flex-col gap-2 mb-4">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2361DD] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {s.steps && (
              <ol className="flex flex-col gap-3 mb-4">
                {s.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-6 h-6 rounded-full bg-[#2361DD]/10 text-[#2361DD] text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-semibold text-[#0B1F3A]">{step.label}:</span>{' '}
                      {step.desc}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {s.warning && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-100 mt-2">
                <span className="text-amber-500 font-black text-sm shrink-0">⚠</span>
                <p className="text-sm text-amber-800">{s.warning}</p>
              </div>
            )}

            {s.note && <p className="text-xs text-slate-400 italic mt-3">{s.note}</p>}

            {s.subsections?.map((sub, si) => (
              <div key={si} className="mt-6">
                <h3 className="text-sm font-black text-[#0B1F3A] mb-3">{sub.title}</h3>
                {sub.content && (
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">{sub.content}</p>
                )}
                {sub.bullets && (
                  <ul className="flex flex-col gap-2 mb-3">
                    {sub.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-3 text-sm text-slate-600">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2361DD] shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sub.table && (
                  <div className="overflow-x-auto mt-2">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50">
                          {sub.table.headers.map((h, hi) => (
                            <th
                              key={hi}
                              className="text-left px-4 py-3 text-xs font-black text-[#0B1F3A] uppercase tracking-wider border-b border-slate-200"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sub.table.rows.map((row, ri) => (
                          <tr key={ri} className="border-b border-slate-100 hover:bg-slate-50/50">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-3 text-slate-600">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </section>
    </main>
  );
}
