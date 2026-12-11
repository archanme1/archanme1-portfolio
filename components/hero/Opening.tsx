"use client";
import dynamic from "next/dynamic";
import { useCallback, useRef } from "react";
import { profile } from "@/data/profile";
import { useWebGL } from "@/hooks/useWebGL";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { scrollState } from "@/hooks/useScrollY";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { useWeather } from "@/components/weather/WeatherProvider";
import { WeatherReadout } from "@/components/weather/WeatherReadout";
import { HeroFallback } from "./HeroFallback";

const OpeningScene = dynamic(() => import("./OpeningScene"), { ssr: false, loading: () => <HeroFallback loading /> });

function build(tl: gsap.core.Timeline) {
  tl.to(".o-cue", { opacity: 0, duration: 0.08 }, 0)
    .to(".o-meta", { opacity: 0, y: -20, duration: 0.15 }, 0.02)
    .to(".o-l1", { xPercent: -14, duration: 0.6 }, 0.05)
    .to(".o-l2", { xPercent: 8, duration: 0.6 }, 0.05)
    .to(".o-l3", { xPercent: -6, duration: 0.6 }, 0.05)
    .to(".o-copy", { opacity: 0, y: 30, duration: 0.2 }, 0.05)
    .to(".o-text", { opacity: 0, duration: 0.25 }, 0.5)
    .to(".o-veil", { opacity: 1, duration: 0.25 }, 0.8);
}

export function Opening() {
  const outer = useRef<HTMLElement>(null);
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const { data } = useWeather();
  const [stageRef, inView] = useInView<HTMLDivElement>("0px");
  const onProgress = useCallback((p: number) => { scrollState.progress = p; }, []);
  useScrollTimeline(outer, build, !reduced, onProgress);

  return (
    <section id="top" ref={outer} aria-labelledby="opening-title" className={`relative ${reduced ? "" : "h-[230svh] md:h-[260svh]"}`}>
      <div ref={stageRef} className={`${reduced ? "relative min-h-svh" : "sticky top-0 h-svh"} overflow-hidden bg-asphalt`}>
        <div className="absolute inset-0">
          {webgl ? <OpeningScene active={inView} reduced={reduced} weather={data?.kind ?? null} /> : webgl === false ? <HeroFallback /> : <HeroFallback loading />}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#15191b_100%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-asphalt via-asphalt/60 to-transparent" />

        <div className="o-text wrap relative flex min-h-svh flex-col justify-between pb-10 pt-24">
          <div className="o-meta flex items-start justify-between gap-6 fade-in" style={{ animationDelay: "0.4s" }}>
            <div>
              <p className="font-display text-xl uppercase tracking-[0.08em]">{profile.nameUpper}</p>
              <TechnicalLabel className="mt-1 block">Digital Field Journal / 2026</TechnicalLabel>
            </div>
            <WeatherReadout />
          </div>

          <div>
            <h1 id="opening-title" className="display -ml-[0.03em] max-w-[100vw] !text-[clamp(3.6rem,12.2vw,13.5rem)] leading-[0.88]">
              <span className="sr-only">Archan Bhatta: </span>
              {profile.headline.map((l, i) => (
                <span key={l} className="line-mask">
                  <span className={`line-in o-l${i + 1} ${i === 1 ? "text-fog/90" : ""} ${i === 2 ? "text-amber" : ""}`} style={{ animationDelay: `${0.5 + i * 0.18}s` }}>
                    {l}
                  </span>
                </span>
              ))}
            </h1>
            <div className="o-copy mt-8 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end">
              <p className="fade-in max-w-md text-fog" style={{ animationDelay: "1.5s" }}>
                {profile.opening}
              </p>
              <a href="#world" className="o-cue fade-in flex items-center gap-4 self-start font-mono text-[0.7rem] uppercase tracking-[0.2em] text-fog hover:text-amber md:self-auto" style={{ animationDelay: "1.8s" }} aria-label="Scroll to begin the journey">
                Scroll
                <span aria-hidden className="relative h-12 w-px overflow-hidden bg-oxide">
                  <span className="absolute inset-x-0 top-0 h-4 bg-amber [animation:cue_2.2s_ease-in-out_infinite]" />
                </span>
              </a>
            </div>
          </div>
        </div>
        <div aria-hidden className="o-veil pointer-events-none absolute inset-0 bg-asphalt opacity-0" />
      </div>
    </section>
  );
}
