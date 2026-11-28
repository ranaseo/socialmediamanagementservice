import { CalendarDays, Check, MessageCircle, Heart, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformKey } from "@/components/ui/platform-paths";

const heroPlatforms: PlatformKey[] = ["facebook", "instagram", "linkedin", "tiktok", "pinterest", "youtube"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div className="grain absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="wave-line-blue absolute inset-x-0 bottom-16 h-4" aria-hidden="true" />
      <div className="container-site relative grid items-center gap-14 pt-14 pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div>
          <p className="eyebrow">
            <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
            Australian social media management agency
          </p>
          <h1 className="mt-5 text-[2.5rem] leading-[1.02] font-extrabold text-night sm:text-[3.4rem] lg:text-[4.1rem] xl:text-[4.5rem]">
            Social Media Management Services That Help{" "}
            <span className="relative whitespace-nowrap text-brand">
              Australian
              <svg viewBox="0 0 220 14" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-clay" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9q13-8 27 0t27 0 27 0 27 0 27 0 27 0 27 0 27 0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Businesses Grow
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Build a stronger online presence with professional social media management, strategic content creation and data-driven marketing designed for Australian businesses.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" arrow track="consultation_click">
              Get a Free Consultation
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-sm font-medium text-muted">Platforms we manage</span>
            <ul className="flex items-center gap-2" aria-label="Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube">
              {heroPlatforms.map((p) => (
                <li key={p} className="flex size-9 items-center justify-center rounded-full bg-white text-night ring-1 ring-line">
                  <PlatformIcon platform={p} className="size-4" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

/** Decorative product composition: phone feed, content calendar and approvals. */
function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto" aria-hidden="true">
      {/* Clay sun */}
      <div className="absolute top-2 right-6 size-24 rounded-full bg-clay/90 sm:size-28" />

      {/* Phone */}
      <div className="relative mx-auto w-[270px] rounded-[2.6rem] bg-night p-2.5 shadow-[0_40px_80px_-30px_rgba(20,24,43,0.6)] sm:w-[300px]">
        <div className="overflow-hidden rounded-[2.1rem] bg-white">
          <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
            <LogoMark className="size-8" />
            <div className="leading-tight">
              <p className="text-[0.8rem] font-semibold text-night">your.business</p>
              <p className="text-[0.68rem] text-muted">Example post preview</p>
            </div>
          </div>
          <div className="relative aspect-square bg-brand">
            <div className="wave-line absolute inset-x-0 bottom-8 h-4" />
            <div className="absolute top-6 right-6 size-12 rounded-full bg-clay" />
            <div className="absolute bottom-14 left-5 right-5">
              <p className="inline-block rounded-full bg-night px-3 py-1 text-[0.68rem] font-semibold text-cloud">Tip of the week</p>
              <p className="mt-3 font-display text-[1.45rem] leading-[1.08] font-extrabold text-white">Three posts that bring in enquiries</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 pt-3 text-night">
            <Heart className="size-5" />
            <MessageCircle className="size-5" />
            <Send className="size-5" />
          </div>
          <div className="space-y-1.5 px-4 pt-2 pb-5">
            <div className="h-2 w-3/4 rounded-full bg-cloud-deep" />
            <div className="h-2 w-1/2 rounded-full bg-cloud-deep" />
          </div>
        </div>
      </div>

      {/* Content calendar card */}
      <div className="absolute top-[38%] -left-2 hidden sm:block w-[200px] motion-safe:animate-float rounded-[var(--radius-md)] border border-line bg-white p-4 shadow-[0_20px_40px_-20px_rgba(20,24,43,0.35)] sm:-left-8 sm:w-[220px]">
        <div className="flex items-center gap-2 text-[0.78rem] font-semibold text-night">
          <CalendarDays className="size-4 text-brand" />
          Content plan
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }).map((_, i) => (
            <span
              key={i}
              className={`aspect-square rounded-[4px] ${[1, 3, 5, 8, 10, 12, 15, 17, 19].includes(i) ? (i % 4 === 1 ? "bg-clay" : "bg-brand") : "bg-cloud"}`}
            />
          ))}
        </div>
      </div>

      {/* Approval card */}
      <div className="absolute right-0 bottom-20 w-[210px] rounded-[var(--radius-md)] border border-line bg-white p-4 shadow-[0_20px_40px_-20px_rgba(20,24,43,0.35)] [animation-delay:1.5s] sm:-right-6 motion-safe:animate-float">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-white">
            <Check className="size-4" />
          </span>
          <div>
            <p className="text-[0.8rem] font-semibold text-night">Posts approved</p>
            <p className="text-[0.7rem] text-muted">Scheduled for next week</p>
          </div>
        </div>
      </div>

      {/* Comment card */}
      <div className="absolute bottom-0 left-2 hidden w-[230px] sm:block rounded-[var(--radius-md)] bg-night p-4 text-cloud shadow-[0_20px_40px_-20px_rgba(20,24,43,0.5)] sm:-left-4">
        <p className="text-[0.72rem] text-cloud/60">New comment</p>
        <p className="mt-1 text-[0.82rem] leading-snug">“Do you have availability this Saturday?”</p>
        <p className="mt-2 text-[0.72rem] font-semibold text-clay-soft">Replied within business hours</p>
      </div>
    </div>
  );
}
