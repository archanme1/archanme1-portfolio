import { ChapterMark } from "@/components/ui/ChapterMark";
import { Reveal } from "@/components/ui/Reveal";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

const traits = [
  "Computer Science background",
  "Learns new tools and technologies quickly",
  "Software → skilled trades",
  "Analytical thinking, hands-on execution",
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
              I&apos;m a computer science graduate who enjoys understanding how systems fit together, whether that&apos;s a React front end talking to an API, or a furnace, its venting and the gas line behind it.
            </p>
            <p className="text-fog/80">
              Moving from software into the trades wasn&apos;t a change of direction so much as a change of medium. I like solving practical problems, learning the tools of whatever field I&apos;m in, and pairing careful analysis with work done by hand. I&apos;m still learning, and I&apos;d like to keep it that way.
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
