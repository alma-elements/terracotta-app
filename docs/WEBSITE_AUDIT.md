# Website Audit — terracottavenao.com

Captured 2026-12-18 (Panama). Read-only research: no booking, inquiry, payment or account action was performed.

## Method and tools

| Tool | Used for | Limitation |
|---|---|---|
| Cloud browser (Chromium, 1440 px and 500 px) | Rendered pages, navigation, screenshots, live Wix calendar widget, colour sampling | Narrowest allowed width is 500 px, so the original site was captured at 500/1440 px, not 375/390/430/768 |
| WebFetch | Structured extraction of every service page, product sitemap, category pages | Text is returned summarised, not verbatim; long descriptions are therefore condensed in the app (see "Wording") |
| Pixel sampling (Python/PIL) on screenshots | Brand colours | ±2 levels of JPEG error |

The workspace's shell could not reach `terracottavenao.com` or `static.wixstatic.com` (network allow-list), so original image files could not be downloaded. The app loads every photo **live from the Wix media CDN** (same files the owner manages in Wix). The logo was rebuilt as a transparent PNG from a high-resolution browser capture of the original Wix logo file (`assets/original/logo-capture.jpg` → `public/brand/logo.png`).

## Site map (public)

Home · Calendar · Open Studio · Workshops · Shop (→ Ceramic Catalogue, Membership & Gift Cards, Giftshop) · Our Clay Story · Art & Surf · About · My Account · `/catalogue`, `/category/decor|home|kitchen`, `/membership`, 39 `/service-page/*`, 70 `/product-page/*` (from `store-products-sitemap.xml`). Floating WhatsApp button on every page. No visible footer, policy page or FAQ page.

## Verified business information

| Item | Value | Source |
|---|---|---|
| Name | Terracotta Art Studio (logo "TERRA COTTA – arts from nature") | header, About |
| Motto | "Learn . Create . Connect" | Home banner |
| Address | In front of the reception at Selina Playa Venao, Playa Venao, Panama | About |
| Hours | Wednesday–Monday 9am–5pm, closed Tuesday | About |
| Phone / WhatsApp | +(507) 6387-1069 (`50763871069`) | About, WhatsApp button |
| Email | terracottavenao@gmail.com | About |
| Instagram | instagram.com/terracottavenao | About |

## Services (37 bookable/listed + 2 view-only)

Full machine-readable inventory: `research/website-inventory/services.json` (name, Wix slug, URLs, price, duration, language, ages, booking method, policies, photo count, flags).

| Group | Services (website names) | Price |
|---|---|---|
| Daily workshops | Pottery Workshop · Natural Soaps · Candle Crafting · Ceramic Handbuilding · DIY Ceramic Cup · DYI Ceramic Bowl · The Art of Glazing · Nature Painting Workshop · Canvas Art Workshop · Coffee Painting Workshop · Macramé Wallhanger · Macramé Planthanger | $55 · $35 · $35 · $40 · $40 · $40 · $55 · $35 · $35 · $30 · $35 · $35 |
| Kids | Ceramic Kids · Botanic Kids (Sun 11am, alternating) · Canvas Painting Workshop · Kids Drawing Workshop · Ceramic Small Kids 2–4 · Botanic Small Kids 2–4 (Sun 9:30am, **marked "not available"**) | $15 · $15 · $30 · $20 · $15 · $15 |
| Membership sessions | Pottery Membership Session · Glazing Membership Session (plan of 4 or 8 entries, 2 months) | plan price not on page |
| Private | Private Ceramic Handbuilding · Private Natural Soaps · Private Candle Crafting · Private Macramé Art · Private Botanic Kids | From $120 · from $105 ×4 |
| Multiple Day Courses | Beginners Pottery Course (3 days 9–3) · Pottery Course · Botanic Course · Macramé Course · Drawing & Acrylic · Drawing & Watercolor | not shown · $150 ×5 |
| Art & Surf (with Shokogi Surf School) | 1 day / 5 days / 15 days, adults and kids | not shown; booked on shokogi.com |
| View-only (not bookable) | Basket Weaving ($20), Jewelery for Kids ($15) — "only for viewing the second date of the Macramé course" | — |

Common policies (most service pages): online booking closes **3 hours** before; last-minute via WhatsApp; reschedule up to **24 h** (private: **48 h**); no-shows/late cancellations charged **100%**; clay pickup **7–14 days** depending on weather.

## Open Studio pricing (verbatim figures)

Ceramics: local clay $25/kg, white $30/kg; per 3 kg* $100 / $115; Initial Explanation** $10, Trimming $5, Glazing*** $15 per kg clay. Painting on ceramics: acrylics $10/kg own / $10-30 studio; underglaze $15/kg own / $17-37 studio (ready in 3 days); glazing own creations $15/kg. Drawing & Painting: pencil/charcoal $12, natural pigments $12, canvas $15/$20/$25. Jewelry: earrings $15, bracelet $20, necklace $25/$30/$35; macramé base $5 + $2/m thread. All footnotes preserved in the app.

## Shop

Membership & gift cards: Pottery 3x card $150 · 3x Open Studio $70 · 6x Open Studio $135 · Terracotta Kids $85 · Gift Card $15. Ceramic Catalogue: 70 products in Decor (30), Home (1), Kitchen (39). Category pages show no prices; product pages do (e.g. Candle Holder $8.00, bulk discounts 15–25 %). App shows price only where verified and sends ordering to the Wix product page (cart/checkout unchanged).

## Inconsistencies for owner verification

| # | Where | Issue |
|---|---|---|
| 1 | About vs live calendar | About says 9am–5pm; the live Wix calendar lists Open Studio 8am/10am "until 6:00pm" |
| 2 | Pottery Membership Session | Workshops list "3 hr"; service page "2.5 hours per session" |
| 3 | Coffee Painting Workshop | Header 1 hr; "included" says a 2-hour session |
| 4 | Canvas Painting Workshop | List/calendar 1 hr; service page 1.5 hours |
| 5 | Ceramic Handbuilding, DIY Cup, DYI Bowl, Ceramic Kids, Private Handbuilding | Pickup "10–14 days" and "7–14 days" on the same page |
| 6 | Workshops page | Tab spelled "Mutliple Day Courses"; product name "DYI Ceramic Bowl" |
| 7 | Page metadata | Site name appears as "Terracott Art Studi" |
| 8 | Beginners Pottery Course, Art & Surf, membership plans | No price published |
| 9 | Art & Surf (1 day) | Header shows "1 hr" |
| 10 | The Art of Glazing, Glazing Membership | Cancellation heading with no terms |
| 11 | Private workshops | "From $105/$120" — per group or per person not stated; no group size |
| 12 | Nature Painting, Canvas Art, Coffee Painting, Kids Drawing | No photo on the service page |
| 13 | Ages | Only Natural Soaps (16+) and Small Kids (2–4 + adult) state ages |
| 14 | 21 catalogue products on 2nd category pages | Names derived from URL in the app (marked "Name to be confirmed") |
| 15 | Mobile website | At 500 px the header logo and menu overflow horizontally (see comparison report) |

## Wording

Original names, prices, motto, Home welcome text, Open Studio texts and price tables are used as published. Service descriptions were condensed from each page (the extraction tool does not return full verbatim text). In **live mode** the app loads each service's full original description directly from Wix Bookings and shows it under "Full description".
