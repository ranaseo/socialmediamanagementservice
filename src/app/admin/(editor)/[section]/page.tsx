import { notFound } from "next/navigation";
import { Editor } from "@/components/admin/Editor";
import { requireAdmin } from "@/lib/cms/auth";
import { buildSections, type SectionKey } from "@/lib/cms/build-content";
import { coerceSection, getSection } from "@/lib/cms/schema";
import { isStorageReady, readContentDoc } from "@/lib/cms/store";

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const section = getSection((await params).section);
  if (!section) notFound();

  const { doc } = await readContentDoc();
  const values = buildSections(doc);
  const current = values[section.key as SectionKey];
  const saved = doc.sections[section.key];
  const options = {
    services: values.services.map((s) => ({ value: s.slug, label: s.shortName })),
    industries: values.industries.map((i) => ({ value: i.slug, label: i.shortName })),
  };
  return (
    <Editor
      key={section.key}
      sectionKey={section.key}
      initial={coerceSection(section, current, current)}
      rev={saved?.rev ?? 0}
      edited={Boolean(saved && saved.data !== null)}
      options={options}
      canSave={isStorageReady()}
    />
  );
}
