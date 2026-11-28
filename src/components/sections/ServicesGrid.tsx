import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import { Icon } from "@/components/ui/Icon";

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-md)] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(42,63,191,0.45)] sm:p-7">
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <Icon name={service.icon} className="size-5" />
        </span>
        {index !== undefined && <span className="font-display text-sm font-bold text-line">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-6 text-xl font-bold text-night">{service.shortName}</h3>
      <p className="mt-2.5 flex-1 text-[0.97rem] leading-relaxed text-muted">{service.summary}</p>
      <Link
        href={`/services/${service.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-[0.94rem] font-semibold text-brand after:absolute after:inset-0 after:rounded-[var(--radius-md)]"
      >
        Learn more<span className="sr-only"> about {service.name}</span>
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function ServicesGrid({ items }: { items: Service[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.slug}>
          <ServiceCard service={s} index={i} />
        </li>
      ))}
    </ul>
  );
}
