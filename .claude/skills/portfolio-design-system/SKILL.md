---
name: portfolio-design-system
description: Maintain the AFTER HOURS identity — asphalt/steel/amber palette, Anton + Manrope + IBM Plex Mono, cinematic industrial composition. Use when adding or restyling any UI.
---
# Portfolio design system (AFTER HOURS)
**Constraints**
- Colours only from tokens in `app/globals.css`: asphalt, charcoal, concrete, fog, paper, steel, amber, oxide. Amber is sparing (lights, one CTA, active state). No electric blue, purple, neon, glass cards, gradient buttons.
- Type: Anton display (uppercase), Manrope body, IBM Plex Mono annotations. Mix huge and tiny; not every heading is huge.
- Imagery is original/procedural. Never use Rockstar/GTA names, logos, art or UI.
- Compose asymmetrically; let type bleed off-container; avoid repeated rounded dark cards.
- Use `.mono-label`, `.display`, `ChapterMark`, `Button` instead of re-creating.
**Checklist**: token colours only · text contrast ≥ 4.5:1 for body · focus-visible · works at 360px · reduced-motion layout still reads.
