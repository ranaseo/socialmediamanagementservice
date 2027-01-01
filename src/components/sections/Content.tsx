import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ContentBlock } from "@/types";
import { getService } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { RichText } from "@/components/ui/RichText";
import { Icon } from "@/components/ui/Icon";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-site">
      {blocks.map((b) => (
        <section key={b.heading}>
          <h2>{b.heading}</h2>
          {b.body.map((p) => (
            <p key={p.slice(0, 40)}>
              <RichText text={p} />
            </p>
          ))}
          {b.list && (
            <ul>
              {b.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

export function RelatedServices({ slugs, title = "Related services" }: { slugs: string[]; title?: string }) {
  const items = slugs.map(getService).filter((s) => s !== undefined);
  return (
    <div>
      <h2 className="text-2xl font-medium text-night sm:text-3xl">{title}</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand/50">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <Icon name={s.icon} className="size-5" />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 font-semibold text-night">
                  {s.name}
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition-colors group-hover:text-brand" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{s.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RelatedIndustries({ slugs }: { slugs: string[] }) {
  const items = slugs.map(getIndustry).filter((s) => s !== undefined);
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i.slug}>
          <Link href={`/industries/${i.slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-night ring-1 ring-line hover:ring-brand">
            <Icon name={i.icon} className="size-4 text-brand" />
            {i.name.replace("Social Media Management for ", "")}
          </Link>
        </li>
      ))}
    </ul>
  );
}
