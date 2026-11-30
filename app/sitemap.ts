import { env } from "@/config/env";
import { SITEMAP_PATHS } from "@/config/website.config";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** sitemap.xml: every public page listed in SITEMAP_PATHS. */
export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: `${env.siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
