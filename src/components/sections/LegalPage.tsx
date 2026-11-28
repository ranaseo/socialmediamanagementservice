import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatDate } from "@/lib/utils";

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <section className="bg-cloud">
        <div className="container-site pt-8 pb-14">
          <Breadcrumbs items={[{ name: title, path }]} />
          <h1 className="mt-10 text-[2.3rem] leading-tight font-extrabold text-night sm:text-[3rem]">{title}</h1>
          <p className="mt-4 text-muted">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        </div>
      </section>
      <section className="py-14 sm:py-20">
        <div className="container-site">
          <div className="mb-10 max-w-3xl rounded-xl border border-clay/50 bg-clay-soft/50 p-5 text-sm text-night">
            <strong>Template notice:</strong> this document is a starting template written for an Australian service business. Have it reviewed by a qualified legal professional and complete the bracketed details before relying on it.
          </div>
          <div className="prose-site max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}
