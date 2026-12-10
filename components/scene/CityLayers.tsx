import { mulberry32 } from "@/lib/prng";

type SkylineProps = {
  seed: number;
  fill: string;
  minH: number;
  maxH: number;
  windows?: number; // 0..1 density of lit windows
  className?: string;
  warm?: number; // share of windows that are amber (rest cool fog)
};

const W = 2400;
const H = 700;

/** Deterministic procedural skyline: slabs, setbacks, antennas, water tanks, lit windows. */
export function Skyline({ seed, fill, minH, maxH, windows = 0.1, warm = 0.8, className }: SkylineProps) {
  const rnd = mulberry32(seed);
  const shapes: React.ReactNode[] = [];
  const wins: React.ReactNode[] = [];
  let x = -20;
  let i = 0;
  while (x < W) {
    const w = 60 + rnd() * 140;
    const h = minH + rnd() * (maxH - minH);
    const y = H - h;
    shapes.push(<rect key={`b${i}`} x={x} y={y} width={w} height={h} />);
    const r = rnd();
    if (r < 0.25) shapes.push(<rect key={`s${i}`} x={x + w * 0.2} y={y - 28} width={w * 0.6} height={28} />);
    else if (r < 0.45) shapes.push(<rect key={`a${i}`} x={x + w / 2 - 1.5} y={y - 60 - rnd() * 60} width={3} height={90} />);
    else if (r < 0.58) {
      shapes.push(<rect key={`t${i}`} x={x + w * 0.3} y={y - 34} width={w * 0.4} height={26} />);
      shapes.push(<rect key={`tl${i}`} x={x + w * 0.34} y={y - 10} width={3} height={10} />);
      shapes.push(<rect key={`tr${i}`} x={x + w * 0.62} y={y - 10} width={3} height={10} />);
    }
    const cols = Math.floor((w - 12) / 18);
    const rows = Math.floor((h - 20) / 26);
    for (let c = 0; c < cols; c++)
      for (let rr = 0; rr < rows; rr++)
        if (rnd() < windows)
          wins.push(
            <rect
              key={`w${i}-${c}-${rr}`}
              x={x + 8 + c * 18}
              y={y + 12 + rr * 26}
              width={8}
              height={12}
              fill={rnd() < warm ? "#C38B53" : "#B6B9B3"}
              opacity={0.25 + rnd() * 0.6}
            />,
          );
    x += w + (rnd() < 0.2 ? 14 + rnd() * 40 : 2);
    i++;
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <g fill={fill}>{shapes}</g>
      <g>{wins}</g>
    </svg>
  );
}

/** Foreground rooftop: parapet, rooftop condenser units, vent stacks, pipes, water tower, aviation beacon. */
export function NearRoof({ className }: { className?: string }) {
  const fan = (cx: number, cy: number) => (
    <g key={cx}>
      <rect x={cx - 70} y={cy - 78} width={140} height={78} fill="#0d1011" />
      <circle cx={cx} cy={cy - 40} r={26} fill="none" stroke="#2a3032" strokeWidth={3} />
      <path d={`M${cx - 24} ${cy - 40} H${cx + 24} M${cx} ${cy - 64} V${cy - 16}`} stroke="#2a3032" strokeWidth={2} />
      <rect x={cx - 74} y={cy - 84} width={148} height={8} fill="#161a1c" />
    </g>
  );
  return (
    <svg viewBox="0 0 2400 520" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <rect x="0" y="430" width="2400" height="90" fill="#0b0e0f" />
      <rect x="0" y="414" width="2400" height="18" fill="#121617" />
      {fan(300, 414)}
      {fan(520, 414)}
      {fan(1500, 414)}
      {/* vent stacks */}
      {[760, 800, 1040, 1860].map((x, i) => (
        <g key={x} fill="#0d1011">
          <rect x={x} y={300 - (i % 2) * 40} width={26} height={114 + (i % 2) * 40} />
          <rect x={x - 6} y={292 - (i % 2) * 40} width={38} height={10} />
        </g>
      ))}
      {/* pipe run */}
      <g fill="none" stroke="#0d1011" strokeWidth={14}>
        <path d="M580 380 H760 V300" />
        <path d="M1090 392 H1500" />
        <path d="M1160 392 V330 H1260" />
      </g>
      <g fill="none" stroke="#2a3032" strokeWidth={2}>
        <path d="M580 374 H754" /><path d="M1090 386 H1500" />
      </g>
      {/* water tower */}
      <g fill="#0d1011">
        <rect x={1220} y={150} width={150} height={150} rx={6} />
        <path d="M1210 150 L1295 100 L1380 150 Z" />
        <path d="M1230 300 L1214 414 H1226 L1244 300 Z M1346 300 L1364 414 H1376 L1360 300 Z M1292 300 H1298 V414 H1292 Z" />
        <rect x={1218} y={190} width={154} height={6} fill="#161a1c" />
        <rect x={1218} y={240} width={154} height={6} fill="#161a1c" />
      </g>
      {/* chimney + beacon */}
      <rect x="2000" y="160" width="44" height="254" fill="#0d1011" />
      <circle cx="2022" cy="150" r="6" fill="#C38B53" className="beacon" />
      {/* parapet notches */}
      <g fill="#0b0e0f">{Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 100 + 20} y={404} width={60} height={12} />)}</g>
    </svg>
  );
}
