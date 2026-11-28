import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ClipboardList, Eye, LineChart, MessageSquareHeart, PenLine, Presentation, Target, Quote, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { platforms } from "@/data/platforms";
import { processSteps } from "@/data/process";
import { industries } from "@/data/industries";
import { caseStudies } from "@/data/case-studies";
import { publicTestimonials } from "@/data/testimonials";

/* ---------- Section 2: Trust & brand authority ---------- */
export function TrustSection() {
  const pillars = [
    { title: "What we do", text: "Strategy, content creation, publishing, community management, advertising and reporting." },
    { title: "Where we do it", text: "Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube." },
    { title: "How we work", text: "Monthly plans you approve, real content that reflects your business and plain-English reports." },
    { title: "Who we help", text: "Small businesses, eCommerce brands, hospitality, trades, clinics, real estate and professional firms." },
  ];
  return (
    <section className="border-b border-line bg-white py-16 sm:py-20" aria-labelledby="trust-heading">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="trust-heading" className="text-[1.75rem] leading-tight font-medium text-night sm:text-[2.1rem]">
            A clear, accountable social media partner for Australian businesses
          </h2>
          <p className="mt-4 text-muted">
            No vanity promises. Just consistent work, honest reporting and a team that understands how Australians buy.
          </p>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white p-6 sm:p-7">
              <dt className="font-display text-[1.0625rem] font-medium text-night">
                {p.title}
              </dt>
              <dd className="mt-2 text-[0.97rem] leading-relaxed text-muted">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Section 4: Why choose us ---------- */
const benefits = [
  { icon: Target, title: "Tailored marketing strategies", text: "Plans built around your goals, customers and capacity, not a template." },
  { icon: PenLine, title: "Consistent content creation", text: "A reliable monthly rhythm of graphics, video and captions." },
  { icon: Presentation, title: "Professional brand presentation", text: "Profiles and posts that look as good as the service you deliver." },
  { icon: MessageSquareHeart, title: "Audience engagement", text: "Replies, conversations and community building that earn trust." },
  { icon: ClipboardList, title: "Strategic campaign planning", text: "Launches, offers and key dates mapped out ahead of time." },
  { icon: Eye, title: "Performance monitoring", text: "We watch what is working and adjust before small issues grow." },
  { icon: LineChart, title: "Transparent reporting", text: "Monthly reports in plain English, including what did not work." },
];

export function WhyChoose() {
  return (
    <section className="on-dark bg-night py-20 text-white sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            dark
            eyebrow="Why choose our services"
            title="More than posting: strategy that supports the business"
            intro="Posting is the visible part. The value comes from the thinking behind it: who you are talking to, what they need to hear and how each post moves them closer to choosing you."
          />
          <div className="mt-8">
            <ButtonLink href="/process" variant="outline-light" arrow>
              See how we work
            </ButtonLink>
          </div>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {benefits.map((b) => (
            <li key={b.title} className="grid grid-cols-[18px_1fr] gap-4 py-5">
              <b.icon className="mt-1 size-[18px] text-cloud/60" aria-hidden="true" strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-medium">{b.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-cloud/70">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Section 5: Platform expertise ---------- */
export function PlatformGrid() {
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Platform expertise"
            title="The right platforms, managed properly"
            intro="Every platform has its own audience, formats and etiquette. We recommend where to focus and adapt content to suit each one."
          />
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p) => (
            <li key={p.key}>
              <Link
                href={`/services/${p.service}`}
                className="group flex h-full flex-col rounded-2xl border border-cloud-deep bg-white p-7 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full bg-night text-white transition-colors group-hover:bg-brand">
                    <PlatformIcon platform={p.key} className="size-5" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-night">{p.name} management</h3>
                <p className="mt-2 flex-1 text-[0.97rem] leading-relaxed text-muted">{p.text}</p>
                <p className="mt-5 border-t border-line pt-4 text-sm text-night">
                  <span className="font-semibold">Best for:</span> {p.bestFor}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted">Platform names and logos are trademarks of their respective owners and are used to identify the platforms we work on.</p>
      </div>
    </section>
  );
}

/* ---------- Section 6: Process ---------- */
export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {processSteps.map((s) => (
        <li key={s.number} className="group relative bg-white p-7 sm:p-8">
          <span className="font-display text-sm font-medium text-brand tabular-nums">{s.number}</span>
          <h3 className="mt-4 text-xl font-medium text-night">{s.title}</h3>
          <p className="mt-2.5 text-[0.97rem] leading-relaxed text-muted">{s.text}</p>
          {detailed && (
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

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Our process" title="From first call to monthly report" intro="Six clear steps from first call to monthly results." />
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
export function IndustryGrid({ limit }: { limit?: number }) {
  const items = limit ? industries.slice(0, limit) : industries;
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-night/[0.08] ring-1 ring-night/[0.08] sm:grid-cols-2">
      {items.map((ind) => (
        <li key={ind.slug} className="bg-white">
          <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-cloud/60">
            <span className="flex items-center gap-2.5 font-medium text-night">
              <Icon name={ind.icon} className="size-[18px] text-muted transition-colors group-hover:text-brand" />
              {ind.shortName}
            </span>
            <span className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{ind.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function IndustrySection() {
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Industries we support"
            title="Social media that understands your industry"
            intro="The right content for a café is very different from the right content for an accounting firm. We tailor strategy, tone and compliance to your sector."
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
export function PortfolioSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Portfolio & case studies"
            title="Case studies"
            intro="Every case study covers the objective, challenge, strategy, execution and verified results. Real client stories will be published here with permission."
          />
          <ButtonLink href="/portfolio" variant="ghost" arrow>
            View portfolio
          </ButtonLink>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <li key={c.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className="flex aspect-[16/10] flex-col justify-between bg-cloud p-5">
                  {c.isSample ? <span className="self-start rounded-md bg-white px-2 py-1 text-xs text-muted">Sample placeholder</span> : <span />}
                  <span className="font-display text-sm text-muted tabular-nums" aria-hidden="true">Case study 0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-brand">{c.industry}</p>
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
export function TestimonialsSection() {
  if (publicTestimonials.length > 0) {
    return (
      <section className="bg-cloud py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Client feedback" title="What our clients say" />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {publicTestimonials.map((t) => (
              <li key={t.name}>
                <figure className="flex h-full flex-col rounded-2xl border border-cloud-deep bg-white p-7">
                  <Quote className="size-[18px] text-muted" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[1.02rem] leading-relaxed text-night">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-night">{t.name}</span>
                    <span className="block text-muted">
                      {t.role}, {t.business}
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
  const commitments = [
    { title: "You approve before we publish", text: "Nothing goes live on your accounts without your sign-off on the plan and content." },
    { title: "You own everything", text: "Your accounts, content and ad data stay with your business. We use partner access, not your passwords." },
    { title: "Honest reporting", text: "We report what worked and what did not, with recommendations you can act on." },
    { title: "No guaranteed-results gimmicks", text: "We never promise followers, rankings or sales. We commit to the work and its quality." },
  ];
  return (
    <section className="bg-cloud py-20 sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Our commitments"
          title="Standards you can hold us to"
          intro="We only publish genuine testimonials with written permission. Until then, these are the standards every client can hold us to."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {commitments.map((c) => (
            <li key={c.title} className="rounded-2xl border border-cloud-deep bg-white p-6">
              <ShieldCheck className="size-[18px] text-muted" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="mt-4 text-lg font-medium text-night">{c.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
