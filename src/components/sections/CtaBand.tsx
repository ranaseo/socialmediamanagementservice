import { ButtonLink } from "@/components/ui/Button";

export function CtaBand({
  title = "Talk to us about next month’s posts",
  text = "Ready to build a stronger social media presence? Let’s discuss a strategy that supports your business goals.",
  cta = "Get Your Free Consultation",
  href = "/contact",
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <div className="on-dark rounded-[20px] bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[2.75rem]">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-cloud/75">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href} variant="light" arrow track="consultation_click">
                {cta}
              </ButtonLink>
              <ButtonLink href="/pricing" variant="outline-light" track="pricing_enquiry">
                View packages
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
