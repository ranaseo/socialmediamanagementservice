import type { Metadata } from "next";
import { MapPin, Users, Compass, MessageSquare } from "lucide-react";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { personSchema, webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = (await getContent()).about;
  return buildMetadata({ ...seo, path: "/about", absoluteTitle: true });
}

const valueIcons = [Compass, MessageSquare, Users, MapPin];

export default async function AboutPage() {
  const { about: page, site } = await getContent();
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        answer={page.intro}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Why we exist" title={page.whyTitle} />
          <div className="space-y-5 text-[1.08rem] leading-relaxed text-night">
            {page.story.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="How we work" title={page.valuesTitle} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
              <li key={v.title} className="rounded-2xl border border-cloud-deep bg-white p-6">
                <Icon className="size-6 text-brand" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold text-night">{v.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{v.text}</p>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Our team" title={page.teamTitle} />
          {site.team.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2">
              {site.team.map((m) => (
                <li key={m.name} className="rounded-2xl border border-line p-6">
                  {m.photo && <Image src={m.photo} alt={m.name} width={96} height={96} className="mb-4 size-24 rounded-full object-cover" />}
                  <h3 className="text-lg font-semibold text-night">{m.name}</h3>
                  <p className="text-sm font-medium text-brand">{m.role}</p>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">{m.bio}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-line p-7 text-[1.02rem] leading-relaxed text-muted">
              {page.teamText}
            </div>
          )}
        </div>
      </section>

      <section className="on-dark bg-night py-20 text-white sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading
            dark
            eyebrow="Where we work"
            title={page.areasTitle}
            intro={page.areasText}
          />
          <ul className="flex flex-wrap content-start gap-2" aria-label="Areas we serve">
            {page.areas.map((a) => (
              <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-cloud/90">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand {...page.cta} />
      <JsonLd
        data={[
          webPageSchema({ path: "/about", name: page.seo.title, description: page.seo.description, type: "AboutPage" }),
          ...site.team.map((m) => personSchema(m)),
        ]}
      />
    </>
  );
}
