import { education } from "@/data/education";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Reveal } from "@/components/ui/Reveal";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

const AXIS = { from: 2015, to: 2027 };
const spans: Record<string, [number, number]> = {
  vtu: [2015 + 5 / 12, 2019 + 6 / 12],
  lambton: [2022 + 4 / 12, 2023 + 11 / 12],
  himark: [2026 + 8 / 12, 2026 + 10 / 12],
};
const pct = (y: number) => ((y - AXIS.from) / (AXIS.to - AXIS.from)) * 100;

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative bg-charcoal py-24 md:py-36">
      <div className="wrap">
        <ChapterMark id="education" className="mb-8" />
        <h2 id="education-title" className="display title max-w-[14ch]">Learning across disciplines.</h2>
        <ol className="mt-16 border-t border-oxide md:mt-24">
          {education.map((e, i) => {
            const [a, b] = spans[e.id];
            return (
              <li key={e.id} className="group border-b border-oxide py-8 md:py-10">
                <Reveal delay={i * 0.05}>
                  <div className="grid gap-4 md:grid-cols-[190px_1.5fr_1fr] md:items-baseline">
                    <TechnicalLabel className={e.id === "himark" ? "!text-amber !opacity-100" : ""}>{e.period}</TechnicalLabel>
                    <h3 className="display text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[0.95] transition-transform duration-500 group-hover:translate-x-2">{e.institution}</h3>
                    <div>
                      <p className="text-paper">{e.credential}</p>
                      {e.field && <p className="mt-2 text-sm text-fog/70">{e.field}</p>}
                    </div>
                  </div>
                  <div aria-hidden className="relative mt-6 h-px bg-oxide">
                    <span className="absolute -top-px h-[3px] bg-amber" style={{ left: `${pct(a)}%`, width: `max(${pct(b) - pct(a)}%, 8px)` }} />
                    <span className="mono-label absolute -bottom-5 left-0 !text-[0.6rem]">{AXIS.from}</span>
                    <span className="mono-label absolute -bottom-5 right-0 !text-[0.6rem]">{AXIS.to}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
