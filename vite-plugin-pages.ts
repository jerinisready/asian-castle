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

/*
 * The page GitHub Pages shows for an unknown address. It stands alone (no app, no hashed assets) in the site's own
 * colours and fonts, and finds the site's top folder itself, as it can be served at any depth.
 */
const notFoundPage = `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="robots" content="noindex" /><title>Page not found · Asian Castle</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;600&display=swap" />
<style>
:root{--obsidian:#141110;--gold:#c6a265;--champagne:#e8cca0;--burgundy:#641d2a;--ivory:#f1e8df}
*{box-sizing:border-box}
body{margin:0;min-height:100svh;display:grid;place-items:center;padding:2rem 1.25rem;background:radial-gradient(ellipse at 50% 100%,rgb(100 29 42/.55),transparent 65%),var(--obsidian);color:var(--ivory);font:1rem/1.6 Manrope,system-ui,sans-serif;text-align:center}
main{width:100%;max-width:26rem}
.door{position:relative;width:11rem;height:14rem;margin:0 auto 2rem;border:1px solid var(--gold);border-radius:999px 999px 8px 8px;outline:1px solid rgb(198 162 101/.35);outline-offset:8px;display:grid;place-items:center;background:linear-gradient(to top,rgb(198 162 101/.35),transparent 70%);font:600 3.5rem 'Cormorant Garamond',Georgia,serif;color:var(--champagne)}
h1{margin:0 0 .5rem;font:600 2.25rem/1.15 'Cormorant Garamond',Georgia,serif}
p{margin:0 0 1.5rem;color:#d3c9bf}
nav{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:center}
a{display:inline-flex;align-items:center;min-height:48px;padding:0 1.25rem;border:1px solid rgb(198 162 101/.5);border-radius:999px;color:var(--champagne);font-weight:600;text-decoration:none}
a:first-child{background:var(--burgundy);border-color:var(--burgundy);color:var(--ivory)}
a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
@media (prefers-reduced-motion:no-preference){.door{animation:light 3.5s ease-in-out infinite alternate}}
@keyframes light{from{box-shadow:inset 0 -1rem 2rem rgb(198 162 101/.1)}to{box-shadow:inset 0 -4rem 4rem rgb(198 162 101/.4),0 0 3rem rgb(198 162 101/.2)}}
</style></head>
<body><main><div class="door" aria-hidden="true">404</div><h1>This door leads nowhere</h1><p>The page you asked for does not exist. The kitchen is this way.</p>
<nav><a href="/">Home</a><a href="/menu/">Menu</a><a href="/order/">Order</a><a href="/reserve/">Book a table</a></nav></main>
<script>if(location.pathname.indexOf('/asian-castle/')===0)for(const a of document.querySelectorAll('nav a'))a.setAttribute('href','/asian-castle'+a.getAttribute('href'))</script></body></html>
`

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
      writeFileSync(join(outDir, '404.html'), notFoundPage)

      const entries = pages.map((page) => `  <url><loc>${addressOf(page.path)}</loc></url>`).join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}
