import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { pages } from './src/data/pages.ts'
import { eventsFaq } from './src/data/bulkFaq.ts'
import { restaurantSchema, siteUrl } from './src/data/seo.ts'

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

      for (const page of pages) {
        const url = page.path === '/' ? `${siteUrl}/` : `${siteUrl}${page.path}/`
        // Files live one folder deeper than index.html, so relative asset links gain a '../'.
        let html = page.path === '/' ? template : template.replace(/(href|src)="\.\//g, '$1="../')
        html = html
          .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(page.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
          .replace(
            '</head>',
            `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n` +
              (page.id === 'home'
                ? `    <script type="application/ld+json">${JSON.stringify(restaurantSchema)}</script>\n`
                : '') +
              (page.id === 'bulk'
                ? `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n`
                : '') +
              '  </head>',
          )
        if (page.id === 'bulk') {
          // Without JavaScript the estimate cannot be built; offer a plain WhatsApp message instead.
          const wa = `https://wa.me/${restaurantSchema.telephone.replace(/\D/g, '')}`
          html = html.replace(
            '<div id="root"></div>',
            `<div id="root"></div>\n    <noscript><p>The estimate builder needs JavaScript. To ask about catering for your event, <a href="${wa}">message us on WhatsApp</a>.</p></noscript>`,
          )
        }
        const dir = page.path === '/' ? outDir : join(outDir, page.path)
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

      const entries = pages
        .map((page) => `  <url><loc>${page.path === '/' ? `${siteUrl}/` : `${siteUrl}${page.path}/`}</loc></url>`)
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}
