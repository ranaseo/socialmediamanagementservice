import Link from "next/link";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerNav } from "@/data/navigation";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { Logo } from "@/components/ui/Logo";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { ConsentSettingsButton } from "@/components/analytics/ConsentSettingsButton";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="font-sans text-xs font-semibold text-cloud/60">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-[0.94rem] text-cloud/85 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="pt-16 pb-28">
      <div className="container-site grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-[28px] bg-lime p-7 text-night sm:p-8">
          <Logo />
          <p className="mt-6 text-[0.97rem] leading-relaxed text-night/80">
            {siteConfig.description}
          </p>
          <ul className="mt-6 space-y-3 text-[0.94rem] text-night">
            {c.email && (
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-night/60" aria-hidden="true" />
                <a
                  href={`mailto:${c.email}`}
                  data-track="email_click"
                  className="min-w-0 [overflow-wrap:anywhere] hover:underline"
                >
                  {c.email}
                </a>
              </li>
            )}
            {c.phone && (
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-night/60" aria-hidden="true" />
                <a
                  href={`tel:${c.phone}`}
                  data-track="phone_click"
                  className="hover:underline"
                >
                  {c.phoneDisplay ?? c.phone}
                </a>
              </li>
            )}
            {c.whatsapp && (
              <li className="flex items-center gap-3">
                <MessageCircle className="size-4 text-night/60" aria-hidden="true" />
                <a
                  href={`https://wa.me/${c.whatsapp}`}
                  data-track="whatsapp_click"
                  rel="noopener"
                  target="_blank"
                  className="hover:underline"
                >
                  Message us on WhatsApp
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <MapPin className="size-4 text-night/60" aria-hidden="true" />
              {siteConfig.serviceModel}
            </li>
            {c.hours && (
              <li className="flex items-center gap-3">
                <Clock className="size-4 text-night/60" aria-hidden="true" />
                {c.hours}
              </li>
            )}
          </ul>
          {siteConfig.social.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {siteConfig.social.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    rel="me noopener"
                    target="_blank"
                    className="flex size-10 items-center justify-center rounded-full bg-white text-night hover:bg-night hover:text-white"
                    aria-label={`${siteConfig.name} on ${s.platform}`}
                  >
                    <PlatformIcon platform={s.platform} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="on-dark flex flex-col rounded-[28px] bg-night p-7 text-cloud sm:p-10">
          <div className="grid flex-1 grid-cols-2 gap-10 md:grid-cols-4">
            <FooterColumn title="Company" links={footerNav.company} />
            <FooterColumn
              title="Services"
              links={services
                .slice(0, 8)
                .map((s) => ({
                  label: s.shortName,
                  href: `/services/${s.slug}`,
                }))}
            />
            <FooterColumn
              title="Industries"
              links={industries
                .slice(0, 8)
                .map((i) => ({
                  label: i.shortName,
                  href: `/industries/${i.slug}`,
                }))}
            />
            <FooterColumn
              title="Resources"
              links={[
                ...footerNav.resources,
                { label: "All services", href: "/services" },
                { label: "All industries", href: "/industries" },
              ]}
            />
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-cloud/60 md:flex-row md:items-center md:justify-between">
            <p>
              © <CopyrightYear /> {siteConfig.legalName ?? siteConfig.name}.
              {siteConfig.abn ? ` ABN ${siteConfig.abn}.` : ""} Serving
              businesses across Australia.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {footerNav.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <ConsentSettingsButton />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
