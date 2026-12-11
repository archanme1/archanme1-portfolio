"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { WeatherKind } from "@/lib/weather";

type Mode = { n: number; snow?: boolean; len: [number, number]; speed: [number, number]; alpha: [number, number]; slant: number };
const MODES: Partial<Record<WeatherKind, Mode>> = {
  rain: { n: 160, len: [0.02, 0.06], speed: [0.6, 1.5], alpha: [0.1, 0.35], slant: 0.12 },
  thunder: { n: 240, len: [0.03, 0.08], speed: [0.9, 1.9], alpha: [0.12, 0.4], slant: 0.2 },
  drizzle: { n: 70, len: [0.012, 0.03], speed: [0.4, 0.8], alpha: [0.08, 0.22], slant: 0.06 },
  snow: { n: 110, snow: true, len: [0.002, 0.005], speed: [0.04, 0.14], alpha: [0.35, 0.8], slant: 0 },
};

/** Visible-only 2D precipitation for the current weather. Renders nothing for clear / cloudy / fog or reduced motion. */
export function WeatherCanvas({ kind, className = "" }: { kind: WeatherKind | null; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const mode = kind ? MODES[kind] : undefined;

  useEffect(() => {
    const c = ref.current;
    if (!c || reduce || !mode) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, visible = false;
    const r = (a: number, b: number) => a + Math.random() * (b - a);
    const drops = Array.from({ length: mode.n }, () => ({
      x: Math.random(), y: Math.random(), l: r(...mode.len), v: r(...mode.speed), a: r(...mode.alpha), p: Math.random() * 6.28, s: r(1, 2.4),
    }));
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w; c.height = h; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const d of drops) {
        d.y += d.v * dt * (mode.snow ? 1 : 1.1);
        if (mode.snow) { d.p += dt * 0.8; d.x += Math.sin(d.p) * dt * 0.02; } else d.x -= d.v * dt * mode.slant;
        if (d.y > 1.05) { d.y = -0.05; d.x = Math.random() * 1.1; }
        if (mode.snow) {
          ctx.fillStyle = `rgba(233,230,222,${d.a})`;
          ctx.beginPath();
          ctx.arc(d.x * w, d.y * h, d.s, 0, 6.283);
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(182,185,179,${d.a})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(d.x * w, d.y * h);
          ctx.lineTo(d.x * w - d.l * w * mode.slant, (d.y - d.l) * h);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; last = performance.now(); raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf); }
    });
    io.observe(c);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [mode, reduce]);

  // distant lightning: two quick pulses every 6–14 s (thunderstorm only)
  useEffect(() => {
    if (kind !== "thunder" || reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const strike = () => {
      const el = flash.current;
      if (el) {
        el.animate([{ opacity: 0 }, { opacity: 0.35 }, { opacity: 0.05 }, { opacity: 0.5 }, { opacity: 0 }], { duration: 520 });
      }
      t = setTimeout(strike, 6000 + Math.random() * 8000);
    };
    t = setTimeout(strike, 3000);
    return () => clearTimeout(t);
  }, [kind, reduce]);

  if (!mode && kind !== "thunder") return null;
  return (
    <>
      <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />
      {kind === "thunder" && <div ref={flash} aria-hidden className="pointer-events-none absolute inset-0 bg-[#cfd8dc] opacity-0" />}
    </>
  );
}
