---
title: feat(seo): add site-wide metadata and JSON-LD
date: 2026-12-28
branch: feat/site-metadata-seo
request-source: chat, 2026-12-28
---

## Request

Implement comprehensive site-wide SEO metadata across all routes without altering visual design or body copy:
1. Configure route-specific metadata for Home, About, Startups, Corporates, Feed, Article Detail (`/feed/:slug`), Impressum, Datenschutz, and AGB (plus remaining routes):
   - `<title>`: `"{Page} — 123 Factory"`, `"123 Factory — Bridging Korea and Europe"` on Home, and `"{Article Title} — 123 Factory"` on article pages.
   - `<meta name="description">`: concise single-sentence English summary within 150 characters.
   - Canonical URL (`<link rel="canonical">`).
   - Open Graph tags (`og:title`, `og:description`, `og:url`, `og:type` = `article` for articles and `website` otherwise, `og:image`).
   - Twitter Card (`summary_large_image`).
2. Unify `og:image` across the site using a single `1200×630` hero image.
3. Add a complete global favicon set (`favicon.ico`, `32x32` PNG, `16x16` PNG, `apple-touch-icon` `180x180`), `theme-color`, and `<html lang="en">`.
4. Add `Organization` JSON-LD on Home (`123 Factory GmbH`, URL, logo, Berlin and Seoul addresses, LinkedIn/Instagram/YouTube `sameAs` links) and `Article` JSON-LD on article detail pages (headline, publication date, author `123 Factory`).
5. Ensure `<title>`, `<meta>`, canonical link, and JSON-LD update dynamically on SPA route transitions.

## Changes

- **Assets (`public/`)**:
  - Generated `public/favicon.ico` (multi-resolution 16×16 + 32×32 ICO), `public/favicon-32x32.png`, `public/favicon-16x16.png`, and `public/apple-touch-icon.png` (180×180) from `public/favicon.png`.
  - Generated unified `1200×630` `public/og-image.jpg` from the high-resolution corporate stage hero asset.
- **Metadata & JSON-LD Source of Truth (`src/data/seoData.js`)**:
  - Defined `SITE_URL`, `DEFAULT_OG_IMAGE`, `ORGANIZATION_JSON_LD`, per-route titles/descriptions (all single-sentence English ≤ 150 characters), canonical URL builders, and `buildArticleMeta()` (`og:type="article"` and `Article` JSON-LD).
- **Client-Side SPA Head Sync (`src/components/SeoManager.jsx`, `src/App.jsx`)**:
  - Added `<SeoManager />` listening to React Router's `useLocation()` to update `document.title`, `meta[name="description"]`, `link[rel="canonical"]`, Open Graph tags, Twitter Card tags, `<html lang="en">`, and `script#seo-jsonld` on every client-side navigation.
- **Global Shell & Build-Time Route Head Pre-rendering (`index.html`, `vite.config.js`)**:
  - Configured global favicons, `theme-color` (`#141414`), `<html lang="en">`, and Home default metadata + `Organization` JSON-LD in `index.html`.
  - Extended `vite.config.js`'s build plugin to emit pre-populated `dist/<route>/index.html` shells for all static and article routes alongside `dist/404.html`, enabling non-JS link-preview crawlers on GitHub Pages to read route-specific OG/Twitter/JSON-LD metadata directly.

## Verification

- Verified asset dimensions and formats with `file` and `sips` (`og-image.jpg` = `1200×630`, `apple-touch-icon.png` = `180×180`, `favicon-32x32.png` = `32×32`, `favicon-16x16.png` = `16×16`, `favicon.ico` = 2-icon ICO).
- Ran `npm run build` (Vite 5.4.21); build passed with exit code 0.
- Executed automated Node assertions across all routes and built `dist/**/index.html` files confirming title format, description length (`<= 150` chars), canonical URLs, `og:type` (`website` vs `article`), `twitter:card="summary_large_image"`, `Organization` JSON-LD on Home, and `Article` JSON-LD on all `/feed/:slug` routes.
- Confirmed zero visual design, page body copy, protected paths, or personal-data violations.
