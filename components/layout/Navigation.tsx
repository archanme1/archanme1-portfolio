"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { chapters, profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";

const ids = chapters.map((c) => c.id);

export function Navigation({ resumeAvailable }: { resumeAvailable: boolean }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const current = chapters.find((c) => c.id === active) ?? chapters[0];

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      setShowTop(window.scrollY > window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-20 bg-amber px-4 py-2 font-mono text-xs uppercase text-asphalt focus:translate-y-0">
        Skip to content
      </a>
      <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-[60] h-px origin-left scale-x-0 bg-amber" />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="wrap flex h-16 items-center justify-between">
          <a href="#top" className="pointer-events-auto flex items-baseline gap-3">
            <span className="font-display text-xl uppercase tracking-[0.06em]">After Hours</span>
            <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.16em] opacity-70 sm:inline">A. Bhatta / Field Journal</span>
          </a>
          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.16em] opacity-70 md:inline" aria-live="polite">
              CH {current.no} / {String(chapters.length - 1).padStart(2, "0")} — {current.title}
            </span>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="index-overlay"
              onClick={() => setOpen((o) => !o)}
              className="pointer-events-auto flex h-11 items-center gap-3 border border-white/50 px-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-opacity hover:opacity-70"
            >
              {open ? "Close" : "Index"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="index-overlay"
            role="dialog"
            aria-label="Chapter index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-asphalt pt-24"
          >
            <nav aria-label="Chapters" className="wrap pb-10">
              <ul>
                {chapters.map((c) => (
                  <li key={c.id} className="border-b border-oxide/70">
                    <a
                      href={`#${c.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === c.id ? "location" : undefined}
                      className="group flex items-baseline gap-5 py-2 transition-colors hover:text-amber md:py-3"
                    >
                      <span className="mono-label w-10 !text-amber">{c.no}</span>
                      <span className={`display text-[clamp(2rem,6.2vw,5rem)] ${active === c.id ? "text-amber" : ""}`}>{c.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
                <a className="mono-label hover:text-amber" href={`mailto:${profile.email}`}>{profile.email}</a>
                <a className="mono-label hover:text-amber" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {resumeAvailable && <a className="mono-label hover:text-amber" href={profile.resumeHref} download>Resume (PDF)</a>}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center border border-fog/30 bg-asphalt/80 transition-colors hover:border-amber hover:text-amber"
          >
            <ArrowUp size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
