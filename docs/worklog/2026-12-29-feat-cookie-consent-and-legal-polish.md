---
title: feat(legal): add cookie banner and polish TOCs
date: 2026-12-29
branch: feat/cookie-consent-and-legal-polish
request-source: chat, 2026-12-29
---

## Request

1. Fix the `Datenschutz` quick-jump TOC so all 10 sections (including section 10, updates) have matching chips, and tighten the `Impressum` TOC chips so the last chip does not wrap onto its own orphan row on desktop.
2. Add a German GDPR-compliant cookie consent banner in English linking to `/datenschutz`, with equal-weight `Reject` and `Accept all` buttons, persistent choice in `localStorage`, no optional/attribution tracking loaded before consent, and a `Cookie Settings` link in the footer to reopen the banner.
3. Unify the privacy policy link label below the beehiiv newsletter form with the footer's German legal link naming (`Datenschutz`).

## Changes

- `src/views/DatenschutzView.jsx`: Added the missing 10th TOC chip (`#aktualitaet`: `10. Änderungen` / `10. Updates`).
- `src/views/ImpressumView.jsx`: Adjusted `.impressum-nav-chip` font size, padding, and `white-space: nowrap` so all 7 chips fit cleanly without an orphaned last chip on desktop.
- `src/components/CookieConsentBanner.jsx`, `src/App.jsx`, `index.html`:
  - Added `<CookieConsentBanner />` with English copy, link to `/datenschutz`, equal-weight `Reject` and `Accept all` buttons, `localStorage` persistence (`123factory_cookie_consent`), and `open-cookie-settings` event handling.
  - Moved the beehiiv `attribution.js` script out of `index.html` so it is dynamically injected **only** after the user accepts cookies.
- `src/components/Footer.jsx`: Added a `Cookie Settings` button next to the legal links to reopen the consent banner.
- `src/components/BeehiivNewsletterForm.jsx`: Unified the consent link text from `Privacy Policy` to `Datenschutz`.

## Verification

- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
- Verified `index.html` no longer loads `attribution.js` unconditionally before consent.
- Confirmed `DatenschutzView` TOC now has 10 chips matching all 10 sections.
