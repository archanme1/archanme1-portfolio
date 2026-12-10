/** Static + CSS-animated SVG used when WebGL is unavailable (or while 3D loads). */
export function HeroFallback({ loading = false }: { loading?: boolean }) {
  const blades = Array.from({ length: 13 }, (_, i) => (i * 360) / 13);
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-asphalt" role="img" aria-label="Abstract industrial turbine illustration">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,rgba(195,139,83,0.14),transparent_55%)]" />
      <svg viewBox="-200 -200 400 400" className="relative h-[min(86vh,820px)] w-auto max-w-full">
        <g fill="none" stroke="#444B4C"><circle r="190" /><circle r="160" strokeDasharray="2 6" /></g>
        <circle r="118" fill="none" stroke="#777E7D" strokeWidth="3" />
        <circle r="128" fill="none" stroke="#C38B53" strokeWidth="1" opacity=".7" />
        <g className="spin-slow" style={{ animationDuration: loading ? "6s" : "16s" }}>
          {blades.map((a) => (
            <path key={a} d="M16 -4 Q64 -10 108 24 L108 33 Q64 6 16 8 Z" fill="#6c7473" stroke="#B6B9B3" strokeWidth=".5" transform={`rotate(${a})`} />
          ))}
          <circle r="20" fill="#202629" stroke="#B6B9B3" />
          <circle r="6" fill="#C38B53" />
        </g>
      </svg>
    </div>
  );
}
