import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/data/pricing";
import { formatPrice, cn } from "@/lib/utils";

export function PricingTable() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {pricingTiers.map((t) => (
        <li key={t.id}>
          <article
            className={cn(
              "relative flex h-full flex-col rounded-[20px] p-7 sm:p-8",
              t.highlighted ? "on-dark bg-night text-white" : "border border-line bg-white text-night",
            )}
          >
            {t.highlighted && (
              <span className="absolute top-7 right-7 text-[0.8125rem] text-cloud/70 sm:top-8 sm:right-8">Recommended start</span>
            )}
            <h3 className="font-display text-sm font-semibold">{t.name}</h3>
            <p className={cn("mt-2 text-[0.95rem]", t.highlighted ? "text-cloud/75" : "text-muted")}>{t.bestFor}</p>
            <div className="mt-6 flex items-baseline gap-2">
              {t.priceMonthly !== null ? (
                <>
                  <span className="text-sm">From</span>
                  <span className="font-display text-[2.6rem] leading-none font-medium">{formatPrice(t.priceMonthly)}</span>
                  <span className={cn("text-sm", t.highlighted ? "text-cloud/70" : "text-muted")}>/month + GST</span>
                </>
              ) : (
                <span className="font-display text-[1.9rem] leading-none font-medium">Price on enquiry</span>
              )}
            </div>
            <p className={cn("mt-4 text-[0.95rem] leading-relaxed", t.highlighted ? "text-cloud/85" : "text-muted")}>{t.description}</p>
            <ul className="mt-7 flex-1 space-y-3 border-t pt-7 text-[0.95rem] border-current/10">
              {t.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className={cn("mt-0.5 size-4 shrink-0", t.highlighted ? "text-cloud/60" : "text-brand")} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={`/contact?package=${t.id}`}
              data-track="pricing_enquiry"
              className={cn(
                "mt-8 inline-flex min-h-12 items-center justify-center rounded-[10px] px-6 font-medium transition-colors",
                t.highlighted ? "bg-brand text-white hover:bg-brand-strong" : "bg-cloud text-night hover:bg-cloud-deep",
              )}
            >
              Enquire about {t.name}
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
