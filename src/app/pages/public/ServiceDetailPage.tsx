import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowRight, ArrowLeft, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getServiceBySlug } from '../../lib/servicesData';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation('landing');

  // Scroll to top whenever this page mounts or the slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const service = getServiceBySlug(slug ?? '');

  // ── Unknown slug fallback ──────────────────────────────────────────────────────
  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-white">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-6 text-3xl">
          🚫
        </div>
        <h2 className="text-2xl font-extrabold text-[#0B1F3A] mb-3">Service not found</h2>
        <p className="text-slate-400 text-sm mb-8 max-w-xs">
          We couldn't find the service you're looking for. It may have been moved or removed.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#2361DD] text-white rounded-2xl text-sm font-bold hover:bg-[#1f56c4] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    );
  }

  const title = t(`services.${service.key}.title`);
  const desc = t(`services.${service.key}.desc`);
  const detail = t(`services.${service.key}.detail`);

  return (
    <div className="bg-white">
      {/* ── Cinematic Hero ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-[75vh] flex items-end bg-[#0B1F3A] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img src={service.image} alt={title} className="w-full h-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto w-full px-4 lg:px-8 pb-16 pt-32">
          {/* Category badge */}
          <div className="inline-flex items-center gap-2 bg-[#2361DD]/25 border border-[#2361DD]/40 rounded-full px-4 py-1.5 mb-5">
            <MapPin size={12} className="text-[#2361DD]" />
            <span className="text-white text-[11px] font-bold uppercase tracking-wider">
              {t('services.overline')}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
            {title}
          </h1>

          {/* Short description */}
          <p className="text-white/75 text-base md:text-lg max-w-2xl leading-relaxed font-light mb-10">
            {desc}
          </p>

          {/* CTA — routes to the landing page Contact section */}
          <Link
            to="/"
            state={{ scrollTo: 'faq' }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#00C853] hover:bg-[#00b048] text-white rounded-2xl text-base font-bold shadow-[0_6px_20px_rgba(0,200,83,0.35)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{t('nav.contact')}</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ── Detail Content ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            {/* Long description */}
            <div className="lg:col-span-2">
              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#2361DD] mb-4">
                About This Service
              </p>
              <p className="text-slate-600 text-base leading-relaxed">{detail}</p>
            </div>

            {/* Trust sidebar */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: <ShieldCheck size={18} className="text-[#2361DD]" />,
                  title: 'Verified Drivers',
                  desc: 'Every driver manually audited before approval.',
                },
                {
                  icon: <ShieldCheck size={18} className="text-[#2361DD]" />,
                  title: 'Secure Payments',
                  desc: 'Funds held in escrow until trip completes.',
                },
                {
                  icon: <ShieldCheck size={18} className="text-[#2361DD]" />,
                  title: 'No Prepayment',
                  desc: 'Receive bids before committing to any booking.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#2361DD]/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#0B1F3A]">{item.title}</p>
                    <p className="text-[11px] text-slate-400 font-light mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}

              <Link
                to="/"
                state={{ scrollTo: 'faq' }}
                className="w-full py-4 bg-[#2361DD] hover:bg-[#1f56c4] text-white rounded-2xl text-sm font-bold transition-colors shadow-[0_4px_18px_rgba(35,97,221,0.25)] text-center"
              >
                {t('nav.contact')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
