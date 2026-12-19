# Production readiness checklist

## Done
- [x] Production build passes; strict TypeScript; lint clean
- [x] 25 unit + 15 e2e tests pass (Chromium)
- [x] Lighthouse mobile ≥ 95 performance on 6/7 pages, accessibility 100 (sandbox, photos blocked)
- [x] EN/ES with identical key sets; language persisted; teaching language shown separately
- [x] PWA: manifest, icons (any + maskable), apple-touch-icon, offline page, safe areas, update prompt
- [x] No secrets in repo; `.env.example`; no admin keys anywhere
- [x] No fake availability, bookings, reviews or accounts

## Owner / access needed before launch
- [ ] Confirm the 15 audit inconsistencies (`WEBSITE_AUDIT.md`)
- [ ] Wix Headless client ID + approved URLs (`WIX_CONNECTION_GUIDE.md`)
- [ ] Run the owner test checklist with a test service / 100 % coupon
- [ ] Approve hosting (Cloudflare Pages free) and the `app.terracottavenao.com` DNS record
- [ ] Decide analytics (optional, consent-based)

## Developer tasks before launch
- [ ] Deploy staging, test on real iPhone (Safari) + Android (Chrome), install to home screen
- [ ] Run e2e on WebKit + Firefox (`PW_ENGINES=chromium,webkit,firefox npm run e2e`)
- [ ] PageSpeed Insights on staging with real photos (LCP target < 2.5 s)
- [ ] VoiceOver / TalkBack pass
- [ ] Live mode: verify slot → checkout → return → "confirmed" path end-to-end

## Known limitations
- Public mode cannot show live times/free spots (links to the live Wix calendar instead) and cannot pre-select the date on the Wix booking page.
- Service descriptions are condensed until live mode loads the full Wix text.
- 21 product names derived from URLs (marked in app).
- Membership balances not displayed (applied at checkout); reschedule/cancel happen on Wix account pages.
- Original image files not archived locally (sandbox network); app streams them from Wix CDN.
- WebKit/Firefox not tested in this environment.
