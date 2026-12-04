import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/data/site-config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.clubName} — ${siteConfig.institutionShort}`,
    short_name: siteConfig.clubName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#080D18",
    theme_color: "#080D18",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
