import Link from "next/link";
import { Check } from "lucide-react";
import { getContent } from "@/lib/content";
import { formatPrice, cn } from "@/lib/utils";

export async function PricingTable() {
  const { pricing } = await getContent();
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {pricing.tiers.map((t) => (
        <li key={t.id}>
          <article
            className={cn(
              "relative flex h-full flex-col rounded-[24px] p-7 sm:p-8",
              t.highlighted ? "on-dark bg-[linear-gradient(180deg,#d2e823_0%,#8fa020_20%,#14182b_52%)] text-white" : "bg-cloud text-night ring-1 ring-cloud-deep",
            )}
          >
            {t.highlighted && (
              <span className="absolute top-7 right-7 rounded-full bg-white px-3 py-1 text-[0.8125rem] font-medium text-night sm:top-8 sm:right-8">Recommended</span>
            )}
            <h3 className={cn("font-display text-lg font-semibold", t.highlighted && "text-night")}>{t.name}</h3>
            <p className={cn("mt-2 text-[0.95rem]", t.highlighted ? "text-night/80" : "text-muted")}>{t.bestFor}</p>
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
                  <Check className={cn("mt-0.5 size-4 shrink-0", t.highlighted ? "text-lime" : "text-night")} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={`/contact?package=${t.id}`}
              data-track="pricing_enquiry"
              className={cn(
                "mt-8 inline-flex min-h-12 items-center justify-center rounded-full px-6 font-medium transition-colors",
                t.highlighted ? "bg-white text-night hover:bg-lime" : "bg-night text-white hover:bg-black",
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
