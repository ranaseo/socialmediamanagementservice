import { ButtonLink } from "@/components/ui/Button";
import { SocialPost } from "@/components/ui/SocialPost";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformKey } from "@/components/ui/platform-paths";

const heroPlatforms: PlatformKey[] = ["facebook", "instagram", "linkedin", "tiktok", "pinterest", "youtube"];

export function Hero() {
  return (
    <section className="overflow-hidden bg-cloud">
      <div className="container-site pt-16 pb-12 text-center sm:pt-24">
        <p className="text-[0.9375rem] font-medium text-brand">Australian social media management agency</p>
        <h1 className="mx-auto mt-6 max-w-5xl text-[2.6rem] leading-[1] font-semibold tracking-[-0.045em] text-night sm:text-[4rem] lg:text-[5rem]">
          Social media management service for Australian businesses
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Our team plans your month, makes the posts, publishes them once you approve, replies to your customers and tells you in plain English what worked.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow track="consultation_click">
            Get a free consultation
          </ButtonLink>
          <ButtonLink href="/pricing" variant="secondary" track="pricing_enquiry">
            See pricing
          </ButtonLink>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-muted">
          <ul className="flex -space-x-2" aria-label="Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube">
            {heroPlatforms.map((p) => (
              <li key={p} className="flex size-9 items-center justify-center rounded-full bg-night text-white ring-2 ring-cloud">
                <PlatformIcon platform={p} className="size-4" />
              </li>
            ))}
          </ul>
          <span>All six major platforms, for businesses Australia-wide</span>
        </div>
      </div>

      {/* Example posts of the kind we make (decorative, placeholder handles) */}
      <div className="mx-auto max-w-[1320px] px-4 pb-16 sm:pb-24">
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-4">
          <SocialPost kind="cafe" />
          <SocialPost kind="trades" className="lg:mt-12" />
          <SocialPost kind="clinic" className="hidden lg:block" />
          <SocialPost kind="property" className="hidden lg:mt-12 lg:block" />
        </div>
        <p className="mt-6 text-center text-sm text-muted">Example posts of the kind we make. Handles are placeholders.</p>
      </div>
    </section>
  );
}
