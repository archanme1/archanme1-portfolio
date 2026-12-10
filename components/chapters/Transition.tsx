"use client";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

type Pt = [number, number];
/** Orthogonal route with 45° chamfered corners — reads as a PCB trace *and* as pipework. */
function route(pts: Pt[], c = 26) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1], [x, y] = pts[i], [x1, y1] = pts[i + 1];
    const u = (a: number) => Math.sign(a);
    const ax = x - u(x - x0) * c * (y === y0 ? 1 : 0), ay = y - u(y - y0) * c * (x === x0 ? 1 : 0);
    const bx = x + u(x1 - x) * c * (y1 === y ? 1 : 0), by = y + u(y1 - y) * c * (x1 === x ? 1 : 0);
    d += ` L${ax} ${ay} L${bx} ${by}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${l[0]} ${l[1]}`;
}

const ROUTES: Pt[][] = [
  [[110, 300], [470, 300], [470, 380], [900, 380], [900, 320], [1500, 320]],
  [[110, 400], [330, 400], [330, 470], [760, 470], [760, 410], [1500, 410]],
  [[110, 500], [250, 500], [250, 560], [1040, 560], [1040, 500], [1500, 500]],
  [[110, 600], [560, 600], [560, 665], [1180, 665], [1180, 590], [1500, 590]],
  [[110, 700], [380, 700], [380, 765], [1300, 765], [1300, 680], [1500, 680]],
  [[700, 150], [700, 380]],
  [[1180, 150], [1180, 320]],
  [[1340, 320], [1340, 230], [1500, 230]],
].map((r) => r as Pt[]);

const AIR = [
  "M110 810 C 420 740, 640 860, 960 790 S 1360 730, 1500 770",
  "M110 850 C 380 800, 700 890, 1020 840 S 1380 790, 1500 820",
  "M110 770 C 300 720, 620 800, 900 750 S 1300 700, 1500 730",
];

function build(tl: gsap.core.Timeline) {
  tl.fromTo(".t-trace", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.14, stagger: 0.015 }, 0)
    .fromTo(".t-ui", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.1 }, 0.04)
    .to(".t-ui", { opacity: 0, y: -30, duration: 0.14 }, 0.3)
    .fromTo(".t-bp", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.34)
    .to(".t-trace", { opacity: 0.1, duration: 0.2 }, 0.32)
    .fromTo(".t-pad", { opacity: 1 }, { opacity: 0, duration: 0.08 }, 0.32)
    .fromTo(".t-pipe", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.22, stagger: 0.02 }, 0.34)
    .fromTo(".t-fit", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.08, stagger: 0.015 }, 0.5)
    .fromTo(".t-air", { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.04 }, 0.66)
    .fromTo(".t-p1", { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.0)
    .to(".t-p1", { opacity: 0, duration: 0.03 }, 0.3)
    .fromTo(".t-p2", { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.34)
    .to(".t-p2", { opacity: 0, duration: 0.03 }, 0.62)
    .fromTo(".t-p3", { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.66)
    // beats
    .fromTo(".t-b1", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, 0.04)
    .to(".t-b1", { autoAlpha: 0, y: -30, duration: 0.05 }, 0.28)
    .fromTo(".t-b2", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, 0.38)
    .to(".t-b2", { autoAlpha: 0, y: -30, duration: 0.05 }, 0.62)
    .fromTo(".t-b3", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, 0.7);
}

const beats = [
  { cls: "t-b1", text: "Different tools.", note: "Signal: code, interfaces, APIs" },
  { cls: "t-b2", text: "Different environments.", note: "Flow: copper, gas, airflow, ductwork" },
  { cls: "t-b3", text: "The same curiosity.", note: "System: understanding how it all fits together" },
];

export function Transition() {
  const outer = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  useScrollTimeline(outer, build, !reduce);

  return (
    <section id="transition" ref={outer} aria-labelledby="transition-title" className={`relative ${reduce ? "" : "h-[360svh] md:h-[420svh]"}`}>
      <div className={`${reduce ? "relative min-h-svh py-24" : "sticky top-0 h-svh"} overflow-hidden bg-charcoal`}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#B6B9B3_1px,transparent_1px),linear-gradient(90deg,#B6B9B3_1px,transparent_1px)] [background-size:48px_48px]" />

        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden fill="none">
          {/* blueprint overlay */}
          <g className="t-bp" stroke="#B6B9B3" opacity={reduce ? 1 : undefined}>
            <g strokeWidth="1" opacity=".35">
              <path d="M110 250 V870 M1500 250 V870" />
              <path d="M110 262 H1500" strokeDasharray="2 8" />
            </g>
            <g strokeWidth="1" opacity=".5">
              <path d="M110 256 V268 M1500 256 V268 M110 262 L130 258 M110 262 L130 266 M1500 262 L1480 258 M1500 262 L1480 266" />
            </g>
            <text x="760" y="252" fontSize="12" fill="#B6B9B3" stroke="none" fontFamily="monospace" letterSpacing="3">NOT TO SCALE</text>
            <g strokeWidth="1" opacity=".5" transform="translate(1180 96)">
              <rect width="320" height="150" />
              <path d="M0 40 H320 M0 100 H320 M180 100 V150" />
              <text x="14" y="26" fontSize="12" fill="#B6B9B3" stroke="none" fontFamily="monospace" letterSpacing="2">SHEET 02 — TRANSITION</text>
              <text x="14" y="76" fontSize="11" fill="#777E7D" stroke="none" fontFamily="monospace">SOFTWARE → SYSTEMS</text>
              <text x="14" y="130" fontSize="11" fill="#777E7D" stroke="none" fontFamily="monospace">REV. 2026</text>
              <text x="194" y="130" fontSize="11" fill="#777E7D" stroke="none" fontFamily="monospace">NTS</text>
            </g>
          </g>

          {/* software window — dissolves into the title block */}
          <g className="t-ui" stroke="#596C76" strokeWidth="1.5" transform="translate(1180 96)">
            <rect width="320" height="150" fill="#15191B" />
            <path d="M0 28 H320" />
            <circle cx="16" cy="14" r="4" fill="#C38B53" stroke="none" /><circle cx="30" cy="14" r="4" /><circle cx="44" cy="14" r="4" />
            <g stroke="none" fill="#596C76">
              <rect x="16" y="46" width="120" height="6" /><rect x="32" y="62" width="180" height="6" /><rect x="32" y="78" width="140" height="6" />
              <rect x="16" y="94" width="90" height="6" /><rect x="32" y="110" width="200" height="6" />
            </g>
          </g>

          {/* circuit traces */}
          <g stroke="#596C76" strokeWidth="2.5" strokeLinejoin="round">
            {ROUTES.map((r, i) => (
              <path key={i} className="t-trace" d={route(r)} pathLength={1} strokeDasharray="1" />
            ))}
          </g>
          <g stroke="#596C76" strokeWidth="2.5" fill="#15191B">
            {[300, 400, 500, 600, 700].map((y) => <circle key={y} className="t-pad" cx="110" cy={y} r="9" />)}
            {[[700, 150], [1180, 150], [1500, 230]].map(([x, y]) => <circle key={`${x}${y}`} className="t-pad" cx={x} cy={y} r="8" />)}
          </g>

          {/* copper pipes grown along the same routes */}
          <g strokeLinejoin="round" strokeLinecap="butt">
            {ROUTES.map((r, i) => {
              const d = route(r);
              return (
                <g key={i}>
                  <path className="t-pipe" d={d} pathLength={1} strokeDasharray="1" stroke="#7a5230" strokeWidth={i > 4 ? 12 : 18} strokeDashoffset={reduce ? 0 : 1} />
                  <path className="t-pipe" d={d} pathLength={1} strokeDasharray="1" stroke="#C38B53" strokeWidth={i > 4 ? 6 : 9} strokeDashoffset={reduce ? 0 : 1} />
                </g>
              );
            })}
          </g>
          {/* flanges / fittings replace the PCB pads */}
          <g stroke="#B6B9B3" strokeWidth="1.5" fill="#15191B">
            {[300, 400, 500, 600, 700].map((y) => <rect key={y} className="t-fit" x="100" y={y - 22} width="14" height="44" />)}
            {[[1500, 320], [1500, 410], [1500, 500], [1500, 590], [1500, 680]].map(([x, y]) => <rect key={y} className="t-fit" x={x - 7} y={y - 22} width="14" height="44" />)}
            {[[900, 380], [760, 470], [1040, 560]].map(([x, y]) => <circle key={x} className="t-fit" cx={x} cy={y} r="14" />)}
          </g>

          {/* airflow */}
          <g stroke="#B6B9B3" strokeWidth="1.5" opacity=".7">
            {AIR.map((d, i) => <path key={i} className="t-air flow-dash" d={d} />)}
          </g>
        </svg>

        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-charcoal via-charcoal/90 to-transparent" />

        {/* phase labels */}
        <div className="wrap pointer-events-none absolute inset-x-0 top-24">
          <ChapterMark id="transition" />
          {!reduce && (
            <div className="relative mt-3 h-4">
              {["Phase A — Signal", "Phase B — Flow", "Phase C — System"].map((t, i) => (
                <TechnicalLabel key={t} className={`t-p${i + 1} absolute left-0`}>{t}</TechnicalLabel>
              ))}
            </div>
          )}
        </div>

        {/* beats */}
        <div className={`wrap ${reduce ? "relative mt-24 space-y-10" : "absolute inset-x-0 bottom-[8svh]"}`}>
          <h2 id="transition-title" className="sr-only">The transition: different tools, different environments, the same curiosity.</h2>
          <div className={reduce ? "" : "relative h-[34svh] md:h-[30svh]"}>
            {beats.map((b) => (
              <div key={b.cls} className={`${b.cls} ${reduce ? "" : "absolute inset-x-0 bottom-0"}`} aria-hidden={false}>
                <p className="display title max-w-[12ch] md:max-w-none">{b.text}</p>
                <TechnicalLabel className="mt-4 block">{b.note}</TechnicalLabel>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
