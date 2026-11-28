import type { Metadata } from "next";
import { Mail, Phone, Clock, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const title = "Contact Us | Book a Free Social Media Consultation";
const description =
  "Contact Social Media Management Service for a free consultation. Tell us about your business and goals, and we will recommend a practical social media plan.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/contact", absoluteTitle: true });

export default function ContactPage() {
  const c = siteConfig.contact;
  return (
    <>
      <section className="relative overflow-hidden bg-cloud">
        <div className="grain absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-site relative grid gap-12 pt-8 pb-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
            <p className="eyebrow mt-10">
              <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
              Free consultation
            </p>
            <h1 className="mt-4 text-[2.3rem] leading-[1.05] font-extrabold text-night sm:text-[3.2rem]">Let’s talk about your social media.</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Tell us about your business, your goals and what is not working right now. We will review your current social media and recommend practical next steps, with no obligation.
            </p>

            <h2 className="mt-10 font-display text-lg font-bold text-night">What happens next</h2>
            <ol className="mt-4 space-y-3 text-[0.98rem] text-night">
              {["We read your enquiry and look at your current accounts.", "We book a short video call at a time that suits you.", "You receive a recommended scope and a clear quote."].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>

            <ul className="mt-10 space-y-4 border-t border-cloud-deep pt-8 text-[0.98rem] text-night">
              {c.email && (
                <li className="flex items-center gap-3">
                  <Mail className="size-5 text-brand" aria-hidden="true" />
                  <a href={`mailto:${c.email}`} data-track="email_click" className="underline-offset-4 hover:underline">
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
                {siteConfig.serviceModel}
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-cloud-deep bg-white p-6 shadow-[0_30px_60px_-40px_rgba(20,24,43,0.4)] sm:p-9 lg:mt-16">
            <h2 className="text-2xl font-extrabold text-night">Request your free consultation</h2>
            <p className="mt-2 mb-8 text-muted">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd data={webPageSchema({ path: "/contact", name: title, description, type: "ContactPage" })} />
    </>
  );
}
