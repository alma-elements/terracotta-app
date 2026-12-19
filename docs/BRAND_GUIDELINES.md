# Brand Guidelines — how terracottavenao.com became the app

Source of truth: the live website (captured 2026-12-18). Tokens live in `app/globals.css` (`@theme`).

## Logo
- Original Wix logo file `38fce3_a72cc978…~mv2.png`, cropped exactly as the website header crops it (`x_0,y_1350,w_3508,h_1560`).
- Rebuilt as transparent PNG (`public/brand/logo.png`, 1481×590) from a high-resolution capture; proportions locked (`components/ui/Logo.tsx` sets only height).
- Never recoloured, re-drawn or re-typeset. Home header 50 px tall; inner pages 30 px.
- App icon (`public/icons/*`): the same logo centred on the brand sand background; maskable versions add 20 % safe padding.

## Colour
| Token | Hex | Origin |
|---|---|---|
| `sand` | `#EDE6E0` | Site background (sampled) |
| `clay` | `#6E3828` | Headings + body text (sampled) — 7.5:1 on sand |
| `clay-soft` | `#865D4E` | Cart icon / icons (sampled) |
| `ink` | `#522C17` | Logo wordmark (sampled) — hover/pressed |
| `blush` `rose` `wine` | `#E1A394` `#B06A5E` `#6F3533` | The three logo dots — accents only |
| `muted` | `#735650` | **Adjusted**: website nav grey `#A08A82` is 2.6:1 (fails WCAG); darkened to 5.3:1 |
| `sand-deep` / `paper` / `line` | `#E5DBD3` / `#F5EFEA` / `#D9CBC1` | ±3–4 % lightness steps of sand for bands, inputs, hairlines |

No new hues were introduced. Photography supplies all other colour.

## Typography
| Role | Website | App | Why |
|---|---|---|---|
| Headings | Futura Light (Wix font) | **Jost 300** (self-hosted, OFL) | Futura is commercially licensed and not served outside Wix; Jost is a Futura revival with the same geometry, low x-height and tall ascenders |
| Body / nav | Spartan Light, wide tracking | **League Spartan 300** + `letter-spacing .03em` (nav/buttons .06–.12em) | Same family (Spartan → League Spartan), OFL |

Fonts are bundled locally (@fontsource) — no Google Fonts request, works offline.

## Layout language kept from the website
- Full-bleed photo banners with a centred, light, white title ("Learn . Create . Connect", "Open Studio").
- Square-cornered images and buttons (2 px radius only), thin hairlines, no shadows, no gradients except a soft photo scrim for text legibility.
- Centred editorial paragraphs on content pages (Open Studio, About), left-aligned lists where people compare.
- Price tables rendered as label ··· price rows, same order and footnote asterisks as the website.

## Mobile adaptations (documented differences)
1. Bottom tab bar (Home, Calendar, Workshops, My Bookings, Profile) replaces the 9-item top menu that overflows on phones.
2. Secondary text colour darkened for contrast (above).
3. Touch targets ≥ 44 px; language switch EN | ES in the header.
4. Workshop lists use photo-led rows instead of the website's text list for faster comparison.
5. Sticky price + Book bar on workshop pages.

## Motion
Fades on photo load (0.5 s), subtle rise on content, no parallax. All disabled under `prefers-reduced-motion`.

## Photography
Only original Terracotta photos from the Wix media library, requested in the exact size needed (`lib/media.ts`). Services that have no photo on the website show the studio's Workshops banner rather than any stock image.
