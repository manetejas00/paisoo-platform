# PAISOO Asset Manifest

**Status:** Planned manifest; no new generated assets are currently available.

| Filename | Purpose | Website page/section | Dimensions | Format | Status |
|---|---|---|---|---|---|
| `public/assets/images/homepage/paisoo-home-hero.webp` | Main editorial hero | `/` — homepage hero | Planned 1920×1080 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/trade/paisoo-trade-analyst.webp` | Product hero | `/products/trade` — hero | Planned 1600×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/invest/paisoo-invest-planning.webp` | Product hero | `/products/invest` — hero | Planned 1600×1000 | Planned WebP | Not generated — TLS failure |
| `public/assets/images/options/paisoo-options-analysis.webp` | Product hero | `/products/options` — hero | Planned 1600×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/academy/paisoo-academy-learning.webp` | Product/learning visual | `/products/academy` — hero | Planned 1600×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/pulse/paisoo-pulse-editorial.webp` | Product/editorial visual | `/products/pulse` — hero | Planned 1600×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/tools/paisoo-tools-planning.webp` | Product visual | `/products/tools` — hero | Planned 1600×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/research/paisoo-research-desk.webp` | Research editorial visual | `/research` — optional section | Planned 1400×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/about/paisoo-about-team.webp` | Team/culture visual | `/about` — team section | Planned 1400×1000 | Planned WebP | Not generated — provider credential failure |
| `public/assets/images/trust/paisoo-trust-review.webp` | Documentation/trust visual | Optional trust section | Planned 1400×1000 | Planned WebP | Not generated — provider credential failure |

Photography entries are planned additions. Latest photo retry: invalid credential. Model reuse checks pending.

Delivered: `public/assets/images/homepage/market-clarity.svg` — new original vector, 840×510, homepage hero only. Financial documents grouped into research folders. Used once.

`src/components/story-art.tsx` renders 15 responsive inline SVG variations (640×350) using Lucide symbols. Each shares the paper-and-folder composition with a distinct pair of symbols, caption and labels. The six product slugs map to their respective product heroes. About, Products, Research, Support, Calculators, News and Pricing use their route names. `/academy` uses `lessons`, and the homepage newsletter uses `newsletter`. No external image requests.

Additional reserved slots (new, ungenerated, WebP targets). Expand each product slug once for each row; never share a file between slots.

| Path under public/assets/images | Placement | Dimensions | Subject |
|---|---|---|---|
| `homepage/paisoo-{slug}-card.webp` | `/` ecosystem | 900×700 | Trade discussion, investor, risk review, student, journalist, planner respectively |
| `{slug}/paisoo-{slug}-workflow.webp` | `/products/{slug}` workflow | 1400×1000 | Technical review, family planning, risk meeting, workshop, newsroom, calculator consultation respectively |
| `homepage/paisoo-report-review.webp` | `/` latest research | 1200×900 | Experienced analyst reading a report |
| `homepage/paisoo-collaboration.webp` | `/` About | 1400×1000 | Colleagues discussing education materials |

Slug order: trade, invest, options, academy, pulse, tools. Trust placement: homepage transparency. Illustrative subjects must never be identified as staff.
