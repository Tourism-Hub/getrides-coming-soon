// ─── GET RIDES — Public Marketing Landing Page (static / coming-soon) ─────────────
// Static, no-backend variant. The interactive booking widget and all login /
// register flows have been removed. CTAs that previously started a booking or
// auth flow now scroll to the Contact section (#faq).
// Brand Colors:
// - Primary Blue:  #2361DD
// - Dark Blue:     #0B1F3A
// - Green CTA:     #00C853
// - White:         #FFFFFF
// ──────────────────────────────────────────────────────────────────────────────────
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router';
import {
  MapPin,
  ArrowRight,
  Star,
  ShieldCheck,
  Check,
  Globe,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Bell,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { VehicleIcon } from '../components/shared/VehicleIcon';
import { type VehicleType, VEHICLE_CAPACITY } from '../lib/vehicleConfig';
import { PublicNavbar } from '../components/landing/PublicNavbar';
import { PublicFooter } from '../components/landing/PublicFooter';
import { SERVICES } from '../lib/servicesData';

// ─── Constants ───────────────────────────────────────────────────────────────────
const CINEMATIC_HERO_IMAGE = '/images/landing/cinematic_airport_pickup.png';
const CINEMATIC_HERO_IMAGE_MOBILE = '/images/landing/cinematic_airport_pickup_mobile.png';

// Scrolls smoothly to the Contact / FAQ section on the landing page.
function scrollToContact() {
  document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
}

// Launch target — 7 September 2026, 10:00 AM (viewer's local time).
// Parsed without a timezone suffix, so it resolves to 10 AM wall-clock for
// each visitor. Append e.g. '+05:30' to pin it to a fixed timezone instead.
const LAUNCH_DATE = new Date('2026-09-07T10:00:00');

const FLEET_TYPES: VehicleType[] = [
  'MINI_CAR',
  'MINI_VAN',
  'SEDAN_CAR',
  'HATCHBACK',
  'SUV',
  'FLAT_ROOF_VAN',
  'LONG_HIGH_ROOF_VAN',
  'BUS',
  'SUPER_LUXURY',
];

const REVIEWS_DATA = [
  { key: 'review1', flag: '🇬🇧' },
  { key: 'review2', flag: '🇳🇬' },
  { key: 'review3', flag: '🇺🇸' },
];

const WHY_CHOOSE_KEYS = [
  'compareDrivers',
  'verifiedInsured',
  'globalExpansion',
  'airportPickups',
  'tourRentals',
  'secureEscrow',
] as const;

const WHY_CHOOSE_ICONS = [
  <svg
    key="0"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>,
  <svg
    key="1"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>,
  <svg
    key="2"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
    />
  </svg>,
  <svg
    key="3"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>,
  <svg
    key="4"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>,
  <svg
    key="5"
    className="w-6 h-6 text-[#2361DD]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>,
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    stepKey: 'step1',
    icon: (
      <svg
        className="w-10 h-10 text-[#2361DD]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
        />
      </svg>
    ),
  },
  {
    step: '02',
    stepKey: 'step2',
    icon: (
      <svg
        className="w-10 h-10 text-[#2361DD]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 00-2 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    step: '03',
    stepKey: 'step3',
    icon: (
      <svg
        className="w-10 h-10 text-[#2361DD]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
];

// ─── Shared Components ────────────────────────────────────────────────────────────
function SectionHeader({
  overline,
  headline,
  sub,
  center = false,
  light = false,
}: {
  overline: string;
  headline: string;
  sub?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn('mb-12 lg:mb-16', center && 'text-center')}>
      <p
        className={cn(
          'text-xs font-bold uppercase tracking-[4px] mb-3.5',
          light ? 'text-[#2361DD]' : 'text-[#2361DD]'
        )}
      >
        {overline}
      </p>
      <h2
        className={cn(
          'text-3xl md:text-4xl font-extrabold tracking-tight mb-4',
          light ? 'text-white' : 'text-[#0B1F3A]'
        )}
      >
        {headline}
      </h2>
      {sub && (
        <p
          className={cn(
            'text-base md:text-lg max-w-2xl leading-relaxed font-light',
            center && 'mx-auto',
            light ? 'text-white/70' : 'text-slate-500'
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── Launch Countdown (`CountdownTimer`) ────────────────────────────────────────────
function getRemaining(target: Date) {
  const diff = Math.max(target.getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    done: diff <= 0,
  };
}

function CountdownTimer() {
  const { t } = useTranslation('landing');
  const [time, setTime] = useState(() => getRemaining(LAUNCH_DATE));

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining(LAUNCH_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: time.days, label: t('countdown.days') },
    { value: time.hours, label: t('countdown.hours') },
    { value: time.minutes, label: t('countdown.minutes') },
    { value: time.seconds, label: t('countdown.seconds') },
  ];

  return (
    <div className="flex flex-col items-center lg:items-start gap-3">
      <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[3px] text-[#00C853]">
        <span className="w-2 h-2 rounded-full bg-[#00C853] animate-pulse" />
        {time.done ? t('countdown.live') : t('countdown.launchingIn')}
      </span>
      <div className="flex items-center gap-2 sm:gap-3">
        {units.map((u, i) => (
          <React.Fragment key={u.label}>
            <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl w-16 h-16 sm:w-20 sm:h-20 shadow-[0_8px_24px_rgba(11,31,58,0.25)]">
              <span className="text-white font-black text-2xl sm:text-3xl tabular-nums leading-none">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-1.5">
                {u.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className="text-white/30 font-black text-xl sm:text-2xl -mt-3">:</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ─── Split-Hero Section (`HeroSection`) ─────────────────────────────────────────────
function HeroSection() {
  const { t } = useTranslation('landing');

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col justify-end bg-[#0B1F3A] pt-20"
    >
      {/* Background Graphic Visuals */}
      <div className="absolute inset-0 z-0">
        <img
          src={CINEMATIC_HERO_IMAGE}
          alt="Cinematic premium airport pickup scene"
          className="w-full h-full object-cover opacity-60 hidden md:block"
        />
        <img
          src={CINEMATIC_HERO_IMAGE_MOBILE}
          alt="Cinematic premium airport pickup scene mobile"
          className="w-full h-full object-cover opacity-60 md:hidden"
        />
        {/* Subtle Dark Overlays for Extreme Typography Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/15 via-[#0B1F3A]/5 to-transparent hidden lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/10 via-transparent to-[#0B1F3A]/15 lg:hidden" />
      </div>

      {/* Launch Countdown — sits above the Main Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 pt-10 lg:pt-28 mb-8 lg:mb-10">
        <CountdownTimer />
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 pb-16 lg:pb-8">
        {/* Hero Copy */}
        <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Status Live Tag */}
          <div className="inline-flex items-center gap-2 bg-[#2361DD]/20 border border-[#2361DD]/35 rounded-full px-3 sm:px-4.5 py-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C853] animate-pulse shrink-0" />
            <span className="text-white text-[10px] sm:text-xs font-bold tracking-wide uppercase whitespace-nowrap">
              {t('hero.statusPill')}
            </span>
          </div>

          {/* Combined heading + subheading — single paragraph, no line break */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] mb-6">
            {t('hero.heading1')}
            <span className="block mt-1">{t('hero.heading2')}</span>
            <span className="block mt-4 text-base md:text-lg font-light text-white/80 max-w-lg">
              {t('hero.subheading')}
            </span>
          </h1>

          {/* Primary CTA — informational site, routes to Contact section */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#00C853] hover:bg-[#00b048] text-white rounded-2xl font-bold transition-all duration-300 shadow-[0_6px_20px_rgba(0,200,83,0.35)] hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() =>
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/25 text-white rounded-2xl font-bold transition-all duration-300"
            >
              <span>{t('nav.howItWorks')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  const { t } = useTranslation('landing');

  const stats = [
    { value: t('stats.avgRatingValue'), label: t('stats.avgRatingLabel') },
    { value: t('stats.ridesValue'), label: t('stats.ridesLabel') },
    { value: t('stats.driversValue'), label: t('stats.driversLabel') },
  ];

  return (
    <section className="bg-[#2361DD] py-6 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-3 gap-0 items-center justify-center">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={cn(
                'flex flex-col items-center justify-center text-center px-2 sm:px-4',
                idx < stats.length - 1 && 'border-r border-white/20'
              )}
            >
              <span className="text-white font-extrabold text-lg sm:text-2xl md:text-3xl tracking-tight mb-1">
                {stat.value}
              </span>
              <span className="text-white/80 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Vehicle Category Scroll Section ───────────────────────────────────────────────
function VehicleCategorySection() {
  const { t } = useTranslation('landing');
  const [selectedCat, setSelectedCat] = useState<VehicleType>('SEDAN_CAR');

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const sliderRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  const updateScrollButtons = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    // Wait a brief tick to ensure elements are rendered and widths are correct
    const timer = setTimeout(updateScrollButtons, 100);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, []);

  const scrollNext = () => {
    if (isAnimatingRef.current) return;
    if (sliderRef.current) {
      const card = sliderRef.current.querySelector('.vehicle-card');
      const cardWidth = card ? card.clientWidth : 280;
      const gap = 20; // gap-5 is 20px
      const stepWidth = cardWidth + gap;
      const maxScrollLeft = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;

      if (sliderRef.current.scrollLeft >= maxScrollLeft - 5) return;

      isAnimatingRef.current = true;
      const currentIndex = Math.round(sliderRef.current.scrollLeft / stepWidth);

      // Scroll smoothly to the next card index, capped at maxScrollLeft
      sliderRef.current.scrollTo({
        left: Math.min((currentIndex + 1) * stepWidth, maxScrollLeft),
        behavior: 'smooth',
      });

      // Release animation lock after the transition duration
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 500);
    }
  };

  const scrollPrev = () => {
    if (isAnimatingRef.current) return;
    if (sliderRef.current) {
      const card = sliderRef.current.querySelector('.vehicle-card');
      const cardWidth = card ? card.clientWidth : 280;
      const gap = 20;
      const stepWidth = cardWidth + gap;

      if (sliderRef.current.scrollLeft <= 5) return;

      isAnimatingRef.current = true;
      const currentIndex = Math.round(sliderRef.current.scrollLeft / stepWidth);

      // Scroll smoothly backward to the previous card index, minimum of 0
      sliderRef.current.scrollTo({
        left: Math.max((currentIndex - 1) * stepWidth, 0),
        behavior: 'smooth',
      });

      // Release animation lock after the transition duration
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 500);
    }
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#2361DD] bg-[#2361DD]/10 px-3 py-1.5 rounded-full inline-block mb-3.5">
              {t('vehicles.overline')}
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1F3A]">{t('vehicles.headline')}</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-md">{t('vehicles.description')}</p>
          </div>
          <p className="text-[#00C853] text-[11px] sm:text-sm font-bold flex items-center gap-1.5 mt-4 md:mt-0 bg-[#00C853]/5 border border-[#00C853]/15 px-3 sm:px-4 py-2 rounded-2xl whitespace-nowrap">
            <ShieldCheck size={16} className="shrink-0" />
            {t('vehicles.guarantee')}
          </p>
        </div>

        {/* Slider container with left/right buttons */}
        <div className="relative">
          {/* Left Arrow Button */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#2361DD] border-2 border-[#2361DD] shadow-[0_4px_12px_rgba(35,97,221,0.15)] flex items-center justify-center hover:enabled:bg-[#2361DD] hover:enabled:text-white hover:enabled:scale-105 active:enabled:scale-95 transition-all duration-300 disabled:opacity-35 disabled:border-slate-200 disabled:text-slate-300 disabled:shadow-none disabled:cursor-not-allowed hidden md:flex"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Responsive Horizontal Scrolling Container */}
          <div
            ref={sliderRef}
            onScroll={updateScrollButtons}
            className="flex gap-5 overflow-x-auto pb-6 pt-2 scrollbar-hide scroll-smooth -mx-4 lg:mx-0 px-4 lg:px-0 snap-x snap-mandatory scroll-pl-4 lg:scroll-pl-0"
          >
            {FLEET_TYPES.map((type, idx) => (
              <div
                key={`${type}-${idx}`}
                onClick={() => setSelectedCat(type)}
                className={cn(
                  'snap-start shrink-0 w-[calc(100vw-2rem)] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)] vehicle-card rounded-3xl p-6 bg-white border-2 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer relative group flex flex-col h-auto sm:h-[340px]',
                  selectedCat === type
                    ? 'border-[#2361DD] shadow-[0_12px_30px_rgba(35,97,221,0.12)]'
                    : 'border-slate-100 hover:border-slate-300 hover:shadow-xl'
                )}
              >
                {/* Type Core Detail */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={cn(
                        'text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full',
                        selectedCat === type
                          ? 'bg-[#2361DD]/10 text-[#2361DD]'
                          : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {`Maximum ${VEHICLE_CAPACITY[type].passengers} pax`}
                    </span>
                  </div>

                  <div className="h-52 sm:h-36 w-full flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-105">
                    <VehicleIcon
                      type={type}
                      set="standard"
                      className="w-full sm:w-52 h-48 sm:h-32 object-contain"
                      fallbackSizeClass="text-8xl sm:text-6xl"
                    />
                  </div>

                  <h4 className="text-[#0B1F3A] font-extrabold text-base mb-1">
                    {t(`vehicles.${type}.label`)}
                  </h4>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    {t(`vehicles.${type}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={scrollNext}
            disabled={!canScrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#2361DD] border-2 border-[#2361DD] shadow-[0_4px_12px_rgba(35,97,221,0.15)] flex items-center justify-center hover:enabled:bg-[#2361DD] hover:enabled:text-white hover:enabled:scale-105 active:enabled:scale-95 transition-all duration-300 disabled:opacity-35 disabled:border-slate-200 disabled:text-slate-300 disabled:shadow-none disabled:cursor-not-allowed hidden md:flex"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Section 1: How It Works ────────────────────────────────────────────────────────
function HowItWorks() {
  const { t } = useTranslation('landing');

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          overline={t('howItWorks.overline')}
          headline={t('howItWorks.headline')}
          sub={t('howItWorks.sub')}
          center
        />

        {/* Steps Grid */}
        <div className="relative">
          {/* Desktop Visual connecting line */}
          <div className="hidden lg:block absolute top-[52px] left-[15%] right-[15%] h-0.5 border-t border-dashed border-slate-200 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center group">
                {/* SVG Icon Box */}
                <div className="w-24 h-24 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center relative mb-6 shadow-sm group-hover:scale-105 group-hover:shadow-md transition-all duration-300">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#0B1F3A] text-white font-extrabold text-[10px] flex items-center justify-center shadow-lg border border-white">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0B1F3A] mb-3">
                  {t(`howItWorks.${step.stepKey}.title`)}
                </h3>
                <p className="text-slate-500 text-sm max-w-xs leading-relaxed font-light">
                  {t(`howItWorks.${step.stepKey}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Global Action Trigger Button — routes to Contact section */}
        <div className="text-center mt-16">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#2361DD] hover:bg-[#1f56c4] text-white rounded-2xl font-bold shadow-[0_4px_18px_rgba(35,97,221,0.25)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>{t('nav.contact')}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Section 2: Why Choose GetRides.co ──────────────────────────────────────────────
function WhyChoose() {
  const { t } = useTranslation('landing');

  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          overline={t('whyChoose.overline')}
          headline={t('whyChoose.headline')}
          sub={t('whyChoose.sub')}
          center
        />

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_KEYS.map((key, idx) => (
            <div
              key={key}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_25px_rgba(11,31,58,0.03)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2361DD]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0">
                {WHY_CHOOSE_ICONS[idx]}
              </div>
              <h4 className="text-lg font-extrabold text-[#0B1F3A] mb-3">
                {t(`whyChoose.${key}.title`)}
              </h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed">
                {t(`whyChoose.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 4: Popular Services ─────────────────────────────────────────────────────
function PopularServices() {
  const { t } = useTranslation('landing');

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          overline={t('services.overline')}
          headline={t('services.headline')}
          sub={t('services.sub')}
          center
        />

        {/* Responsive Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((s, index) => (
            <Link
              to={`/services/${s.slug}`}
              key={s.key}
              className={cn(
                'group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 min-h-[320px] flex flex-col justify-end p-6 border border-slate-100',
                index === 3 && 'md:col-span-2 lg:col-span-1'
              )}
            >
              {/* Background cover image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={s.image}
                  alt={t(`services.${s.key}.title`)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/95 via-[#0B1F3A]/60 to-[#0B1F3A]/20" />
              </div>

              {/* Text detail */}
              <div className="relative z-10">
                <h4 className="text-white font-extrabold text-lg mb-2">
                  {t(`services.${s.key}.title`)}
                </h4>
                <p className="text-white/70 text-[11px] font-light leading-relaxed">
                  {t(`services.${s.key}.desc`)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 3: Testimonials ─────────────────────────────────────────────────────────
function Testimonials() {
  const { t } = useTranslation('landing');

  return (
    <section className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          overline={t('testimonials.overline')}
          headline={t('testimonials.headline')}
          sub={t('testimonials.sub')}
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS_DATA.map((r) => (
            <div
              key={r.key}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_25px_rgba(11,31,58,0.03)] hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="text-[#00C853] fill-[#00C853]" />
                ))}
              </div>

              <p className="text-slate-600 text-xs italic font-light leading-relaxed mb-6">
                "{t(`testimonials.${r.key}.quote`)}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2361DD] to-[#0B1F3A] flex items-center justify-center text-white font-black text-sm shrink-0">
                  {t(`testimonials.${r.key}.name`).charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0B1F3A]">
                    {t(`testimonials.${r.key}.name`)}
                  </p>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    {r.flag} {t(`testimonials.${r.key}.location`)} ·{' '}
                    {t(`testimonials.${r.key}.role`)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 5: Driver CTA ───────────────────────────────────────────────────────────
function DriverCTA() {
  const { t } = useTranslation('landing');

  const badges = [t('driverCta.badge1'), t('driverCta.badge2'), t('driverCta.badge3')];
  const stats = [
    { statKey: 'stat1' },
    { statKey: 'stat2' },
    { statKey: 'stat3' },
    { statKey: 'stat4' },
  ];

  return (
    <section id="driver-cta" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Large Gradient Banner Box */}
        <div className="bg-gradient-to-br from-[#0B1F3A] to-[#2361DD] rounded-[40px] p-8 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle graphical circles overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#00C853]/10 blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            {/* Left copy text column */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-[3px] text-[#00C853] bg-[#00C853]/10 px-3.5 py-1.5 rounded-full mb-6">
                {t('driverCta.overline')}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
                {t('driverCta.headline')}
              </h2>
              <p className="text-white/80 text-sm md:text-base leading-relaxed font-light mb-8 max-w-xl">
                {t('driverCta.sub')}
              </p>

              {/* Requirement highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
                {badges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2.5 bg-white/10 border border-white/15 px-4.5 py-2 rounded-full"
                  >
                    <Check size={14} className="text-[#00C853]" />
                    <span className="text-white text-xs font-semibold">{badge}</span>
                  </div>
                ))}
              </div>

              {/* CTA — routes to Contact section */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button
                  onClick={scrollToContact}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00C853] hover:bg-[#00b048] text-white rounded-2xl font-bold transition-all duration-300 shadow-[0_4px_14px_rgba(0,200,83,0.3)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>{t('nav.contact')}</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Right stats indicators column */}
            <div className="lg:col-span-5 w-full">
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ statKey }) => (
                  <div
                    key={statKey}
                    className="rounded-2xl border p-5 text-center transition-all duration-300 flex flex-col justify-center items-center bg-white/5 border-white/10 hover:bg-white/8"
                  >
                    <p className="text-white/60 text-[10px] uppercase font-bold tracking-wider mb-1">
                      {t(`driverCta.${statKey}.title`)}
                    </p>
                    <p className="text-white font-extrabold text-lg md:text-xl">
                      {t(`driverCta.${statKey}.value`)}
                    </p>
                    <p className="text-white/40 text-[9px] font-semibold mt-0.5">
                      {t(`driverCta.${statKey}.sub`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ & Support Section (`FAQSection`) ────────────────────────────────────────────
const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;

function FAQSection() {
  const { t } = useTranslation('landing');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const supportItems = [
    {
      labelKey: 'faq.hotlineLabel',
      val: t('faq.hotlineVal'),
      icon: <Phone size={14} />,
      isEmail: false,
    },
    { labelKey: 'faq.emailLabel', val: t('faq.emailVal'), icon: <Mail size={14} />, isEmail: true },
    {
      labelKey: 'faq.gatewayLabel',
      val: t('faq.gatewayVal'),
      icon: <Globe size={14} />,
      isEmail: false,
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* FAQ Accordion Side */}
          <div className="lg:col-span-8">
            <SectionHeader
              overline={t('faq.overline')}
              headline={t('faq.headline')}
              sub={t('faq.sub')}
            />

            <div className="space-y-4">
              {FAQ_KEYS.map((key, index) => (
                <div
                  key={key}
                  className={cn(
                    'bg-white rounded-2xl border transition-all duration-300 overflow-hidden',
                    openIndex === index
                      ? 'border-[#2361DD]/35 shadow-md'
                      : 'border-slate-100 shadow-[0_4px_12px_rgba(11,31,58,0.02)] hover:border-slate-200'
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex items-center justify-between w-full px-6 py-4.5 text-left gap-4"
                  >
                    <span className="text-sm font-extrabold text-[#0B1F3A] leading-snug">
                      {t(`faq.${key}`)}
                    </span>
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300',
                        openIndex === index
                          ? 'bg-[#2361DD] text-white'
                          : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {openIndex === index ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-5 animate-in fade-in duration-300">
                      <p className="text-xs text-slate-400 font-light leading-relaxed border-t border-slate-50 pt-4">
                        {t(`faq.a${index + 1}`)}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Support widget Side */}
          <div className="lg:col-span-4 lg:pt-24 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6.5 border border-slate-100 shadow-[0_4px_25px_rgba(11,31,58,0.02)]">
              <div className="w-12 h-12 rounded-2xl bg-[#2361DD]/10 flex items-center justify-center mb-5 shrink-0 text-[#2361DD]">
                <Bell size={22} />
              </div>
              <h4 className="text-base font-extrabold text-[#0B1F3A] mb-2">
                {t('faq.supportTitle')}
              </h4>
              <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
                {t('faq.supportDesc')}
              </p>

              <div className="space-y-2">
                {supportItems.map((item) => (
                  <a
                    key={item.labelKey}
                    href={item.isEmail ? `mailto:${item.val}` : '#'}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="w-8 h-8 rounded-xl bg-slate-50 text-[#2361DD] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold">{t(item.labelKey)}</p>
                      <p className="text-xs font-extrabold text-[#0B1F3A] mt-0.5">{item.val}</p>
                    </div>
                    <ChevronRight size={12} className="text-slate-300 ml-auto" />
                  </a>
                ))}
              </div>
            </div>

            {/* Travel Alert Card */}
            <div className="bg-[#0B1F3A] rounded-3xl p-6 text-center relative overflow-hidden flex flex-col justify-center items-center shadow-lg border border-white/5">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center mb-4 shrink-0 text-white">
                <Globe size={20} />
              </div>
              <p className="text-white font-extrabold text-sm mb-1">{t('faq.travelAlertTitle')}</p>
              <p className="text-white/60 text-[10px] font-light leading-relaxed mb-4.5">
                {t('faq.travelAlertDesc')}
              </p>
              <p className="text-white/40 text-[9px] font-bold tracking-widest uppercase">
                🇺🇸 🇬🇧 🇪🇺 🇨🇦 🇱🇰 Vetted Services
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Mobile Sticky bottom bar (`MobileStickyBar`) ────────────────────────────────────
function MobileStickyBar({ heroVisible }: { heroVisible: boolean }) {
  const { t } = useTranslation('landing');
  if (heroVisible) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-[0_-8px_30px_rgba(11,31,58,0.08)] px-4 py-3 pb-safe-area">
      <button
        onClick={scrollToContact}
        className="w-full h-12 bg-[#00C853] hover:bg-[#00b048] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 active:scale-98 shadow-[0_4px_14px_rgba(0,200,83,0.25)]"
      >
        <MapPin size={14} />
        <span>{t('nav.contact')}</span>
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

// ─── Main Export Root ─────────────────────────────────────────────────────────────
export default function Landing() {
  const location = useLocation();
  const [heroVisible, setHeroVisible] = useState(true);

  // Scroll to section when arriving via /#section-id (e.g. from service detail page nav links)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const scrollToEl = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    // Brief delay lets the page finish rendering before scrolling
    const timer = setTimeout(scrollToEl, 80);
    return () => clearTimeout(timer);
  }, [location.hash]);

  // Scroll to a section when navigated here from another page (e.g. About Us nav links)
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.state]);

  // Observer to display dynamic mobile sticky bars
  useEffect(() => {
    const element = document.getElementById('hero');
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-[Inter,Poppins,sans-serif] bg-white text-slate-800 antialiased overflow-x-hidden">
      {/* 1. Header Navigation */}
      <PublicNavbar />

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 2.1 Stats Band (after Hero) */}
      <StatsBand />

      {/* 3. Vehicles Category Scroll */}
      <VehicleCategorySection />

      {/* 4. How It Works Section */}
      <HowItWorks />

      {/* 5. Feature Benefits Props Grid */}
      <WhyChoose />

      {/* 6. Ground Services Grid */}
      <PopularServices />

      {/* 7. Client Reviews Testimonials Grid */}
      <Testimonials />

      {/* 8. Driver Registration CTA Banner */}
      <DriverCTA />

      {/* 9. Interactive Accordion FAQ & Support Desk */}
      <FAQSection />

      {/* 10. Deep Footer block */}
      <PublicFooter />

      {/* 11. Mobile Sticky bottom CTA */}
      <MobileStickyBar heroVisible={heroVisible} />
    </div>
  );
}
