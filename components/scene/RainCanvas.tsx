"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Lightweight 2D rain. Runs only while visible; absent under reduced motion. */
export function RainCanvas({ density = 120, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const c = ref.current;
    if (!c || reduce) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, visible = false;
    const drops = Array.from({ length: density }, () => ({ x: Math.random(), y: Math.random(), l: 0.02 + Math.random() * 0.04, v: 0.6 + Math.random() * 0.9, a: 0.1 + Math.random() * 0.25 }));
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w; c.height = h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (const d of drops) {
        d.y += d.v * dt * 1.1;
        d.x -= d.v * dt * 0.12;
        if (d.y > 1.05) { d.y = -0.05; d.x = Math.random() * 1.1; }
        ctx.strokeStyle = `rgba(182,185,179,${d.a})`;
        ctx.beginPath();
        ctx.moveTo(d.x * w, d.y * h);
        ctx.lineTo(d.x * w - d.l * w * 0.12, (d.y - d.l) * h);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; last = performance.now(); raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf); }
    });
    io.observe(c);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [density, reduce]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
