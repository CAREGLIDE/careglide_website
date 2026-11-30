import { APP_DESCRIPTION, APP_NAME } from "@/config/website.config";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt = APP_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fromPublic = (path: string) => join(process.cwd(), "public", path);

/** Link preview image (Open Graph and Twitter), drawn once at build time. */
export default async function OpengraphImage() {
  const [logo, regular, bold] = await Promise.all([
    readFile(fromPublic("images/careglide-logo-only.svg"), "base64"),
    readFile(fromPublic("fonts/SF Pro Text Regular.woff")),
    readFile(fromPublic("fonts/SF Pro Text Bold.woff")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "linear-gradient(135deg, #ffffff 0%, #eff4ff 55%, #dae8ff 100%)",
        fontFamily: "SF Pro Text",
        color: "#0b1b3a",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={96} height={96} alt="" />
        <div style={{ fontSize: 44, fontWeight: 700 }}>CareGlide</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2, color: "#045aef" }}>
          Care that keeps moving
        </div>
        <div style={{ fontSize: 36, lineHeight: 1.35, color: "#3b4a66", maxWidth: 960 }}>
          {APP_DESCRIPTION}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "SF Pro Text", data: regular, weight: 400, style: "normal" },
        { name: "SF Pro Text", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
