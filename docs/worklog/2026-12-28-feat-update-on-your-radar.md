---
title: feat(radar): centralize data and automate D-day
date: 2026-12-28
branch: feat/update-on-your-radar
request-source: chat, 2026-12-28
---

## Request

Update the homepage "On Your Radar" section (`RadarCombinedSection`) while keeping the existing card design, layout, and all other sections untouched:
1. Extract FundingDB's `"92+ Registered"` count into a centralized data file/constant instead of hardcoding it in JSX, and update its current value to `95+`.
2. Extract Open Innovation's `"30+ Active"` count in the same centralized way, and update its current value to `103+`.
3. Remove expired cards (`CELTIC-NEXT Autumn Call 2026`, `Korea-Germany 2+2 Joint R&D 2026`), add an ISO `deadline` field to each card entry, and automatically hide any card whose deadline has passed relative to today's date.
4. Compute `D-N` / `D-Day` dynamically from each card's `deadline` rather than hardcoding strings like `"D-5"`, and omit D-day when no `deadline` is set.

## Changes

- `src/data/radarData.js`:
  - Created a single source-of-truth module exporting `RADAR_STATS` (`fundingDbRegistered: '95+'`, `openInnovationActive: '103+'`), category lists, `RADAR_GRANTS`, `RADAR_OPEN_INNOVATION`, and local-timezone-safe deadline helpers (`parseDeadlineDate`, `getLocalTodayMidnight`, `getDaysUntilDeadline`, `isRadarCardActive`, `formatRadarDday`).
  - Removed expired 2026 grant entries (`Korea-Germany 2+2 Joint R&D 2026`, `CELTIC-NEXT Autumn Call 2026`, and the remaining late-2026 entries whose deadlines had also passed) and populated `RADAR_GRANTS` with verified currently open 2027 calls from `fundingdb.123factory.de/programs/index.json` across `Eureka`, `Bilateral`, and `Horizon Europe` with ISO `YYYY-MM-DD` `deadline` fields and direct program URLs.
  - Added explicit `deadline: null` fields to rolling `RADAR_OPEN_INNOVATION` entries so dated challenges automatically show computed D-days and auto-expire once past, while rolling programs without a deadline do not display a D-day calculation.
- `src/components/RadarCombinedSection.jsx`:
  - Replaced inline hardcoded counts, category lists, card arrays, and hardcoded `D-5` / `D-12` badges with imports from `src/data/radarData.js`.
  - Filtered cards through `isRadarCardActive(item, today)` before category filtering and computed D-day labels dynamically via `formatRadarDday(item.deadline, today)` without changing any CSS rules or card layout.

## Verification

- Verified `isRadarCardActive` and `formatRadarDday` edge cases via Node.js (past dates hidden, today renders `D-Day`, future dates render `D-N`, `null` deadline renders `null` D-day and remains active).
- Ran `npm run build` (Vite 5.4.21); production build completed cleanly with exit code 0.
- Confirmed no other views, sections, protected paths, secrets, or personal data were touched.
