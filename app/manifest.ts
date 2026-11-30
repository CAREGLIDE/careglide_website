import { APP_DESCRIPTION, APP_NAME, HOME_PATH, THEME_COLOR } from "@/config/website.config";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Web app manifest: name, colours and icon used when the dashboard is installed. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    start_url: HOME_PATH,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: THEME_COLOR,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
