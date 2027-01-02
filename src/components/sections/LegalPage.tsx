import { Fragment } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { LegalContent } from "@/data/pages";
import type { Site } from "@/lib/cms/build-content";
import { formatDate } from "@/lib/utils";

/** Fills {{business}}, {{email}}, {{abn}} and {{website}} from the business details. */
function fill(text: string, site: Site) {
  return text
    .replaceAll("{{business}}", site.legalName ?? site.name)
    .replaceAll("{{email}}", site.contact.email ?? "[privacy contact email]")
    .replaceAll("{{abn}}", site.abn ? `(ABN ${site.abn})` : "[ABN]")
    .replaceAll("{{website}}", site.domain);
}

export function LegalPage({ page, path, site }: { page: LegalContent; path: string; site: Site }) {
  const { title, updated } = page;
  return (
    <>
      <section className="bg-cloud">
        <div className="container-site pt-8 pb-14">
          <Breadcrumbs items={[{ name: title, path }]} />
          <h1 className="mt-10 text-[2.3rem] leading-tight font-medium text-night sm:text-[3rem]">{title}</h1>
          <p className="mt-4 text-muted">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        </div>
      </section>
      <section className="py-14 sm:py-20">
        <div className="container-site">
          {page.showNotice && <div className="mb-10 max-w-3xl rounded-xl border border-clay/50 bg-clay-soft/50 p-5 text-sm text-night">
            <strong>Template notice:</strong> this document is a starting template written for an Australian service business. Have it reviewed by a qualified legal professional and complete the bracketed details before relying on it.
          </div>}
          <div className="prose-site max-w-3xl">
            {page.intro.map((p) => (
              <p key={p.slice(0, 40)}>{fill(p, site)}</p>
            ))}
            {page.sections.map((s) => (
              <Fragment key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)}>{fill(p, site)}</p>
                ))}
                {s.list && s.list.length > 0 && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{fill(li, site)}</li>
                    ))}
                  </ul>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
