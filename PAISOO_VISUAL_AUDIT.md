# PAISOO Visual Audit

**Audit date:** 2026-12-20

**Target:** `https://paisoo-platform.vercel.app/` and local source in this repository
**Reference:** [OpenDesign Open-Source Project Page prompt](https://open-design.ai/prompts/open-source-project/?type=websites)

## Scope and baseline

The live target is the PAISOO financial research and education platform powered by AVC Dhanam. The separate `paisoo.com` property is a Nepal business marketplace and is not in scope. The deployed homepage returned HTTP 200 and showed the same brand, routes, and overall content as the local App Router source during this audit.

OpenDesign's page is a prompt/reference experience for an open-source project page, not a fintech website. Its useful transferable qualities are editorial hierarchy, intentional whitespace, prominent visual compositions, and clear section rhythm. Its open-source-specific content and visuals are not suitable for copying.

## Route inventory (source-derived)

| Route | Page purpose | Current visual/asset notes |
|---|---|---|
| `/` | Marketing homepage | CSS-built hero/product overview, ticker, functional chart, research/pricing/about/FAQ; no photography |
| `/about` | About Paisoo | Typography and cards; no photography |
| `/products` | Product ecosystem | Product cards; no photography |
| `/products/trade` | Trade product | Shared `ProductPage` hero and demo preview; no photography |
| `/products/invest` | Invest product | Shared `ProductPage`; no photography |
| `/products/options` | Options education | Shared `ProductPage`; no photography |
| `/products/academy` | Academy product | Shared `ProductPage`; no photography |
| `/products/pulse` | Pulse product | Shared `ProductPage`; no photography |
| `/products/tools` | Tools product | Shared `ProductPage`; no photography |
| `/research` | Research archive | Filters, cards and labels; no photography |
| `/research/india-consumer-resilience-framework` | Research report | Editorial text layout; no photography |
| `/research/rate-sensitivity-playbook` | Research report | Editorial text layout; no photography |
| `/research/options-risk-defined-primer` | Research report | Editorial text layout; no photography |
| `/research/weekly-market-structure-note` | Research report | Editorial text layout; no photography |
| `/pricing` | Plans and demo checkout | Functional pricing UI; no photography |
| `/calculators` | Financial calculators | Functional inputs and charts; no photography |
| `/academy` | Learning catalogue | Course/module cards; no photography |
| `/news` | Market Pulse/news feed | Editorial cards; no photography |
| `/login` | Demo login | Form UI; no photography |
| `/signup` | Demo registration | Form UI; no photography |
| `/dashboard` | Member overview | Functional demo dashboard; no photography |
| `/dashboard/watchlist` | Watchlist | Functional data table/cards; no photography |
| `/dashboard/portfolio` | Portfolio | Functional portfolio interface; no photography |
| `/dashboard/learning` | Learning progress | Functional progress UI; no photography |
| `/dashboard/notifications` | Notifications | Functional list; no photography |
| `/dashboard/subscription` | Subscription status | Functional subscription UI; no photography |
| `/account` | Account settings | Form/settings UI; no photography |
| `/admin` | Demo admin | Functional administration UI; no photography |
| `/support` | Support | Contact/help content; no photography |
| `/legal/disclosures` | Disclosures and risk | Legal text template; no photography |
| `/legal/privacy` | Privacy policy | Legal text template; no photography |
| `/legal/terms` | Terms | Legal text template; no photography |
| `/legal/refund` | Refund policy | Legal text template; no photography |
| `/legal/grievance` | Grievance | Legal text template; no photography |
| `/api/razorpay/order` | Order API | No page imagery |
| `/api/razorpay/verify` | Verification API | No page imagery |
| `/robots.txt`, `/sitemap.xml` | SEO endpoints | No page imagery |

The route inventory is derived from `src/app/**/page.tsx`, `route.ts`, and metadata route files. The catch-all 404 is implemented by `src/app/not-found.tsx`.

## Existing visual design

- Background: off-white `#F8F9F5`; text/ink navy `#111827`; lime accent `#D8F36A`.
- Typography: Space Grotesk for display and Inter for body text via `next/font`.
- Layout: `container-shell`, section padding, border-led cards, CSS `bg-architect`, responsive Tailwind grids, subtle motion/reveal effects.
- Icons: Lucide React; charts: TradingView Lightweight Charts and Recharts. These are functional UI graphics and must not be replaced by generated imagery.
- Dark/light theme is supported by CSS variables and `ThemeProvider`.
- Existing photography: none. `src/app/favicon.ico` is a browser icon.
- Existing image tags/components: **none found**. No mobile-specific image variants found.
- Existing SVG/logo artwork: no standalone asset found; the brand mark is rendered through React/CSS components. Preserve that source.
- Existing backgrounds: CSS-only; no raster background images.
- Broken/duplicate/unused image assets: not applicable at baseline, since no photo assets are present.

## Image-to-section mapping and recommended requirements

| Site area | Current state | Recommended new visual |
|---|---|---|
| Homepage hero | CSS composition and functional info panel | One premium Indian fintech editorial hero, wide landscape with negative space; never imply live market values |
| Homepage editorial sections | Text/cards/chart | 2–3 supporting images at most: analyst workspace, long-term planning, and education/team; avoid decorating calculators/pricing |
| Product pages | Reusable product template with demo data panel | One unique, semantically matched hero per product: Trade analyst, Invest planning, Options risk analysis, Academy learning, Pulse editorial desk, Tools planning workspace |
| Research archive and reports | Text-first archive/reports | One or two editorial research-desk/report-review images; do not add images to every report or make images look like endorsements |
| About | Text and cards | Team collaboration / research office image |
| Trust/disclosures | Text and legal templates | Optional restrained documentation/workflow image only on a relevant trust section; no certificates, regulatory marks, or implied approvals |
| Calculators, pricing, account/auth, dashboard, admin | Functional UI | No photography recommended; keep charts and data UI legible, accurate, and clearly labelled |

## Risks and implementation guardrails

- Keep sample market values and charts as application-rendered, demo-labelled content.
- Do not change prices, formulas, access controls, auth, payment APIs, route structure, or compliance copy for this visual task.
- Use `next/image` with explicit dimensions, descriptive alt text, responsive `sizes`, and `priority` only for above-the-fold hero imagery.
- Use unique imagery for each product hero. Do not reuse a hero across product pages.
- Generated photographs must not include legible text, logos, financial figures, or regulatory symbols.
- Treat legal, account, admin, and calculator interfaces as utility-first; imagery there would likely reduce clarity.
- Never publish invented performance, analyst credentials, testimonials, or verified-company claims.

## Phase-one conclusion

Refresh for neon brief: all 34 deployed page responses contained zero img tags. Four report paths returned 404 (static folders read an absent slug); 30 returned 200 including client-guarded shells. Local unfinished auth removal conflicts with the new preservation requirement. Restore the deployed flows. At 768–1023px both the primary links and mobile menu are hidden. Footer social links risk overflow. Pale lime loses contrast on white. Use ink on neon, deeper green for light-mode text, visible focus rings and a single navigation breakpoint. Add distinct product supporting shots and separate homepage card photographs.

The site has a cohesive, restrained Paisoo palette and no existing image library to replace. The biggest opportunity is adding a small, carefully art-directed set of original editorial photographs to the homepage, product pages, research and About—not redesigning functional UI or turning the platform into an image-heavy stock-photo site.
