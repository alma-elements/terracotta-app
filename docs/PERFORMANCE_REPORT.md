# Performance & Accessibility Report

## Measured (Lighthouse 12, mobile preset: simulated Moto G Power, slow 4G, 4× CPU throttle)
Run 2026-12-18 against the production static build served locally.

| Page | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| / | 99 | 100 | 96 | 91 | 0.8 s | 0.008 | 120 ms |
| /workshops/ | 95 | 100 | 96 | 100 | 0.8 s | 0.096 | 180 ms |
| /workshops/pottery-workshop/ | 99 | 100 | 96 | 100 | 0.8 s | 0.006 | 130 ms |
| /calendar/ | 100 | 100 | 100 | 100 | 0.8 s | 0.009 | 80 ms |
| /book/pottery-workshop/ | 97 | 100 | 96 | 63* | 0.8 s | 0.027 | 200 ms |
| /open-studio/ | 96 | 100 | 96 | 100 | 0.8 s | 0.053 | 230 ms |
| /shop/ | 100 | 100 | 96 | 100 | 0.8 s | 0.022 | 90 ms |

\* Booking pages are deliberately `noindex`.

**Important caveat:** the sandbox blocks `static.wixstatic.com`, so photos failed to load during these runs. LCP above is therefore text-based. On a real phone the hero photo will usually be the LCP element; it is requested at the exact rendered size, AVIF/WebP via Wix (`enc_auto`), with `fetchpriority=high`, and the CDN is pre-connected. Re-measure after deployment (PageSpeed Insights on the staging URL) — targets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms. INP needs real-user data and was not measurable here.

## What makes it fast
- Static export: every page is pre-rendered HTML (no server, CDN-cacheable).
- Self-hosted fonts (4 weights, latin subsets) — no third-party font requests.
- Wix SDK loaded only in live mode, lazily.
- Photos sized per breakpoint via Wix transforms; lazy below the fold; reserved aspect ratios (no layout shift).
- Service worker: pages network-first with offline copy, assets cache-first, photos stale-while-revalidate (max 120).

## Accessibility (WCAG 2.2 AA target)
Lighthouse a11y 100 on all audited pages. Semantic landmarks, skip link, visible focus ring, 44 px touch targets, labelled form fields with inline errors, `aria-pressed`/`aria-current` states, reduced-motion support, text scales with system font size, contrast ≥ 4.5:1 for all text tokens. Manual screen-reader testing (VoiceOver/TalkBack) still to do on devices.
