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

## Weather (v3)
- `GET /api/weather?lat&lon` (app/api/weather/route.ts): server-side proxy to Open-Meteo (free, **no API key**). Validates and rounds coordinates to 2 decimals, caches upstream 10 min (`next.revalidate`), returns `{kind,label,tempC,isDay}`; 400 on bad input, 502 on upstream failure. If a keyed provider is ever used, the key lives in a server env var here — never in client code.
- `WeatherProvider` (client context): loads the default location (Cambridge, ON) immediately, then asks the browser for geolocation **once** on first visit (skipped if the Permissions API says denied). Result is remembered in `localStorage` (`ah.geo.v1`): coordinates 24 h, refusal 24 h. A declined visitor sees Cambridge and a manual "Use my location" link; never re-prompted automatically.
- Kinds: clear, cloudy, fog, drizzle, rain, thunder, snow (WMO codes mapped in `lib/weather.ts`). Effects: 2D `WeatherCanvas` in The World (rain/drizzle/snow/thunder + lightning flash; fog and overcast tint layers; none for clear) and the same kinds in the 3D opening (streak count/speed/length, scene fog density). Errors show "Weather unavailable" with no precipitation.
- Reduced motion: no particles or lightning.
