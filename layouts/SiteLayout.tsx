import Footer from "@/components/shared/Footer";
import ScrollEffects from "@/components/shared/ScrollEffects";
import SideNav from "@/components/shared/SideNav";
import type { ReactNode } from "react";

/** Every public page: smooth scrolling and reveals, the side navigation, the page, the footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollEffects />
      <SideNav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
