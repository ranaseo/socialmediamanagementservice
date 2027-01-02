import type { Metadata } from "next";
import { Mail, Phone, Clock, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).contact;
  return buildMetadata({ ...seo, path: "/contact", absoluteTitle: true });
}

export default async function ContactPage() {
  const { contact: page, site } = await getContent();
  const c = site.contact;
  return (
    <>
      <section className="relative overflow-hidden bg-cloud">
        <div className="container-site relative grid gap-12 pt-8 pb-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
            <p className="eyebrow mt-10">
              {page.eyebrow}
            </p>
            <h1 className="mt-4 text-[2.3rem] leading-[1.05] font-medium text-night sm:text-[3.2rem]">{page.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {page.intro}
            </p>

            <h2 className="mt-10 font-display text-lg font-semibold text-night">{page.stepsTitle}</h2>
            <ol className="mt-4 space-y-3 text-[0.98rem] text-night">
              {page.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>

            <ul className="mt-10 space-y-4 border-t border-cloud-deep pt-8 text-[0.98rem] text-night">
              {c.email && (
                <li className="flex items-center gap-3">
                  <Mail className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  <a href={`mailto:${c.email}`} data-track="email_click" className="min-w-0 underline-offset-4 [overflow-wrap:anywhere] hover:underline">
                    {c.email}
                  </a>
                </li>
              )}
              {c.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="size-5 text-brand" aria-hidden="true" />
                  <a href={`tel:${c.phone}`} data-track="phone_click" className="underline-offset-4 hover:underline">
                    {c.phoneDisplay ?? c.phone}
                  </a>
                </li>
              )}
              {c.whatsapp && (
                <li className="flex items-center gap-3">
                  <MessageCircle className="size-5 text-brand" aria-hidden="true" />
                  <a href={`https://wa.me/${c.whatsapp}`} data-track="whatsapp_click" rel="noopener" target="_blank" className="underline-offset-4 hover:underline">
                    Message us on WhatsApp
                  </a>
                </li>
              )}
              {c.hours && (
                <li className="flex items-center gap-3">
                  <Clock className="size-5 text-brand" aria-hidden="true" />
                  {c.hours}
                </li>
              )}
              <li className="flex items-center gap-3">
                <MapPin className="size-5 text-brand" aria-hidden="true" />
                {site.serviceModel}
              </li>
            </ul>
          </div>

          <div className="rounded-[20px] border border-cloud-deep bg-white p-6 shadow-[0_8px_24px_rgba(20,24,43,0.06)] sm:p-9 lg:mt-16">
            <h2 className="text-2xl font-medium text-night">{page.formTitle}</h2>
            <p className="mt-2 mb-8 text-muted">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd data={webPageSchema({ path: "/contact", name: page.seo.title, description: page.seo.description, type: "ContactPage" })} />
    </>
  );
}
