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
          <h2 id="trust-heading" className="text-[1.75rem] leading-tight font-extrabold text-night sm:text-[2.1rem]">
            A clear, accountable social media partner for Australian businesses.
          </h2>
          <p className="mt-4 text-muted">
            No vanity promises. Just consistent work, honest reporting and a team that understands how Australians buy.
          </p>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white p-6 sm:p-7">
              <dt className="flex items-center gap-2 font-display text-[1.05rem] font-bold text-night">
                <span className="size-2 rounded-full bg-clay" aria-hidden="true" />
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
    <section className="on-dark relative overflow-hidden bg-night py-20 text-white sm:py-28">
      <div className="wave-line absolute inset-x-0 top-12 h-4 opacity-40" aria-hidden="true" />
      <div className="container-site relative grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            dark
            eyebrow="Why choose our services"
            title="More Than Posting. We Build Social Media Strategies That Support Business Growth."
            intro="Posting is the visible part. The value comes from the thinking behind it: who you are talking to, what they need to hear and how each post moves them closer to choosing you."
          />
          <div className="mt-9">
            <ButtonLink href="/process" variant="outline-light" arrow>
              See how we work
            </ButtonLink>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <li
              key={b.title}
              className={`rounded-[var(--radius-md)] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.07] ${i === benefits.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <b.icon className="size-6 text-clay" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-cloud/75">{b.text}</p>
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
            title="The right platforms, managed properly."
            intro="Every platform has its own audience, formats and etiquette. We recommend where to focus and adapt content to suit each one."
          />
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p) => (
            <li key={p.key}>
              <Link
                href={`/services/${p.service}`}
                className="group flex h-full flex-col rounded-[var(--radius-md)] border border-cloud-deep bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(20,24,43,0.45)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full bg-night text-white transition-colors group-hover:bg-brand">
                    <PlatformIcon platform={p.key} className="size-5" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-night">{p.name} management</h3>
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
    <ol className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {processSteps.map((s) => (
        <li key={s.number} className="group relative bg-white p-7 sm:p-8">
          <span className="font-display text-[2.6rem] leading-none font-extrabold text-brand/15 transition-colors group-hover:text-brand">{s.number}</span>
          <h3 className="mt-5 text-xl font-bold text-night">{s.title}</h3>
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
          <SectionHeading eyebrow="Our process" title="Six steps from first call to monthly results." />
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
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((ind, i) => (
        <li key={ind.slug} className={i === 0 ? "lg:col-span-3" : ""}>
          <Link
            href={`/industries/${ind.slug}`}
            className={`group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-6 transition-all hover:-translate-y-1 ${
              i === 0 ? "on-dark bg-brand text-white" : "border border-line bg-white text-night hover:border-brand/40"
            }`}
          >
            {i === 0 && (
              <>
                <div className="wave-line absolute inset-x-0 top-1/2 h-4" aria-hidden="true" />
                <div className="absolute -top-8 -right-8 size-32 rounded-full bg-clay" aria-hidden="true" />
              </>
            )}
            <span className={`relative flex size-11 items-center justify-center rounded-xl ${i === 0 ? "bg-white/15 text-white" : "bg-cloud text-brand"}`}>
              <Icon name={ind.icon} className="size-5" />
            </span>
            <div className="relative">
              <h3 className={`font-bold ${i === 0 ? "text-[1.7rem] leading-tight" : "text-lg"}`}>{ind.shortName}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed ${i === 0 ? "max-w-xs text-cloud/85" : "text-muted"}`}>{ind.summary}</p>
            </div>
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
            title="Social media that understands your industry."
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
            title="How we document client work."
            intro="Every case study covers the objective, challenge, strategy, execution and verified results. Real client stories will be published here with permission."
          />
          <ButtonLink href="/portfolio" variant="ghost" arrow>
            View portfolio
          </ButtonLink>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <li key={c.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-line bg-white">
                <div className={`relative aspect-[16/10] ${["bg-brand", "bg-night", "bg-clay"][i % 3]}`}>
                  <div className="wave-line absolute inset-x-0 bottom-6 h-4" aria-hidden="true" />
                  {c.isSample && (
                    <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-night">Sample placeholder</span>
                  )}
                  <span className="absolute right-5 bottom-12 font-display text-6xl font-extrabold text-white/20" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-wider text-brand uppercase">{c.industry}</p>
                  <h3 className="mt-2 text-lg font-bold text-night">{c.client}</h3>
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
          <SectionHeading eyebrow="Client feedback" title="What our clients say." />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {publicTestimonials.map((t) => (
              <li key={t.name}>
                <figure className="flex h-full flex-col rounded-[var(--radius-md)] border border-cloud-deep bg-white p-7">
                  <Quote className="size-7 text-clay" aria-hidden="true" />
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
          title="Client reviews belong to clients. Here is what we promise."
          intro="We only publish genuine testimonials with written permission. Until then, these are the standards every client can hold us to."
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {commitments.map((c) => (
            <li key={c.title} className="rounded-[var(--radius-md)] border border-cloud-deep bg-white p-6">
              <ShieldCheck className="size-6 text-brand" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-bold text-night">{c.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
