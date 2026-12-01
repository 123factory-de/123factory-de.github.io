---
title: feat(legal): overhaul legal pages and local fonts
date: 2026-12-01
branch: feat/agb-english-version
request-source: chat, 2026-12-01
---

## Request

1. Add a working English version to the AGB (`/agb`, `/legal`) page and revise the AGB content (German and English) to reflect 123 Factory GmbH's actual business (venture studio, startup acceleration, open innovation platforms, and cross-border advisory) rather than legacy attorney-brokerage terms.
2. Audit and update all three legal pages (`AGB`, `Impressum`, `Datenschutz`) for full compliance with current German digital/privacy laws (`DDG`, `DSGVO/GDPR`, `TDDDG`, `VSBG`) on a GitHub Pages static deployment:
   - Self-host all web fonts locally so zero background requests are sent to external Google Fonts servers.
   - Replace the embedded Google Maps `<iframe>` modal in the footer with direct external new-tab links so browsing loads zero third-party embeds.
   - Add the newsletter privacy disclosure (`Art. 6 (1) (a) GDPR`, Double Opt-In, `Art. 7 (3) GDPR` revocation) in `Datenschutz` and a privacy link below the footer mailing list input.
   - Add the German VAT identification number (`USt-IdNr.: DE352200962` pursuant to `§ 27a UStG`) while keeping the local tax office number unpublished.
   - Remove links to the abolished EU Online Dispute Resolution (`ec.europa.eu/consumers/odr`) platform while preserving the `§ 36 VSBG` consumer arbitration notice.
   - Harmonize German/English (`DE`/`EN`) language toggle behavior and UI strings across all three legal pages.

## Changes

- **Self-Hosted Web Fonts (`public/fonts/`, `src/index.css`, `index.html`, `src/components/GiantStatementBanner.jsx`)**:
  - Added WOFF2 font files (`Inter`, `Space Grotesk`, `Anton`, `Archivo Black` including `latin-ext` subsets) under `public/fonts/` and registered `@font-face` declarations in `src/index.css`.
  - Removed all remote `fonts.googleapis.com` and `fonts.gstatic.com` tags/imports from `index.html` and `src/components/GiantStatementBanner.jsx`.
- **Footer (`src/components/Footer.jsx`)**:
  - Replaced the embedded Google Maps `<iframe>` modal on Berlin and Seoul office items with direct external Google Maps links (`target="_blank" rel="noopener noreferrer"`).
  - Added a concise Privacy Policy consent reference beneath the mailing list subscription form.
- **AGB (`src/views/AgbView.jsx`)**:
  - Replaced legacy attorney-brokerage and mandate terms with comprehensive German and English General Terms and Conditions (`§ 1`–`§ 9`) tailored to 123 Factory GmbH's website, digital platforms (`Funding DB`, `Open Innovation Hub`), startup acceleration, and corporate innovation services, including explicit non-legal/tax-advice clarification (`RDG`/`StBerG`), `USt-IdNr.`, and `§ 36 VSBG` notice (without the abolished ODR link).
  - Connected `DE`/`EN` language toggle across all headings, company card fields, quick-jump pills, clauses, footer controls, and scroll-reveal `IntersectionObserver` (`[lang]`).
- **Impressum (`src/views/ImpressumView.jsx`)**:
  - Added `USt-IdNr.: DE352200962` (`§ 27a UStG`) to both the company card and Section 2 (DE & EN).
  - Removed the abolished EU ODR platform URL in Section 5 while retaining the `§ 36 VSBG` consumer arbitration notice.
  - Localized header back button, address country, and footer scroll-to-top controls across `DE` and `EN`.
- **Datenschutz (`src/views/DatenschutzView.jsx`)**:
  - Added Section 7 (`Newsletter`) in DE & EN covering purpose, Double Opt-In verification logging, `Art. 6 (1) (a) GDPR` consent basis, and `Art. 7 (3) GDPR` unsubscribe/withdrawal rights.
  - Expanded Section 5 to document local web font hosting (zero Google Fonts server connections) and external-link-only map/social handling.
  - Fixed untranslated German strings in English mode (`Represented By`, `Tracking & Web Fonts` card fields, header back link, and footer scroll-to-top button) and updated the effective date to December 2026.

## Verification

- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0.
- Verified with `grep -rn "googleapis\|gstatic\|ec.europa.eu/consumers/odr\|<iframe" src/ index.html` that zero remote Google Fonts calls, zero abolished ODR links, and zero third-party `<iframe>` embeds remain in the application.
- Reviewed diff to confirm no protected paths, secrets, or local tax office numbers (`Steuernummer`) were included.
