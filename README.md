# Archan Bhatta — AFTER HOURS / Digital Field Journal

Cinematic, chapter-based portfolio (pinned scroll sequences, 3D turbine opening, procedural night-city imagery). Stack: Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS v4 · GSAP ScrollTrigger · Motion · Three.js / React Three Fiber / drei.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

## Edit content (no component changes needed)
| What | File |
|---|---|
| Name, contact, tagline, nav | `data/profile.ts` |
| Work history (software log + field log) | `data/experience.ts` |
| Education | `data/education.ts` |
| Credentials (status is computed from dates) | `data/certifications.ts` |
| Tech words (+ where used), field skills, HVAC parts | `data/skills.ts` |
| Projects (remove `placeholder`, add image/GitHub/live URLs) | `data/projects.ts` |

## Weather
The page shows the visitor's real conditions (browser location, asked once; defaults to Cambridge, ON). Data comes from Open-Meteo via `app/api/weather` — no API key needed. See `specs/TECHNICAL.md`.

## Assets to add
- `public/downloads/Archan-Bhatta-Resume.pdf` — the Download resume button enables itself when the file exists (checked at build time).
- Optional: project screenshots in `public/images/`, set `NEXT_PUBLIC_SITE_URL` for canonical URL, sitemap, JSON-LD `url`.

## Project workflow
Specs live in `specs/` (source of truth). Project agents are in `.claude/agents/`, skills in `.claude/skills/`.
