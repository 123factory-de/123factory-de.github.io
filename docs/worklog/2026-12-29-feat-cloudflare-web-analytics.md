---
title: feat(analytics): gate Cloudflare beacon on consent
date: 2026-12-29
branch: feat/cloudflare-web-analytics
request-source: chat, 2026-12-29
---

## Request

Connect Cloudflare Web Analytics without changing any visual design:
- Load `https://static.cloudflareinsights.com/beacon.min.js` **only** after the visitor accepts cookies via the consent banner.
- Ensure SPA route transitions are tracked (`spa: true`).

## Changes

- `src/components/CookieConsentBanner.jsx`:
  - Extended the post-consent script loader (`loadAnalyticsScriptsOnce`) to inject the Cloudflare Web Analytics module script with `"spa": true` only once after consent is `'accepted'`.
  - No analytics script is loaded before consent or when consent is `'rejected'`.

## Verification

- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
- Confirmed `index.html` contains no unconditional Cloudflare beacon script.
