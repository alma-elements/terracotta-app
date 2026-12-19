# Cost & Maintenance Analysis (prices checked 2026-12-18)

The architecture was chosen to add **no new monthly costs** beyond what Terracotta already pays.

| Item | Type | Cost | Notes |
|---|---|---|---|
| Wix premium plan (Bookings, Stores, Members, Pricing Plans) | Existing | unchanged | The app uses the existing site as its backend |
| Wix Headless client for the existing site | Required for live mode | no separate fee found in Wix docs — confirm on plan page | Created in Headless Settings |
| Hosting — **Cloudflare Pages Free** (recommended) | Required | **$0/month** | Static assets: free, unlimited requests/bandwidth; 500 builds/month; 20,000 files per site (this app ≈ 700, 11 MB) |
| Hosting alternative — Vercel | Optional | Hobby $0 is **non-commercial only**; Pro $20/user/month | Not recommended for a business on the free tier |
| Domain `app.terracottavenao.com` | Existing | $0 | Subdomain of the existing domain; one DNS record (with owner approval) |
| Database | — | $0 | None — Wix stays the source of truth |
| Notifications | — | $0 | Wix emails unchanged; add-to-calendar instead of push |
| Analytics | Optional | $0 | Cloudflare Web Analytics (free, cookieless) or existing Wix analytics |
| Apple Developer Program (future App Store) | Optional, annual | 99 USD / year | Apple's official account help |
| Google Play Console (future Play Store) | Optional, one-time | 25 USD once | Google Play Console help |

**Monthly total today: $0 additional.** First year with both app stores: $124, then $99/year.

## Maintenance
- Content (workshops, prices, photos, schedules, policies): managed in Wix as today. In public mode the catalogue file (`content/services.ts`) must be updated when services change — in live mode descriptions and availability update automatically.
- Dependencies: monthly `npm outdated` + rebuild (≈ 30 min/month for a developer).
- Rollback: one click to a previous deployment in Cloudflare Pages.
