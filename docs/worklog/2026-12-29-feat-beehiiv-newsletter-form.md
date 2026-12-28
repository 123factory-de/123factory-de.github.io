---
title: feat(footer): integrate beehiiv newsletter forms
date: 2026-12-29
branch: feat/beehiiv-newsletter-form
request-source: chat, 2026-12-29
---

## Request

Replace the footer newsletter form with beehiiv embedded subscribe forms supporting Korean (`KR`) and German (`DE`) editions:
1. Auto-detect visitor region (Korea → `KR`, otherwise → `DE`) using browser language and timezone.
2. Add a small `KR / DE` toggle next to the form, persisting manual selection in `localStorage` with higher priority than auto-detection.
3. Load only the selected beehiiv form script (never load both and hide one).
4. Add the beehiiv attribution tracking script once right before `</body>`.
5. Keep the existing footer design and layout, showing a matching-height placeholder while the embed script loads.

## Changes

- `src/components/BeehiivNewsletterForm.jsx`:
  - Implemented region detection prioritizing `localStorage` (`123factory_newsletter_region`), then `Asia/Seoul` timezone, then `navigator.languages` / `navigator.language` starting with `ko`, defaulting to `de`.
  - Added a compact `KR Newsletter` / `EU Newsletter` toggle with clear active brand-amber styling (`#FFAB00`, bold text) and dynamic one-line descriptions matching the selected edition.
  - Mounted only the active `https://subscribe-forms.beehiiv.com/v3/loader.js` script with the corresponding `data-beehiiv-form` ID.
  - Added a `52px` shimmer skeleton placeholder to prevent blank space/layout shift until the embed mounts.
- `src/components/Footer.jsx`:
  - Replaced the mock newsletter `<form>` with `<BeehiivNewsletterForm />` without altering the rest of the footer layout.
- `index.html`:
  - Added `<script type="text/javascript" async src="https://subscribe-forms.beehiiv.com/attribution.js"></script>` once right before `</body>`.

## Verification

- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
- Verified `index.html` includes the attribution script exactly once before `</body>`.
- Verified `BeehiivNewsletterForm.jsx` clears the mount container on toggle/unmount so only one form script is loaded at a time.
