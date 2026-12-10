"use client";
import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

type Build = (tl: gsap.core.Timeline, root: HTMLElement) => void;

/**
 * One scrubbed timeline across a tall container (stage is `sticky` inside it).
 * `build` should be module-scope so identity is stable. Timeline length is normalised to 1.
 */
export function useScrollTimeline(
  ref: RefObject<HTMLElement | null>,
  build: Build,
  enabled: boolean,
  onProgress?: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: onProgress ? (self) => onProgress(self.progress) : undefined,
        },
      });
      build(tl, el);
      tl.to({}, { duration: 0.0001 }, 1);
    }, el);
    return () => ctx.revert();
  }, [ref, build, enabled, onProgress]);
}
