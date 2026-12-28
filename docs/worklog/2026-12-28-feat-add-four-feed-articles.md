---
title: feat(feed): add four local English articles
date: 2026-12-28
branch: feat/add-four-feed-articles
request-source: chat, 2026-12-28
---

## Request

Add four BizHankook European Startup series articles to the Feed with publication dates matching the original articles and complete local English article pages.

## Changes

- Added Falling Walls Science Summit 2026, published November 12, 2026.
- Added the EU 50 billion euro startup plan article, published November 30, 2026.
- Added the European AI assistant startups article, published December 15, 2026.
- Added the AI cybersecurity startups investment article, published December 24, 2026.
- Added complete English source-derived content and embedded local images for the four articles.
- Added the articles in descending publication-date order at the start of the Feed data.

## Verification

- Ran `npm run build`; the production build completed successfully.
- Verified all four article slugs and original publication dates in `src/data/feedData.js`.
- Verified downloaded article image assets are valid WebP files.
- Opened `/feed/ai-cybersecurity-startups-attract-investment` locally and confirmed the article page renders.
