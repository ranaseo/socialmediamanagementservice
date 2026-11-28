import { Plus } from "lucide-react";
import type { Faq } from "@/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

/** Native <details> accordion: keyboard accessible, no client JavaScript. */
export function FaqAccordion({ faqs, schema = true, headingLevel = "h3" }: { faqs: Faq[]; schema?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f, i) => (
          <details key={f.question} className="group py-1" open={i === 0}>
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4">
              <H className="font-display text-lg leading-snug font-semibold text-night sm:text-xl">{f.question}</H>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cloud text-night transition-colors group-open:rotate-45 group-open:bg-brand group-open:text-white">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="max-w-3xl pb-6 text-[1.02rem] leading-relaxed text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqSchema(faqs)} />}
    </>
  );
}
