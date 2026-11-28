import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  answer,
  cta = true,
  aside,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  answer?: string;
  cta?: boolean;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div className="grain absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="wave-line-blue absolute inset-x-0 bottom-8 h-4" aria-hidden="true" />
      <div className="container-site relative pt-8 pb-16 sm:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end" : "mt-10"}>
          <div className="max-w-4xl">
            {eyebrow && (
              <p className="eyebrow">
                <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="mt-4 text-[2.3rem] leading-[1.05] font-extrabold text-night sm:text-[3.2rem] lg:text-[3.8rem]">{title}</h1>
            {answer && (
              <p className="mt-7 max-w-3xl border-l-4 border-clay pl-5 text-lg leading-relaxed text-night sm:text-[1.2rem]">{answer}</p>
            )}
            {intro && <div className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{intro}</div>}
            {cta && (
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" arrow track="consultation_click">
                  Get a Free Consultation
                </ButtonLink>
                <ButtonLink href="/pricing" variant="secondary" track="pricing_enquiry">
                  See pricing & packages
                </ButtonLink>
              </div>
            )}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
