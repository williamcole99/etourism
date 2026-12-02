import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { HOME } from "@/content/home";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand} — ${site.tagline}`,
    short_name: site.brand,
    description: HOME.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F2EA",
    theme_color: "#0A2E36",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
