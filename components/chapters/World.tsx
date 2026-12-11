"use client";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { Skyline, NearRoof } from "@/components/scene/CityLayers";
import { WeatherCanvas } from "@/components/scene/WeatherCanvas";
import { useWeather } from "@/components/weather/WeatherProvider";
import { WeatherReadout } from "@/components/weather/WeatherReadout";
import { ChapterMark } from "@/components/ui/ChapterMark";

// Layers are wider than the viewport; each drifts at its own rate (parallax depth).
function build(tl: gsap.core.Timeline) {
  tl.fromTo(".w-far", { xPercent: 0 }, { xPercent: -10 }, 0)
    .fromTo(".w-mid", { xPercent: 0 }, { xPercent: -22 }, 0)
    .fromTo(".w-near", { xPercent: 0, yPercent: 0 }, { xPercent: -40, yPercent: 8 }, 0)
    .fromTo(".w-lamp", { xPercent: 0, opacity: 0.35 }, { xPercent: -120, opacity: 0.9 }, 0)
    .fromTo(".w-sky", { yPercent: 0 }, { yPercent: -8 }, 0)
    .fromTo(".w-a", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.02)
    .fromTo(".w-b", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.34);
}

export function World() {
  const outer = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { data } = useWeather();
  const kind = data?.kind ?? null;
  useScrollTimeline(outer, build, !reduce);

  return (
    <section id="world" ref={outer} aria-labelledby="world-title" className={`relative ${reduce ? "" : "h-[240svh] md:h-[260svh]"}`}>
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

        {/* live weather: precipitation / fog follow the visitor's actual conditions */}
        <div aria-hidden className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#8a9490]/45 via-[#6d7774]/30 to-[#4a5456]/10 transition-opacity duration-[1800ms] ${kind === "fog" ? "opacity-100" : "opacity-0"}`} />
        <div aria-hidden className={`pointer-events-none absolute inset-0 bg-[#15191b]/25 transition-opacity duration-[1800ms] ${kind === "cloudy" ? "opacity-100" : "opacity-0"}`} />
        <WeatherCanvas kind={kind} className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#15191b_110%)]" />

        <WeatherReadout className="pointer-events-none absolute bottom-24 right-[clamp(20px,4.5vw,80px)] z-10" />

        {/* type */}
        <div className={reduce ? "wrap relative space-y-12 py-28" : "wrap absolute inset-x-0 top-[17svh]"}>
          <div className="w-a">
            <ChapterMark id="world" className="mb-6" />
            <h2 id="world-title" className="display title max-w-[14ch]">I work primarily in HVAC.</h2>
            <p className="mt-6 max-w-xl text-xl text-paper md:text-2xl">
              Installing, understanding, and troubleshooting residential heating and cooling systems.
            </p>
          </div>
          <p className={`w-b max-w-lg text-lg text-fog md:text-xl ${reduce ? "" : "mt-12"}`}>
            I also have a background in software development, where I built applications and worked with modern web technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
