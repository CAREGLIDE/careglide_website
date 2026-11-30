import type { NextConfig } from "next";

/** A day in the browser, a week on the CDN, and stale copies served while a new one is fetched. */
const MEDIA_CACHE = "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800";

const nextConfig: NextConfig = {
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
