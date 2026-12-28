// Makes the link-preview pictures in public/og/ (1200 × 630 JPEG). Run after changing src/data/share.ts:
//   node scripts/og-images.mjs
import { mkdirSync, readFileSync, statSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { runnerImport } from 'vite'

const { module } = await runnerImport('/src/data/share.ts', { root: process.cwd(), configFile: false, logLevel: 'error' })
const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`
const font = (file) => data(`src/assets/fonts/${file}`, 'font/woff2')
const tokens = readFileSync('src/design-system/tokens.css', 'utf8')
const colour = (name) => tokens.match(new RegExp(`--ac-${name}:\\s*(#[0-9a-f]{6})`, 'i'))[1]

mkdirSync('public/og', { recursive: true })
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const done = new Set()
for (const { file, photo, title } of Object.values(module.shareImages)) {
  if (done.has(file)) continue
  done.add(file)
  await page.setContent(`<style>
    @font-face{font-family:C;src:url(${font('cormorant-garamond-normal-latin.woff2')});font-weight:300 700}
    @font-face{font-family:H;src:url(${font('cinzel-normal-latin.woff2')});font-weight:400 700}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;display:grid;grid-template-columns:640px 560px;background:${colour('obsidian')};color:${colour('ivory')}}
    .t{padding:0 48px 0 72px;display:flex;flex-direction:column;justify-content:center;gap:26px}
    .n{font:600 34px H;letter-spacing:.08em;color:${colour('champagne')}}
    h1{font:600 84px/1 C}
    i{width:120px;height:3px;background:${colour('gold')}}
    .p{font:500 23px H;letter-spacing:.12em;color:${colour('champagne')}}
    .a{align-self:end;height:582px;margin-right:56px;border-radius:260px 260px 0 0;border:3px solid ${colour('gold')};border-bottom:0;background:url("${data(`public/menu/${photo}`, 'image/*')}") center/cover}
  </style><div class="t"><div class="n">Asian Castle</div><h1>${title.replace('&', '&amp;')}</h1><i></i><div class="p">Bu Shaghara · Sharjah</div></div><div class="a"></div>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `public/${file}`, type: 'jpeg', quality: 84 })
  console.log(file, Math.round(statSync(`public/${file}`).size / 1024), 'KB')
}
await browser.close()
