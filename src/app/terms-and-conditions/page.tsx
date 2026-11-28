import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Social Media Management Service website and engaging our social media services.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms-and-conditions" updated="2026-11-28">
      <p>
        These terms apply to your use of {siteConfig.domain} (the “website”), operated by {siteConfig.legalName ?? siteConfig.name}
        {siteConfig.abn ? ` (ABN ${siteConfig.abn})` : " [ABN]"}. Separate written proposals or service agreements govern paid services and take precedence over these terms for those services.
      </p>
      <h2>Use of the website</h2>
      <p>You agree to use the website lawfully and not to interfere with its operation or security. Content on the website is general information only and is not professional advice for your specific circumstances.</p>
      <h2>Services and results</h2>
      <p>
        Social media results depend on many factors outside our control, including platform algorithms, market conditions and your products or services. We do not guarantee specific outcomes such as followers, reach, engagement, rankings, leads or sales. Nothing in these terms excludes rights you may have under the Australian Consumer Law.
      </p>
      <h2>Pricing</h2>
      <p>Prices shown on the website are in Australian dollars and exclude GST unless stated. Final pricing is confirmed in a written proposal. Advertising spend is paid directly to advertising platforms.</p>
      <h2>Intellectual property</h2>
      <p>The website content, design and branding belong to us or our licensors. Ownership of content created for clients is set out in each service agreement.</p>
      <h2>Third-party platforms</h2>
      <p>Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube are trademarks of their respective owners. We are not affiliated with or endorsed by these platforms.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of the website. Where liability cannot be excluded, it is limited to the extent permitted under the Australian Consumer Law.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of [State or Territory], Australia.</p>
    </LegalPage>
  );
}
