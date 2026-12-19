# Hyenex Global Private Limited — Website

React + Vite site with a small Node server for the enquiry form emails.
Framer Motion, GSAP ScrollTrigger and Lenis (animation and smooth scroll), Lucide icons, React Router, React Hook Form.

Pages: Home, About, Services, Network, Contact.

## Run
```
npm install
cp .env.example .env   # then fill in RESEND_API_KEY and LEAD_TO
npm run dev            # development, with working form emails
npm run build          # production build -> dist/
npm start              # production server: serves dist/ and the form email API
```

## Editing content
- `src/data/site.js` — company details (name, address, phone, email), About Us text, approach, vision, mission, "Why Hyenex".
- `src/data/services.js` — the four service areas.

## Form emails (quote pop-up + Contact page)
Both forms post to `/api/send-lead` (`server/lead.mjs`), which emails the request through [Resend](https://resend.com)
using the branded template in `server/email-template.mjs`. Settings (see `.env.example`):

- `RESEND_API_KEY` — from resend.com → API Keys. Secret.
- `LEAD_TO` — who receives requests; comma-separate for several. Changing it needs no rebuild.
- `LEAD_FROM` — optional sender. Needs hyenexglobal.com verified under Resend → Domains; until then
  `onboarding@resend.dev` is used and Resend only delivers to the Resend account's own email.

## Deploying (Render)
Create a **Web Service** (not a Static Site) from this repo, or use the `render.yaml` blueprint:
build `npm install && npm run build`, start `npm start`. Add `RESEND_API_KEY` and `LEAD_TO` under Environment.

## Brand
- `logo.jpeg` — the original Hyenex Global lockup.
- `public/brand/logo.png` / `logo-light.png` — the full lockup, dark and light versions.
- `public/brand/emblem.png` / `emblem-light.png` — the H emblem cropped from the lockup.
- `public/brand/port.png` — ship and port illustration from the letterhead.
- Logo lockup, swoosh and wave: `src/components/Brand.jsx`. Styles: `src/styles/globals.css`.
