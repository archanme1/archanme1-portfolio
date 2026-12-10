"use client";
import { certifications } from "@/data/certifications";
import { Reveal } from "@/components/ui/Reveal";
import { useToday } from "@/hooks/useToday";
import { chapters } from "@/data/profile";
import { CredentialCard } from "./CredentialCard";

const groups = [
  { title: "Licences & trade certifications", kinds: ["licence", "certification"] },
  { title: "Safety & technical training", kinds: ["training"] },
] as const;

export function Credentials() {
  const now = useToday();
  const ch = chapters.find((c) => c.id === "credentials")!;
  let n = 0;
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="relative bg-paper py-24 text-asphalt md:py-36">
      <div className="wrap">
        <div className="mb-8 flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-oxide">
          <span className="text-[#8a5a24]">CH {ch.no}</span><span aria-hidden className="h-px w-10 bg-asphalt/40" />{ch.title}
        </div>
        <h2 id="credentials-title" className="display title max-w-[13ch]">Knowledge backed by credentials.</h2>
        <p className="mt-8 max-w-lg text-oxide">
          A filing cabinet of licences, certifications and training. Status is calculated from issue and expiry dates every time the page loads. Credential ID numbers are intentionally not shown.
        </p>
        {groups.map((g) => {
          const list = certifications.filter((c) => (g.kinds as readonly string[]).includes(c.kind));
          return (
            <div key={g.title} className="mt-16">
              <p className="mb-5 border-b border-asphalt/40 pb-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-oxide">{g.title} · {String(list.length).padStart(2, "0")}</p>
              <ul className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((c, i) => {
                  const idx = n++;
                  return (
                    <li key={c.id}>
                      <Reveal delay={(i % 3) * 0.06}><CredentialCard c={c} now={now} index={idx} /></Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
