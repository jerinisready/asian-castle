import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { runnerImport, type Plugin } from 'vite'

/** What src/prerender.ts hands over. It is loaded through Vite, so it can read the app's own data. */
interface Prerender {
  pages: Array<{ id: string; path: string; title: string; description: string }>
  siteUrl: string
  escape: (value: string) => string
  pageBody: (id: string, root: string) => string
  pageSchemas: (id: string) => object[]
  noScriptNote: (id: string) => string
}

/**
 * After the build, writes one HTML file per page (dist/menu/index.html, ...) so every address
 * opens directly on GitHub Pages and crawlers get the right title, description and canonical link.
 * The app then takes over in the browser. Also writes 404.html, sitemap.xml and robots.txt.
 */
export function pageFiles(): Plugin {
  let outDir = 'dist'
  let root = '.'
  return {
    name: 'asian-castle-page-files',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = join(root, config.build.outDir)
    },
    async closeBundle() {
      const { module } = await runnerImport<Prerender>('/src/prerender.ts', { root, configFile: false, logLevel: 'error' })
      const { pages, siteUrl, escape, pageBody, pageSchemas, noScriptNote } = module
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')

      const addressOf = (path: string) => `${siteUrl}${path === '/' ? '/' : `${path}/`}`

      for (const page of pages) {
        const url = addressOf(page.path)
        // Files live in folders (menu/index.html), so relative asset links gain a '../'.
        let html = page.path === '/' ? template : template.replace(/(href|src)="\.\//g, '$1="../')
        const schemas = pageSchemas(page.id)
          .map((schema) => `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n`)
          .join('')
        html = html
          .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(page.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
          .replace(
            '</head>',
            `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:image" content="${siteUrl}/og-image.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:locale" content="en_AE" />\n    <meta name="twitter:card" content="summary_large_image" />\n` +
              `    <style>.pre{max-width:40rem;margin:0 auto;padding:2rem 1.25rem;font-family:var(--font-sans,system-ui);color:var(--color-on-surface,#f1e8df);background:var(--color-surface,#141110)}.pre a{color:var(--color-secondary,#e8cca0)}</style>\n` +
              schemas +
              '  </head>',
          )
          .replace('<div id="root"></div>', () => `<div id="root">${pageBody(page.id, page.path === '/' ? './' : '../')}</div>${noScriptNote(page.id)}`)
        const dir = page.path === '/' ? outDir : join(outDir, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)

        // The Arabic copy was removed: its old addresses lead to the English page, so saved links still work.
        const arabicDir = join(outDir, 'ar', page.path)
        const target = `${page.path === '/' ? '../' : `../..${page.path}/`}`
        mkdirSync(arabicDir, { recursive: true })
        writeFileSync(
          join(arabicDir, 'index.html'),
          `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="robots" content="noindex" /><title>${escape(page.title)}</title>` +
            `<link rel="canonical" href="${url}" /><script>location.replace('${target}'+location.search+location.hash)</script>` +
            `<meta http-equiv="refresh" content="0; url=${target}" /></head><body><p><a href="${target}">This page has moved</a></p></body></html>\n`,
        )
      }
      writeFileSync(
        join(outDir, '404.html'),
        `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />` +
          `<meta name="robots" content="noindex" /><title>Page not found · Asian Castle</title>` +
          `<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#141110;color:#f1e8df;font-family:system-ui,sans-serif;text-align:center}a{color:#e8cca0}</style></head>` +
          `<body><main><h1>Page not found</h1><p>This page doesn't exist.</p><p><a id="home" href="/">Go to the Asian Castle home page</a></p></main>` +
          `<script>if(location.pathname.indexOf('/asian-castle/')===0)document.getElementById('home').href='/asian-castle/'</script></body></html>\n`,
      )

      const entries = pages.map((page) => `  <url><loc>${addressOf(page.path)}</loc></url>`).join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}
