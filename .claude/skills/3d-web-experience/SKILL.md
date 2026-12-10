---
name: 3d-web-experience
description: Implement performant, resilient React Three Fiber scenes with fallbacks. Use for the hero object and HVAC exploded view.
---
# 3D web experience
**Purpose:** 3D that has meaning (digital ↔ physical) without hurting usability.

**Constraints**
- `dynamic(() => import(...), { ssr: false })`; mount only if `hasWebGL()` and section is near viewport.
- Procedural geometry/materials only; share via `useMemo`; no `new` in `useFrame`.
- `dpr={[1, 1.5]}`, `antialias` on desktop only, `powerPreference: "high-performance"`.
- Pause (`frameloop="never"`) when off-screen or tab hidden; static pose under reduced motion.
- Pointer/scroll drive *targets*; damp toward them with `THREE.MathUtils.damp`.
- Canvas is `aria-hidden`; every 3D interaction has a DOM equivalent.
- Always provide a polished loading state and an SVG fallback.

**Checklist**
- [ ] No console warnings · [ ] fallback renders with WebGL disabled · [ ] mobile DPR capped · [ ] motion has intent (rotor speed ↔ scroll, rings ↔ pointer).
