# GET RIDES — Coming Soon

The public marketing site for **[getrides.co](https://getrides.co)** — a bid-based vehicle
booking platform for tourists in Sri Lanka.

This is a **standalone static site**. It has no backend, no authentication, no API calls, and
no environment variables. Every route renders from bundled content, so it can be served by any
static host.

## Stack

| Layer      | Choice                            |
| ---------- | --------------------------------- |
| Framework  | React 18 + TypeScript             |
| Build      | Vite 6                            |
| Styling    | Tailwind CSS v4                   |
| Routing    | react-router v7 (browser router)  |
| i18n       | i18next (English + Russian)       |
| Icons      | lucide-react                      |

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Routes

| Path               | Page                        |
| ------------------ | --------------------------- |
| `/`                | Landing                     |
| `/about`           | About Us                    |
| `/services/:slug`  | Service detail              |
| `/terms`           | Terms & Conditions          |
| `/privacy`         | Privacy Policy              |
| `/refund-policy`   | Refund Policy               |
| `*`                | 404                         |

## Deploying

Build command `npm run build`, publish directory `dist`.

Routing is client-side, so **the host must serve `index.html` for unknown paths** — otherwise
deep links like `/about` return 404 on a hard refresh. `public/_redirects` handles this on
Netlify. On other hosts configure the equivalent SPA fallback (Vercel rewrites, S3/CloudFront
error-document, `try_files` on nginx).

## Localisation

UI copy lives in `src/locales/{en,ru}/landing.json`. Add a language by creating a new locale
folder and registering it in the i18next config.
