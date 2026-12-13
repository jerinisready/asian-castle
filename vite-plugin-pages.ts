import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { pages } from './src/data/pages.ts'
import { eventsFaq } from './src/data/bulkFaq.ts'
import { restaurantSchema, siteUrl } from './src/data/seo.ts'
import arabic from './src/i18n/ar.json' with { type: 'json' }
import { ARABIC_REVIEWED } from './src/i18n/status.ts'

/** schema.org FAQPage from the questions shown on the events page. */
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: eventsFaq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

const escape = (value: string): string => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * After the build, writes one HTML file per page (dist/menu/index.html, ...) so every address
 * opens directly on GitHub Pages and crawlers get the right title, description and canonical link.
 * The app then takes over in the browser. Also writes 404.html, sitemap.xml and robots.txt.
 */
export function pageFiles(): Plugin {
  let outDir = 'dist'
  return {
    name: 'asian-castle-page-files',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')

      const addressOf = (path: string, locale: 'en' | 'ar') =>
        `${siteUrl}${locale === 'ar' ? '/ar' : ''}${path === '/' ? '/' : `${path}/`}`

      // English at the root, Arabic (right to left) under /ar/. Same app; the language is read from the address.
      for (const locale of ['en', 'ar'] as const) for (const page of pages) {
        const url = addressOf(page.path, locale)
        const words = arabic as Record<string, string>
        const meta = locale === 'ar' ? { title: words[page.title] ?? page.title, description: words[page.description] ?? page.description } : page
        // Files live in folders (menu/, ar/menu/), so relative asset links gain a '../' for each level.
        const depth = (page.path === '/' ? 0 : 1) + (locale === 'ar' ? 1 : 0)
        let html = depth === 0 ? template : template.replace(/(href|src)="\.\//g, `$1="${'../'.repeat(depth)}`)
        if (locale === 'ar') html = html.replace('<html lang="en">', '<html lang="ar" dir="rtl">')
        // Until a native speaker has reviewed the Arabic, search engines are told to leave it alone.
        const alternates =
          ARABIC_REVIEWED
            ? `    <link rel="alternate" hreflang="en" href="${addressOf(page.path, 'en')}" />\n    <link rel="alternate" hreflang="ar" href="${addressOf(page.path, 'ar')}" />\n    <link rel="alternate" hreflang="x-default" href="${addressOf(page.path, 'en')}" />\n`
            : ''
        const robots = locale === 'ar' && !ARABIC_REVIEWED ? '    <meta name="robots" content="noindex" />\n' : ''
        html = html
          .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(meta.description)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(meta.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(meta.description)}$2`)
          .replace(
            '</head>',
            `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:image" content="${siteUrl}/og-image.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:locale" content="${locale === 'ar' ? 'ar_AE' : 'en_AE'}" />\n    <meta name="twitter:card" content="summary_large_image" />\n${alternates}${robots}` +
              (locale === 'en' && page.id === 'home'
                ? `    <script type="application/ld+json">${JSON.stringify(restaurantSchema)}</script>\n`
                : '') +
              (locale === 'en' && page.id === 'bulk'
                ? `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n`
                : '') +
              '  </head>',
          )
        if (locale === 'en' && page.id === 'bulk') {
          // Without JavaScript the estimate cannot be built; offer a plain WhatsApp message instead.
          const wa = `https://wa.me/${restaurantSchema.telephone.replace(/\D/g, '')}`
          html = html.replace(
            '<div id="root"></div>',
            `<div id="root"></div>\n    <noscript><p>The estimate builder needs JavaScript. To ask about catering for your event, <a href="${wa}">message us on WhatsApp</a>.</p></noscript>`,
          )
        }
        const base = locale === 'ar' ? join(outDir, 'ar') : outDir
        const dir = page.path === '/' ? base : join(base, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }

      writeFileSync(
        join(outDir, '404.html'),
        `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />` +
          `<meta name="robots" content="noindex" /><title>Page not found · Asian Castle</title>` +
          `<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141110;color:#f1e8df;font-family:system-ui,sans-serif;text-align:center}a{color:#e8cca0}</style></head>` +
          `<body><main><h1>Page not found</h1><p>This page doesn't exist.</p><p><a id="home" href="/">Go to the Asian Castle home page</a></p></main>` +
          `<script>if(location.pathname.indexOf('/asian-castle/')===0)document.getElementById('home').href='/asian-castle/'</script></body></html>\n`,
      )

      // The Arabic pages join the sitemap only after review (see src/i18n/status.ts).
      const entries = pages
        .flatMap((page) => (ARABIC_REVIEWED ? [addressOf(page.path, 'en'), addressOf(page.path, 'ar')] : [addressOf(page.path, 'en')]))
        .map((loc) => `  <url><loc>${loc}</loc></url>`)
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}
