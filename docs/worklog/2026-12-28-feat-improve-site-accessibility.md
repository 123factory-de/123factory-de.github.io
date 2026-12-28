---
title: feat(a11y): improve site-wide accessibility
date: 2026-12-28
branch: feat/improve-site-accessibility
request-source: chat, 2026-12-28
---

## Request

Improve keyboard and screen-reader accessibility across the site while preserving the existing visual design and content.

## Changes

- Audited all JSX `<img>` elements and retained meaningful or intentionally empty alt text where applicable.
- Converted the six Startups program cards from click-only elements to real anchor links.
- Added a consistent brand-colored keyboard focus outline and fixed-header anchor scroll offsets.
- Added keyboard-focus behavior for team information overlays and focusable About team cards.
- Added an explicitly associated hidden newsletter email label and accessible submit control name.
- Added labels to icon-only article and search/modal controls.
- Raised footer legal, privacy, separator, and copyright text contrast.

## Verification

- Ran `npm run build`; the production build completed successfully.
- Audited all JSX `<img>` tags and confirmed every tag has an `alt` attribute.
- Confirmed all six Startups program cards are rendered as anchor elements.
- Checked the local Startups route in the browser and confirmed the page loads normally.
