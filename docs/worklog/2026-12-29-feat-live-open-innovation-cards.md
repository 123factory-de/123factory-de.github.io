---
title: feat(startups): load live open innovation programs
date: 2026-12-29
branch: feat/live-open-innovation-cards
request-source: chat, 2026-12-29
---

## Request

In the Startups page under **Global Open Innovation Opportunities**, replace the hardcoded program cards and `Explore Program →` links with live data from the Open Innovation Hub (`https://openinnovation.123factory.de/programs/`):
- Display only currently open (not closed / not past-deadline) programs.
- Automatically drop closed programs and fill the slot with the next open program, keeping the card count at 4.
- Link each card's `Explore Program →` button directly to that program's detail page URL.
- Fall back to the existing 4 cards if the hub cannot be reached.

## Changes

- `src/data/openInnovationData.js`:
  - Added `FALLBACK_OPEN_INNOVATION_PROGRAMS` preserving the 4 default cards with direct detail URLs on `openinnovation.123factory.de/programs/...`.
  - Implemented `parseOpenInnovationHtml` and `fetchOpenInnovationPrograms(limit, signal)` fetching `https://openinnovation.123factory.de/programs/` (which exposes `access-control-allow-origin: *`), filtering out `.oi-closed` / expired entries, and returning the first 4 open programs with graceful fallback.
- `src/views/StudioView.jsx`:
  - Replaced the 4 hardcoded cards in the `#open-innovation` section with state hydrated from `fetchOpenInnovationPrograms(4, controller.signal)` while preserving the exact card markup and styles.

## Verification

- Confirmed `https://openinnovation.123factory.de/programs/` returns `access-control-allow-origin: *` with `<article class="oi-card">` elements and `.oi-status.oi-closed` markers.
- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
