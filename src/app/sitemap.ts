import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
    ...(path === "/" ? { images: [`${SITE_URL}/og-image.jpg`] } : {}),
  }));
}
