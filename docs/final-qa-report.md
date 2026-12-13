# Final QA report (13 Dec 2026)

Checked on a production build served locally (`vite preview`) with Playwright. Not yet checked on the real GitHub Pages host.

## Passed
- **Build:** `tsc -b`, `eslint`, `vite build` clean.
- **Size:** home page first-load JS 119.5 KB gzip (index 99.5, Section 4.3, site 5.4, bulk 4.1, home 5.3, motion 1.0), under the 120 KB budget. Other pages and the Arabic text load as separate chunks only when visited.
- **Every page** (home, menu, order, reserve, events, story, visit, privacy, plus /ar/, /ar/menu/, /ar/events/) at 375, 390, 768 and 1440: no horizontal overflow, exactly one `h1`, no broken images, every image has `alt`, every button/link has a name, no console errors.
- **Performance** (390 px and 1440 px, simulated 4G with 4x CPU slowdown): LCP 0.7 s to 1.7 s; CLS 0 on every page except Arabic on mobile (0.08, a font swap). Fixed in this round: the footer used to jump while a page's code loaded (CLS up to 1.0); a placeholder now holds its place.
- **SEO:** unique title and description per page, canonical URL, `og:image` (new 1200x630 card, `public/og-image.png`, logo and brand colours only, no photo), `og:locale`, Twitter card, sitemap.xml and robots.txt (static), Restaurant JSON-LD on home, FAQ JSON-LD on events, one 404.html. Arabic pages are `noindex` and left out of the sitemap until `ARABIC_REVIEWED` is set (src/i18n/status.ts).
- **Fonts:** self-hosted WOFF2 (Latin, plus Arabic for /ar/). Icons use `display=block`, so no raw icon names flash.
- **Accessibility basics:** skip link, keyboard-reachable controls, reduced motion respected (all new motion is behind `prefers-reduced-motion: no-preference`), logical CSS for right-to-left.
- **Deploy:** `base: './'`, every page has its own HTML file (direct loads work on GitHub Pages), nothing in `public/` was moved or renamed (one file added: og-image.png).

## Not verified / depends on the client
- Real GitHub Pages and custom-domain DNS (asiancastlerestaurant.com) not tested.
- Contrast was not re-measured this round (checked in earlier rounds); a formal WCAG AA audit with a tool is still to do.
- Day and night looks of the sky were checked in earlier rounds, not repeated here.
- Photos: dining-room, biryani and other pictures on the home page are still Google-hosted stand-ins (src/data/images.ts); menu photos have unconfirmed ownership. Replace with real photographs. The OG card avoids them for that reason.
- Arabic text is an unreviewed draft (src/i18n/ar.json); hidden from the live site until reviewed.
- Exposed GitHub token in the git remote URL: revoke it.

## Authenticity table
| Claim | Status |
|---|---|
| Opening hours (Mon–Thu 7 AM–12 AM, Fri–Sun 7 AM–2 AM), address, phone/WhatsApp, Instagram, parking, delivery apps, delivery only in Bu Shaghara | Confirmed by the owner |
| 4.7 Google rating (37 reviews), 10,000+ guests, 100% chilled halal, no preservatives / artificial colours / fresh meat | Confirmed by the owner (wording to re-check) |
| Started July 2026 by three friends, events of 500 to 2,000 plates | Confirmed |
| What is served at 11 PM continues to closing; no festival offers; festival dates tentative | Confirmed 13 Dec 2026 |
| "18 min" hot food, "Zero MSG / 12h bone broth", "Wayanad" grain, "Hand-crafted daily in limited batches", "Official verified channel", Instagram QR, background-music licence, private-dining email | Gated: hidden in production (`verified: false`) |
| "12h slow-cooked dum", "2h rule", "Pure ghee", Family Feast 115 AED contents | Still to confirm with the client |
| Chef's Specials picks, dish descriptions, veg flags, event prices and lead times | Missing content |
| 19 menu items without photos | Missing assets |
| Public-holiday dates, each year's Ramadan/Eid/Onam/Vishu dates | Missing (tentative by nature) |
