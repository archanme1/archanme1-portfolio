export const profile = {
  name: "Archan Bhatta",
  nameUpper: "ARCHAN BHATTA",
  project: "Digital Field Journal",
  brand: "AFTER HOURS",
  headline: ["Not built", "to stay in", "one lane."],
  tagline: "Exploring the systems behind things.",
  opening: "Residential HVAC professional in Ontario, Canada, with a background in software development.",
  supporting:
    "TSSA-certified Gas Technician 2 working in residential HVAC in Ontario, Canada. Previously a frontend and full-stack developer.",
  email: "archanme1@gmail.com",
  phone: "+1 (647) 870-5029",
  phoneHref: "tel:+16478705029",
  linkedin: "https://www.linkedin.com/in/archanme1/",
  resumeHref: "/downloads/Archan-Bhatta-Resume.pdf",
  footerLine: "Residential HVAC. Software. Continuous learning.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
} as const;

export const chapters = [
  { id: "top", no: "00", title: "Opening" },
  { id: "world", no: "01", title: "The World" },
  { id: "field", no: "02", title: "The Field" },
  { id: "digital", no: "03", title: "The Digital World" },
  { id: "education", no: "04", title: "Education" },
  { id: "credentials", no: "05", title: "Credentials" },
  { id: "about", no: "06", title: "About" },
  { id: "contact", no: "07", title: "Contact" },
] as const;
