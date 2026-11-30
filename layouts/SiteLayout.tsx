import Footer from "@/components/shared/Footer";
import ScrollEffects from "@/components/shared/ScrollEffects";
import type { ReactNode } from "react";

/** Every public page: smooth scrolling and reveals, the page itself, then the footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollEffects />
      <main>{children}</main>
      <Footer />
    </>
  );
}
