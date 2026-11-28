import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export function CtaBand({
  title = "Let’s Make Your Brand Impossible to Ignore.",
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
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-brand px-6 py-16 text-white sm:px-14 sm:py-20">
          <div className="wave-line absolute inset-x-0 bottom-10 h-4" aria-hidden="true" />
          <div className="wave-line absolute inset-x-0 bottom-20 h-4 opacity-50" aria-hidden="true" />
          <div className="absolute -top-10 -right-10 size-48 rounded-full bg-clay sm:size-64" aria-hidden="true" />
          <LogoMark reversed className="absolute right-10 bottom-8 hidden size-28 opacity-15 lg:block" />
          <div className="relative max-w-2xl">
            <h2 className="text-[2.1rem] leading-[1.05] font-extrabold sm:text-[3rem]">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-cloud/85">{text}</p>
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
