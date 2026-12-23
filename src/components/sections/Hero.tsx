import { ButtonLink } from "@/components/ui/Button";
import { PillTag } from "@/components/ui/PillTag";
import { SocialPost } from "@/components/ui/SocialPost";

/** Phone frame holding an example post. */
function Phone() {
  return (
    <div className="relative z-10 w-[250px] shrink-0 rounded-[44px] bg-night p-2.5 shadow-[0_24px_60px_rgba(20,24,43,0.28)] sm:w-[290px]">
      <div className="overflow-hidden rounded-[36px] bg-white">
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[0.75rem] font-semibold text-night">
          <span className="tabular-nums">9:41</span>
          <span className="h-5 w-20 rounded-full bg-night" aria-hidden="true" />
          <span className="w-8" />
        </div>
        <SocialPost kind="reel" className="rounded-none shadow-none ring-0" mediaClass="aspect-[4/5]" eager />
        <div className="space-y-2 px-4 pb-6">
          <div className="h-2 w-3/4 rounded-full bg-night/10" />
          <div className="h-2 w-1/2 rounded-full bg-night/10" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative -mt-[80px] overflow-hidden pt-[80px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(210,232,35,0.45),rgba(251,253,233,0))]"
        aria-hidden="true"
      />
      <div className="container-site relative pt-14 text-center sm:pt-20">
        <PillTag>Australian social media management agency</PillTag>
        <h1 className="mx-auto mt-6 max-w-4xl text-[2.6rem] leading-[1.02] font-medium tracking-[-0.04em] text-night sm:text-[3.75rem] lg:text-[4.5rem]">
          Social media management service for Australian businesses
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Our team plans your month, makes the posts, publishes them once you approve, replies to your customers and tells you in plain English what worked.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/pricing" variant="secondary" track="pricing_enquiry">
            See pricing
          </ButtonLink>
          <ButtonLink href="/contact" arrow track="consultation_click">
            Get a free consultation
          </ButtonLink>
        </div>
      </div>

      {/* Example posts of the kind we make (decorative, placeholder handles) */}
      <div className="relative mt-14 pb-16 sm:pb-20">
        <div className="relative mx-auto flex max-w-[1500px] items-center justify-center">
          <div className="absolute inset-x-0 top-1/2 hidden -translate-y-1/2 items-center justify-center gap-4 md:flex">
            <SocialPost kind="cleaning" className="w-[230px] shrink-0 opacity-90" />
            <SocialPost kind="cafe" className="w-[230px] shrink-0" />
            <div className="w-[300px] shrink-0" />
            <SocialPost kind="trades" className="w-[230px] shrink-0" />
            <SocialPost kind="property" className="w-[230px] shrink-0 opacity-90" />
          </div>
          <Phone />
        </div>
        <p className="mt-8 text-center text-sm text-muted">Example posts of the kind we make. Handles are placeholders.</p>
      </div>
    </section>
  );
}
