import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Social Media Management Service collects, uses, stores and protects personal information under the Australian Privacy Principles.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  const contact = siteConfig.contact.email ?? "[privacy contact email]";
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="2026-11-28">
      <p>
        {siteConfig.legalName ?? siteConfig.name} (“we”, “us”) respects your privacy. This policy explains how we handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs), where they apply to us.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you provide through our contact forms: name, business name, email, phone, website, services of interest, budget range and your message.</li>
        <li>Information you share during consultations or while we provide services, including access to your social media accounts.</li>
        <li>With your consent, website usage data collected through analytics and advertising cookies.</li>
      </ul>
      <h2>How we use your information</h2>
      <ul>
        <li>To respond to enquiries and provide quotes.</li>
        <li>To deliver, manage and improve our services.</li>
        <li>To send service-related communications. We only send marketing emails with your consent, and you can unsubscribe at any time in line with the Spam Act 2003.</li>
        <li>To understand how our website is used, if you have consented to analytics cookies.</li>
      </ul>
      <h2>Cookies and tracking</h2>
      <p>
        Optional analytics (such as Google Analytics 4 or Google Tag Manager) and advertising technologies (such as Meta Pixel) only load after you opt in through our cookie banner. You can change your choice at any time using the “Cookie settings” link in the footer.
      </p>
      <h2>Disclosure</h2>
      <p>
        We may share information with trusted service providers who help us operate, such as email delivery, hosting, analytics and project management tools. Some providers may store data outside Australia, including in the United States. We take reasonable steps to ensure they handle information consistently with the APPs. We do not sell personal information.
      </p>
      <h2>Security and retention</h2>
      <p>
        We take reasonable steps to protect personal information from misuse, interference, loss and unauthorised access. We keep information only as long as needed for the purposes described or as required by law.
      </p>
      <h2>Access, correction and complaints</h2>
      <p>
        You can ask to access or correct the personal information we hold about you, or make a privacy complaint, by contacting us at {contact}. We aim to respond within 30 days. If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
    </LegalPage>
  );
}
