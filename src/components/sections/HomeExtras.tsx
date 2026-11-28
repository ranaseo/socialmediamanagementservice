import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Marquee } from "@/components/ui/Marquee";
import { SocialPost } from "@/components/ui/SocialPost";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { platforms } from "@/data/platforms";
import { services, getService } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { PostCard } from "./PostCard";

/* Platform strip (stands in for a client-logo strip until real client logos exist) */
export function PlatformMarquee() {
  return (
    <section className="border-y border-line bg-white py-7" aria-label="Platforms we manage">
      <Marquee>
        {platforms.map((p) => (
          <span key={p.key} className="flex items-center gap-3 font-display text-xl font-medium whitespace-nowrap text-night/60">
            <PlatformIcon platform={p.key} className="size-5" />
            {p.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* Bento: platforms mixed with example posts */
export function PlatformBento() {
  const [fb, ig, li, tt, pin, yt] = platforms;
  const card = (p: (typeof platforms)[number], tone: "white" | "blue" | "night" = "white") => (
    <Link
      href={`/services/${p.service}`}
      className={`group flex h-full flex-col justify-between rounded-2xl p-6 transition-colors ${
        tone === "blue" ? "on-dark bg-brand text-white hover:bg-brand-strong" : tone === "night" ? "on-dark bg-night text-white hover:bg-night-soft" : "bg-white text-night ring-1 ring-night/[0.08] hover:ring-night/20"
      }`}
    >
      <div className="flex items-center justify-between">
        <PlatformIcon platform={p.key} className={`size-6 ${tone === "white" ? "text-night" : "text-white"}`} />
        <ArrowUpRight className={`size-[18px] ${tone === "white" ? "text-muted" : "text-cloud/60"}`} aria-hidden="true" />
      </div>
      <div className="mt-10">
        <h3 className="text-2xl font-semibold">{p.name}</h3>
        <p className={`mt-1.5 text-[0.9375rem] leading-relaxed ${tone === "white" ? "text-muted" : "text-cloud/75"}`}>{p.text}</p>
      </div>
    </Link>
  );
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow="Platforms" title="We work across all major social platforms" intro="Every platform has its own audience, formats and etiquette. We recommend where to focus, then adapt content to suit each one." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:row-span-2">{card(ig, "blue")}</div>
          {card(fb)}
          <SocialPost kind="retail" className="hidden lg:row-span-2 lg:block" />
          {card(li)}
          {card(tt, "night")}
          {card(pin)}
          <div className="sm:col-span-2">{card(yt)}</div>
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-white p-6 ring-1 ring-night/[0.08] sm:col-span-2">
            <p className="font-display text-2xl font-semibold text-night">Not sure where your customers are?</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-sm text-[0.9375rem] text-muted">We’ll recommend the one or two platforms worth your time, and tell you which to skip.</p>
              <ButtonLink href="/contact" arrow track="consultation_click">
                Ask us
              </ButtonLink>
            </div>
          </div>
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
        <SectionHeading align="center" eyebrow="Services" title={<span id="services-heading">Social media management services built around your audience</span>} intro="Choose our complete social media management service or just the parts you need. Every engagement starts with a strategy and ends with a clear report." />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {headline.map((h, i) => {
            const s = getService(h.slug)!;
            const dark = i === 1;
            return (
              <li key={h.slug}>
                <article className={`flex h-full flex-col rounded-[20px] p-8 ${dark ? "on-dark bg-night text-white" : "bg-cloud text-night"}`}>
                  <Icon name={s.icon} className={`size-6 ${dark ? "text-cloud/70" : "text-brand"}`} />
                  <h3 className="mt-8 text-[1.75rem] leading-tight font-semibold">{h.title}</h3>
                  <p className={`mt-3 leading-relaxed ${dark ? "text-cloud/75" : "text-muted"}`}>{s.summary}</p>
                  <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${dark ? "border-white/10" : "border-night/[0.08]"}`}>
                    {h.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.9375rem]">
                        <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-cloud/70" : "text-brand"}`} aria-hidden="true" strokeWidth={1.75} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="/contact" variant={dark ? "light" : "primary"} track="consultation_click">
                      Book a call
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
        <div className="mt-4 flex flex-col gap-4 rounded-2xl p-6 ring-1 ring-night/[0.08] sm:flex-row sm:items-center sm:p-8">
          <p className="shrink-0 text-sm text-muted">Also available</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {rest.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-night hover:text-brand">
                  <Icon name={s.icon} className="size-4 text-muted" />
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="shrink-0 text-[0.9375rem] font-medium text-brand hover:underline sm:ml-auto">
            All {services.length} services
          </Link>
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
    <section className="on-dark bg-brand py-20 text-white sm:py-28">
      <div className="container-site">
        <SectionHeading dark eyebrow="Our mission" title="Turning attention into measurable growth" intro="We help Australian businesses turn scrolling into enquiries, with consistent content, honest reporting and strategy that adapts to what the data shows." />
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-brand p-6 sm:p-8">
              <dt className="mt-3 text-sm text-cloud/80">{s.label}</dt>
              <dd className="font-display text-[3.25rem] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:text-[4rem]">{s.value}</dd>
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
        <SectionHeading align="center" eyebrow="Why us" title="A social media management service without the usual agency habits" />
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-[20px] bg-cloud p-8">
            <h3 className="text-xl font-semibold text-muted">What to watch out for</h3>
            <ul className="mt-6 space-y-4">
              {rows.map(([bad]) => (
                <li key={bad} className="flex gap-3 text-[0.9375rem] text-muted">
                  <X className="mt-1 size-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                  {bad}
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-[20px] bg-night p-8 text-white">
            <h3 className="text-xl font-semibold">How we work</h3>
            <ul className="mt-6 space-y-4">
              {rows.map(([, good]) => (
                <li key={good} className="flex gap-3 text-[0.9375rem] text-cloud/90">
                  <Check className="mt-1 size-4 shrink-0 text-cloud" aria-hidden="true" strokeWidth={1.75} />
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
        <SectionHeading align="center" eyebrow="Blog" title="More articles to explore" />
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink href="/blog" variant="secondary" arrow>
            View all articles
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* Closing CTA with example posts */
export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="on-dark overflow-hidden rounded-3xl bg-night px-6 pt-16 text-center text-white sm:px-12 sm:pt-20">
          <p className="text-[0.9375rem] font-medium text-cloud/70">Ready to grow?</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-[2.3rem] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-[3.6rem]">Your next stage of growth starts here</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cloud/75">
            A free, no-obligation call. We’ll look at your accounts, ask about your goals and tell you honestly whether we’re a good fit.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="light" arrow track="consultation_click">
              Book a free consultation
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline-light" track="pricing_enquiry">
              See pricing
            </ButtonLink>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-5">
            <SocialPost kind="reel" className="-mb-24" />
            <SocialPost kind="cafe" className="-mb-24 sm:mt-8" />
            <SocialPost kind="property" className="-mb-24 hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
