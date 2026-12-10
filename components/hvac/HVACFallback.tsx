import { hvacParts } from "@/data/skills";

/** 2D schematic elevation: used when WebGL is unavailable and while the 3D scene loads. Parts are selectable. */
const shapes: Record<string, React.ReactNode> = {
  outdoor: <g><rect x="20" y="170" width="86" height="64" /><circle cx="63" cy="202" r="22" /><path d="M63 180 V224 M41 202 H85" /></g>,
  refrig: <path d="M106 195 C150 195 140 140 190 130 M106 210 C160 210 150 150 190 142" />,
  furnace: <g><rect x="200" y="150" width="76" height="84" /><path d="M214 190 V222 M228 190 V222 M242 190 V222 M256 190 V222" /></g>,
  coil: <g><path d="M200 118 L238 90 L276 118" /><path d="M214 108 H262" /></g>,
  handler: <g><rect x="200" y="50" width="76" height="34" /><rect x="214" y="58" width="48" height="18" /></g>,
  duct: <g><rect x="290" y="50" width="100" height="26" /><rect x="360" y="76" width="22" height="34" /></g>,
  vent: <g><rect x="296" y="110" width="9" height="124" /><path d="M292 140 H309 M292 180 H309" /></g>,
  gas: <path d="M200 252 H350 V232" />,
  stat: <g><rect x="396" y="150" width="26" height="34" /><circle cx="409" cy="172" r="5" /></g>,
};

export function HVACFallback({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" role="group" aria-label="HVAC system schematic">
      <rect width="440" height="270" fill="none" />
      {hvacParts.map((p) => {
        const on = selected === p.id;
        return (
          <g
            key={p.id}
            onClick={() => onSelect(p.id)}
            fill={on ? "#C38B5340" : "transparent"}
            stroke={on ? "#C38B53" : "#B6B9B3"}
            strokeWidth={on ? 2 : 1.2}
            style={{ cursor: "pointer" }}
          >
            {shapes[p.id]}
          </g>
        );
      })}
      <text x="12" y="20" fontSize="8" fill="#777E7D" fontFamily="monospace">SCHEMATIC · NOT TO SCALE</text>
    </svg>
  );
}
