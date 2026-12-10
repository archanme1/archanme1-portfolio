import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Archan Bhatta — Digital Field Notes",
    short_name: "Archan Bhatta",
    start_url: "/",
    display: "standalone",
    background_color: "#15191B",
    theme_color: "#15191B",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
