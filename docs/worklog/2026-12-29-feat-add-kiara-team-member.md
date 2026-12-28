---
title: feat(team): add project manager to team
date: 2026-12-29
branch: feat/add-kiara-team-member
request-source: chat, 2026-12-29
---

## Request

Add a new Project Manager member to the team roster along with a cropped portrait image from the uploaded photo.

## Changes

- Cropped the uploaded event photo to a clean `600×695` portrait saved at `public/kiara-yoo.jpg` centered on the team member and removing the foreground distraction.
- `src/views/TeamView.jsx`:
  - Added the new Project Manager entry (`Kiara Jihyung Yoo`) to `TEAM_MEMBERS`.
  - Updated `.about-team-grid` from a 3-column grid to a 4×2 desktop grid (`repeat(4, 1fr)`).
  - Added per-member `imagePosition` support and increased headroom for `Eunseo Yi`, `Kyung Jae Leon Kim`, and `June Kim` in the square card crop.
- `src/components/TeamSection.jsx`: Added the matching entry to the homepage `teamMembers` carousel.

## Verification

- Visually inspected the cropped portrait image (`public/kiara-yoo.jpg`) to verify framing.
- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
