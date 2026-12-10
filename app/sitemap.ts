import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl ?? "http://localhost:3000";
  return [{ url: base, changeFrequency: "monthly", priority: 1 }];
}
