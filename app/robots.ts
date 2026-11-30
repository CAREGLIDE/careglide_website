import { env } from "@/config/env";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** robots.txt: crawlers are allowed on the production site only. */
export default function robots(): MetadataRoute.Robots {
  if (!env.isProduction) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
