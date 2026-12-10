# TECHNICAL

## Stack
Next.js (App Router) · React · TypeScript strict · Tailwind CSS v4 (`@theme` tokens) · GSAP + ScrollTrigger (scroll-linked) · Motion (`motion/react`, UI transitions/reveals) · Three.js + @react-three/fiber + drei · lucide-react.
One animation owner per concern: GSAP → scroll-linked; Motion → mount/expand transitions; R3F `useFrame` → 3D.

## Structure
`app/` (layout, page, sitemap, robots, icon, manifest) · `components/{layout,hero,journey,hvac,software,credentials,contact,ui}` · `data/*.ts` typed content · `hooks/` · `lib/` · `types/` · `public/`.
Content is separated from presentation: edit `data/*` only to update the resume.

## 3D
- `HeroScene` and `HVACScene` are `dynamic(..., { ssr:false })`, mounted only when WebGL is detected (`lib/webgl.ts`) and the section is near the viewport (`useInView`). `frameloop="demand"`/"never" while off-screen.
- Procedural geometry only: turbine impeller (extruded blades), circuit-trace ring (tube/line geometry), torus rings, airflow particles (instanced points on helices).
- DPR `[1, 1.5]`; reduced-motion → static frame; WebGL absent → SVG fallback.

## Accessibility
Semantic landmarks, skip link, one `h1`, ordered headings, visible focus (`:focus-visible` cobalt outline), `aria-expanded` on disclosures, `aria-pressed` on selectable components, 3D canvases `aria-hidden` with text equivalents (HVAC components also exist as an accessible list of buttons).

## SEO
Metadata API (title, description, OG, Twitter), `app/sitemap.ts`, `app/robots.ts`, JSON-LD `Person` (name, job titles, email-free, url from env, sameAs LinkedIn). Canonical only if `NEXT_PUBLIC_SITE_URL` is set.

## Credential status
Computed at render from `issued`/`expires` (YYYY-MM) vs current date: `active` | `expiring` (≤ 6 months) | `expired` | `no-expiry`. Never hard-coded.

## Deployment
Static-friendly; deploy to Vercel or any Node host. No env required.
