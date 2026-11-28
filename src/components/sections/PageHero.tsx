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
    <section className="border-b border-line bg-cloud">
      <div className="container-site pt-8 pb-16 sm:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end" : "mt-10"}>
          <div className="max-w-4xl">
            {eyebrow && (
              <p className="eyebrow">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-3 max-w-3xl text-[2.25rem] leading-[1.06] font-medium tracking-[-0.03em] text-night sm:text-[3rem]">{title}</h1>
            {answer && (
              <p className="mt-7 max-w-3xl border-l-2 border-brand pl-5 text-lg leading-relaxed text-night">{answer}</p>
            )}
            {intro && <div className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{intro}</div>}
            {cta && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" arrow track="consultation_click">
                  Get a free consultation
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
