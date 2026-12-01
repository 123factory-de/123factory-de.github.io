---
title: feat(team): add software engineer to team
date: 2026-12-01
branch: feat/add-team-member
request-source: chat, 2026-12-01
---

## Request

Add a new Software Engineer member to the company website's team roster along with their provided portrait photo.

## Changes

- Added the provided portrait photo asset into `public/` following the existing `<first>-<last>.jpg` naming convention used for team member portraits.
- `src/views/TeamView.jsx`:
  - Added the new Software Engineer entry (name, role, and portrait image path) to `TEAM_MEMBERS` so they appear in the "The Builders" section on `/about` and `/team`.
- `src/components/TeamSection.jsx`:
  - Added the matching entry to `teamMembers` so the homepage "People, Behind" carousel stays in sync with the About/Team page.

## Verification

- Verified `public/` portrait image is a valid JPEG (400x400) matching the square/cover layout used by both `.about-team-img-wrap` and `.team-img-wrapper`.
- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0.
- Reviewed diff to confirm no protected paths, secrets, or unintended personal data were added.
