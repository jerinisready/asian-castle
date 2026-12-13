---
name: asian-castle-site
description: How the Asian Castle website is built and how to decide on changes to it. Use before any change, review, new feature, copy edit or design question in this repo, and when two sources (CLAUDE.md, docs/, stitch/, code) disagree.
---

# Asian Castle — site knowledge and decision rules

Asian Castle is a multi-cuisine restaurant (Kerala and Arabian dishes lead the menu) in Bu Shaghara, Sharjah, UAE. Its website is one landing page that should feel like dining at a luxury hotel. The design already exists and the client has approved it. Your job is to make it more refined, more honest and easier to use, never to redesign it.

## 1. Which source wins

Highest authority first:

1. **The user's message in chat.**
2. **The code on `main`**, together with `CLAUDE.md` (brand, rules, master instruction). Where they agree, that is the approved state.
3. **`src/design-system/tokens.css`** for every visual value.
4. **`stitch/DESIGN.md` and `stitch/code.html`**: the original approved Stitch design. Use them for intent and layout. Tokens have since replaced their colours and fonts.
5. **`docs/implementation-architecture.md`**: an audit from 11 Nov 2026. Its findings are mostly still valid. Its font and colour notes (EB Garamond, DM Sans, brass `#e1c28d`) are **out of date**.
6. **`docs/website-plan.md`**: a draft that was **never approved**. It is a pool of ideas (the Castle Day dial, a `/menu` page, the Gatekeeper, Four Windows, the Fresh seal). Use none of it without the user's OK.

If code and CLAUDE.md disagree, say so and ask. Don't silently "fix" either one.

## 2. Architecture (where things live)

- **Stack:** React 19 + TypeScript + Vite 8, deployed as a static site on GitHub Pages. There is no router: one page with hash anchors. Use `import.meta.env.BASE_URL` for any path to a file in `public/`.
- **Composition:** `main.tsx` → `app/App.tsx` (`TableOrderProvider`) → `app/HomePage.tsx`. **Section order lives only in HomePage.**
- **Sections** (`components/sections/*`), in page order:

| Section | Anchor id |
|---|---|
| Hero | `arrival` |
| IntegrityCode | `integrity` |
| SignaturePot | `signature-pot` |
| ChefSelections | `chef-selections` |
| MenuRegistry | `heirloom-menu` |
| WhatsAppDispatch | `direct-ring` |
| ProximityHub | `dispatch-hub` |
| Reservation | `reservations`, with the form at `reservation-form` |
| CommunityConnect | — (rendered as a child of Reservation) |

  Ids come from `sectionIds` in `data/site.ts`. Never hardcode them.
- **Layout** (`components/layout/*`):
  - `SiteHeader`: logo, capsule nav from 1280px, Reserve from 640px, icon buttons.
  - `MobileNav`: a `<dialog>` sheet below 1280px.
  - `SiteFooter`.
  - `SkipLink`: skips to the menu.
- **UI primitives** (`components/ui/*`): Button / ButtonLink (both share `buttonClassName`), Chip, CoverImage, DishCard, Eyebrow, Icon, Section, Container, SectionHeader, Sheet, Toast, AddButton. **Reuse these before creating anything new.**
- **Effects:**
  - `HearthShader`: a WebGL glow behind the hero. It pauses off-screen and draws one still frame under reduced motion.
  - `DumSteam`: CSS/SVG steam on the signature dish.
- **Features:**
  - `features/table-order/*`: a context with quantities, localStorage persistence (guarded with try/catch), a sheet, and checkout by WhatsApp.
  - `features/ambient-audio/*`: background music with a header toggle.
- **Hooks and utils:**
  - `hooks/useActiveSection`: an IntersectionObserver scroll-spy.
  - `utils/links`: `whatsappLink`.
  - `utils/reservation`: builds the WhatsApp booking message.
  - `utils/order`, `utils/delivery`, `utils/nav`, `utils/cx`.
- **Content** (`src/data/`): `site.ts` (business facts, header, footer), `home.ts` (copy for each section), `dishes.ts`, `images.ts`. All shapes are typed in `types.ts`. **No copy in JSX.** Components receive `content` props and callbacks.

## 3. Design system rules

- **Brand primitives (the only raw hex values allowed):**

| Name | Hex |
|---|---|
| obsidian | `#141110` |
| charcoal | `#211C19` |
| antique gold | `#C6A265` |
| champagne | `#E8CCA0` |
| burgundy | `#641D2A` |
| ivory | `#F1E8DF` |

  Everything else is a `color-mix()` role in `tokens.css`. Components use roles only (`--color-*`, `--surface-*`, `--border-*`), never a hex value or a primitive.
- **Colour roles:**
  - **Gold** (`--color-accent`) is used sparingly: heritage labels, focus rings, active markers and hairlines.
  - **Accent text**, prices and icons use champagne (`--color-secondary`).
  - **Primary CTAs** use burgundy (`--color-primary-container`).
- **Type:**
  - Cormorant Garamond for headings and dish names.
  - Manrope for the interface and body text.
  - Cinzel for heritage labels only.
  - Use the `type-*` classes from `typography.css`. Text is never smaller than 12px.
- **Spacing:** use the `--space-*` scale only: 2xs, xs, sm, md, lg, xl, 2xl, 3xl. No arbitrary values.
- **Radius:** four roles only: `pill`, `card`, `panel`, and `arch-top`.
- **Motion:**
  - Durations: `--duration-fast` (150ms), `--duration-medium` (300ms), `--duration-slow` (500ms), `--duration-slower` (700ms).
  - Easings: `--ease-standard`, `--ease-out`, `--ease-in-out`.
- **Breakpoints:** 640 / 768 / 1024 / 1280, hardcoded in media queries and mirrored in `tokens.ts`. Mobile first.
- **Icons:** Material Symbols. **To add an icon, add it to `design-system/iconNames.ts` AND to the `icon_names=` list in `index.html` (alphabetical).** If you miss either one, the icon renders as plain text.
- **New tokens, fonts, colours or dependencies need the user's approval first.** `motion` is installed but unused; prefer CSS. GSAP and Three.js are not installed.

## 4. Honesty rules (content)

These come up constantly, because much of the copy is design filler:

- **Unverified claims (from the design, not confirmed by the client):**
  - the 4.9 rating and "2,400+ Verified Diners"
  - 100% Halal, Zero MSG, 0% Dyes
  - valet parking, the "18 min" dispatch time, the delivery tiers, fees and ETAs
  - the phone/WhatsApp number `+971 6 555 8321`
  - the Instagram handle and the email address
  - the dish prices: `dishes.ts` doesn't match `public/NEW MENU.xlsx`

  Never add new claims like these. Never present unconfirmed ones as fact in new UI. Flag them when relevant.
- **Images:** they are hotlinked placeholders on `lh3.googleusercontent.com` (marked `placeholder: true`) and can expire. The `public/menu/` photos have mixed ratios, sizes up to 1600px, and unknown ownership; don't treat them as final.
- **Bookings and orders** go out as WhatsApp messages. Copy must never say a table is "confirmed" or a message "sent" by us.
- **Clean room:** never use a competitor's (e.g. Raviz) wording, photos or section names. Never make up chef bios, awards or reviews.
- **Brand voice:** a warm, refined host. The existing copy uses words like "Sanctuary", "Hearth" and "Dispatch"; match that register inside sections that already use it. Don't make superlatives you can't prove.

## 5. How to decide

Ask these questions in order. Stop at the first "no" and raise it with the user.

1. **Is it asked for, or clearly needed for what was asked?** If not, offer it; don't do it.
2. **Does it keep the approved look?** The section structure, palette, rounded imagery and arch. Refining is fine; redesigning is not.
3. **Can existing pieces do it?** Check, in order: a primitive in `components/ui`, a token, a data field, a util. Extend through **new optional props**; never change required props.
4. **Does the content belong in `src/data`?** Add a typed field in `types.ts`, set its value in data, and render it from props.
5. **Does it work at 375px first?** Touch targets must be at least `--size-touch` (44px). The header at 375px is tight (a brand name plus three icon buttons): check it for truncation.
6. **Does the motion serve a purpose?** Use CSS transitions for state changes. Infinite loops are only for things already approved. Every animation needs a reduced-motion path (`global.css` already disables CSS animation; JS and WebGL must check `matchMedia` themselves).
7. **Is it honest?** See §4.
8. **Is it light enough?** The current JS budget is about 92 KB gzip, and the ceiling is 120 KB. Add no runtime dependency without approval. Media must lazy-load or load only when played.

When a choice is the user's (new tokens, a dependency, a new section, a claim, a design direction), recommend one option and ask. Otherwise pick the conventional option and say which you picked.

## 6. Workflow

- **Before you change anything:** read the components you will touch and their data, then run `git status`. Respect any uncommitted work by the user.
- **Keep diffs minimal.** Don't refactor unrelated files.
- **Checks to run:**
  - `npx tsc -b`
  - `npm run lint`
  - `npm run build`
- **Verify in the browser:**
  - Start the dev server with `preview_start` using the `vite-dev` config.
  - Test at 375, 390, 768 and 1440: no horizontal overflow, no truncation, no console errors.
  - Use the `visual-qa` skill for a full pass.
- **Git:** work on a feature branch, commit with a clear message, then `git merge --no-ff` into local `main`. Don't push and don't open a PR unless asked. Don't add tests unless asked. Never move assets in `public/`.
- **Report back:** the changed files with one line each, what you verified, and any remaining assets, content or approvals the change depends on.

## 7. Known gaps (useful context for planning)

- **Images:** there is no real photography, no OG image, and no static map (ProximityHub's map tile is empty).
- **Fonts:** Google Fonts are render-blocking, and icons use `display=block`.
- **Rendering:** the page renders on the client only, so there is no prerendering.
- **Tests:** `tests/home.spec.ts` has no `playwright.config.ts`, and its title regex fails.
- **Shipped weight:** `public/` ships about 40 MB, mostly the inauguration videos in `cam-assets/`. Leave them; the user keeps `public/` as is.
- **Real menu data:** it sits in `public/NEW MENU.xlsx` (102 items, 18 categories, a serving time for each item) and is not yet wired in.
- **Empty skills:** seven project skills are TODO templates: menu-engineering, restaurant-copywriting, food-photo-direction, mobile-interaction-motion, bilingual-rtl, local-seo-uae and deploy-checklist. Use this skill instead of them until they're filled in.

## 8. Confirmed business facts

Given by the user in chat on 12 Dec 2026. These override any other hours or claims in the code, docs or design.

### Opening hours (Sharjah time, Asia/Dubai)

| Days | Open | Close |
|---|---|---|
| Monday to Thursday | 7:00 AM | 12:00 AM (midnight) |
| Friday to Sunday | 7:00 AM | 2:00 AM (the next day) |
| Public holidays | 7:00 AM | 2:00 AM (the next day) |

- The site still shows the old hours in three places: `site.hours` ("7:00 AM – Midnight Daily"), `site.closingTime` ("Till 00:00", used by the hero status) and the "07:00-00:00 · Breakfast to Midnight" badge in `home.ts`. Fix them when that code is next touched, or when the user asks.
- Anything that depends on the time ("open now", "closes at", "last orders", the time-of-day theme) must use the day of the week in Sharjah time, and treat closing after midnight as the same trading day.
- Public holidays need a list of dates, which the client must supply or confirm each year (UAE holidays such as the Eids move with the moon). Until there is one, don't claim holiday hours automatically.
- **To confirm with the client:** the menu spreadsheet lists every item until 11:00 PM at the latest. Ask what is served from 11 PM until midnight or 2 AM (a late menu? drinks only? last orders?).

### Bulk orders and event catering

- Bulk orders are a priority. They get a **dedicated page** with a **proforma (quotation) request**: the guest enters the event type, date, headcount, menu choices and location, and gets a clear proforma summary to send to the restaurant (by WhatsApp, or a printable or downloadable version). It is an estimate to confirm, never an invoice or a confirmed booking.
- **The client states they have catered events of 2,000+ guests.** This came from the user, so it can appear as a fact. Use their wording; don't inflate it ("thousands", "largest in Sharjah").
- Plan this page's SEO around **wedding catering and celebration orders** in Sharjah and the UAE:
  - Kerala weddings, nikah and engagement functions.
  - Birthdays, house-warmings, corporate events and community gatherings.
  - Ramadan iftar.
  - Bulk biryani and grill orders.

  Give it its own page title, description, headings and `FAQPage` schema, and link to it from Home, Menu and the footer.

## 9. Direction decisions (12 Dec 2026)

Decided by the user in chat. The product is always **the real Asian Castle restaurant website**. Concept pages and samples (the "Asian Castle owner's review" and "motion board" artifacts) are **references to learn from**, never a site to build or present.

- **The user's favourite visual is the living Sharjah skyline** from the first section of the owner's review: Kerala palms and a tiled roof on the left, the castle front with an arched door in the centre, an Arabian wind tower and arcade on the right, with the sun and moon moving along an arc. It becomes the **permanent background of the real site**, not a showcase.
- **Weather lives in that background**: rain (leaning with the wind), wind (palms sway, clouds and steam drift faster), heat shimmer when it's hot, steam or mist when it's cool. Sunrise and sunset use real Sharjah times, always in Asia/Dubai time.
- **Weather data:** Open-Meteo, for Sharjah's coordinates, with a quiet fallback to the time-of-day look. **Don't show AQI or flood data** to guests. There is no official NDMA/IMD warning feed in hand, so no "warning" badge. Open-Meteo's free tier is meant for non-commercial use, so the owner must decide on a paid key or another source before launch.
- **Silky flow** (a gold thread that draws as you scroll, soft section blends, pour-fill and leaning buttons, an add-to-bag flight, cards that grow in place, lists that reorder smoothly) is applied to the real site's components, in priority order. Motion must always have a still version.
- **Palette:** keep the six brand colours. Show the owner the 60·30·10 samples (A Lantern night, B Majlis, C Morning ivory) and the three shade fixes **before** changing `tokens.css`.
- **Content stays calm:** one idea per screen, lots of breathing space, and details move to their own pages (Menu, Order, Reserve, Bulk orders & events, Our story, Visit, Privacy & allergens; Arabic later).
- **Implementation prompts** for the next chats live in `docs/instructions/prompts-0xx.txt`. Files ending in `-implemented` are done. Read `docs/instructions/README.txt` first. Reference pages are in `docs/instructions/reference/` and are not to be shipped.
