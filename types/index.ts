export type Discipline = "software" | "education" | "hvac";

export interface Role {
  title: string;
  type?: string; // Internship / Full-time / Permanent Full-time
  period: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  bullets: string[];
}

export interface ExperienceEntry {
  id: string;
  org: string;
  discipline: Discipline;
  label: string; // discipline label shown on the entry
  location: string;
  summary?: string;
  roles: Role[];
  tech?: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  field?: string;
  period: string;
  note?: string;
}

export interface Credential {
  id: string;
  name: string;
  issuer?: string;
  issued: string; // YYYY-MM
  expires?: string; // YYYY-MM
  kind: "licence" | "certification" | "training";
  detail: string;
}

export type CredentialStatus = "active" | "expiring" | "expired" | "no-expiry";

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  /** which chapter presents it: HVAC (primary) or software (secondary) */
  area: "hvac" | "software";
  kicker: string;
  description: string;
  liveUrl: string;
  /** hostname shown in the link, e.g. welcometohvac.com */
  domain: string;
  technologies?: string[];
  image?: string;
  githubUrl?: string;
}

export interface HvacPart {
  id: string;
  name: string;
  tag: string;
  blurb: string;
}
