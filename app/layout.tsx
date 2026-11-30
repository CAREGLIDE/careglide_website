import { env } from "@/config/env";
import { APP_DESCRIPTION, APP_NAME, THEME_COLOR } from "@/config/website.config";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const sfPro = localFont({
  src: [
    { path: "../public/fonts/SF Pro Text Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/SF Pro Text Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/SF Pro Text Semibold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/SF Pro Text Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sf-pro",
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
    <html lang="en" className={`${inter.variable} ${sfPro.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
