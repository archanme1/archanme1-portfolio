import { chapters } from "@/data/profile";
import { TechnicalLabel } from "./TechnicalLabel";

export function ChapterMark({ id, className = "" }: { id: (typeof chapters)[number]["id"]; className?: string }) {
  const c = chapters.find((x) => x.id === id)!;
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <TechnicalLabel className="!text-amber !opacity-100">CH {c.no}</TechnicalLabel>
      <span aria-hidden className="h-px w-10 bg-oxide" />
      <TechnicalLabel>{c.title}</TechnicalLabel>
    </div>
  );
}
