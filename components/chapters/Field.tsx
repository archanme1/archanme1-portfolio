"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { hvacParts, fieldSkills } from "@/data/skills";
import { experience } from "@/data/experience";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Reveal } from "@/components/ui/Reveal";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { WorkLog } from "@/components/journey/WorkLog";
import { FeaturedProject } from "@/components/ui/ProjectLink";
import { projectById } from "@/data/projects";
import { HVACFallback } from "@/components/hvac/HVACFallback";
import { HVACComponentPanel } from "@/components/hvac/HVACComponentPanel";
import { RefrigerationDiagram } from "@/components/hvac/RefrigerationDiagram";
import { useWebGL } from "@/hooks/useWebGL";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HVACScene = dynamic(() => import("@/components/hvac/HVACScene"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center"><TechnicalLabel>Loading drawing…</TechnicalLabel></div>,
});

const fieldEntries = experience.filter((e) => e.discipline === "hvac");

const focus = [
  "Residential HVAC installation and service",
  "Heat pumps and air conditioning",
  "Gas and electric furnaces",
  "Thermostats and HVAC controls",
  "Troubleshooting and understanding HVAC equipment",
  "Practical, hands-on field experience",
];

export function Field() {
  const [selected, setSelected] = useState<string | null>(null);
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>("100px");
  const part = hvacParts.find((p) => p.id === selected) ?? null;

  return (
    <section id="field" aria-labelledby="field-title" className="relative bg-asphalt py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(195,139,83,0.1),transparent_50%)]" />
      <div className="wrap relative">
        <ChapterMark id="field" className="mb-8" />
        <h2 id="field-title" className="display title max-w-[12ch] md:max-w-[16ch]">
          Understanding systems <span className="outline">beyond</span> the screen.
        </h2>

        {/* primary focus */}
        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xl leading-relaxed text-paper md:text-2xl">
              Residential HVAC is my main work: installing, servicing and troubleshooting the equipment that keeps a home comfortable.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-oxide">
              {focus.map((f, i) => (
                <li key={f} className="flex gap-4 border-b border-oxide py-3.5 text-lg">
                  <span className="mono-label w-8 shrink-0 pt-1.5 !text-amber !opacity-100">{String(i + 1).padStart(2, "0")}</span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* exploded view + spec sheet */}
        <div className="mt-24 grid gap-6 md:mt-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <figure>
              <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden border border-oxide bg-charcoal md:aspect-[16/11]">
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#B6B9B3_1px,transparent_1px),linear-gradient(90deg,#B6B9B3_1px,transparent_1px)] [background-size:32px_32px]" />
                {webgl ? (
                  <HVACScene selected={selected} onSelect={setSelected} active={inView} reduced={reduced} />
                ) : webgl === false ? (
                  <HVACFallback selected={selected} onSelect={setSelected} />
                ) : null}
                <span className="mono-label pointer-events-none absolute bottom-3 left-4">Fig. 01 — Exploded view · not to scale</span>
                <span className="mono-label pointer-events-none absolute right-4 top-3 hidden sm:block">Tap or click a part</span>
              </div>
              <figcaption className="sr-only">Exploded-view illustration of a residential HVAC system. Use the component index to explore.</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <HVACComponentPanel part={part} />
            <ul className="mt-3 border-t border-oxide" aria-label="System components">
              {hvacParts.map((p) => {
                const on = p.id === selected;
                return (
                  <li key={p.id} className="border-b border-oxide">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelected(on ? null : p.id)}
                      className={`flex min-h-11 w-full items-center gap-4 px-1 py-2 text-left transition-colors hover:text-amber ${on ? "text-amber" : ""}`}
                    >
                      <span className="mono-label w-16 shrink-0">{p.tag}</span>
                      <span className="text-[0.95rem]">{p.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* capability index */}
        <div className="mt-28 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TechnicalLabel className="mb-6 block !text-amber !opacity-100">Experience schedule</TechnicalLabel>
            <dl className="border-t border-oxide">
              {fieldSkills.map((g, i) => (
                <Reveal key={g.id} delay={i * 0.03}>
                  <div className="group grid gap-4 border-b border-oxide py-8 md:grid-cols-[90px_1fr_1.4fr]">
                    <dt className="contents">
                      <TechnicalLabel className="pt-2">{g.code}</TechnicalLabel>
                      <span className="display text-[clamp(1.6rem,3vw,2.8rem)] leading-none transition-colors group-hover:text-amber">{g.title}</span>
                    </dt>
                    <dd>
                      <ul className="space-y-1.5 text-fog">
                        {g.items.map((it) => (
                          <li key={it} className="flex gap-3"><span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-amber" />{it}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <RefrigerationDiagram />
            <p className="mt-4 text-sm text-fog/70">Illustrations are schematic and educational. They are not installation or service instructions.</p>
          </Reveal>
        </div>

        <Reveal className="mt-28 md:mt-36">
          <FeaturedProject project={projectById("welcome-to-hvac")} />
        </Reveal>

        <Reveal className="mt-16">
          <WorkLog title="Field experience — Amin Trades and Services" entries={fieldEntries} />
        </Reveal>
      </div>
    </section>
  );
}
