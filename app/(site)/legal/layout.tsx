import LegalHero from "@/components/legal/LegalHero";
import LegalQuestions from "@/components/legal/LegalQuestions";
import LegalTabs from "@/components/legal/LegalTabs";

/** Shared by /legal/privacy and /legal/terms: the header, switcher and questions card stay put while the document changes. */
export default function LegalLayout({ children }: LayoutProps<"/legal">) {
  return (
    <>
      <LegalHero />
      {/* The switcher sticks only while the documents are on screen. */}
      <div>
        <LegalTabs />
        {children}
      </div>
      <LegalQuestions />
    </>
  );
}
