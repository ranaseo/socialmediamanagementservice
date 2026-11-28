import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { PostTile } from "@/components/ui/PostTile";
import { CountUp } from "@/components/ui/CountUp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { platforms } from "@/data/platforms";
import { services, getService } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { PostCard } from "./PostCard";

/* Platform marquee (replaces a client-logo strip until real client logos exist) */
export function PlatformMarquee() {
  return (
    <section className="border-y border-line bg-white py-8" aria-label="Platforms we manage">
      <Marquee>
        {[...platforms, ...platforms].map((p, i) => (
          <span key={`${p.key}-${i}`} className="flex items-center gap-3 font-display text-xl font-bold whitespace-nowrap text-night/70">
            <PlatformIcon platform={p.key} className="size-6" />
            {p.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* Bento: platforms mixed with illustrative post tiles */
export function PlatformBento() {
  const [fb, ig, li, tt, pin, yt] = platforms;
  const card = (p: (typeof platforms)[number], tone: "white" | "blue" | "night" = "white") => (
    <Link
      href={`/services/${p.service}`}
      className={`group flex h-full flex-col justify-between rounded-[24px] p-6 transition-transform hover:-translate-y-1 ${
        tone === "blue" ? "on-dark bg-brand text-white" : tone === "night" ? "on-dark bg-night text-white" : "bg-white text-night ring-1 ring-cloud-deep"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={`flex size-12 items-center justify-center rounded-full ${tone === "white" ? "bg-night text-white" : "bg-white/15"}`}>
          <PlatformIcon platform={p.key} className="size-5" />
        </span>
        <ArrowUpRight className="size-5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </div>
      <div className="mt-10">
        <h3 className="text-2xl font-extrabold">{p.name}</h3>
        <p className={`mt-1.5 text-[0.95rem] ${tone === "white" ? "text-muted" : "text-cloud/80"}`}>{p.text}</p>
      </div>
    </Link>
  );
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Platforms" title="We Work Across All Major Social Platforms" intro="Every platform has its own audience, formats and etiquette. We recommend where to focus, then adapt content to suit each one." />
        <div className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:row-span-2">{card(ig, "blue")}</div>
          {card(fb)}
          <PostTile variant="carousel" className="hidden h-full sm:block" />
          {card(li)}
          <PostTile variant="insight" className="hidden h-full sm:block" />
          {card(tt, "night")}
          {card(pin)}
          <div className="sm:col-span-2 lg:col-span-1">{card(yt)}</div>
        </div>
        <p className="mt-6 text-center text-xs text-muted">Platform names and logos are trademarks of their respective owners.</p>
      </div>
    </section>
  );
}

/* Three headline service cards + compact list of all services */
const headline = [
  { slug: "social-media-content-creation", title: "Content Creation", points: ["Branded graphics and carousels", "Reels, TikToks and Shorts edited", "Captions in Australian English", "Photo editing and templates"] },
  { slug: "social-media-management", title: "Social Media Management", points: ["Monthly content plan you approve", "Scheduling and publishing", "Comments and messages handled", "Plain-English monthly report"] },
  { slug: "social-media-advertising", title: "Paid Advertising", points: ["Meta, TikTok, LinkedIn and Pinterest ads", "Pixel and conversion tracking", "Creative and audience testing", "Cost per lead or sale reporting"] },
];

export function ServicesFeature() {
  const rest = services.filter((s) => s.featured && !headline.some((h) => h.slug === s.slug));
  return (
    <section className="py-20 sm:py-28" aria-labelledby="services-heading">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Services" title={<span id="services-heading">Services Built Around Your Audience</span>} intro="Choose complete social media management or the specific services you need. Every engagement starts with a strategy and ends with a clear report." />
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {headline.map((h, i) => {
            const s = getService(h.slug)!;
            const dark = i === 1;
            return (
              <li key={h.slug}>
                <article className={`flex h-full flex-col rounded-[28px] p-8 ${dark ? "on-dark bg-night text-white" : "bg-cloud text-night"}`}>
                  <span className={`flex size-14 items-center justify-center rounded-2xl ${dark ? "bg-brand text-white" : "bg-white text-brand"}`}>
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <h3 className="mt-8 text-[1.75rem] leading-tight font-extrabold">{h.title}</h3>
                  <p className={`mt-3 text-[0.98rem] leading-relaxed ${dark ? "text-cloud/75" : "text-muted"}`}>{s.summary}</p>
                  <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${dark ? "border-white/10" : "border-cloud-deep"}`}>
                    {h.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.96rem]">
                        <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-clay" : "text-brand"}`} aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="/contact" variant={dark ? "light" : "primary"} track="consultation_click">
                      Book a Call
                    </ButtonLink>
                    <ButtonLink href={`/services/${s.slug}`} variant={dark ? "outline-light" : "secondary"}>
                      Learn more<span className="sr-only"> about {s.name}</span>
                    </ButtonLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {rest.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full items-start gap-3 rounded-2xl p-4 ring-1 ring-line transition-colors hover:bg-cloud hover:ring-cloud-deep">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-night">{s.shortName}</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-brand">
                    Learn more <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/services" variant="ghost" arrow>
            See all {services.length} services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* Mission with honest, verifiable counters (scope of service, not results) */
export function MissionSection() {
  const stats = [
    { value: services.length, label: "Specialist services" },
    { value: platforms.length, label: "Social platforms managed" },
    { value: industries.length, label: "Industries with tailored playbooks" },
    { value: 8, label: "States and territories served" },
  ];
  return (
    <section className="on-dark relative overflow-hidden bg-brand py-20 text-white sm:py-28">
      <div className="wave-line absolute inset-x-0 bottom-14 h-4" aria-hidden="true" />
      <div className="absolute -top-24 -right-16 size-72 rounded-full bg-clay" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading dark eyebrow="Our mission" title="Turning Attention Into Measurable Growth" intro="We help Australian businesses turn scrolling into enquiries, with consistent content, honest reporting and strategy that adapts to what the data shows." />
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/15 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-brand p-7">
              <dt className="text-sm text-cloud/80">{s.label}</dt>
              <dd className="mt-3 font-display text-[3.4rem] leading-none font-extrabold sm:text-[4.2rem]">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* Comparison: honest contrasts, no claims about named competitors */
const rows = [
  ["Generic templates reused across clients", "Content planned around your goals and customers"],
  ["Vanity metrics like follower counts", "Reports focused on enquiries and sales signals"],
  ["Promises of viral growth or guaranteed results", "Clear scope and honest expectations, no guarantees"],
  ["Accounts and ad data owned by the agency", "You own every account, asset and ad account"],
  ["Long lock-in contracts in the fine print", "Terms discussed openly before you sign"],
  ["Posting without approval", "Nothing goes live until you approve it"],
];

export function ComparisonSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Why us" title="Why Choose Us Over a Typical Agency" />
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-[28px] bg-cloud p-8">
            <h3 className="text-xl font-extrabold text-muted">What to watch out for</h3>
            <ul className="mt-6 space-y-4">
              {rows.map(([bad]) => (
                <li key={bad} className="flex gap-3 text-[0.98rem] text-muted">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-cloud-deep">
                    <X className="size-3.5" aria-hidden="true" />
                  </span>
                  {bad}
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-[28px] bg-night p-8 text-white">
            <h3 className="text-xl font-extrabold">How we work</h3>
            <ul className="mt-6 space-y-4">
              {rows.map(([, good]) => (
                <li key={good} className="flex gap-3 text-[0.98rem] text-cloud/90">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {good}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Articles */
export function ArticlesSection() {
  const latest = posts.slice(0, 3);
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Blog" title="More Articles To Explore" />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/blog" variant="secondary" arrow>
            View All Articles
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* Closing CTA with collage */
export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-[32px] bg-night px-6 pt-16 text-center text-white sm:px-12 sm:pt-20">
          <div className="wave-line absolute inset-x-0 top-10 h-4 opacity-50" aria-hidden="true" />
          <h2 className="relative mx-auto max-w-3xl text-[2.3rem] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[3.6rem]">Let’s Make Your Brand Impossible to Ignore.</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-cloud/80">
            Ready to build a stronger social media presence? Let’s discuss a strategy that supports your business goals.
          </p>
          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" arrow track="consultation_click">
              Get Your Free Consultation
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline-light" track="pricing_enquiry">
              See Pricing
            </ButtonLink>
          </div>
          <div className="relative mx-auto mt-14 grid max-w-4xl translate-y-10 grid-cols-3 items-end gap-3 sm:gap-5" aria-hidden="true">
            <PostTile variant="carousel" className="aspect-[4/5] -rotate-3" />
            <PostTile variant="tip" className="aspect-[4/5] -translate-y-6" />
            <PostTile variant="insight" className="aspect-[4/5] rotate-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
