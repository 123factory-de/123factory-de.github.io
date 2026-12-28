---
title: feat(feed): publish external articles locally in English
date: 2026-12-28
branch: feat/feed-english-article-pages
request-source: chat, 2026-12-28
---

## Request

Convert the BizHankook-linked Feed articles into complete local English article pages authored under the 123 Factory site, rather than cards that open external articles.

## Changes

- Removed external-link behavior for the Prototype Fund, Bits & Pretzels, Heidelberg biotech cluster, and Daejeon regional ecosystem posts.
- Replaced the linked posts with complete English source-derived article content in `src/data/feedArticleFullContent.js`, including headings and paragraphs rather than shortened summaries.
- Downloaded all embedded article photographs into `public/news-article-images/` and added local inline image rendering to `ArticleDetailView`.
- Preserved each article’s existing slug, title, date, category, image, tags, and related article structure.
- Kept all articles available through the existing local `/feed/:slug` detail route without design changes.

## Verification

- Ran `npm run build`; the production build completed successfully.
- Searched `src/data/feedData.js` and confirmed no remaining `externalUrl`, `isExternal`, or BizHankook link fields on the four converted posts.
- Searched the article data for original-publication callouts and confirmed they were removed.
- Opened the Prototype Fund article locally at `/feed/korean-developer-prototype-fund-germany` and confirmed it renders as a local English article page.
- Verified four source-derived content sets contain 90, 44, 52, and 59 blocks respectively, including all embedded article images.
- Verified 25 downloaded photographs are valid WebP assets.
