import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { requireAdmin } from "@/lib/cms/auth";
import { sectionGroups, sections } from "@/lib/cms/schema";
import { isStorageReady, readContentDoc } from "@/lib/cms/store";

const when = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Sydney" });

export default async function AdminHome() {
  await requireAdmin();
  const { doc } = await readContentDoc();
  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-medium sm:text-4xl">What would you like to change?</h1>
      <p className="mt-3 text-lg text-muted">Choose a section, edit the text and press Save. The website updates straight away.</p>
      {!isStorageReady() && (
        <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-800 ring-1 ring-red-700/20">
          Saving does not work yet. In Vercel, open Storage, create a private Blob store and connect it to this project, then redeploy.
        </p>
      )}
      {sectionGroups.map((group) => (
        <section key={group} className="mt-10">
          <h2 className="text-xl font-medium">{group}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {sections
              .filter((s) => s.group === group)
              .map((s) => {
                const saved = doc.sections[s.key];
                return (
                  <li key={s.key}>
                    <Link href={`/admin/${s.key}`} className="flex h-full items-start justify-between gap-3 rounded-2xl bg-white p-5 ring-1 ring-night/10 transition-shadow hover:ring-night">
                      <span>
                        <span className="block font-semibold">{s.label}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">{s.description}</span>
                        {saved && <span className="mt-2 block text-sm text-lime-ink">Last changed {when.format(new Date(saved.updatedAt))}</span>}
                      </span>
                      <ChevronRight className="mt-0.5 size-5 shrink-0 text-night/40" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
