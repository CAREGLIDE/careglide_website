import Footer from "@/components/shared/Footer";
import ScrollEffects from "@/components/shared/ScrollEffects";
import SiteHeader from "@/components/shared/SiteHeader";
import type { ReactNode } from "react";

/** Every public page: smooth scrolling and reveals, the floating header, the page, the footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollEffects />
      <SiteHeader />
      <main>{children}</main>
      <Footer />
    </>
  );
}
