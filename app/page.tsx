import { Navigation } from "@/components/layout/Navigation";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Grain } from "@/components/layout/Grain";
import { Footer } from "@/components/layout/Footer";
import { Opening } from "@/components/hero/Opening";
import { World } from "@/components/chapters/World";
import { Transition } from "@/components/chapters/Transition";
import { DigitalWorld } from "@/components/chapters/DigitalWorld";
import { Field } from "@/components/chapters/Field";
import { Education } from "@/components/chapters/Education";
import { Credentials } from "@/components/chapters/Credentials";
import { About } from "@/components/chapters/About";
import { Contact, hasResume } from "@/components/chapters/Contact";
import { profile } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: ["Full-stack developer", "Gas Technician"],
  description: profile.supporting,
  sameAs: [profile.linkedin],
  ...(profile.siteUrl ? { url: profile.siteUrl } : {}),
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Visvesvaraya Technological University" },
    { "@type": "CollegeOrUniversity", name: "Lambton College" },
  ],
};

export default function Home() {
  return (
    <>
      <Navigation resumeAvailable={hasResume()} />
      <CustomCursor />
      <Grain />
      <main id="main">
        <Opening />
        <World />
        <Transition />
        <DigitalWorld />
        <Field />
        <Education />
        <Credentials />
        <About />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
