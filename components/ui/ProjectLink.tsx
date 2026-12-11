import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { TechnicalLabel } from "./TechnicalLabel";

/** Featured (HVAC) project: a large typographic link, not a card. */
export function FeaturedProject({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — visit ${project.domain} (opens in a new tab)`}
      className="group block border-y border-oxide py-10 transition-colors hover:border-amber md:py-14"
    >
      <TechnicalLabel className="!text-amber !opacity-100">{project.kicker}</TechnicalLabel>
      <div className="mt-5 flex items-end justify-between gap-6">
        <h3 className="display title transition-transform duration-500 group-hover:translate-x-2">{project.title}</h3>
        <ArrowUpRight aria-hidden className="mb-2 h-10 w-10 shrink-0 text-amber transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-16 md:w-16" strokeWidth={1.25} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-2xl text-lg text-fog">{project.description}</p>
        <span className="mono-label border-b border-fog/40 pb-1 transition-colors group-hover:border-amber group-hover:text-amber">{project.domain}</span>
      </div>
    </a>
  );
}

/** Secondary project: one quiet line. */
export function SecondaryProject({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — visit ${project.domain} (opens in a new tab)`}
      className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-oxide py-5 transition-colors hover:border-amber"
    >
      <span className="display text-[clamp(1.4rem,2.4vw,2.2rem)] transition-colors group-hover:text-amber">{project.title}</span>
      <span className="flex-1 text-fog">{project.description}</span>
      <span className="mono-label inline-flex items-center gap-2 group-hover:text-amber">{project.domain}<ArrowUpRight aria-hidden size={14} /></span>
    </a>
  );
}
