import { ButtonLink } from "@/components/ui/Button";
import { PillTag } from "@/components/ui/PillTag";
import { PostShowcase } from "./PostShowcase";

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

      <PostShowcase />
    </section>
  );
}
