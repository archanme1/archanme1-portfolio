# DESIGN — AFTER HOURS / Digital Field Journal (v2, supersedes the blueprint/cobalt identity)

## Concept
A cinematic night-city journey told in chapters: Apple-style scroll-controlled sequences (sticky stages, scrubbed timelines) × a desaturated industrial, rainy, sodium-lit atmosphere × experimental typography. Not a resume layout. No Rockstar/GTA assets or UI; all imagery is original and procedural (SVG skylines, WebGL scene, canvas rain, film grain).

## Palette (tokens in app/globals.css)
asphalt #15191B · charcoal #202629 · concrete #777E7D · fog #B6B9B3 · paper #E9E6DE · steel #596C76 · amber #C38B53 (sparingly: lights, one CTA, active state) · oxide #444B4C.
Credentials chapter inverts to paper-on-asphalt for contrast. No electric blue, purple, neon, gradient buttons.

## Type (3 families)
Anton (display, uppercase, tight) · Manrope (body) · IBM Plex Mono (annotations, dates, labels). Hierarchy: mega (opening/word beats, may bleed off-container) → chapter titles (clamp ~3–9vw) → body 16–20px → mono 11–12px metadata. Not every heading is huge.

## Chapters
00 Opening (sticky 3D dolly) · 01 The World (layered parallax city, two plain statements, live weather) · 02 The Field (**primary**: HVAC focus list, exploded HVAC scene, capability index, featured *Welcome to HVAC* link, field log) · 03 The Digital World (**secondary**: smaller typographic stack, software log, quiet Juncify link) · 04 Education · 05 Credentials (paper index cards) · 06 About · 07 Contact + footer.

Visual weight rule: HVAC gets the larger type, the 3D scene and the featured project; software is one tier smaller (shorter composition, smaller headline, one-line project).

## Motion rules
- Sticky stage (`position: sticky` in a tall container) + GSAP ScrollTrigger scrub = pinned sequences. Native scrolling is never intercepted (no Lenis, no wheel hijack).
- Defaults in CSS/DOM are the **final readable state**; GSAP uses `fromTo` so reduced-motion (no timelines, stacked static layout) and no-JS stay legible.
- Opening headline reveal is CSS keyframes (works pre-hydration). Motion library only for expand/collapse + small reveals.
- Rain/3D pause when off-screen; reduced motion removes rain, grain animation, cursor, and scrub.

## Responsive
Sticky stages shorten on mobile (≈200–260svh); tech composition reflows to wrapped type; 3D DPR ≤1.5, scene scaled by viewport width.
