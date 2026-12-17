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
  Contact details (`address`, `mobile`, `emails`) are empty until confirmed; empty fields are hidden on the site.
- `src/data/services.js` — the four service areas (Ocean Freight, Container Logistics, Vessel Space Solutions, Shipping Coordination).
- `src/data/media.js` — optional photos. Empty = branded line drawing.
- `src/lib/sendLead.js` — the address that quote/contact form submissions are emailed to.

## Brand
- `public/brand/emblem.png` / `emblem-light.png` — the H emblem (cut from the supplied logo), dark and light versions.
- `public/brand/port.png` — ship and port illustration from the letterhead.
- Logo lockup, swoosh and wave: `src/components/Brand.jsx`. Theme styles: end of `src/styles/globals.css` ("HYENEX GLOBAL THEME").

`public/_redirects` handles SPA routing on Netlify.
