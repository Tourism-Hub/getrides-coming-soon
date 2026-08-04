import React from 'react';
import { Link } from 'react-router';
import { Twitter, Instagram, Linkedin, Lock, CreditCard, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function PublicFooter() {
  const { t } = useTranslation('landing');
  const year = new Date().getFullYear();

  const cols = [
    {
      titleKey: 'footer.ridersTitle',
      links: [
        { label: t('footer.riderLink1'), href: '#' },
        { label: t('footer.riderLink2'), href: '#' },
        { label: t('footer.riderLink3'), href: '#' },
        { label: t('footer.riderLink4'), href: '#' },
        { label: t('footer.riderLink5'), href: '#' },
      ],
    },
    {
      titleKey: 'footer.driversTitle',
      links: [
        { label: t('footer.driverLink1'), href: '#' },
        { label: t('footer.driverLink2'), href: '#' },
        { label: t('footer.driverLink3'), href: '#' },
        { label: t('footer.driverLink4'), href: '#' },
        { label: t('footer.driverLink5'), href: '#' },
      ],
    },
    {
      titleKey: 'footer.companyTitle',
      links: [
        { label: t('footer.companyLink1'), href: '/about' },
        { label: t('footer.companyLink2'), href: '#' },
        { label: t('footer.companyLink3'), href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Refund Policy', href: '/refund-policy' },
      ],
    },
  ];

  const contactItems = [
    {
      label: t('footer.contactWhatsappLabel'),
      value: t('footer.contactWhatsappVal'),
      href: 'https://wa.me/94713449559',
      external: true,
    },
    {
      label: t('footer.contactEmailLabel'),
      value: t('footer.contactEmailVal'),
      href: 'mailto:support@getrides.co',
      external: true,
    },
    {
      label: t('footer.contactWebsiteLabel'),
      value: t('footer.contactWebsiteVal'),
      href: 'https://www.getrides.co',
      external: true,
    },
    {
      label: t('footer.contactHoursLabel'),
      value: t('footer.contactHoursVal'),
      href: null,
      external: false,
    },
  ];

  return (
    <footer className="bg-[#2361DD] border-t border-white/15 text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          {/* Brand Info Column */}
          <div className="col-span-2 lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo-blue-mini.png"
                alt=""
                className="rounded-md h-8 md:h-9 w-auto object-contain"
              />
              <img
                src="/images/logo-white.png"
                alt="GET RIDES"
                className="h-8 md:h-9 w-auto object-contain"
              />
            </div>
            <p className="text-white/75 text-xs leading-relaxed font-light mb-6.5 max-w-sm">
              {t('footer.description')}
            </p>

            {/* Social Media Link icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Twitter size={14} />, link: '#' },
                { icon: <Instagram size={14} />, link: '#' },
                { icon: <Linkedin size={14} />, link: '#' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-colors"
                >
                  {item.icon}
                </a>
              ))}

              {/* Direct Live WhatsApp Action CTA */}
              <a
                href="https://wa.me/234800GETRIDE"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2.5 bg-[#00C853] hover:bg-[#00b048] text-white text-[10px] font-bold uppercase tracking-wider rounded-xl shadow-lg transition-colors ml-1"
              >
                <span>{t('footer.whatsapp')}</span>
              </a>
            </div>
          </div>

          {/* Links Column Groupings — stacked one-by-one on mobile, inline on desktop */}
          {cols.map((col) => (
            <div key={col.titleKey} className="col-span-2 lg:col-span-2">
              <p className="text-white/90 font-extrabold text-xs uppercase tracking-wider mb-5">
                {t(col.titleKey)}
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-3 lg:flex-col lg:gap-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        className="text-white/50 hover:text-white text-xs font-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-white/50 hover:text-white text-xs font-light transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us Column */}
          <div className="col-span-2 lg:col-span-2">
            <p className="text-white/90 font-extrabold text-xs uppercase tracking-wider mb-5">
              {t('footer.contactTitle')}
            </p>
            <ul className="space-y-3.5">
              {contactItems.map((item) => (
                <li key={item.label} className="flex flex-col gap-0.5">
                  <span className="text-white/40 text-[10px] uppercase tracking-wider font-semibold">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="text-white/70 hover:text-white text-xs font-light transition-colors break-words"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-white/70 text-xs font-light">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Rights Block */}
        <div className="border-t border-white/15 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-[10px] text-center lg:text-left font-semibold">
            {t('footer.legal', { year })}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              { icon: <Lock size={12} />, labelKey: 'footer.sslBadge' },
              { icon: <CreditCard size={12} />, labelKey: 'footer.stripeBadge' },
              { icon: <ShieldCheck size={12} />, labelKey: 'footer.vettedBadge' },
            ].map((item, i) => (
              <React.Fragment key={item.labelKey}>
                {i > 0 && <div className="hidden sm:block w-px h-3 bg-white/25" />}
                <div className="flex items-center gap-1.5 text-white/50 text-[10px] font-semibold uppercase tracking-wider">
                  {item.icon}
                  <span>{t(item.labelKey)}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
