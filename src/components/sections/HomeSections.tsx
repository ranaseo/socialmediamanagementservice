import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ClipboardList, Eye, LineChart, MessageSquareHeart, PenLine, Presentation, Target, Quote, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PillTag } from "@/components/ui/PillTag";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import type { HomeContent } from "@/data/home";
import { getContent } from "@/lib/content";

/* ---------- Section 2: What is a social media management service (answer-first) ---------- */
export function TrustSection({ copy }: { copy: HomeContent["whatIs"] }) {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="what-is-heading">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {copy.eyebrow && <PillTag>{copy.eyebrow}</PillTag>}
          <h2 id="what-is-heading" className="mt-4 text-[2.1rem] leading-[1.04] font-medium tracking-[-0.035em] text-night sm:text-[2.75rem]">
            {copy.title}
          </h2>
          <p className="mt-6 rounded-[20px] bg-lime p-6 text-lg leading-relaxed text-night">
            {copy.answer}
          </p>
          <p className="mt-5 leading-relaxed text-muted">
            {copy.text}
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-night">{copy.includedTitle}</h3>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line sm:grid-cols-2">
            {copy.included.map((p, i) => (
              <div key={p.title} className="bg-white p-6">
                <dt className="flex items-baseline gap-3 font-display text-[1.0625rem] font-semibold text-night">
                  <span className="text-sm font-medium text-lime-ink tabular-nums">0{i + 1}</span>
                  {p.title}
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[20px] bg-cloud p-6 ring-1 ring-line">
              <h3 className="font-semibold text-night">{copy.suitsTitle}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                {copy.suitsText}
              </p>
            </div>
            <div className="rounded-[20px] bg-cloud p-6 ring-1 ring-line">
              <h3 className="font-semibold text-night">{copy.notTitle}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                {copy.notText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 4: Why choose us ---------- */
const benefitIcons = [Target, PenLine, Presentation, MessageSquareHeart, ClipboardList, Eye, LineChart];

export function WhyChoose({ copy }: { copy: HomeContent["why"] }) {
  return (
    <section className="on-dark bg-night py-20 text-white sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            dark
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
          />
          <div className="mt-8">
            <ButtonLink href="/process" variant="outline-light" arrow>
              See how we work
            </ButtonLink>
          </div>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {copy.benefits.map((b, i) => {
            const BenefitIcon = benefitIcons[i % benefitIcons.length];
            return (
            <li key={b.title} className="grid grid-cols-[18px_1fr] gap-4 py-5">
              <BenefitIcon className="mt-1 size-[18px] text-lime" aria-hidden="true" strokeWidth={1.75} />
              <div>
                <h3 className="text-lg font-medium">{b.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-cloud/70">{b.text}</p>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Section 6: Process ---------- */
export async function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  const { steps } = (await getContent()).processPage;
  return (
    <ol className="grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="group relative bg-white p-7 sm:p-8">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-lime font-display text-sm font-semibold text-night tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-xl font-medium text-night">{s.title}</h3>
          <p className="mt-2.5 text-[0.97rem] leading-relaxed text-muted">{s.text}</p>
          {detailed && s.detail.length > 0 && (
            <ul className="mt-5 space-y-2">
              {s.detail.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-night">
                  <CheckCircle2 className="size-4 text-brand" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function ProcessSection({ copy }: { copy: HomeContent["process"] }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
          <ButtonLink href="/process" variant="ghost" arrow>
            Explore our process
          </ButtonLink>
        </div>
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 7: Industries ---------- */
export async function IndustryGrid({ limit }: { limit?: number }) {
  const { industries } = await getContent();
  const items = limit ? industries.slice(0, limit) : industries;
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line sm:grid-cols-2">
      {items.map((ind) => (
        <li key={ind.slug} className="bg-white">
          <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-cloud">
            <span className="flex items-center gap-2.5 font-medium text-night">
              <Icon name={ind.icon} className="size-[18px] text-lime-ink" />
              {ind.shortName}
            </span>
            <span className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{ind.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IndustrySection({ copy }: { copy: HomeContent["industries"] }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
          />
          <ButtonLink href="/industries" variant="ghost" arrow>
            All industries
          </ButtonLink>
        </div>
        <div className="mt-14">
          <IndustryGrid />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section 8: Portfolio ---------- */
export async function PortfolioSection({ copy }: { copy: HomeContent["portfolio"] }) {
  const { caseStudies } = await getContent();
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            intro={copy.intro}
          />
          <ButtonLink href="/portfolio" variant="ghost" arrow>
            View portfolio
          </ButtonLink>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <li key={c.slug || c.client}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative flex aspect-[16/10] flex-col justify-between bg-[linear-gradient(160deg,#eef6b8,#d2e823)] p-5">
                  {c.image && <Image src={c.image} alt={c.imageAlt || c.client} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />}
                  {c.isSample ? <span className="relative self-start rounded-md bg-white px-2 py-1 text-xs text-muted">Sample placeholder</span> : <span />}
                  {!c.image && <span className="font-display text-sm text-muted tabular-nums" aria-hidden="true">Case study 0{i + 1}</span>}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-lime-ink">{c.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold text-night">{c.client}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.campaign}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Section 10: Testimonials ---------- */
export async function TestimonialsSection({ copy }: { copy: HomeContent["commitments"] }) {
  const { testimonials } = await getContent();
  if (testimonials.length > 0) {
    return (
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Client feedback" title="What our clients say" />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="flex h-full flex-col rounded-2xl border border-cloud-deep bg-white p-7">
                  <Quote className="size-[18px] text-muted" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[1.02rem] leading-relaxed text-night">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-night">{t.name}</span>
                    <span className="block text-muted">
                      {[t.role, t.business].filter(Boolean).join(", ")}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // No verified testimonials yet: show our commitments instead of invented reviews.
  if (!copy.show) return null;
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          intro={copy.intro}
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {copy.items.map((c) => (
            <li key={c.title} className="rounded-[20px] bg-[linear-gradient(180deg,#f3f8d2,#fbfde9)] p-6 ring-1 ring-line">
              <ShieldCheck className="size-5 text-lime-ink" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-medium text-night">{c.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
