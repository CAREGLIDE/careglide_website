import LegalArticle from "@/components/legal/LegalArticle";
import LegalSummary from "@/components/legal/LegalSummary";
import { LEGAL_CONTENT_ID, LEGAL_DOCUMENTS, LEGAL_TABS } from "@/constants/legal";
import { isLegalTab, legalPath } from "@/lib/legal";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

/** Only /legal/privacy and /legal/terms exist; both are built ahead of time. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_TABS.map((tab) => ({ tab }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[tab]">): Promise<Metadata> {
  const { tab } = await params;
  if (!isLegalTab(tab)) return {};

  const document = LEGAL_DOCUMENTS[tab];
  return {
    title: document.title,
    description: document.description,
    alternates: { canonical: legalPath(tab) },
  };
}

export default async function LegalPage({ params }: PageProps<"/legal/[tab]">) {
  const { tab } = await params;
  if (!isLegalTab(tab)) notFound();

  const document = LEGAL_DOCUMENTS[tab];

  return (
    <div
      id={LEGAL_CONTENT_ID}
      className="mx-auto flex w-full max-w-1440 scroll-mt-24 flex-col gap-80 px-16 pt-56 pb-56 lg:gap-120 lg:px-60 lg:pt-96 lg:pb-80"
    >
      <LegalSummary document={document} />
      <LegalArticle document={document} />
    </div>
  );
}
