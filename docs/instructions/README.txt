ASIAN CASTLE - IMPLEMENTATION PROMPTS (README)
=====================================================================
Written 12 Dec 2026. These files tell a future chat WHAT to build and which guidelines matter. HOW to build it (the creative
and technical approach) is left to the chat that implements it.

HOW TO USE
- Open a new chat in /Users/jerin/code/rnd/asian-castle and say: "Implement docs/instructions/prompts-001.txt".
- Do them in number order unless the user says otherwise. Each prompt lists what it depends on.
- When a prompt is finished and merged into local main, it is renamed from prompts-0xx.txt to prompts-0xx.txt-implemented
  (git mv, as a small commit on main). A file that still ends in .txt is not done.

THE PRODUCT
The real Asian Castle restaurant website (multi-cuisine restaurant, Bu Shaghara, Sharjah). Luxury hotel dining feel, dark
obsidian and charcoal, antique gold and champagne, burgundy actions, ivory text; Cormorant Garamond, Manrope, Cinzel.
Concept and sample pages are only references. The favourite idea is the LIVING SHARJAH SKYLINE as the permanent background
of the real site, with sun, moon, rain and wind.

REFERENCE PAGES (samples, not to be shipped)
  docs/instructions/reference/owner-review.html   The owner's review: living sky (SVG id="sky"), palette samples A/B/C,
                                                   page map, WhatsApp flow, animation priorities, image prompts.
  docs/instructions/reference/motion-board.html   Motion sample: flowing canvas with rain, steam and heat; reordering list;
                                                   gold thread; pour buttons; add-to-bag flight; grow-in-place card.
They contain sample copy and example prices that are NOT confirmed. Never copy their copy into the site as fact.

SHARED RULES (apply to every prompt)
- Follow CLAUDE.md and the asian-castle-site skill. Minimal diffs; modify only what the prompt needs; keep component
  contracts (new capability = new OPTIONAL props or new components).
- Content lives in src/data/*.ts with types in types.ts. No copy in JSX. Use tokens (src/design-system/tokens.css); no raw
  values; no new tokens, fonts, colours or dependencies without asking the user first.
- Honesty: no invented ratings, claims, prices, awards, reviews or bios. Anything unconfirmed is flagged or left out.
- Motion: purposeful, quiet, transform and opacity only, always a still version for prefers-reduced-motion, pause when hidden.
- Mobile first; verify 375, 390, 768 and 1440. Touch targets at least 44 px. Contrast WCAG AA.
- Breathing space: one idea per screen; do not crowd pages.
- Do not move or rename anything in public/. Do not add test cases unless the user asks.
- Git: feature branch, commit, merge --no-ff into local main. No push, no PR unless asked.

CONFIRMED FACTS (from the owner)
- Hours (Asia/Dubai): Mon-Thu 7:00 AM-12:00 AM; Fri-Sun 7:00 AM-2:00 AM; public holidays 7:00 AM-2:00 AM.
- Bulk orders: dedicated page with a proforma quote; events of 2,000+ guests have been catered; target SEO for wedding and
  celebration catering.
EVERYTHING ELSE in the design (4.9 rating, 2,400+ diners, 100% Halal, Zero MSG, valet, 18-minute dispatch, delivery fees, phone
number, Instagram, email) is UNCONFIRMED.

DECISIONS ALREADY MADE
- Weather: Open-Meteo for Sharjah, quiet fallback. No AQI, no flood data, no invented warnings. The free tier is for
  non-commercial use, so the owner must decide on a paid key or another source before launch.
- Palette: keep the six brand colours; show samples and get approval before changing tokens (prompt 004).
- Pages: Home, Menu, Order, Reserve, Bulk orders and events, Our story, Visit, Privacy and allergens; Arabic later.
- WhatsApp is the front desk; messages carry a reference code; nothing is stored or sent by us.

THE PROMPTS
  prompts-001.txt  LIVING SKY BACKGROUND
  prompts-002.txt  WEATHER IN THE BACKGROUND (RAIN, WIND, HEAT, STEAM)
  prompts-003.txt  CONFIRMED OPENING HOURS AND OPEN-STATUS LOGIC
  prompts-004.txt  PALETTE SAMPLES AND SHADE FIXES (APPROVAL FIRST)
  prompts-005.txt  UNVERIFIED CLAIMS: GATE THEM IN DATA
  prompts-006.txt  REAL MENU DATA FROM THE SPREADSHEET
  prompts-007.txt  PAGE STRUCTURE AND SHARED SHELL
  prompts-008.txt  MENU PAGE
  prompts-009.txt  BULK ORDERS AND EVENTS PAGE (PROFORMA QUOTE)
  prompts-010.txt  WHATSAPP CONCIERGE, ORDER PAGE AND RESERVE PAGE
  prompts-011.txt  OUR STORY, VISIT, AND PRIVACY AND ALLERGENS PAGES
  prompts-012.txt  HOMEPAGE TRIM AND HAND-OFFS
  prompts-013.txt  SILKY FLOW COMPONENTS (INTERACTIONS)
  prompts-014.txt  TIME-AWARE COPY AND SEASONAL MOMENTS
  prompts-015.txt  KERALA TODAY CARD (OPTIONAL)
  prompts-016.txt  ARABIC VERSION (RIGHT TO LEFT)
  prompts-017.txt  Improve intractions
  prompts-018.txt  FINAL QA, PERFORMANCE, SEO AND DEPLOY

SUGGESTED ORDER OF VALUE
  001, 002 (the background the owner loves) -> 003, 005, 006 (true facts and data) -> 004 (palette, needs approval)
  -> 007 to 012 (pages and a calmer homepage) -> 013, 014 (flow and time-aware copy) -> 015, 016 (optional, later) -> 017.
