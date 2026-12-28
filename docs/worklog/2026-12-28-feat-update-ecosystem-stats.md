---
title: feat(stats): unify ecosystem stats and row layout
date: 2026-12-28
branch: feat/update-ecosystem-stats
request-source: chat, 2026-12-28
---

## Request

1. Update the ecosystem statistics on both the Home and About pages to:
   - Workshops: `120+`
   - Matchmaking: `230+`
   - GtM & Market Access: `320+`
   - Strategic Insights: `450+`
2. Centralize the statistics data in one shared module so Home and About reference the same source of truth.
3. Ensure the final numbers (`120+`, `230+`, `320+`, `450+`) are rendered before the counter animation runs or when JavaScript/animations do not run, instead of showing `0+` initially.
4. On the About page, display all 4 statistics cards side-by-side in a single row on desktop viewports without touching other sections.

## Changes

- `src/data/statsData.js`:
  - Created a centralized `ECOSYSTEM_STATS` array holding the shared numeric values (`120`, `230`, `320`, `450`), `+` suffix, and display metadata for both Home and About.
- `src/components/StatCounter.jsx`:
  - Created a shared counter component initialized directly to the final target number (`useState(target)`) rather than `0`, so pre-animation, SSR/static, and reduced-motion/no-animation states always show the final numbers (`120+`, `230+`, `320+`, `450+`).
  - Preserved the smooth ease-out count-up animation when the section enters the viewport.
- `src/components/StatOrbs.jsx`:
  - Replaced local hardcoded `100`/`200`/`300`/`400` array and `useState(0)` counter with `ECOSYSTEM_STATS` and `StatCounter`, plus a `<noscript>` fallback style so orbs remain visible without JavaScript.
- `src/views/TeamView.jsx`:
  - Replaced hardcoded `100`/`200`/`300`/`400` metric cards and local `useState(0)` `AnimatedStatCounter` in the `#impact` section with `ECOSYSTEM_STATS` and `StatCounter`.
  - Updated `.ecosystem-metrics-grid` to a 4-column single-row grid (`grid-template-columns: repeat(4, minmax(0, 1fr))`) across desktop viewports (`>= 769px`), wrapping to 2 columns only on tablet (`<= 768px`) and 1 column on mobile (`<= 520px`).

## Verification

- Verified via Node.js `react-dom/server` `renderToStaticMarkup` that `<StatCounter />` renders `120+`, `230+`, `320+`, and `450+` (never `0+`) in initial/no-JS markup when `active={false}`.
- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0.
- Reviewed diff to confirm no other sections, protected paths, secrets, or personal data were modified.
