"use client";
import { useRef } from "react";
import { themes } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { Skyline, NearRoof } from "@/components/scene/CityLayers";
import { RainCanvas } from "@/components/scene/RainCanvas";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

// Layers are wider than the viewport; each drifts at its own rate (parallax depth).
function build(tl: gsap.core.Timeline) {
  tl.fromTo(".w-far", { xPercent: 0 }, { xPercent: -10 }, 0)
    .fromTo(".w-mid", { xPercent: 0 }, { xPercent: -22 }, 0)
    .fromTo(".w-near", { xPercent: 0, yPercent: 0 }, { xPercent: -40, yPercent: 8 }, 0)
    .fromTo(".w-lamp", { xPercent: 0, opacity: 0.35 }, { xPercent: -120, opacity: 0.9 }, 0)
    .fromTo(".w-sky", { yPercent: 0 }, { yPercent: -8 }, 0)
    // beat 1: the thesis
    .fromTo(".w-b0", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: "power2.out" }, 0.02)
    .to(".w-b0", { autoAlpha: 0, y: -50, duration: 0.07, ease: "power2.in" }, 0.24)
    // beats 2–4: the three worlds
    .fromTo(".w-b1", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.3)
    .fromTo(".w-b1 .wi", { yPercent: 105 }, { yPercent: 0, duration: 0.07, stagger: 0.025, ease: "power3.out" }, 0.3)
    .to(".w-b1", { autoAlpha: 0, duration: 0.05 }, 0.5)
    .fromTo(".w-b2", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.53)
    .fromTo(".w-b2 .wi", { yPercent: 105 }, { yPercent: 0, duration: 0.07, stagger: 0.025, ease: "power3.out" }, 0.53)
    .to(".w-b2", { autoAlpha: 0, duration: 0.05 }, 0.73)
    .fromTo(".w-b3", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.76)
    .fromTo(".w-b3 .wi", { yPercent: 105 }, { yPercent: 0, duration: 0.07, stagger: 0.025, ease: "power3.out" }, 0.76);
}

const placement = [
  "left-[2vw] top-[16svh] items-start text-left",
  "right-[2vw] top-[22svh] items-end text-right",
  "left-[2vw] top-[14svh] items-start text-left",
] as const;

export function World() {
  const outer = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  useScrollTimeline(outer, build, !reduce);

  return (
    <section id="world" ref={outer} aria-labelledby="world-title" className={`relative ${reduce ? "" : "h-[300svh] md:h-[340svh]"}`}>
      <div className={`${reduce ? "relative min-h-svh" : "sticky top-0 h-svh"} overflow-hidden bg-asphalt`}>
        {/* sky + haze */}
        <div aria-hidden className="w-sky absolute -inset-x-0 -top-[10%] h-[120%] bg-gradient-to-b from-[#0f1213] via-[#1b2124] to-[#2d3538]" />
        <div aria-hidden className="absolute inset-x-0 bottom-[28%] h-[30%] bg-[radial-gradient(ellipse_at_30%_100%,rgba(195,139,83,0.28),transparent_60%)]" />

        {/* city layers */}
        <div aria-hidden className="w-far absolute bottom-[26%] left-0 h-[46%] w-[125%] opacity-90">
          <Skyline seed={11} fill="#2c3538" minH={200} maxH={460} windows={0.04} className="h-full w-full" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-[20%] h-[34%] bg-gradient-to-t from-[#3a4447]/50 to-transparent" />
        <div aria-hidden className="w-mid absolute bottom-[14%] left-0 h-[58%] w-[150%]">
          <Skyline seed={29} fill="#1b2123" minH={250} maxH={620} windows={0.1} className="h-full w-full" />
        </div>
        <div aria-hidden className="w-near absolute -bottom-[2%] left-0 h-[46%] w-[190%]">
          <NearRoof className="h-full w-full" />
        </div>
        {/* sodium streetlamp glow drifting through the foreground */}
        <div aria-hidden className="w-lamp lamp absolute bottom-[6%] left-[88%] h-[50vmin] w-[50vmin] rounded-full bg-[radial-gradient(circle,rgba(195,139,83,0.5),transparent_65%)]" />
        <RainCanvas density={160} className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#15191b_110%)]" />

        {/* type */}
        <div className={`absolute inset-0 ${reduce ? "static flex flex-col gap-16 py-28" : ""}`}>
          <div className={`wrap ${reduce ? "" : "absolute inset-x-0 top-[18svh]"} w-b0`}>
            <ChapterMark id="world" className="mb-6" />
            <h2 id="world-title" className="display title max-w-[15ch] text-paper">
              I&apos;ve always been interested in understanding how things work.
            </h2>
          </div>
          {themes.map((t, i) => (
            <div key={t.id} className={`w-b${i + 1} ${reduce ? "wrap" : `absolute flex flex-col ${placement[i]}`}`}>
              <p className="display mega !text-[clamp(3.6rem,17vw,17rem)] leading-[0.84]">
                {t.word.map((w, k) => (
                  <span key={w} className="block overflow-hidden pb-[0.03em]">
                    <span className={`wi block ${k === 1 ? "outline" : ""} ${i === 1 && k === 0 ? "text-amber" : ""}`}>{w}</span>
                  </span>
                ))}
              </p>
              <TechnicalLabel className="mt-4 max-w-xs normal-case !tracking-[0.06em]">
                0{i + 1} — {t.text}
              </TechnicalLabel>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
