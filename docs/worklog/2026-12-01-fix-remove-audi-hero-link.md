---
title: fix(hero): remove Audi showcase link
date: 2026-12-01
branch: fix/remove-audi-hero-link
request-source: chat, 2026-12-01
---

## Request

Following the conclusion of the Audi showcase event, remove the clickable link on the word `startups.` in the homepage hero headline that navigated to `/audi`. Keep the Audi showcase page and its direct URL routes intact so it remains accessible via direct URL.

## Changes

- `src/components/GiantStatementBanner.jsx`:
  - Removed the React Router `<Link to="/audi">` wrapper, hover style (`.kinetic-word-startups:hover`), and unused `Link`/`useNavigate` imports from `KineticOption`.
  - Restored `startups.` to a standard interactive kinetic `<span>` with its original `'0 TO 1'` badge so clicking it toggles the badge like the other hero words without navigating away from the homepage.
- Left `src/views/AudiShowcaseView.jsx` and the `/audi`, `/showcase`, and `/audi-showcase` routes in `src/App.jsx` unchanged so the showcase page continues to work when accessed directly by URL.

## Verification

- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0 (`58 modules transformed`).
- Confirmed via `git diff c9bf137 -- src/components/GiantStatementBanner.jsx` that `GiantStatementBanner.jsx` matches its pre-event state exactly.
- Verified with `grep -rn "/audi\|/showcase" src/` that no remaining homepage or navigation links point to `/audi`, while `/audi`, `/showcase`, and `/audi-showcase` routes remain registered in `src/App.jsx`.
- Reviewed diff to confirm no protected paths, secrets, or personal data were touched.
