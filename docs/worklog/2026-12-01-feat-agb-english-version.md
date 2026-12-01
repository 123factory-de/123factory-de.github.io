---
title: feat(legal): add English version to AGB page
date: 2026-12-01
branch: feat/agb-english-version
request-source: chat, 2026-12-01
---

## Request

Add a complete English version to the AGB (`/agb`, `/legal`) page and connect the existing `DE` / `EN` language toggle buttons, which previously changed component state without updating the displayed content.

## Changes

- `src/views/AgbView.jsx`:
  - Wired `lang` (`'de'` | `'en'`) across the page header, back link, subtitle, company identification card labels, quick anchor navigation pills, body sections, and footer note.
  - Added a complete English translation of **Part 1: General Terms and Conditions (GTC) for End Customers** (`§ 1`–`§ 8`) and **Part 2: Terms of Mandate for Clients** (`§ 1`–`§ 8`), along with a clear notice that the English text is a non-binding convenience translation and the German original remains legally binding.
  - Updated the scroll-reveal `IntersectionObserver` `useEffect` dependency array from `[]` to `[lang]` (matching `ImpressumView` and `DatenschutzView`) so newly rendered clauses reveal properly when toggling between `DE` and `EN`.

## Verification

- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0.
- Verified all clauses in Part 1 (`§ 1`–`§ 8`) and Part 2 (`§ 1`–`§ 8`) are present in both German and English and that anchor links (`#teil-1`, `#teil-2`) match in both languages.
- Scanned diff to confirm no protected paths, secrets, or unauthorized personal data were introduced.
