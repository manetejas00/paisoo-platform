# PAISOO Image Inventory

**Audit date:** 2026-12-20

Added after audit: `homepage/market-clarity.svg`, an original hand-coded illustration.
**Target:** PAISOO fintech platform (`paisoo-platform.vercel.app`)

## Existing assets

The browser icon `src/app/favicon.ico` is retained separately from the photo inventory. The latest hero request also failed authentication. No source photography was overwritten.

| Asset type/location | Count | Findings |
|---|---:|---|
| Files under `public/` | 0 | No public image library exists |
| Raster images under `src/` | 0 | No PNG/JPEG/WebP/AVIF assets found |
| Standalone SVG assets | 0 | No SVG file found; the logo is rendered by source components |
| `<img>`/Next `<Image>` in source | 0 | No photographic content in current app code |
| Homepage rendered `<img>` elements | 0 | Verified against live homepage |
| CSS photo backgrounds | 0 | CSS grid/gradient backgrounds only |
| Functional chart graphics | Existing | Recharts and Lightweight Charts; not image assets and must remain application-rendered |

## Existing image-to-section mapping

There are no image files or rendered photo images to map. The homepage hero, product heroes, research, About, and other public pages currently use text, CSS backgrounds, cards, icons, or application-rendered charts. This means there are no duplicate/outdated images or broken image URLs at baseline.

## Required original assets (planned, not generated)

The following are requirements from the visual audit, not files currently present:

| Proposed filename | Purpose/page | Target composition |
|---|---|---|
| `public/assets/images/homepage/paisoo-home-hero.webp` | Homepage hero | Wide Indian fintech editorial photo; subject right, headline-safe negative space left |
| `public/assets/images/trade/paisoo-trade-analyst.webp` | Paisoo Trade | Analyst at research workstation; charts remain abstract and non-readable |
| `public/assets/images/invest/paisoo-invest-planning.webp` | Paisoo Invest | Long-term planning discussion, calm and human |
| `public/assets/images/options/paisoo-options-analysis.webp` | Paisoo Options | Risk analysis and abstract payoff diagrams; no profit promise |
| `public/assets/images/academy/paisoo-academy-learning.webp` | Paisoo Academy | Educator and young professionals learning |
| `public/assets/images/pulse/paisoo-pulse-editorial.webp` | Paisoo Pulse | Financial editorial/research desk |
| `public/assets/images/tools/paisoo-tools-planning.webp` | Paisoo Tools | Planning desk; no generated numbers or charts |
| `public/assets/images/research/paisoo-research-desk.webp` | Research archive/editorial section | Analysts reviewing methodology and reports |
| `public/assets/images/about/paisoo-about-team.webp` | About Paisoo | Indian fintech research/education team |
| `public/assets/images/trust/paisoo-trust-review.webp` | Optional trust section | Document review, with no seals/certifications |

## Generation outcome

Ten image-generation requests were started for the proposed assets. All failed at the image provider with credential or TLS errors before producing files. Therefore:

- Generated image files: **0**
- Image format/dimensions available: **none**
- Images replaced: **0**
- Unused assets removed: **0**
- Failed attempts did not create local files.

Do not treat the proposed filenames above as existing assets. Retry image generation only after the provider credentials/service are working and the user explicitly asks to retry.

## Quality findings and recommendations

- Since there are no existing photos, there is no source-image quality to grade or image duplication to resolve.
- Keep charts and dashboard graphics tied to real app data or clearly labelled demo data.
- Add a broken-image fallback and meaningful alt text when actual files become available.
- Prefer Next.js `Image` with fixed aspect ratios and `sizes`; prioritize only the hero and lazy-load below-the-fold images.
- Optimize/convert delivered assets to WebP/AVIF only after confirming original visual quality and dimensions.
