import type { HvacPart } from "@/types";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

export function HVACComponentPanel({ part }: { part: HvacPart | null }) {
  return (
    <div aria-live="polite" className="min-h-[180px] border border-oxide bg-asphalt/80 p-6">
      {part ? (
        <>
          <TechnicalLabel className="!text-amber !opacity-100">{part.tag}</TechnicalLabel>
          <h3 className="display mt-3 text-[2.2rem]">{part.name}</h3>
          <p className="mt-4 text-fog">{part.blurb}</p>
        </>
      ) : (
        <>
          <TechnicalLabel className="!text-amber !opacity-100">Spec sheet — select a component</TechnicalLabel>
          <p className="mt-4 text-fog/80">Choose a part in the drawing or from the index to see how it connects to my field experience.</p>
        </>
      )}
    </div>
  );
}
