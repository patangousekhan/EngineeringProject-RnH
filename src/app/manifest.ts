import type { MetadataRoute } from "next";
import { DEFAULT_DESCRIPTION, LEGAL_NAME, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: LEGAL_NAME,
    short_name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f4c5c",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/images/logo-mark.png", sizes: "360x360", type: "image/png" },
    ],
  };
}
