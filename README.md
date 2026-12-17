# Hyenex Global Private Limited — Website

React + Vite, frontend only. Framer Motion (component animation), GSAP ScrollTrigger (scroll-linked effects), Lenis (smooth scroll), Swiper, Lucide, React Router, React Hook Form.

Pages: Home, About, Services, Contact.

## Run
```
npm install
npm run dev      # development
npm run build    # production build -> dist/
```

## Editing content
- `src/data/site.js` — company details, About Us text, approach, vision, mission, "Why Hyenex".
- `src/data/services.js` — the four service areas (Ocean Freight, Container Logistics, Vessel Space Solutions, Shipping Coordination).
- `src/data/media.js` — optional photos. Empty = branded line drawing.

## Brand
- `public/brand/emblem.png` / `emblem-light.png` — the H emblem (cut from the supplied logo), dark and light versions.
- `public/brand/port.png` — ship and port illustration from the letterhead.
- Logo lockup, swoosh and wave: `src/components/Brand.jsx`. Theme styles: end of `src/styles/globals.css` ("HYENEX GLOBAL THEME").

## Form emails (quote pop-up + Contact page)
Forms post to `/api/send-lead`, which emails the request through [Resend](https://resend.com). Settings
(`.env` locally, the host's environment variables in production; see `.env.example`):
`RESEND_API_KEY` (secret), `LEAD_TO` (who receives; comma-separate for several; change it any time, no rebuild),
optional `LEAD_FROM` (sender; needs hyenexglobal.com verified under Resend → Domains, otherwise
onboarding@resend.dev is used and Resend only delivers to the Resend account's own email).

| Host | What runs | Where the settings go |
|---|---|---|
| Local dev | `npm run dev` | `.env` |
| Netlify | `netlify/functions/send-lead.mjs` | Site configuration → Environment variables. Deploy from Git or `netlify deploy --prod`, not drag-and-drop of `dist/`. |
| Vercel | `api/send-lead.mjs` (+ `vercel.json`) | Project → Settings → Environment Variables |
| Hostinger / cPanel / any PHP host | `dist/api/send-lead.php` (+ `dist/.htaccess`) | Upload `dist/` contents to `public_html`; create `hyenex-mail-config.php` one folder above it: `<?php return ['RESEND_API_KEY' => '…', 'LEAD_TO' => '…'];` |
| Render | Web Service (not Static Site): build `npm install && npm run build`, start `npm start` (see `render.yaml`) | Service → Environment |
| VPS / any Node server | `npm start` (`server/serve.mjs`, serves `dist/` too) | `.env` or environment variables |

Shared Node logic: `server/lead.mjs`.

SPA routing: `public/_redirects` (Netlify), `vercel.json` (Vercel), `public/.htaccess` (Apache/PHP hosts), built into `server/serve.mjs`.
