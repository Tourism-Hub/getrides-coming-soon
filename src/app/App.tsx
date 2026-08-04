// ─── GET RIDES — Coming Soon (static landing) App Entry Point ──────────────────
// Static, no-backend build of the public marketing site. Booking widget and
// auth (login/register) flows have been removed.
import { RouterProvider } from 'react-router';
import { I18nextProvider } from 'react-i18next';
import { router } from './routes';
import i18n from './lib/i18n';

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>
  );
}
