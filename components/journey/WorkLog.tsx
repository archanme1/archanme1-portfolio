"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import type { ExperienceEntry } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ScrollTrigger } from "@/lib/gsap";

function Collapse({ open, id, children, label }: { open: boolean; id: string; children: React.ReactNode; label: string }) {
  const reduce = usePrefersReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          role="region"
          aria-label={label}
          initial={reduce ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => ScrollTrigger.refresh()}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ entry, tone }: { entry: ExperienceEntry; tone: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const first = entry.roles[0], last = entry.roles[entry.roles.length - 1];
  const years = first.start.slice(0, 4) === last.end.slice(0, 4) ? first.start.slice(0, 4) : `${first.start.slice(0, 4)}–${last.end.slice(0, 4)}`;
  return (
    <li className="border-b border-oxide">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-start gap-4 py-5 text-left"
      >
        <span className="mono-label w-24 shrink-0 pt-1.5">{years}</span>
        <span className="flex-1">
          <span className={`display block text-[clamp(1.5rem,3vw,2.6rem)] transition-colors group-hover:text-amber ${tone === "dark" ? "" : ""}`}>{entry.org}</span>
          <span className="mono-label mt-1 block normal-case tracking-[0.04em]">
            {entry.roles.map((r) => `${r.title}${r.type ? ` — ${r.type}` : ""}`).join("  ·  ")} · {entry.location}
          </span>
        </span>
        <span className="mt-2 text-amber">{open ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}</span>
      </button>
      <Collapse open={open} id={id} label={`${entry.org} details`}>
        <div className="space-y-6 pb-7 pl-0 md:pl-28">
          {entry.roles.map((r) => (
            <div key={r.title + r.period}>
              <p className="font-medium">
                {r.title}
                {r.type && <span className="text-fog/70"> — {r.type}</span>}
              </p>
              <p className="mono-label mt-1 normal-case tracking-[0.04em]">{r.period}</p>
              {r.bullets.length > 0 && (
                <ul className="mt-3 space-y-2 text-[0.97rem] text-fog">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-amber" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Collapse>
    </li>
  );
}

/** Secondary, collapsed-by-default work history. */
export function WorkLog({ title, entries, tone = "dark" }: { title: string; entries: ExperienceEntry[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-y border-oxide">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left"
      >
        <span>
          <span className="mono-label block !text-amber">{open ? "Collapse" : "Expand"} — {String(entries.length).padStart(2, "0")} entries</span>
          <span className="display sub mt-1 block transition-colors group-hover:text-amber">{title}</span>
        </span>
        <span className="flex h-11 w-11 items-center justify-center border border-fog/30 group-hover:border-amber">{open ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}</span>
      </button>
      <Collapse open={open} id={id} label={title}>
        <ul className="border-t border-oxide">
          {entries.map((e) => <Row key={e.id} entry={e} tone={tone} />)}
        </ul>
      </Collapse>
    </div>
  );
}
