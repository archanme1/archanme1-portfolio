"use client";
import { useRef, useState } from "react";
import { techWords, type TechWord } from "@/data/skills";
import { experience } from "@/data/experience";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { Reveal } from "@/components/ui/Reveal";
import { WorkLog } from "@/components/journey/WorkLog";
import { SecondaryProject } from "@/components/ui/ProjectLink";
import { projectById } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const sizes: Record<TechWord["size"], string> = {
  xl: "text-[clamp(2.6rem,7.5vw,7rem)]",
  lg: "text-[clamp(2rem,5vw,4.6rem)]",
  md: "text-[clamp(1.5rem,3.2vw,2.9rem)]",
  sm: "text-[clamp(1rem,1.7vw,1.6rem)] tracking-[0.04em]",
};

const softwareEntries = experience.filter((e) => e.discipline === "software");

function FloatingWindow({ className, lines }: { className: string; lines: number[] }) {
  return (
    <div aria-hidden className={`absolute hidden border border-oxide bg-asphalt/70 md:block ${className}`}>
      <div className="flex gap-1.5 border-b border-oxide px-3 py-2"><i className="h-1.5 w-1.5 rounded-full bg-amber" /><i className="h-1.5 w-1.5 rounded-full bg-oxide" /><i className="h-1.5 w-1.5 rounded-full bg-oxide" /></div>
      <div className="space-y-2 p-3">{lines.map((w, i) => <div key={i} className="h-1 bg-steel/50" style={{ width: `${w}%` }} />)}</div>
    </div>
  );
}

export function DigitalWorld() {
  const stage = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<TechWord | null>(null);
  const reduce = usePrefersReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    stage.current.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };

  return (
    <section id="digital" aria-labelledby="digital-title" className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#B6B9B3_1px,transparent_1px),linear-gradient(90deg,#B6B9B3_1px,transparent_1px)] [background-size:32px_32px]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-steel/10 to-transparent [animation:scan_8s_linear_infinite]" />
      <div className="wrap relative">
        <ChapterMark id="digital" className="mb-8" />
        <h2 id="digital-title" className="display sub !text-[clamp(2rem,5.2vw,5rem)] md:max-w-[22ch]">
          Before the field, <span className="text-amber">there was</span> the interface.
        </h2>
        <p className="mt-8 max-w-md text-fog">
          My earlier career: frontend and full-stack development at LIVEWIRE India, Enter Soft Inside and Queen&apos;s College. Select any term to see where it was used.
        </p>

        {/* typographic composition */}
        <div
          ref={stage}
          onPointerMove={onMove}
          className="relative mt-12 min-h-[520px] md:mt-16 md:h-[64svh] md:min-h-[540px]"
          style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
        >
          <FloatingWindow className="left-[38%] top-[8%] w-56 [transform:translate(calc(var(--px)*-24px),calc(var(--py)*-18px))]" lines={[80, 55, 70, 40]} />
          <FloatingWindow className="left-[62%] top-[56%] w-64 [transform:translate(calc(var(--px)*30px),calc(var(--py)*22px))]" lines={[60, 90, 35, 75, 50]} />
          <FloatingWindow className="left-[8%] top-[78%] w-48 [transform:translate(calc(var(--px)*-14px),calc(var(--py)*12px))]" lines={[70, 45, 85]} />

          <ul className="relative flex flex-wrap items-baseline gap-x-6 gap-y-2 md:block md:h-full" aria-label="Technologies">
            {techWords.map((t) => {
              const on = sel?.name === t.name;
              return (
                <li
                  key={t.name}
                  className="md:absolute"
                  style={{ left: `${t.pos[0]}%`, top: `${t.pos[1]}%`, transform: reduce ? undefined : `translate(calc(var(--px) * ${t.depth}px), calc(var(--py) * ${t.depth * 0.7}px))` }}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSel(t)}
                    onPointerEnter={() => setSel(t)}
                    onFocus={() => setSel(t)}
                    className={`display whitespace-nowrap leading-none transition-colors duration-300 ${sizes[t.size]} ${
                      on ? "text-amber" : t.size === "sm" ? "text-fog/80 hover:text-amber" : t.group === "Infrastructure" ? "outline text-paper hover:!text-amber" : "text-paper hover:text-amber"
                    }`}
                  >
                    {t.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* readout */}
        <div aria-live="polite" className="mt-10 grid min-h-24 gap-2 border-t border-oxide pt-5 md:grid-cols-[200px_1fr]">
          <TechnicalLabel className="!text-amber !opacity-100">{sel ? `${sel.group} / ${sel.name}` : "Readout"}</TechnicalLabel>
          <p className="text-fog">
            {sel
              ? sel.usedAt
                ? `Used at: ${sel.usedAt.join(", ")}.`
                : "Part of my frontend foundation."
              : "Hover, tap or focus a term."}
          </p>
        </div>

        <Reveal className="mt-16 md:mt-20">
          <WorkLog title="Previous work experience — software" entries={softwareEntries} />
        </Reveal>

        <Reveal className="mt-12">
          <TechnicalLabel className="mb-2 block">Also building</TechnicalLabel>
          <SecondaryProject project={projectById("juncify-store")} />
        </Reveal>
      </div>
    </section>
  );
}
