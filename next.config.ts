import type { NextConfig } from "next";

/** A day in the browser, a week on the CDN, and stale copies served while a new one is fetched. */
const MEDIA_CACHE = "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800";

/**
 * The site's public address. An explicit NEXT_PUBLIC_SITE_URL wins (from the host's settings or
 * the committed .env files). If it is missing or was left blank on Vercel, fall back to the
 * address Vercel gives the project, so a build never fails for want of it.
 */
function siteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit;

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return vercelHost ? `https://${vercelHost}` : undefined;
}

const nextConfig: NextConfig = {
  // Makes the resolved address available wherever config/env.ts reads NEXT_PUBLIC_SITE_URL.
  env: { NEXT_PUBLIC_SITE_URL: siteUrl() },

  // /legal opens the privacy policy. /privacy and /terms are the short links the mobile app uses.
  async redirects() {
    return [
      { source: "/legal", destination: "/legal/privacy", permanent: false },
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
    ];
  },

  // Photos and video in public/ aren't fingerprinted, so without this they are re-checked on
  // every visit. Rename a file when you replace it and need visitors to get the new one at once.
  async headers() {
    return [
      { source: "/videos/:path*", headers: [{ key: "Cache-Control", value: MEDIA_CACHE }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: MEDIA_CACHE }] },
    ];
  },
};

export default nextConfig;
