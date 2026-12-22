import { Plus } from "lucide-react";
import type { Faq } from "@/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

/** Native <details> accordion: keyboard accessible, no client JavaScript. */
export function FaqAccordion({ faqs, schema = true, headingLevel = "h3" }: { faqs: Faq[]; schema?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={f.question} className="group rounded-[20px] bg-white px-5 ring-1 ring-line open:bg-lime open:ring-lime sm:px-6" open={i === 0}>
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
              <H className="font-display text-lg leading-snug font-medium text-night">{f.question}</H>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lime text-night transition-transform group-open:rotate-45 group-open:bg-night group-open:text-white">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-night/80">{f.answer}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqSchema(faqs)} />}
    </>
  );
}
