import type { Project } from "@/types";

/** Real projects only. Add `image` (in /public/images), `githubUrl` or `technologies` when available. */
export const projects: Project[] = [
  {
    id: "welcome-to-hvac",
    title: "Welcome to HVAC",
    area: "hvac",
    kicker: "Project — HVAC knowledge & learning resources",
    description:
      "A project focused on HVAC knowledge, technical documentation, and learning resources. It is intended to bring HVAC-related topics, explanations, guides, and useful information together in one place.",
    liveUrl: "https://welcometohvac.com",
    domain: "welcometohvac.com",
  },
  {
    id: "juncify-store",
    title: "Juncify Store",
    area: "software",
    kicker: "Project — online clothing store",
    description: "An online clothing store and e-commerce project.",
    liveUrl: "https://store.juncify.com",
    domain: "store.juncify.com",
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id)!;
