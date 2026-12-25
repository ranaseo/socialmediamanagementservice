import { ConsentManager } from "@/components/analytics/ConsentManager";
import { FloatingBar } from "@/components/layout/FloatingBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { primaryNav } from "@/data/navigation";
import { getContent } from "@/lib/content";
import { organizationSchema, websiteSchema } from "@/lib/schema";

/** Header, footer and tracking around every public page. The admin area does not use it. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const { site, services, industries } = await getContent();
  return (
    <>
      <Header nav={primaryNav(services, industries)} />
      <main id="main">{children}</main>
      <Footer />
      <FloatingBar />
      <ConsentManager />
      <JsonLd data={[organizationSchema(site), websiteSchema()]} />
    </>
  );
}
