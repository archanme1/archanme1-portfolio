"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Small amber ring trailing the pointer. Fine pointers only; native cursor stays visible. */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, big = false;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      big = !!(e.target as Element | null)?.closest("a,button,[role=button]");
    };
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x - 14}px,${y - 14}px,0) scale(${big ? 1.9 : 1})`;
      el.style.opacity = "1";
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [reduce]);

  if (reduce) return null;
  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-7 w-7 rounded-full border border-amber/80 opacity-0 transition-opacity duration-300 [@media(pointer:fine)]:block"
    />
  );
}
