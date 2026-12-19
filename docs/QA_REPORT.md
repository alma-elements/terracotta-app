# QA Report — 2026-12-18

Environment: Linux sandbox, Node 22, Next.js 16.5 static export served by `serve`, Google Chrome (Playwright channel `chrome`), device profile Pixel 7, phone time zone Europe/Berlin (simulates a tourist). Original Wix photos are not reachable from the sandbox, so tests serve 7 locally mirrored original photos and a neutral placeholder for the rest.

## Automated results
| Check | Result |
|---|---|
| TypeScript strict (`tsc --noEmit`) | ✅ 0 errors |
| ESLint (next/core-web-vitals, React compiler rules) | ✅ 0 errors, 0 warnings |
| Unit tests (Vitest) | ✅ 25/25 — time zone, schedule honesty, content integrity, WhatsApp, ICS, validation, media URLs |
| End-to-end (Playwright, Chromium) | ✅ 15/15 |
| Production build | ✅ 140+ static pages |
| Lighthouse mobile (7 pages) | see PERFORMANCE_REPORT.md |

## E2E coverage
Home content & actions · 5-tab navigation + browser back · tourist journey Pottery → detail ($55, 1 hr 30 min, Spanish, pickup notice) → booking → hand-off to `…/booking-calendar/pottery-workshop` · **double tap opens exactly one checkout** · courses→WhatsApp, Art & Surf→Shokogi, unavailable kids class not bookable · Spanish UI via shared link + persistence after refresh · search/filters with URL state · calendar Tuesday closed → next open day, Sunday published kids times · favourites persistence · honest My Bookings · private inquiry validation + WhatsApp hand-off without auto-send · Open Studio exact prices · deep link + refresh + 404 · no horizontal overflow at 320 px on 7 key pages · **offline**: cached pages open, uncached → offline screen, booking button disabled.

## Bugs found and fixed during QA
1. 320 px pages zoomed out (layout 1280 px): screen-reader-only text inside horizontal carousels escaped clipping → scrollers made positioned containers.
2. "Workshops" and "My Bookings" tabs both active on /bookings (prefix match) → fixed.
3. Hero photos stayed invisible when they loaded before hydration → load state also checked on mount.
4. Calendar/workshop pages rendered client-only (Suspense bail-out) → LCP 4.8 s; replaced with hydration-safe URL store → LCP 0.8 s.
5. First service-worker install forced a reload → reload only on updates.
6. Contrast of secondary text 4.4:1 on tinted boxes → token darkened (5.3:1 / 4.9:1).
7. Week-day buttons' accessible names didn't include visible text → fixed.

## Not tested here (and why)
| Item | Reason |
|---|---|
| WebKit (iPhone Safari) and Firefox | Browsers could not be downloaded in the sandbox; projects are pre-configured (`PW_ENGINES=chromium,webkit,firefox`) |
| Widths 360/375/393/414/430/768/1024/1440 | Layout verified at 320 and 390 (+ fluid max-width 768); full matrix should run on a machine with all engines |
| Live Wix calls (availability, checkout, login, My Bookings) | Requires the owner's Client ID; code paths typed against the official SDK, not executed against the live site |
| Real payment / reservation | Forbidden by the brief; use a Wix test service or 100 % coupon |
| PWA install prompt on real devices | Needs HTTPS deployment |
| Real image loading speed from Panama | Needs deployment + device test |

## Customer-journey review (summary)
- **Tourist, pottery tomorrow:** Home → Workshops → Pottery → Book Now → Continue = 4 taps to Wix checkout; pickup time (7–14 days) shown before booking with a tourist warning.
- **Local weekly:** Saved workshops on Profile; calendar filters remembered.
- **Parent:** Kids Activities chip/category, ages shown where published, Sunday times in calendar.
- **Spanish-only:** full ES interface, prices/conditions translated, language remembered.
- **English-only:** "Taught in Spanish" visible on each Spanish class.
- **Member:** membership sessions flagged "Requires a membership plan"; credits applied by Wix checkout.
- **Private group:** dedicated page + one-screen inquiry to WhatsApp.
- **Last-minute:** 3-hour cutoff explained; WhatsApp shortcut on booking screen.
- **Slow connection:** static pages, local fonts, lazy photos, skeletons, offline cache.
- **Reschedule:** routed to Wix account (where rules are enforced) + WhatsApp with booking context.
