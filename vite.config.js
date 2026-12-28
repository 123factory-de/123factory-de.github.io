import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  buildNotFoundMeta,
  buildSitemapXml,
  getAllKnownRoutePaths,
  resolveSeoMetadata,
} from './src/data/seoData.js'

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function injectRouteHead(baseHtml, pathname, seoOverride) {
  const seo = seoOverride || resolveSeoMetadata(pathname)
  const titleText = escapeHtmlText(seo.title)
  const titleAttr = escapeHtmlAttr(seo.title)
  const descAttr = escapeHtmlAttr(seo.description)
  const urlAttr = escapeHtmlAttr(seo.canonicalUrl)
  const imgAttr = escapeHtmlAttr(seo.ogImage)
  const typeAttr = escapeHtmlAttr(seo.ogType)
  const robotsAttr = escapeHtmlAttr(seo.robots || 'index, follow')

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robotsAttr}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${descAttr}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${urlAttr}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${titleAttr}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${descAttr}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${urlAttr}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${typeAttr}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${imgAttr}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${titleAttr}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${descAttr}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${imgAttr}" />`)

  if (seo.jsonLd) {
    const jsonText = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')
    html = html.replace(
      /<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="seo-jsonld" type="application/ld+json">${jsonText}</script>`
    )
  } else {
    html = html.replace(/\s*<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  }

  return html
}

// GitHub Pages SPA routing strategy:
// 1. Every known route (static pages + all feed articles) gets its own
//    dist/<route>/index.html, so direct visits and refreshes return HTTP 200
//    with route-specific <head> metadata.
// 2. Unknown paths fall through to dist/404.html, which is the same SPA shell
//    (noindex). React Router boots from it and renders <NotFoundView />, so the
//    browser URL is preserved and no redirect hack is required.
// 3. sitemap.xml is generated from seoData.js + feedData.js on every build.
function spaStaticSeoAndFallback() {
  return {
    name: 'spa-static-seo-sitemap-and-404',
    configureServer(server) {
      // Serve the generated sitemap in dev too (robots.txt is static in public/).
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.end(buildSitemapXml())
      })
    },
    closeBundle() {
      const dist = resolve(__dirname, 'dist')
      const indexPath = resolve(dist, 'index.html')
      let baseHtml
      try {
        baseHtml = readFileSync(indexPath, 'utf-8')
      } catch {
        return // not a production build output
      }

      // Root index.html with Home metadata
      writeFileSync(indexPath, injectRouteHead(baseHtml, '/'), 'utf-8')

      // 404.html: SPA shell with "Page not found" metadata (noindex)
      writeFileSync(
        resolve(dist, '404.html'),
        injectRouteHead(baseHtml, '/404', buildNotFoundMeta('/404')),
        'utf-8'
      )

      // dist/<route>/index.html for all known static and article routes
      for (const routePath of getAllKnownRoutePaths()) {
        if (routePath === '/') continue
        const routeDir = resolve(dist, routePath.replace(/^\/+/, ''))
        mkdirSync(routeDir, { recursive: true })
        writeFileSync(resolve(routeDir, 'index.html'), injectRouteHead(baseHtml, routePath), 'utf-8')
      }

      // sitemap.xml auto-generated from route list + FEED_POSTS
      writeFileSync(resolve(dist, 'sitemap.xml'), buildSitemapXml(), 'utf-8')
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), spaStaticSeoAndFallback()],
  server: {
    port: 5175,
    host: true
  }
})
