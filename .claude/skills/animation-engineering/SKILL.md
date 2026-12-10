---
name: animation-engineering
description: Scroll-driven sequences with GSAP ScrollTrigger on sticky stages, Motion for UI transitions, reduced-motion support.
---
# Animation engineering
- Pinned sequences = tall container + inner `sticky top-0 h-svh` + one scrubbed ScrollTrigger timeline (`lib/gsap.ts`, `useScrollTimeline`). Never intercept wheel/touch scrolling.
- Default DOM/CSS state = final readable state; use `fromTo`. Reduced motion: do not create timelines; render the static stacked layout.
- Animate transform/opacity/stroke-dashoffset/clip. Build functions live at module scope (stable identity). Always revert via gsap.context.
- One owner per property: GSAP scroll-linked; Motion expand/collapse; CSS keyframes for the opening reveal; R3F useFrame for 3D.
**Checklist**: ScrollTrigger.refresh after layout changes · cleanup · mobile sticky heights · pause rain/3D off-screen.
