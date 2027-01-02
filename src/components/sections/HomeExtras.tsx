import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillTag } from "@/components/ui/PillTag";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Marquee } from "@/components/ui/Marquee";
import { SocialPost } from "@/components/ui/SocialPost";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { platforms } from "@/data/platforms";
import type { HomeContent } from "@/data/home";
import { getContent } from "@/lib/content";
import { PostCard } from "./PostCard";

/* Platform strip (stands in for a client-logo strip until real client logos exist) */
export function PlatformMarquee() {
  return (
    <section className="py-10" aria-labelledby="platforms-strip">
      <p id="platforms-strip" className="mb-6 text-center font-medium text-night">Platforms we manage</p>
      <Marquee>
        {platforms.map((p) => (
          <span key={p.key} className="flex items-center gap-3 font-display text-xl font-semibold whitespace-nowrap text-night/45">
            <PlatformIcon platform={p.key} className="size-5" />
            {p.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* Bento: platforms mixed with example posts */
export async function PlatformBento({ copy }: { copy: HomeContent["platforms"] }) {
  const { services } = await getContent();
  const [fb, ig, li, tt, pin, yt] = platforms;
  const card = (p: (typeof platforms)[number], tone: "white" | "blue" | "night" = "white") => (
    <Link
      href={services.some((s) => s.slug === p.service) ? `/services/${p.service}` : "/services"}
      className={`group flex h-full flex-col justify-between rounded-2xl p-6 transition-colors ${
        tone === "blue" ? "bg-lime text-night hover:bg-lime-deep" : tone === "night" ? "on-dark bg-night text-white hover:bg-night-soft" : "bg-white text-night ring-1 ring-night/[0.08] hover:ring-night/20"
      }`}
    >
      <div className="flex items-center justify-between">
        <PlatformIcon platform={p.key} className={`size-6 ${tone === "night" ? "text-lime" : "text-night"}`} />
        <ArrowUpRight className={`size-[18px] ${tone === "night" ? "text-cloud/60" : "text-night/60"}`} aria-hidden="true" />
      </div>
      <div className="mt-10">
        <h3 className="text-2xl font-semibold">{p.name}</h3>
        <p className={`mt-1.5 text-[0.9375rem] leading-relaxed ${tone === "night" ? "text-cloud/75" : tone === "blue" ? "text-night/75" : "text-muted"}`}>{p.text}</p>
      </div>
    </Link>
  );
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:row-span-2">{card(ig, "blue")}</div>
          {card(fb)}
          <SocialPost kind="retail" className="hidden lg:row-span-2 lg:block" />
          {card(li)}
          {card(tt, "night")}
          {card(pin)}
          <div className="sm:col-span-2">{card(yt)}</div>
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-white p-6 ring-1 ring-night/[0.08] sm:col-span-2">
            <p className="font-display text-2xl font-semibold text-night">{copy.askTitle}</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-sm text-[0.9375rem] text-muted">{copy.askText}</p>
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
export async function ServicesFeature({ copy }: { copy: HomeContent["services"] }) {
  const { services } = await getContent();
  const headline = copy.cards.flatMap((card) => {
    const service = services.find((s) => s.slug === card.service);
    return service ? [{ ...card, service }] : [];
  });
  const rest = services.filter((s) => s.featured && !headline.some((h) => h.service.slug === s.slug));
  return (
    <section className="py-20 sm:py-28" aria-labelledby="services-heading">
      <div className="container-site">
        <SectionHeading align="center" eyebrow={copy.eyebrow} title={<span id="services-heading">{copy.title}</span>} intro={copy.intro} />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {headline.map((h) => {
            const s = h.service;
            return (
              <li key={h.title}>
                <article className="on-dark flex h-full flex-col rounded-[24px] bg-[linear-gradient(180deg,#d2e823_0%,#8fa020_22%,#14182b_58%)] p-8 text-white">
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-night/90 text-lime shadow-[0_12px_24px_rgba(20,24,43,0.25)]">
                    <Icon name={s.icon} className="size-7" />
                  </span>
                  <h3 className="mt-14 text-[1.6rem] leading-tight font-medium">{h.title}</h3>
                  <p className="mt-3 leading-relaxed text-cloud/75">{s.summary}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-6">
                    {h.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.9375rem] text-cloud/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" strokeWidth={2} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center justify-between gap-3">
                    <ButtonLink href="/contact" variant="lime" track="consultation_click">
                      Book a call
                    </ButtonLink>
                    <Link href={`/services/${s.slug}`} className="flex size-12 items-center justify-center rounded-full bg-white text-night transition-colors hover:bg-lime" aria-label={`Learn more about ${s.name}`}>
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </Link>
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
export async function MissionSection({ copy }: { copy: HomeContent["mission"] }) {
  const { services, industries } = await getContent();
  const stats = [
    { value: services.length, label: "Specialist services" },
    { value: platforms.length, label: "Social platforms managed" },
    { value: industries.length, label: "Industries with tailored playbooks" },
    { value: 8, label: "States and territories served" },
  ];
  return (
    <section className="on-dark bg-night py-20 text-white sm:py-28">
      <div className="container-site">
        <SectionHeading dark eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/12 ring-1 ring-white/12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-night p-6 sm:p-8">
              <dt className="mt-3 text-sm text-cloud/80">{s.label}</dt>
              <dd className="font-display text-[3.25rem] leading-none font-medium tracking-[-0.04em] text-lime tabular-nums sm:text-[4rem]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* Comparison: honest contrasts, no claims about named competitors */
export function ComparisonSection({ copy }: { copy: HomeContent["comparison"] }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow={copy.eyebrow} title={copy.title} />
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-white p-8 ring-1 ring-line">
            <h3 className="text-xl font-semibold text-muted">{copy.badTitle}</h3>
            <ul className="mt-6 space-y-4">
              {copy.rows.map(({ bad }) => (
                <li key={bad} className="flex gap-3 text-[0.9375rem] text-muted">
                  <X className="mt-1 size-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                  {bad}
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-[24px] bg-night p-8 text-white">
            <h3 className="text-xl font-semibold">{copy.goodTitle}</h3>
            <ul className="mt-6 space-y-4">
              {copy.rows.map(({ good }) => (
                <li key={good} className="flex gap-3 text-[0.9375rem] text-cloud/90">
                  <Check className="mt-1 size-4 shrink-0 text-lime" aria-hidden="true" strokeWidth={2} />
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
export async function ArticlesSection({ copy }: { copy: HomeContent["blog"] }) {
  const { posts } = await getContent();
  const latest = posts.slice(0, 3);
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading align="center" eyebrow={copy.eyebrow} title={copy.title} />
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

/* Closing CTA: full-width black band with example posts */
export function FinalCta({ copy }: { copy: HomeContent["finalCta"] }) {
  return (
    <section className="on-dark overflow-hidden bg-night py-20 text-center text-white sm:py-28">
      <div className="container-site">
        {copy.eyebrow && <PillTag dark>{copy.eyebrow}</PillTag>}
        <h2 className="mx-auto mt-5 max-w-3xl text-[2.3rem] leading-[1.04] font-medium tracking-[-0.04em] sm:text-[3.5rem]">{copy.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-cloud/70">
          {copy.text}
        </p>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1500px] items-center justify-center gap-4 px-4">
        <SocialPost kind="retail" className="hidden w-[210px] shrink-0 lg:block" />
        <SocialPost kind="reel" className="hidden w-[230px] shrink-0 sm:block" />
        <SocialPost kind="cafe" className="w-[250px] shrink-0" />
        <SocialPost kind="property" className="hidden w-[230px] shrink-0 sm:block" />
        <SocialPost kind="clinic" className="hidden w-[210px] shrink-0 lg:block" />
      </div>
      <div className="mt-12 flex flex-col justify-center gap-3 px-4 sm:flex-row">
        <ButtonLink href="/contact" variant="lime" arrow track="consultation_click">
          Book a free consultation
        </ButtonLink>
        <ButtonLink href="/pricing" variant="outline-light" track="pricing_enquiry">
          See pricing
        </ButtonLink>
      </div>
    </section>
  );
}
