import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { platforms } from "@/data/platforms";
import { services, getService } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { PostCard } from "./PostCard";

/* Platforms we manage: a quiet static row (no client logos until real ones exist) */
export function PlatformMarquee() {
  return (
    <section className="border-y border-line bg-white" aria-label="Platforms we manage">
      <div className="container-site flex flex-wrap items-center gap-x-10 gap-y-4 py-6">
        <p className="text-sm text-muted">Platforms we manage</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {platforms.map((p) => (
            <li key={p.key} className="flex items-center gap-2 text-[0.9375rem] font-medium text-night/70">
              <PlatformIcon platform={p.key} className="size-4" />
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Platforms as a readable list: what each is for, who it suits */
export function PlatformBento() {
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Platforms" title="Where we work, and who each platform suits" intro="Every platform has its own audience, formats and etiquette. We recommend where to focus, then adapt content to suit each one." />
          <p className="mt-6 text-xs text-muted">Platform names and logos are trademarks of their respective owners.</p>
        </div>
        <ul className="divide-y divide-night/[0.08] border-y border-night/[0.08]">
          {platforms.map((p) => (
            <li key={p.key}>
              <Link href={`/services/${p.service}`} className="group grid gap-2 py-6 sm:grid-cols-[180px_1fr_24px] sm:items-baseline sm:gap-6">
                <span className="flex items-center gap-3 font-display text-xl font-medium text-night">
                  <PlatformIcon platform={p.key} className="size-[18px] text-muted transition-colors group-hover:text-brand" />
                  {p.name}
                </span>
                <span>
                  <span className="block text-night">{p.text}</span>
                  <span className="mt-1 block text-sm text-muted">Best for {p.bestFor.toLowerCase()}</span>
                </span>
                <ArrowUpRight className="hidden size-[18px] text-muted transition-colors group-hover:text-brand sm:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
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
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Services" title={<span id="services-heading">What we take off your plate</span>} intro="Choose complete social media management or just the parts you need. Every engagement starts with a strategy and ends with a clear report." />
          <ButtonLink href="/services" variant="ghost" arrow>
            All {services.length} services
          </ButtonLink>
        </div>
        <ul className="mt-14 grid border-t border-night/[0.1] lg:grid-cols-3">
          {headline.map((h, i) => {
            const s = getService(h.slug)!;
            return (
              <li key={h.slug} className={`flex flex-col py-8 lg:px-8 lg:py-10 ${i > 0 ? "border-t border-night/[0.1] lg:border-t-0 lg:border-l" : "lg:pl-0"} ${i === 2 ? "lg:pr-0" : ""}`}>
                <Icon name={s.icon} className="size-[18px] text-muted" />
                <h3 className="mt-5 text-2xl font-medium text-night">{h.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {h.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.9375rem] text-night">
                      <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" strokeWidth={1.75} />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="mt-8 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-brand hover:underline">
                  Learn more<span className="sr-only"> about {s.name}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 rounded-2xl bg-cloud p-6 sm:p-8">
          <p className="text-sm text-muted">Also available</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {rest.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-night hover:text-brand">
                  <Icon name={s.icon} className="size-4 text-muted" />
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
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
    <section className="py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <SectionHeading eyebrow="What we’re for" title="Turning attention into enquiries you can count" intro="We help Australian businesses turn scrolling into enquiries, with consistent content, honest reporting and strategy that adapts to what the data shows." />
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-night/[0.1] pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-5xl leading-none font-medium text-night tabular-nums">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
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
        <SectionHeading eyebrow="Why us" title="How we differ from a typical agency" />
        <div className="mt-12 overflow-hidden rounded-2xl ring-1 ring-night/[0.08]">
          <table className="w-full text-left text-[0.9375rem]">
            <thead className="bg-cloud">
              <tr>
                <th scope="col" className="w-1/2 px-5 py-4 font-medium text-muted sm:px-8">What to watch out for</th>
                <th scope="col" className="w-1/2 px-5 py-4 font-medium text-night sm:px-8">How we work</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-night/[0.06]">
              {rows.map(([bad, good]) => (
                <tr key={bad} className="align-top">
                  <td className="px-5 py-4 text-muted sm:px-8">
                    <span className="flex gap-3">
                      <X className="mt-1 size-4 shrink-0 text-muted/70" aria-hidden="true" strokeWidth={1.75} />
                      {bad}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-night sm:px-8">
                    <span className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" strokeWidth={1.75} />
                      {good}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Blog" title="Recent articles" />
          <ButtonLink href="/blog" variant="ghost" arrow>
            All articles
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Closing CTA */
export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="on-dark grid gap-8 rounded-[20px] bg-night px-6 py-12 text-white sm:px-12 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="max-w-2xl text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[2.75rem]">Talk to us about next month’s posts</h2>
            <p className="mt-4 max-w-xl text-lg text-cloud/75">
              A free, no-obligation call. We’ll look at your accounts, ask about your goals and tell you honestly whether we’re a good fit.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href="/contact" variant="light" arrow track="consultation_click">
              Book a free consultation
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline-light" track="pricing_enquiry">
              See pricing
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
