---
name: portfolio-quality-review
description: Review the portfolio for responsive design, accessibility, SEO, performance, content accuracy and interaction behaviour before release.
---
# Portfolio quality review
Run in order and report only what was actually executed.
1. `npm run typecheck && npm run lint && npm run build`.
2. Browser: load `/` headless, capture console errors & failed requests at 390×844 and 1440×900.
3. A11y: single h1, heading order, skip link, keyboard through nav/timeline/HVAC/credentials, `aria-expanded/pressed`, contrast, reduced motion.
4. Content: compare against `specs/CONTENT.md` (dates, titles, statuses, no ID numbers, no invented facts).
5. SEO: metadata, OG, sitemap.xml, robots.txt, JSON-LD validity.
6. Perf: lazy 3D, no huge assets, DPR cap, fallback with WebGL off.
7. Never state Lighthouse numbers unless Lighthouse was run.
