# Terracotta Art Studio — Mobile App (PWA)

The website terracottavenao.com, turned into a fast, bilingual, installable phone app. Wix stays the place where the studio is managed; the app reads from it and hands bookings to the official Wix checkout.

**Status:** complete in **public mode** (verified website content + real Wix booking links). **Live mode** (live times, Wix checkout for a chosen slot, customer login, My Bookings) is implemented against the official Wix Headless SDK and waits for the owner's Wix client ID. See `docs/INTEGRATION_STATUS.md`.

## Quick start
```bash
npm ci --legacy-peer-deps
cp .env.example .env.local     # public mode works with no changes
npm run dev                    # http://localhost:3000
npm run build && npm start     # production static build in out/
```

## Scripts
| | |
|---|---|
| `npm run typecheck` · `npm run lint` | strict TS, ESLint (Next + React compiler rules) |
| `npm test` | Vitest unit tests |
| `npm run e2e` | Playwright against the built site (`PW_ENGINES=chromium,webkit,firefox`) |
| `SCREENSHOTS=1 npx playwright test screens` | regenerate `docs/screenshots` |
| `npm run qr -- <url>` | QR code PNG for sharing |

## Stack
Next.js 16 (static export) · React 19 · TypeScript strict · Tailwind CSS 4 · lucide icons · Zod · @wix/sdk + @wix/bookings + @wix/redirects (lazy, live mode only) · self-hosted Jost + League Spartan · custom service worker · Vitest · Playwright.

Chosen for: $0 hosting (static), no duplicate database, one codebase ready for Capacitor (iOS/Android), owner keeps using Wix.

## Structure
```
app/                 routes (home, calendar, workshops/[slug], book/[slug], bookings, profile, open-studio,
                     private-workshops, courses, memberships, kids, shop/[slug], art-surf, our-clay-story,
                     about, contact, faq, settings, offline, booking/return, auth/callback)
components/          ui · navigation · calendar · workshops · booking · profile · shop
content/             services.ts (37 services) · site.ts (contact, Open Studio prices, copy) · products.ts (70)
lib/                 wix/ (config, client, bookings) · booking/ (links, WhatsApp, calendar export)
                     i18n/ · validation/ · time.ts (America/Panama) · schedule.ts · media.ts · analytics.ts
hooks/ locales/ (en.json, es.json) public/ (manifest, sw.js, icons, brand/logo.png)
tests/unit tests/e2e tests/fixtures
research/            screenshots of the original site, website-inventory/*.json
docs/                all reports and guides (below)
```

## Documents
`docs/WEBSITE_AUDIT.md` · `docs/BRAND_GUIDELINES.md` · `docs/WIX_CONNECTION_GUIDE.md` · `docs/INTEGRATION_STATUS.md` · `docs/DEPLOYMENT_GUIDE.md` · `docs/QA_REPORT.md` · `docs/PERFORMANCE_REPORT.md` · `docs/COST_ANALYSIS.md` · `docs/VISUAL_COMPARISON.md` · `docs/OWNER_GUIDE.md` · `docs/NATIVE_ROADMAP.md` · `docs/PRODUCTION_CHECKLIST.md` (incl. known limitations) · `docs/screenshots/`

## Principles enforced in code
- Never shows invented sessions, availability, bookings, reviews or accounts (`lib/schedule.ts` + tests).
- A redirect is not a booking: "confirmed" only after Wix returns the booking.
- No payment data, passwords or admin keys in the app; WhatsApp is opened, never auto-sent.
- All times rendered in America/Panama regardless of the phone's time zone.
