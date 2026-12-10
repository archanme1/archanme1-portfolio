import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

/** Generic vapour-compression cycle schematic (educational, no equipment specifics). */
export function RefrigerationDiagram() {
  const node = (x: number, y: number, w: number, h: number, t: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#202629" stroke="#B6B9B3" />
      <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fontSize="8" fill="#E9E6DE" fontFamily="monospace">{t}</text>
    </g>
  );
  return (
    <figure className="border border-oxide p-5">
      <svg viewBox="0 0 360 190" className="w-full" role="img" aria-label="Generic refrigeration cycle schematic: compressor, condenser, expansion device, evaporator">
        <g fill="none" stroke="#C38B53" strokeWidth="1.5" className="flow-dash">
          <path d="M180 40 H290 V90" /><path d="M290 130 V150 H180" /><path d="M80 150 H50 V130" /><path d="M50 90 V40 H80" />
        </g>
        {node(80, 24, 100, 32, "COMPRESSOR")}
        {node(240, 90, 100, 40, "CONDENSER")}
        {node(80, 134, 100, 32, "EXPANSION")}
        {node(0, 90, 100, 40, "EVAPORATOR")}
        <text x="298" y="82" fontSize="7" fill="#777E7D" fontFamily="monospace">HEAT OUT</text>
        <text x="4" y="82" fontSize="7" fill="#777E7D" fontFamily="monospace">HEAT IN</text>
      </svg>
      <figcaption className="mt-3"><TechnicalLabel>Fig. 02 — Refrigeration cycle, generic schematic</TechnicalLabel></figcaption>
    </figure>
  );
}
