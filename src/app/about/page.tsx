import type { Metadata } from "next";
import { MapPin, Users, Compass, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { personSchema, webPageSchema } from "@/lib/schema";

const title = "About Us | Australian Social Media Management Agency";
const description =
  "Meet Social Media Management Service, an Australian social media management agency helping businesses plan, create and report on social media with honesty and care.";

export const metadata: Metadata = buildMetadata({ title, description, path: "/about", absoluteTitle: true });

const values = [
  { icon: Compass, title: "Strategy before posting", text: "Every post should have a reason to exist. We plan around your goals, not the latest gimmick." },
  { icon: MessageSquare, title: "Plain, honest language", text: "Australians can smell hype. We write clearly, report truthfully and never promise what we cannot control." },
  { icon: Users, title: "Real businesses, real content", text: "The best content shows your people, your work and your customers. We help you capture it." },
  { icon: MapPin, title: "Australian context", text: "Australian spelling, seasons, holidays, consumer law and buying habits are built into everything we do." },
];

const areas = ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra", "Hobart", "Darwin", "Gold Coast", "Newcastle", "Sunshine Coast", "Regional Australia"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We help Australian businesses show up on social media, consistently and credibly"
        answer={`${siteConfig.name} is an Australian social media management agency. We plan, create, publish and report on social media content for small businesses, eCommerce brands and professional service providers, working remotely with clients across Australia.`}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Why we exist" title="Social media should support your business, not consume it." />
          <div className="space-y-5 text-[1.08rem] leading-relaxed text-night">
            <p>
              Most business owners we speak with are not short of ideas. They are short of time, structure and confidence that their effort is paying off. Social media becomes a chore that gets done in bursts, then forgotten during busy weeks.
            </p>
            <p>
              We built {siteConfig.name} to fix that. We give businesses a clear plan, professional content and a team that turns up every month, with reporting that shows what is working and what we will change next.
            </p>
            <p>
              Our approach is deliberately practical. We would rather manage two platforms well than six poorly, and we would rather tell you something is not worth doing than take your money for it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cloud py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="How we work" title="Our principles" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-[var(--radius-md)] border border-cloud-deep bg-white p-6">
                <v.icon className="size-6 text-brand" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-bold text-night">{v.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Our team" title="The people behind your social media" />
          {siteConfig.team.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2">
              {siteConfig.team.map((m) => (
                <li key={m.name} className="rounded-[var(--radius-md)] border border-line p-6">
                  <h3 className="text-lg font-bold text-night">{m.name}</h3>
                  <p className="text-sm font-medium text-brand">{m.role}</p>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">{m.bio}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[var(--radius-md)] border border-dashed border-line p-7 text-[1.02rem] leading-relaxed text-muted">
              Our team combines social media strategy, content design, video editing, copywriting and paid advertising. Team profiles with names, roles and backgrounds will be published here.
            </div>
          )}
        </div>
      </section>

      <section className="on-dark bg-night py-20 text-white sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading
            dark
            eyebrow="Where we work"
            title="Remote social media management, Australia-wide"
            intro="We work online with businesses in every state and territory. Strategy sessions happen by video call, approvals happen in shared tools and reports arrive in your inbox, so location is never a barrier."
          />
          <ul className="flex flex-wrap content-start gap-2" aria-label="Areas we serve">
            {areas.map((a) => (
              <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-cloud/90">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let’s see if we’re a good fit." text="Book a free, no-obligation consultation. We will review your current social media and share practical next steps." />
      <JsonLd
        data={[
          webPageSchema({ path: "/about", name: title, description, type: "AboutPage" }),
          ...siteConfig.team.map((m) => personSchema(m)),
        ]}
      />
    </>
  );
}
