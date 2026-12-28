---
title: feat(feed): add COMEUP 2026 article
date: 2026-12-28
branch: feat/korea-embassy-event-feed-article
request-source: chat, 2026-12-28
---

## Request

Add the 123 Factory COMEUP 2026 participation post to the Feed as a December 10, 2026 article and ensure the Korea Embassy Germany post remains visible alongside the recovered Feed articles.

## Changes

- Added a COMEUP 2026 Event post with the original December 10 publication date.
- Included the 123 Factory and Korelya Capital Korea participation, booth location, German corporate invitation, holiday message, and 2027 callout.
- Restored the Korea Embassy Germany recap in the Feed data and removed the duplicate entry.
- Preserved existing Feed card and article detail layouts.
- Replaced the placeholder hero and added the three uploaded COMEUP 2026 photos throughout the article with descriptive alt text and captions.

## Verification

- Ran `npm run build`; the production build completed successfully.
- Searched `src/data/feedData.js` and confirmed both COMEUP and Korea Embassy entries exist exactly once.
- Opened `/feed/comeup-2026-123-factory-korelya-capital` and `/feed` locally and confirmed the article page and Feed card render.
