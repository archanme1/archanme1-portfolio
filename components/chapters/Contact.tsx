import fs from "node:fs";
import path from "node:path";
import { Mail, Phone, Link2 } from "lucide-react";
import { profile } from "@/data/profile";
import { Skyline, NearRoof } from "@/components/scene/CityLayers";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

export function hasResume() {
  return fs.existsSync(path.join(process.cwd(), "public", "downloads", "Archan-Bhatta-Resume.pdf"));
}

export function Contact() {
  const resume = hasResume();
  const rows = [
    { icon: Mail, label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", text: profile.phone, href: profile.phoneHref },
    { icon: Link2, label: "LinkedIn", text: "linkedin.com/in/archanme1", href: profile.linkedin, external: true },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-charcoal pt-24 md:pt-40">
      <div className="wrap relative z-10">
        <ChapterMark id="contact" className="mb-8" />
        <h2 id="contact-title" className="display mega !text-[clamp(3.4rem,13vw,14rem)]">
          Have something <span className="text-amber">interesting</span> to build?
        </h2>
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ul className="border-t border-oxide">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-oxide">
                  <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex min-h-16 items-center gap-5 py-4 transition-colors hover:text-amber">
                    <r.icon size={18} aria-hidden className="text-amber" />
                    <TechnicalLabel className="w-20 shrink-0">{r.label}</TechnicalLabel>
                    <span className="break-all font-display text-[clamp(1.3rem,2.6vw,2.4rem)] uppercase">{r.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start justify-end gap-5 lg:col-span-4 lg:col-start-9">
            <p className="text-fog">Software, field work, or something in between — I&apos;d like to hear about it.</p>
            <Button href={`mailto:${profile.email}`}>Let&apos;s connect</Button>
            <Button href={profile.resumeHref} variant="ghost" download disabled={!resume}>Download resume</Button>
            {!resume && <TechnicalLabel>Resume PDF coming soon</TechnicalLabel>}
          </Reveal>
        </div>
      </div>

      {/* closing scene: the city again, lights on, one condenser fan turning */}
      <div aria-hidden className="relative mt-24 h-[44svh] md:mt-32">
        <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(195,139,83,0.25),transparent_60%)]" />
        <Skyline seed={41} fill="#171c1e" minH={220} maxH={520} windows={0.12} className="absolute inset-x-0 bottom-[10%] h-[85%] w-full" />
        <NearRoof className="absolute inset-x-0 -bottom-[2%] h-[60%] w-full" />
        <svg viewBox="-60 -60 120 120" className="absolute bottom-[7%] left-[18%] hidden h-[14%] min-h-14 md:block" fill="none">
          <g className="spin-slow" stroke="#444B4C" strokeWidth="3"><path d="M-26 0 H26 M0 -26 V26 M-18 -18 L18 18 M18 -18 L-18 18" /></g>
        </svg>
      </div>
    </section>
  );
}
