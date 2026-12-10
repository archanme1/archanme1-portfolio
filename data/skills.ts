import type { SkillGroup, HvacPart } from "@/types";

export const softwareSkills: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    code: "FE",
    items: ["React.js", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Responsive UI", "Figma"],
  },
  {
    id: "backend",
    title: "Backend",
    code: "BE",
    items: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "MongoDB", "Redux", "Context API"],
  },
  {
    id: "infra",
    title: "Infrastructure",
    code: "OPS",
    items: ["AWS", "Docker", "Nginx", "CloudFront", "S3", "EC2", "RDS", "Git and GitHub"],
  },
];

export const fieldSkills: SkillGroup[] = [
  {
    id: "hvac",
    title: "HVAC systems",
    code: "H-01",
    items: [
      "Ducted and ductless mini-split heat pumps",
      "Natural gas and electric furnaces",
      "Air-conditioning servicing and diagnostics",
    ],
  },
  {
    id: "gas",
    title: "Gas piping and venting",
    code: "G-02",
    items: ["WARDFlex CSST gas piping", "IPEX System 636 venting", "Pressure testing", "TSSA B149 code compliance experience"],
  },
  {
    id: "refrig",
    title: "Refrigeration and electrical",
    code: "R-03",
    items: ["Refrigerant piping", "Evacuation", "Smart and programmable thermostats", "Disconnects", "Basic HVAC wiring"],
  },
  {
    id: "sheet",
    title: "Sheet metal and insulation",
    code: "S-04",
    items: [
      "Sheet metal ductwork",
      "Measuring, cutting, fitting, and sealing",
      "Fiberglass insulation",
      "Foundation blanket insulation",
      "Attic insulation",
      "Air sealing",
      "CLEAResult HWP and EAP retrofits",
    ],
  },
  {
    id: "tools",
    title: "Tools and diagnostics",
    code: "T-05",
    items: ["Manifold gauges", "Vacuum pumps", "Micron gauges", "Multimeters", "Mechanical drawings and schematics"],
  },
];

// Descriptions stay general and tied to the supplied experience; no models, specs or outcomes.
export const hvacParts: HvacPart[] = [
  {
    id: "outdoor",
    name: "Heat pump outdoor unit",
    tag: "OUT-01",
    blurb: "Ducted and ductless mini-split heat pump systems; assisted with residential heat pump servicing.",
  },
  {
    id: "coil",
    name: "Evaporator coil",
    tag: "EVAP-02",
    blurb: "Part of the air-conditioning and heat pump circuit; relevant to A/C servicing and diagnostics.",
  },
  {
    id: "furnace",
    name: "Furnace",
    tag: "FUR-03",
    blurb: "Assisted with residential gas furnace installation, servicing and troubleshooting; natural gas and electric furnaces.",
  },
  {
    id: "handler",
    name: "Indoor air handler",
    tag: "AHU-04",
    blurb: "Indoor equipment that moves conditioned air through the home's ductwork.",
  },
  {
    id: "duct",
    name: "Ductwork",
    tag: "DCT-05",
    blurb: "Sheet metal ductwork: measuring, cutting, fitting, and sealing, plus air sealing.",
  },
  {
    id: "refrig",
    name: "Refrigerant piping",
    tag: "REF-06",
    blurb: "Refrigerant piping and evacuation, using manifold gauges, vacuum pumps and micron gauges.",
  },
  {
    id: "gas",
    name: "Gas piping",
    tag: "GAS-07",
    blurb: "WARDFlex CSST gas piping and pressure testing, with TSSA B149 code compliance experience.",
  },
  {
    id: "vent",
    name: "Venting",
    tag: "VNT-08",
    blurb: "IPEX System 636 venting training and installation experience.",
  },
  {
    id: "stat",
    name: "Thermostat",
    tag: "TST-09",
    blurb: "Installed and replaced thermostats, including smart and programmable models; basic HVAC wiring.",
  },
];

/**
 * Typographic composition for the Digital World chapter. `usedAt` strictly mirrors the supplied
 * role bullets (see specs/CONTENT.md); omitted where the source does not tie a tool to a role.
 */
export interface TechWord {
  name: string;
  group: "Frontend" | "Backend" | "Infrastructure";
  size: "xl" | "lg" | "md" | "sm";
  usedAt?: string[];
  /** desktop placement in % of the stage */
  pos: [number, number];
  depth: number;
}
const LW = "LIVEWIRE India", ESI = "Enter Soft Inside", QC = "Queen's College";
export const techWords: TechWord[] = [
  { name: "React.js", group: "Frontend", size: "xl", usedAt: [ESI, QC], pos: [4, 6], depth: 18 },
  { name: "Next.js", group: "Frontend", size: "lg", usedAt: [ESI, QC], pos: [46, 2], depth: 26 },
  { name: "Node.js", group: "Backend", size: "lg", usedAt: [QC], pos: [10, 34], depth: 14 },
  { name: "Express.js", group: "Backend", size: "md", usedAt: [QC], pos: [58, 27], depth: 30 },
  { name: "MongoDB", group: "Backend", size: "lg", usedAt: [QC], pos: [34, 52], depth: 20 },
  { name: "JavaScript", group: "Frontend", size: "md", usedAt: [LW], pos: [70, 8], depth: 10 },
  { name: "AWS", group: "Infrastructure", size: "xl", usedAt: [ESI, QC], pos: [66, 44], depth: 24 },
  { name: "Docker", group: "Infrastructure", size: "lg", usedAt: [ESI, QC], pos: [4, 62], depth: 16 },
  { name: "Nginx", group: "Infrastructure", size: "md", usedAt: [ESI, QC], pos: [44, 76], depth: 28 },
  { name: "Redux", group: "Backend", size: "md", usedAt: [QC], pos: [22, 84], depth: 12 },
  { name: "Figma", group: "Frontend", size: "md", usedAt: [ESI], pos: [80, 70], depth: 22 },
  { name: "Tailwind CSS", group: "Frontend", size: "sm", usedAt: [LW], pos: [30, 24], depth: 34 },
  { name: "REST APIs", group: "Backend", size: "sm", usedAt: [QC], pos: [84, 28], depth: 8 },
  { name: "JWT authentication", group: "Backend", size: "sm", usedAt: [QC], pos: [56, 62], depth: 32 },
  { name: "Context API", group: "Backend", size: "sm", usedAt: [ESI], pos: [2, 48], depth: 36 },
  { name: "CloudFront", group: "Infrastructure", size: "sm", usedAt: [ESI], pos: [76, 88], depth: 6 },
  { name: "S3", group: "Infrastructure", size: "sm", usedAt: [ESI], pos: [90, 54], depth: 38 },
  { name: "EC2", group: "Infrastructure", size: "sm", usedAt: [ESI], pos: [92, 16], depth: 30 },
  { name: "RDS", group: "Infrastructure", size: "sm", usedAt: [ESI], pos: [48, 92], depth: 14 },
  { name: "Git and GitHub", group: "Infrastructure", size: "sm", usedAt: [LW], pos: [14, 18], depth: 40 },
  { name: "HTML", group: "Frontend", size: "sm", pos: [36, 12], depth: 20 },
  { name: "CSS", group: "Frontend", size: "sm", usedAt: [LW], pos: [88, 84], depth: 18 },
  { name: "Responsive UI", group: "Frontend", size: "sm", usedAt: [LW, ESI], pos: [62, 14], depth: 26 },
];
