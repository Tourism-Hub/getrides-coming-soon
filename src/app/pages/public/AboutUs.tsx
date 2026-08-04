import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, Globe, ShieldCheck, Star, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WHY_ICONS = [
  <Star size={20} />,
  <ShieldCheck size={20} />,
  <CheckCircle2 size={20} />,
  <ArrowRight size={20} />,
  <Globe size={20} />,
  <Users size={20} />,
];

export default function AboutUs() {
  const { t } = useTranslation('landing');

  const services = t('aboutPage.services', { returnObjects: true }) as string[];
  const whyItems = t('aboutPage.whyItems', { returnObjects: true }) as string[];

  const missionItems = [
    { who: t('aboutPage.missionItem1Who'), get: t('aboutPage.missionItem1Get') },
    { who: t('aboutPage.missionItem2Who'), get: t('aboutPage.missionItem2Get') },
    { who: t('aboutPage.missionItem3Who'), get: t('aboutPage.missionItem3Get') },
  ];

  return (
    <main className="pt-20 min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-white border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2361DD]/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2361DD]/10 text-[#2361DD] text-xs font-bold uppercase tracking-widest mb-6">
            {t('aboutPage.heroBadge')}
          </span>
          <h1 className="text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-tight mb-6">
            {t('aboutPage.heroHeading').replace('GetRides.co', '')}
            <span className="text-[#2361DD]">GetRides.co</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {t('aboutPage.heroSubtitle')}
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl lg:text-3xl font-black text-[#0B1F3A] mb-4">
              {t('aboutPage.missionTitle')}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">{t('aboutPage.missionP1')}</p>
            <p className="text-slate-600 leading-relaxed">{t('aboutPage.missionP2')}</p>
          </div>
          <div className="bg-[#F4F7FF] rounded-3xl p-8">
            <h3 className="text-sm font-black text-[#2361DD] uppercase tracking-widest mb-5">
              {t('aboutPage.missionCardTitle')}
            </h3>
            <ul className="flex flex-col gap-4">
              {missionItems.map((item) => (
                <li key={item.who} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#2361DD] mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">
                    <span className="font-bold text-[#0B1F3A]">{item.who}</span> — {item.get}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-black text-[#0B1F3A] mb-2 text-center">
            {t('aboutPage.servicesTitle')}
          </h2>
          <p className="text-slate-500 text-center mb-10">{t('aboutPage.servicesSubtitle')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((service) => (
              <span
                key={service}
                className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-semibold text-[#0B1F3A] shadow-sm"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <h2 className="text-2xl lg:text-3xl font-black text-[#0B1F3A] mb-2 text-center">
          {t('aboutPage.whyTitle')}
        </h2>
        <p className="text-slate-500 text-center mb-10">{t('aboutPage.whySubtitle')}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyItems.map((text, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="w-9 h-9 rounded-xl bg-[#2361DD]/10 text-[#2361DD] flex items-center justify-center shrink-0">
                {WHY_ICONS[i]}
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section className="bg-white border-t border-slate-100 py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-black text-[#0B1F3A] mb-4">
            {t('aboutPage.visionTitle')}
          </h2>
          <p className="text-slate-600 leading-relaxed mb-8">{t('aboutPage.visionP1')}</p>
          <p className="text-slate-400 text-sm mb-10">{t('aboutPage.visionP2')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth/register/client"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2361DD] hover:bg-[#1a4fbf] text-white rounded-xl text-sm font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>{t('aboutPage.bookRide')}</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/auth/register/driver"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-[#0B1F3A]/20 text-[#0B1F3A] rounded-xl text-sm font-bold hover:bg-[#0B1F3A]/5 transition-all duration-300"
            >
              {t('aboutPage.becomeDriver')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
