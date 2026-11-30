import { env } from "@/config/env";
import { APP_DESCRIPTION, APP_NAME, THEME_COLOR } from "@/config/website.config";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  // Link previews. The image comes from app/opengraph-image.tsx.
  openGraph: {
    type: "website",
    url: "/",
    siteName: APP_NAME,
    title: APP_NAME,
    description: APP_DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: APP_NAME, description: APP_DESCRIPTION },
  // Only the production site may appear in search results.
  robots: { index: env.isProduction, follow: env.isProduction },
};

export const viewport: Viewport = { themeColor: THEME_COLOR };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The "js" class is added before paint; scroll reveals only hide content when it is present.
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
