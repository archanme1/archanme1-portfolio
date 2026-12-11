# ACCEPTANCE CRITERIA
- [ ] AC-01 Hero: h1 "ARCHAN BHATTA", subheading, supporting text, two CTAs, scroll cue, coordinates metadata.
- [ ] AC-02 3D hero renders procedurally (turbine, circuit ring, rings, airflow), reacts to pointer + scroll; SVG fallback without WebGL; static under reduced motion.
- [ ] AC-03 Custom cursor only on fine pointers, never hides the system cursor on interactive elements' usability, off under reduced motion.
- [ ] AC-04 Nav: section-aware active indicator, mobile menu (Esc closes, focus visible), skip link, back-to-top.
- [ ] AC-05 Philosophy: heading + 3 animated modules (Digital/Mechanical/Practical).
- [ ] AC-06 Timeline: 5 entries (+education node as period), expandable, keyboard accessible (`aria-expanded`), software vs HVAC periods distinguishable, circuit→pipe transition, progress indicator, usable on mobile.
- [ ] AC-07 HVAC: selectable 3D/diagram components with info panel; accessible button list mirror; 5 capability categories with exact bullets.
- [ ] AC-08 Software: 3 groups with exact tech, project showcase typed + placeholder clearly labelled.
- [ ] AC-09 Education: 3 entries, exact dates.
- [ ] AC-10 Credentials: 10 cards, expandable, computed status (never expired-as-active), no IDs.
- [ ] AC-11 About + Contact: mailto, tel, LinkedIn; footer text.
- [ ] AC-12 Reduced motion respected everywhere.
- [ ] AC-13 `npm run typecheck`, `npm run lint`, `npm run build` all pass.
- [ ] AC-14 No console errors on load (headless check).
- [ ] AC-15 SEO: metadata, OG/Twitter, sitemap, robots, JSON-LD Person, icon.
- [ ] AC-16 Content matches CONTENT.md.

## v3
- [x] AC-20 Weather: visitor geolocation (once, remembered), default Cambridge ON on decline/unavailable, readout shows place/temp/condition, effects match kind (no always-rain), graceful loading/error, no keys in client.
- [x] AC-21 Chapter 01 shows only the two plain HVAC/software statements; no Digital/Physical/Real-world words, no pipeline, no phases.
- [x] AC-22 HVAC is visually primary (Field before Software, larger); software secondary.
- [x] AC-23 Welcome to HVAC (featured, Field) and Juncify Store (secondary, Software) link to the real sites in new tabs with rel noopener.
- [x] AC-24 Opening copy states HVAC professional in Ontario with software background.
