import { profile } from "@/data/profile";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

export function Footer() {
  return (
    <footer className="border-t border-oxide bg-asphalt py-10">
      <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="display text-3xl">{profile.nameUpper}</p>
          <p className="mt-2 text-fog/80">{profile.footerLine}</p>
        </div>
        <TechnicalLabel>© {new Date().getFullYear()} · After Hours — Digital Field Journal</TechnicalLabel>
      </div>
    </footer>
  );
}
