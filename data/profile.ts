export const profile = {
  name: "Archan Bhatta",
  nameUpper: "ARCHAN BHATTA",
  project: "Digital Field Journal",
  brand: "AFTER HOURS",
  headline: ["Not built", "to stay in", "one lane."],
  tagline: "Exploring the systems behind things.",
  opening: "A journey through software, engineering, and the systems that connect them.",
  supporting:
    "Computer Science graduate. Full-stack developer. TSSA-certified Gas Technician 2. Exploring the intersection of software, engineering, and skilled trades.",
  email: "archanme1@gmail.com",
  phone: "+1 (647) 870-5029",
  phoneHref: "tel:+16478705029",
  linkedin: "https://www.linkedin.com/in/archanme1/",
  resumeHref: "/downloads/Archan-Bhatta-Resume.pdf",
  footerLine: "Digital systems. Physical systems. Continuous learning.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
} as const;

export const themes = [
  { id: "digital", word: ["Digital", "Systems"], text: "Building applications, interfaces, and systems." },
  { id: "mechanical", word: ["Physical", "Systems"], text: "Understanding equipment, components, and physical systems." },
  { id: "practical", word: ["Real-world", "Problems"], text: "Solving real-world problems through hands-on work." },
] as const;

export const chapters = [
  { id: "top", no: "00", title: "Opening" },
  { id: "world", no: "01", title: "The World" },
  { id: "transition", no: "02", title: "The Transition" },
  { id: "digital", no: "03", title: "The Digital World" },
  { id: "field", no: "04", title: "The Field" },
  { id: "education", no: "05", title: "Education" },
  { id: "credentials", no: "06", title: "Credentials" },
  { id: "about", no: "07", title: "About" },
  { id: "contact", no: "08", title: "Contact" },
] as const;
