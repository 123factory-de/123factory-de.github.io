import { FEED_POSTS } from './feedData.js';

// Single source of truth for site base URL, Open Graph image, structured data,
// and per-route metadata. Update SITE_URL here when switching to custom domain.
export const SITE_URL = 'https://123factory-de.github.io';
export const SITE_NAME = '123 Factory';
export const THEME_COLOR = '#141414';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_LOGO_URL = `${SITE_URL}/123-logo.png`;

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '123 Factory GmbH',
  url: `${SITE_URL}/`,
  logo: DEFAULT_LOGO_URL,
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Bismarckstraße 10-12',
      addressLocality: 'Berlin',
      postalCode: '10625',
      addressCountry: 'DE',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Saimdang-ro 8-gil 13, Seocho-gu',
      addressLocality: 'Seoul',
      addressCountry: 'KR',
    },
  ],
  sameAs: [
    'https://linkedin.com/company/123factory',
    'https://instagram.com/123factory',
    'https://youtube.com/@123factory',
  ],
};

// Concise single-sentence English summaries (<= 150 chars) for feed articles.
const ARTICLE_DESCRIPTIONS = {
  'korea-germany-bio-healthcare-partnering-day-2026':
    'Curated bio and healthcare partnering in Frankfurt connecting Korean innovators with German clusters, hospitals, and research institutes.',
  'korean-developer-prototype-fund-germany':
    'How Berlin-based Korean engineer Hongbae Kim self-taught coding and won up to €79,000 from Germany’s government Prototype Fund.',
  'asiaberlin-masterclass-build-global':
    '123 Factory CEO Eunseo Yi shares candid lessons on building cross-border ventures between Korea and Europe at the AsiaBerlin Masterclass.',
  'korea-mobility-technologies-stuttgart':
    'In collaboration with Mercedes-Benz Korea, 123 Factory brought eight Korean mobility startups to Stuttgart for enterprise pitches and PoCs.',
  'bits-and-pretzels-startup-festival-munich':
    'Inside Munich’s Bits & Pretzels festival, where 5,000 founders, investors, and industry leaders connect across AI, manufacturing, and Oktoberfest.',
  'korea-innovation-night-bits-pretzels':
    '123 Factory and Baker Tilly Germany hosted Korean deep-tech startups, investors, and corporate partners during Bits & Pretzels in Munich.',
  'germany-heidelberg-biotech-cluster-success':
    'An inside look at how Heidelberg built Europe’s premier biotech ecosystem linking basic research, clinical trials, and global pharma.',
  'korea-regional-startup-ecosystem-daejeon':
    'Comparing Korea’s regional deep-tech hubs like Daejeon with Germany’s polycentric innovation clusters across Munich, Aachen, and Stuttgart.',
};

/**
 * Ensures any dynamic description stays within `maxLen` characters (default 150).
 */
export function clampMetaDescription(rawText, maxLen = 150) {
  const cleaned = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = (lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;—–-\s]+$/, '');
  return `${base}…`;
}

export const STATIC_PAGE_META = {
  home: {
    title: '123 Factory — Bridging Korea and Europe',
    description:
      '123 Factory is a Berlin and Seoul venture builder connecting Korean deep-tech startups with European enterprises, capital, and market access.',
    canonicalPath: '/',
    ogType: 'website',
    jsonLd: ORGANIZATION_JSON_LD,
  },
  about: {
    title: 'About — 123 Factory',
    description:
      'Meet the Berlin and Seoul venture builders, methodology, and global partner network driving cross-border growth at 123 Factory.',
    canonicalPath: '/about',
    ogType: 'website',
    jsonLd: null,
  },
  startups: {
    title: 'Startups — 123 Factory',
    description:
      'Scale into Europe with 123 Factory through validation sprints, non-dilutive R&D grant intelligence, corporate pilots, and local execution.',
    canonicalPath: '/startups',
    ogType: 'website',
    jsonLd: null,
  },
  corporates: {
    title: 'Corporates — 123 Factory',
    description:
      'Partner with 123 Factory for curated deep-tech startup scouting, venture clienting, PoC governance, and cross-border open innovation.',
    canonicalPath: '/corporates',
    ogType: 'website',
    jsonLd: null,
  },
  portfolio: {
    title: 'Portfolio — 123 Factory',
    description:
      'Explore deep-tech, mobility, AI, climate, and healthcare startups accelerated across Korea and Europe by 123 Factory.',
    canonicalPath: '/portfolio',
    ogType: 'website',
    jsonLd: null,
  },
  feed: {
    title: 'Feed — 123 Factory',
    description:
      'Read the latest cross-border startup insights, open innovation calls, and Germany-Korea ecosystem news from 123 Factory.',
    canonicalPath: '/feed',
    ogType: 'website',
    jsonLd: null,
  },
  impressum: {
    title: 'Impressum — 123 Factory',
    description:
      'Statutory legal notice and company registration details of 123 Factory GmbH in Berlin pursuant to Section 5 of the German DDG.',
    canonicalPath: '/impressum',
    ogType: 'website',
    jsonLd: null,
  },
  datenschutz: {
    title: 'Datenschutz — 123 Factory',
    description:
      'Privacy policy of 123 Factory GmbH explaining how personal data is protected and processed in compliance with the EU GDPR.',
    canonicalPath: '/datenschutz',
    ogType: 'website',
    jsonLd: null,
  },
  agb: {
    title: 'AGB — 123 Factory',
    description:
      'General Terms and Conditions of 123 Factory GmbH governing website usage, digital platforms, and innovation programs.',
    canonicalPath: '/agb',
    ogType: 'website',
    jsonLd: null,
  },
  careers: {
    title: 'Careers — 123 Factory',
    description:
      'Join 123 Factory in Berlin or Seoul to build cross-border ventures and connect innovative startups with European markets.',
    canonicalPath: '/careers',
    ogType: 'website',
    jsonLd: null,
  },
  audi: {
    title: 'Showcase — 123 Factory',
    description:
      'Explore curated mobility, battery circularity, and industrial AI startups selected by 123 Factory for European automotive innovation.',
    canonicalPath: '/audi',
    ogType: 'website',
    jsonLd: null,
  },
};

const ROUTE_TO_PAGE_KEY = {
  '/': 'home',
  '/about': 'about',
  '/team': 'about',
  '/startups': 'startups',
  '/studio': 'startups',
  '/corporates': 'corporates',
  '/ventures': 'corporates',
  '/portfolio': 'portfolio',
  '/companies': 'portfolio',
  '/feed': 'feed',
  '/contact': 'feed',
  '/impressum': 'impressum',
  '/imprint': 'impressum',
  '/datenschutz': 'datenschutz',
  '/privacy': 'datenschutz',
  '/agb': 'agb',
  '/legal': 'agb',
  '/careers': 'careers',
  '/audi': 'audi',
  '/showcase': 'audi',
  '/audi-showcase': 'audi',
};

export function buildCanonicalUrl(canonicalPath) {
  if (!canonicalPath || canonicalPath === '/') return `${SITE_URL}/`;
  const clean = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}

export function buildArticleMeta(post) {
  const canonicalPath = `/feed/${post.slug}`;
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const description = clampMetaDescription(
    ARTICLE_DESCRIPTIONS[post.slug] || post.seoDescription || post.subtitle || post.excerpt,
    150
  );

  return {
    title: `${post.title} — ${SITE_NAME}`,
    description,
    canonicalUrl,
    ogType: 'article',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description,
      datePublished: post.dateIso || post.date,
      author: {
        '@type': 'Organization',
        name: '123 Factory',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: '123 Factory GmbH',
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_LOGO_URL,
        },
      },
      image: DEFAULT_OG_IMAGE,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    },
  };
}

/**
 * Resolves full SEO metadata for any SPA pathname.
 */
export function resolveSeoMetadata(pathname = '/') {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';

  // Check dynamic article detail route: /feed/:slug
  const articleMatch = /^\/feed\/([^/]+)$/.exec(normalized);
  if (articleMatch) {
    let slug = articleMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // keep raw slug if malformed URI component
    }
    const post = FEED_POSTS.find((p) => p.slug === slug);
    if (post) {
      return { ...buildArticleMeta(post), robots: 'index, follow' };
    }
    // Unknown article slug renders the 404 page
    return buildNotFoundMeta(normalized);
  }

  const pageKey = ROUTE_TO_PAGE_KEY[normalized];
  if (!pageKey) {
    return buildNotFoundMeta(normalized);
  }
  const base = STATIC_PAGE_META[pageKey];

  return {
    title: base.title,
    description: clampMetaDescription(base.description, 150),
    canonicalUrl: buildCanonicalUrl(base.canonicalPath),
    ogType: base.ogType,
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    jsonLd: base.jsonLd || null,
    robots: 'index, follow',
  };
}

/**
 * Metadata for unknown routes (404). Marked `noindex` so search engines skip it.
 */
export function buildNotFoundMeta(pathname = '/404') {
  return {
    title: `Page not found — ${SITE_NAME}`,
    description: 'The page you are looking for does not exist or may have been moved. Return to the 123 Factory homepage.',
    canonicalUrl: buildCanonicalUrl(pathname),
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    jsonLd: null,
    robots: 'noindex, follow',
    isNotFound: true,
  };
}

/**
 * Canonical routes listed in sitemap.xml (legacy aliases excluded).
 * Feed article entries are generated automatically from FEED_POSTS.
 */
export const SITEMAP_STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/startups', changefreq: 'monthly', priority: '0.8' },
  { path: '/corporates', changefreq: 'monthly', priority: '0.8' },
  { path: '/feed', changefreq: 'weekly', priority: '0.8' },
  { path: '/impressum', changefreq: 'yearly', priority: '0.3' },
  { path: '/datenschutz', changefreq: 'yearly', priority: '0.3' },
  { path: '/agb', changefreq: 'yearly', priority: '0.3' },
];

export function buildSitemapXml(lastmod = new Date().toISOString().slice(0, 10)) {
  const staticEntries = SITEMAP_STATIC_ROUTES.map((r) => ({
    loc: buildCanonicalUrl(r.path),
    lastmod,
    changefreq: r.changefreq,
    priority: r.priority,
  }));

  const articleEntries = FEED_POSTS.map((post) => ({
    loc: buildCanonicalUrl(`/feed/${post.slug}`),
    lastmod: post.dateIso || lastmod,
    changefreq: 'monthly',
    priority: '0.6',
  }));

  const escapeXml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const urls = [...staticEntries, ...articleEntries]
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Returns all known route paths (canonical routes, legacy aliases, and article routes)
 * for static build-time HTML head generation.
 */
export function getAllKnownRoutePaths() {
  const staticRoutes = Object.keys(ROUTE_TO_PAGE_KEY);
  const articleRoutes = FEED_POSTS.map((post) => `/feed/${post.slug}`);
  return [...staticRoutes, ...articleRoutes];
}
