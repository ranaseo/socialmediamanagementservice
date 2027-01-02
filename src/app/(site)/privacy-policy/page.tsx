import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).privacy;
  return buildMetadata({ ...seo, path: "/privacy-policy" });
}

export default async function PrivacyPage() {
  const { privacy: page, site } = await getContent();
  return <LegalPage page={page} path="/privacy-policy" site={site} />;
}
