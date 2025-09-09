% The Wing Society — Functional Website Write‑Up

This document explains what’s implemented in this static site, how it maps to your requirements, and how to tailor it for production. Files are workspace‑relative and can be opened directly in your editor.

## Overview
- Stack: Static HTML/CSS/JS. No build step. Easy to host anywhere (Netlify, Vercel, GitHub Pages, Nginx/Apache).
- Entrypoint: `index.html`
- Shared assets: `styles.css`, `script.js`, `assets/` (logo, images placeholders)
- Pages: `index.html`, `menu.html`, `locations.html`, `gallery.html`, `about.html`, `contact.html`, `events.html`, `jobs.html`, `faq.html`, `privacy.html`, `terms.html`

## Brand & Vibe
- Hero with appetising visuals and tagline: `index.html` (hero image `assets/hero-wings.jpg`).
- Branding: placeholder logo `assets/logo.svg` and mark `assets/logo-mark.svg`; colour palette and rounded UI reflect a vibrant, friendly vibe (`styles.css`). Replace with real brand assets.
- Typography: system stack for performance. You can add real webfonts by placing files under `assets/fonts/` and updating `<link rel="preload">` in `index.html`.

## Location & Contact
- Pages: `locations.html` and `contact.html`.
- Hours display and live status: computed client‑side in `script.js` using the HOURS config; renders into elements with `data-hours` and `data-open-status`.
  - Edit opening hours in `script.js` → HOURS.locations.lisburn/dunbar.
  - Status aggregates across locations and shows “Open Now” if any is open.
- Map & directions: Google Maps iframe embeds in `locations.html` (no API key required for basic embed). Replace the query with exact addresses.
- Contact channels: phone, email, and WhatsApp link in `index.html`, `contact.html`, and footer. You can add live chat by pasting vendor script in `index.html` before `</body>`.

## Menu Showcase
- Visual menu sections: `menu.html` with Wings, Tenders, Sides, and Seasonal/Specials.
- Featured “Fan Favourites” on `index.html`.
- Online ordering: buttons on `index.html` and `menu.html` linking to in‑house or third‑party (Uber Eats/Deliveroo). Replace `href="#"` for in‑house with your ordering URL, or wire a modal/iframe if you have one.

## Promotions & News
- “What’s New” section on `index.html` with sample promos and links out to socials.
- Social feed placeholder iframe (`index.html` → `.social-embed`). Replace with your Instagram/TikTok embed/widget code.

## Social Engagement
- Prominent links to Instagram/Facebook/WhatsApp in header/sections/footer (`index.html`).
- Embeds: provide official embed scripts when ready; they can load asynchronously without blocking the page.

## Gallery / Atmosphere
- `gallery.html` shows a simple visual grid. Replace placeholder images under `assets/` with real photography or videos.

## About & Story
- `about.html` covers origin and values (vibrant atmosphere, generous portions, casual comfort food). Expand with team photos or timeline.

## Customer Feedback
- Add testimonials to `index.html` or a dedicated `reviews.html` if desired.
- Link out to Google Reviews/TripAdvisor by adding icons/links in the footer or a home section.

## Accessibility & SEO
- Mobile‑first responsive layout using CSS grid/flex. Tested with reduced viewport; navigation collapses behind an accessible toggle (`.nav-toggle`).
- Landmarks and a skip link improve keyboard navigation (`index.html`).
- Alt text on images and meaningful button/link labels.
- SEO essentials:
  - Titles, meta descriptions, and keywords on pages.
  - OpenGraph/Twitter tags on `index.html`.
  - JSON‑LD LocalBusiness markup included in `index.html` (update with real URL, phone, address).
- Performance:
  - Lightweight, no frameworks; images should be optimised (replace placeholders with compressed JPG/WebP).

## Legal & Trust
- GDPR: `privacy.html` explains collection/usage; cookie consent implemented as a minimal localStorage banner.
  - Banner: `#cookie-banner` in `index.html`, logic in `script.js`. Shows until accepted; stores `ws-cookie-consent-v1`.
- Terms: `terms.html` with brief ordering and liability notes. Adapt to your counsel’s wording.
- Newsletter consent: `contact.html` newsletter form includes consent note; replace with your email service integration.

## Extras
- Events & bookings: `events.html` includes upcoming items and a booking request form (client‑side only).
- Jobs: `jobs.html` lists roles and a mailto for CVs.
- FAQ: `faq.html` covers common questions; expand as needed.

## Configuration Guide
- Hours: `script.js` → HOURS object. Uses local time by browser; set `timezone` to track intent but no conversion is applied. For precise timezone handling, integrate a timezone library or server time.
- Addresses & Phones: update `locations.html`, footer in `index.html`, and JSON‑LD block in `index.html`.
- Ordering: set real URLs on order buttons in `index.html` and `menu.html`.
- Social embeds: replace `.social-embed` with official Instagram/TikTok snippets. Keep them lazy‑loaded for performance.
- WhatsApp: update the `wa.me` phone link across pages.
- Analytics: add your script before `</body>`. Respect consent by checking `localStorage.getItem('ws-cookie-consent-v1')` before loading non‑essential scripts.

## Content & Assets
- Replace placeholder images in `assets/` with production images (use WebP where possible). Keep descriptive alt text.
- Replace `assets/logo.svg` and `assets/logo-mark.svg` with brand assets.
- Optional: add `assets/og.jpg` for social previews (referenced by `index.html`).

## Testing & Deployment
- Local preview: open `index.html` in a browser or serve the folder with any static server.
- Deployment: upload the folder to any static host. Ensure redirects for clean URLs if you remove `.html` extensions.
- Performance checklist:
  - Compress images, inline critical CSS if desired, and verify mobile lighthouse score.
  - Validate meta tags and JSON‑LD using Google’s Rich Results Test.

## Future Enhancements (Optional)
- Real menu CMS or JSON data with filters and dietary badges.
- Live social feed via API or trusted plugin.
- Reservation/ordering integrations (embedded checkout or QR‑code ordering).
- Multi‑location selector with per‑location status and queue time.
- Serverless forms (Netlify Forms, Formspree) or a lightweight backend.

---
If you want, I can wire specific third‑party ordering links, embed your social feeds, and swap real images and brand assets. Also happy to add a lightweight build step (minify, cache‑bust) if desired.
