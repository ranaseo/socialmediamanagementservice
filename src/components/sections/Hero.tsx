import { ButtonLink } from "@/components/ui/Button";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformKey } from "@/components/ui/platform-paths";

type Row = { day: string; date: string; platform: PlatformKey; title: string; format: string; status: "Approved" | "Scheduled" | "Awaiting your OK" };

/* Illustrative plan for a fictional café, clearly labelled as an example. */
const plan: Row[] = [
  { day: "Mon", date: "3", platform: "instagram", title: "Autumn menu, first look", format: "Carousel · 6 slides", status: "Scheduled" },
  { day: "Wed", date: "5", platform: "facebook", title: "Meet Priya, our new head barista", format: "Photo + caption", status: "Scheduled" },
  { day: "Thu", date: "6", platform: "tiktok", title: "How we pull a flat white", format: "Reel · 24 sec", status: "Approved" },
  { day: "Sat", date: "8", platform: "instagram", title: "Long weekend opening hours", format: "Story · 3 frames", status: "Awaiting your OK" },
];

const statusDot: Record<Row["status"], string> = {
  Scheduled: "bg-brand",
  Approved: "bg-night/40",
  "Awaiting your OK": "bg-clay",
};

function PlanPreview() {
  return (
    <figure className="rounded-2xl bg-white shadow-[0_1px_2px_rgba(20,24,43,0.06),0_12px_32px_rgba(20,24,43,0.08)] ring-1 ring-night/[0.08]">
      <div className="flex items-center justify-between border-b border-night/[0.08] px-5 py-4">
        <div>
          <p className="text-[0.9375rem] font-medium text-night">Harbourside Café · March content plan</p>
          <p className="mt-0.5 text-[0.8125rem] text-muted">Week 1 of 4 · 4 posts</p>
        </div>
        <span className="rounded-md bg-cloud px-2 py-1 text-xs text-muted">Example plan</span>
      </div>

      <ul className="divide-y divide-night/[0.06]">
        {plan.map((r) => (
          <li key={r.title} className="grid grid-cols-[44px_1fr] items-center gap-4 px-5 py-4 sm:grid-cols-[44px_1fr_auto]">
            <div className="text-center">
              <p className="text-xs text-muted">{r.day}</p>
              <p className="font-display text-xl leading-tight font-medium text-night tabular-nums">{r.date}</p>
            </div>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[0.9375rem] font-medium text-night">
                <PlatformIcon platform={r.platform} className="size-4 shrink-0 text-muted" />
                <span className="truncate">{r.title}</span>
              </p>
              <p className="mt-0.5 text-[0.8125rem] text-muted">{r.format}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[0.8125rem] text-muted sm:hidden">
                <span className={`size-1.5 rounded-full ${statusDot[r.status]}`} aria-hidden="true" />
                {r.status}
              </p>
            </div>
            <p className="hidden items-center gap-1.5 text-[0.8125rem] whitespace-nowrap text-muted sm:flex">
              <span className={`size-1.5 rounded-full ${statusDot[r.status]}`} aria-hidden="true" />
              {r.status}
            </p>
          </li>
        ))}
      </ul>

      {/* The one moment of colour: a draft post awaiting approval */}
      <div className="grid gap-4 border-t border-night/[0.08] p-5 sm:grid-cols-[132px_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-brand" aria-hidden="true">
          <div className="absolute top-4 right-4 size-7 rounded-full bg-clay" />
          <div className="wave-line absolute inset-x-0 bottom-7 h-4" />
          <div className="wave-line absolute inset-x-0 bottom-3 h-4 opacity-60" />
          <p className="absolute top-12 left-4 font-display text-sm leading-tight font-medium text-white">
            Open 7am
            <br />
            Easter Mon
          </p>
        </div>
        <div className="flex flex-col justify-between gap-3">
          <div>
            <p className="text-[0.8125rem] text-muted">Draft caption</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-night">
              Long weekend plans? We’re open from 7am Saturday to Monday, with hot cross buns until they’re gone.
            </p>
          </div>
          <div className="flex gap-2 text-[0.8125rem]">
            <span className="rounded-lg bg-night px-3 py-1.5 font-medium text-white">Approve</span>
            <span className="rounded-lg px-3 py-1.5 text-night ring-1 ring-night/15 ring-inset">Request a change</span>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Example of a monthly content plan for a fictional café, showing posts, formats and approval status.</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="bg-cloud">
      <div className="container-site grid items-center gap-12 py-16 sm:py-20 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-[0.9375rem] font-medium text-brand">Social media management · Australia-wide</p>
          <h1 className="mt-5 max-w-2xl text-[2.5rem] leading-[1.04] font-medium tracking-[-0.035em] text-night sm:text-[3rem] xl:text-[3.25rem]">
            Social media management services for Australian businesses
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            We plan your month, make the posts, publish them once you approve, answer comments and tell you in plain English what worked.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" arrow track="consultation_click">
              Get a free consultation
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
          <p className="mt-10 max-w-md text-sm leading-relaxed text-muted">
            Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube. You keep ownership of every account and ad account.
          </p>
        </div>
        <PlanPreview />
      </div>
    </section>
  );
}
