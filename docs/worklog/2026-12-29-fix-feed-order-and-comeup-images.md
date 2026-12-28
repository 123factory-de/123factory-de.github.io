---
title: fix(feed): sort newest-first and swap COMEUP photos
date: 2026-12-29
branch: fix/feed-order-and-comeup-images
request-source: chat, 2026-12-29
---

## Request

1. Show only the latest article in the Feed featured banner and prevent it from appearing again as a duplicate in the grid below.
2. Sort the entire Feed in reverse-chronological order (newest first).
3. For *123 Factory at COMEUP 2026: Building Bridges from Seoul to Europe*, use the landscape second photo as the thumbnail and swap the first and second photos inside the article body.
4. For *Big Money Floods into Startups Building “Cyber Shields” in the AI Era*, use the second in-article photo (`02.webp`) as the thumbnail.
5. For *Sharing Insights, Opening Doors, and Connecting Opportunities in Germany*, replace the article photos with the 3 uploaded event photos.

## Changes

- `src/views/FeedView.jsx`:
  - Sorted `FEED_POSTS` newest-first by `dateIso`.
  - Selected the newest post as `featuredPost` and excluded it from `gridPosts` whenever the featured banner is shown (`activeCategory === 'All'` and no search query).
- `src/data/feedData.js`:
  - Updated the COMEUP 2026 article thumbnail `image` from `/news-article-images/comeup-2026/03.jpg` (portrait) to `/news-article-images/comeup-2026/01.jpg` (landscape, 2048×1536).
  - Swapped the first and second image blocks in `content` so `01.jpg` appears first and `03.jpg` appears second (keeping `02.jpg` third).
  - Updated the *Cyber Shields* (`ai-cybersecurity-startups-attract-investment`) article thumbnail `image` from `/news-article-images/ai-cybersecurity/01.webp` to `/news-article-images/ai-cybersecurity/02.webp`.
  - Added the 3 uploaded event photos under `public/news-article-images/korea-embassy-2026/` (`01.jpg`, `02.jpg`, `03.jpg`) and wired them as the thumbnail and in-article images for *Sharing Insights, Opening Doors, and Connecting Opportunities in Germany*.

## Verification

- Verified `npm run build` exits with code 0.
- Confirmed the sorted order puts the newest post (`2026-12-24`) first and all subsequent posts strictly descending by `dateIso`.
- Confirmed COMEUP 2026 uses `01.jpg` (2048×1536) for its thumbnail and first in-article photo, followed by `03.jpg` and `02.jpg`.
