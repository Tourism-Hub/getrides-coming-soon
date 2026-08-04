// ─── GET RIDES — React Router Configuration (static public site) ───────────────
import { createBrowserRouter } from 'react-router';

import { PublicSiteLayout } from './components/landing/PublicSiteLayout';

// Pages — Public
import Landing from './pages/Landing';
import NotFound from './pages/NotFound';
import ServiceDetailPage from './pages/public/ServiceDetailPage';
import AboutUs from './pages/public/AboutUs';
import TermsAndConditions from './pages/public/TermsAndConditions';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import RefundPolicy from './pages/public/RefundPolicy';

// ─── Router ─────────────────────────────────────────────────────────────────────
export const router = createBrowserRouter([
  // Landing (public marketing page)
  { path: '/', Component: Landing },

  // ── Public site pages (shared nav + footer via PublicSiteLayout) ─────────────
  {
    Component: PublicSiteLayout,
    children: [
      { path: '/services/:slug', Component: ServiceDetailPage },
      { path: '/about', Component: AboutUs },
      { path: '/terms', Component: TermsAndConditions },
      { path: '/privacy', Component: PrivacyPolicy },
      { path: '/refund-policy', Component: RefundPolicy },
    ],
  },

  // 404
  { path: '*', Component: NotFound },
]);
