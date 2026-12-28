---
title: perf: add route splitting, font preload, lazy images
date: 2026-12-29
branch: perf/optimize-assets-and-splitting
request-source: chat, 2026-12-29
---

## Request

Improve site loading performance while preserving all visual design and fade-in animations:
- Route-based code splitting so each page loads only the JS it needs.
- Preload primary locally self-hosted web fonts (with `font-display: swap`).
- Add explicit dimensions (`width`/`height`) on key images and `loading="lazy"` / `decoding="async"` on below-the-fold images to prevent CLS and defer offscreen downloads.

## Changes

- `src/App.jsx`: Converted all 13 route views to `React.lazy()` wrapped in `<Suspense>`, splitting the monolithic bundle into per-route chunks.
- `index.html`: Added `<link rel="preload" as="font" type="font/woff2" crossorigin>` for `/fonts/inter-latin.woff2` and `/fonts/space-grotesk-latin.woff2` (which already use `font-display: swap` in `src/index.css`).
- `src/components/Navbar.jsx`: Added explicit `width="61" height="32"` and `decoding="async"` on the navbar logo to prevent CLS.
- `src/components/TeamSection.jsx`: Added `loading="lazy"` and `decoding="async"` to homepage team carousel images.
- `src/views/HomeView.jsx`: Added `loading="lazy"` and `decoding="async"` to homepage latest feed card thumbnails.

## Verification

- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0 and emitted separate lazy-loaded chunks per route instead of a single 1.24 MB bundle.
- Confirmed zero visual design, animation, or protected-path changes.
