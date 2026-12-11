import { ChapterMark } from "@/components/ui/ChapterMark";
import { Reveal } from "@/components/ui/Reveal";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

const traits = [
  "Residential HVAC, from installation to troubleshooting",
  "TSSA-certified Gas Technician 2",
  "Computer Science background",
  "Builds websites and digital products",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-asphalt py-28 md:py-44">
      <div className="wrap">
        <ChapterMark id="about" className="mb-8" />
        <h2 id="about-title" className="display mega !text-[clamp(3.4rem,13vw,14rem)] max-w-[100%]">
          Curiosity is a <span className="text-amber">transferable</span> skill.
        </h2>
        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed lg:col-span-6 lg:col-start-2 md:text-xl">
            <p>
              I&apos;m an HVAC technician in Ontario, working on residential heating and cooling systems. I like understanding how equipment works and solving practical problems with my hands.
            </p>
            <p className="text-fog/80">
              Before that I studied computer science and worked as a frontend and full-stack developer, and I still build websites and digital products. I&apos;m always learning, and I&apos;d like to keep it that way.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <TechnicalLabel className="mb-4 block !text-amber !opacity-100">Index</TechnicalLabel>
            <ul className="border-t border-oxide">
              {traits.map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-oxide py-3">
                  <span className="mono-label !text-amber">{String(i + 1).padStart(2, "0")}</span>{t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
