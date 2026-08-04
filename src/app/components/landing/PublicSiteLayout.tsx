import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { PublicNavbar } from './PublicNavbar';
import { PublicFooter } from './PublicFooter';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function PublicSiteLayout() {
  return (
    <div className="font-[Inter,Poppins,sans-serif] bg-white text-slate-800 antialiased overflow-x-hidden">
      <ScrollToTop />
      <PublicNavbar />
      <Outlet />
      <PublicFooter />
    </div>
  );
}
