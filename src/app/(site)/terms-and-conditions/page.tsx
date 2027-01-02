import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).terms;
  return buildMetadata({ ...seo, path: "/terms-and-conditions" });
}

export default async function TermsPage() {
  const { terms: page, site } = await getContent();
  return <LegalPage page={page} path="/terms-and-conditions" site={site} />;
}
