import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router';
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

const SUPPORTED_LANGS = ['en', 'ru'] as const;

// ← Swap flagSrc to local paths (e.g. '/images/flags/gb.svg') if you add them to /public
const LANG_META: Record<string, { flagSrc: string; label: string }> = {
  en: { flagSrc: 'https://flagcdn.com/gb.svg', label: 'EN' },
  ru: { flagSrc: 'https://flagcdn.com/ru.svg', label: 'RU' },
};

export function PublicNavbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation('landing');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const [menuLangOpen, setMenuLangOpen] = useState(false);

  // On non-landing pages the hero is not full-bleed behind the navbar,
  // so always use the solid (scrolled) style to keep links visible.
  const solidNav = scrolled || pathname !== '/';

  const navLinks: Array<{ label: string; id?: string; href?: string }> = [
    { label: t('nav.howItWorks'), id: 'how-it-works' },
    { label: t('nav.becomeDriver'), id: 'driver-cta' },
    { label: t('nav.aboutUs'), href: '/about' },
    { label: t('nav.contact'), id: 'faq' },
  ];

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleScrollTo(id: string) {
    setMobileMenuOpen(false);
    if (pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleLogoClick() {
    if (pathname === '/') {
      handleScrollTo('hero');
    } else {
      navigate('/');
    }
  }

  const activeLang = SUPPORTED_LANGS.includes(i18n.language as (typeof SUPPORTED_LANGS)[number])
    ? i18n.language
    : 'en';

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center',
          solidNav
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(11,31,58,0.06)] border-b border-slate-100'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto w-full px-4 lg:px-8 flex items-center justify-between pt-4 lg:pt-0">
          {/* Logo Branding */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 group focus:outline-none shrink-0 w-[50vw] lg:w-auto"
          >
            <img
              src={solidNav ? '/images/logo-white-mini.png' : '/images/logo-blue-mini.png'}
              alt=""
              className="rounded-md h-8 w-auto shrink-0 object-contain transition-all duration-300"
            />
            <img
              src={solidNav ? '/images/logo-blue.png' : '/images/logo-white.png'}
              alt="GET RIDES"
              className="h-6 flex-1 min-w-0 lg:flex-none lg:w-auto object-contain object-left lg:object-center transition-all duration-300"
            />
          </button>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02]',
                    solidNav
                      ? 'text-slate-600 hover:text-[#2361DD] hover:bg-slate-50'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id!)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02]',
                    solidNav
                      ? 'text-slate-600 hover:text-[#2361DD] hover:bg-slate-50'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </button>
              )
            )}
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={cn(
                  'flex items-center gap-1.5 py-2 text-sm font-bold uppercase focus:outline-none transition-colors',
                  solidNav
                    ? 'text-slate-700 hover:text-[#2361DD]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {LANG_META[activeLang]?.flagSrc && (
                  <img
                    src={LANG_META[activeLang].flagSrc}
                    alt={activeLang}
                    className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                  />
                )}
                <span>{LANG_META[activeLang]?.label ?? activeLang.toUpperCase()}</span>
                <ChevronDown size={13} className="opacity-60" />
              </button>
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                  <div className="absolute left-0 mt-2 w-28 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {SUPPORTED_LANGS.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          i18n.changeLanguage(lang);
                          setLangOpen(false);
                        }}
                        className={cn(
                          'flex items-center gap-2 w-full px-4 py-2.5 text-xs font-bold uppercase text-left transition-colors hover:bg-slate-50',
                          activeLang === lang ? 'text-[#2361DD] bg-[#2361DD]/5' : 'text-slate-700'
                        )}
                      >
                        {LANG_META[lang]?.flagSrc && (
                          <img
                            src={LANG_META[lang].flagSrc}
                            alt={lang}
                            className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                          />
                        )}
                        {LANG_META[lang]?.label ?? lang.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Contact CTA */}
            <button
              onClick={() => handleScrollTo('faq')}
              className="flex items-center gap-2 px-5 py-3 bg-[#00C853] hover:bg-[#00b048] text-white rounded-xl text-sm font-bold shadow-[0_4px_14px_rgba(0,200,83,0.3)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Mobile menu trigger + language flag */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Flag-only language dropdown */}
            <div className="relative">
              <button
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
                className="flex items-center justify-center w-9 h-9 rounded-xl focus:outline-none"
              >
                {LANG_META[activeLang]?.flagSrc && (
                  <img
                    src={LANG_META[activeLang].flagSrc}
                    alt={activeLang}
                    className="w-6 h-4 object-cover rounded-sm"
                  />
                )}
              </button>
              {mobileLangOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMobileLangOpen(false)} />
                  <div className="absolute right-0 mt-2 w-24 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {SUPPORTED_LANGS.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          i18n.changeLanguage(lang);
                          setMobileLangOpen(false);
                        }}
                        className={cn(
                          'flex items-center gap-2 w-full px-3 py-2.5 text-xs font-bold uppercase text-left transition-colors hover:bg-slate-50',
                          activeLang === lang ? 'text-[#2361DD] bg-[#2361DD]/5' : 'text-slate-700'
                        )}
                      >
                        {LANG_META[lang]?.flagSrc && (
                          <img
                            src={LANG_META[lang].flagSrc}
                            alt={lang}
                            className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                          />
                        )}
                        {LANG_META[lang]?.label ?? lang.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
                solidNav ? 'text-[#0B1F3A] hover:bg-slate-100' : 'text-white hover:bg-white/10'
              )}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden flex flex-col bg-white animate-in fade-in duration-300">
          <div className="h-20 flex items-center justify-between px-4 border-b border-slate-100 shrink-0 pt-4">
            <div className="flex items-center gap-2 w-[50vw]">
              <img
                src="/images/logo-white-mini.png"
                alt=""
                className="rounded-md h-8 w-auto shrink-0 object-contain"
              />
              <img
                src="/images/logo-blue.png"
                alt="GetRides"
                className="h-6 flex-1 min-w-0 object-contain object-left"
              />
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[#0B1F3A] hover:bg-slate-100"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) =>
                link.href ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full py-4 text-base font-bold text-slate-800 border-b border-slate-50 text-left hover:text-[#2361DD]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={18} className="opacity-40" />
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    onClick={() => handleScrollTo(link.id!)}
                    className="flex items-center justify-between w-full py-4 text-base font-bold text-slate-800 border-b border-slate-50 text-left hover:text-[#2361DD]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={18} className="opacity-40" />
                  </button>
                )
              )}
            </div>

            {/* Language dropdown — mobile menu */}
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Language
                </span>
                <div className="relative">
                  <button
                    onClick={() => setMenuLangOpen(!menuLangOpen)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    <div className="flex items-center gap-2.5">
                      {LANG_META[activeLang]?.flagSrc && (
                        <img
                          src={LANG_META[activeLang].flagSrc}
                          alt={activeLang}
                          className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                        />
                      )}
                      <span>{LANG_META[activeLang]?.label ?? activeLang.toUpperCase()}</span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={cn(
                        'text-slate-400 transition-transform duration-200',
                        menuLangOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {menuLangOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-10">
                      {SUPPORTED_LANGS.map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            i18n.changeLanguage(lang);
                            setMenuLangOpen(false);
                          }}
                          className={cn(
                            'flex items-center gap-2.5 w-full px-4 py-3 text-sm font-semibold text-left transition-colors',
                            activeLang === lang
                              ? 'text-[#2361DD] bg-[#2361DD]/5'
                              : 'text-slate-700 hover:bg-slate-50'
                          )}
                        >
                          {LANG_META[lang]?.flagSrc && (
                            <img
                              src={LANG_META[lang].flagSrc}
                              alt={lang}
                              className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                            />
                          )}
                          {LANG_META[lang]?.label ?? lang.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <button
                onClick={() => handleScrollTo('faq')}
                className="w-full py-4 rounded-2xl bg-[#00C853] text-white text-sm font-bold text-center shadow-lg flex items-center justify-center gap-2"
              >
                <span>{t('nav.contact')}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
