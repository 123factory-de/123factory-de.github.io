import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { getAllKnownRoutePaths, resolveSeoMetadata } from './src/data/seoData.js'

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

function injectRouteHead(baseHtml, pathname) {
  const seo = resolveSeoMetadata(pathname)
  const titleText = escapeHtmlText(seo.title)
  const titleAttr = escapeHtmlAttr(seo.title)
  const descAttr = escapeHtmlAttr(seo.description)
  const urlAttr = escapeHtmlAttr(seo.canonicalUrl)
  const imgAttr = escapeHtmlAttr(seo.ogImage)
  const typeAttr = escapeHtmlAttr(seo.ogType)

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`)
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

// Generates per-route static index.html files with exact <head> metadata for
// social crawlers & search engines on GitHub Pages, plus dist/404.html fallback.
function spaStaticSeoAndFallback() {
  return {
    name: 'spa-static-seo-and-404-fallback',
    apply: 'build',
    closeBundle() {
      const dist = resolve(__dirname, 'dist')
      const indexPath = resolve(dist, 'index.html')
      const baseHtml = readFileSync(indexPath, 'utf-8')

      // Ensure root index.html is synced with Home metadata
      writeFileSync(indexPath, injectRouteHead(baseHtml, '/'), 'utf-8')

      // Copy 404.html fallback for any dynamic/unlisted client routes
      copyFileSync(indexPath, resolve(dist, '404.html'))

      // Generate dist/<route>/index.html for all known static and article routes
      for (const routePath of getAllKnownRoutePaths()) {
        if (routePath === '/') continue
        const routeDir = resolve(dist, routePath.replace(/^\/+/, ''))
        mkdirSync(routeDir, { recursive: true })
        writeFileSync(resolve(routeDir, 'index.html'), injectRouteHead(baseHtml, routePath), 'utf-8')
      }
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
