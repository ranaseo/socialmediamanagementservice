"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { ArrowLeft, Copy, ExternalLink, History, Plus } from "lucide-react";
import { getHistory, getHistoryVersion, resetSection, saveSection } from "@/app/admin/actions";
import { blankItem, getSection, slugify, type CollectionSection, type Json, type JsonObject } from "@/lib/cms/schema";
import type { HistoryItem } from "@/lib/cms/store";
import { cn } from "@/lib/utils";
import { DeleteButton, Fields, MoveButtons, moveItem, type Errors, type FormContext, type OptionMap } from "./fields";
import { buttonClass, inputClass } from "./styles";

type Props = { sectionKey: string; initial: Json; rev: number; edited: boolean; options: OptionMap; canSave: boolean };
type Notice = { kind: "ok" | "error"; text: string } | null;

/** These show the newest first, so a new item starts at the top. */
const NEWEST_FIRST = ["posts", "testimonials", "caseStudies"];

export function Editor({ sectionKey, initial, rev: initialRev, edited: initiallyEdited, options, canSave }: Props) {
  const section = getSection(sectionKey)!;
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [rev, setRev] = useState(initialRev);
  const [edited, setEdited] = useState(initiallyEdited);
  const [errors, setErrorMap] = useState<Errors>(new Map());
  const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<Notice>(null);
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [saving, startSaving] = useTransition();
  const root = useRef<HTMLDivElement>(null);
  const dirty = value !== saved && JSON.stringify(value) !== JSON.stringify(saved);

  useLeaveWarning(dirty);

  const change = (next: Json) => {
    setValue(next);
    setNotice(null);
  };

  const setErrors = useCallback((next: Errors) => {
    setErrorMap(next);
    setTouched(new Set());
  }, []);

  const save = useCallback(() => {
    startSaving(async () => {
      setNotice(null);
      let result;
      try {
        result = await saveSection(sectionKey, value, rev);
      } catch {
        setNotice({ kind: "error", text: "No connection to the website. Your text is still here. Please try again." });
        return;
      }
      if (result.ok) {
        setValue(result.data);
        setSaved(result.data);
        setRev(result.rev);
        setEdited(true);
        setErrors(new Map());
        setNotice({ kind: "ok", text: "Saved. The website is updated." });
        return;
      }
      setNotice({ kind: "error", text: result.errors?.length === 1 && !result.errors[0].path ? result.errors[0].message : result.message });
      const found = new Map((result.errors ?? []).map((e) => [e.path, e.message]));
      setErrors(found);
      const first = result.errors?.find((e) => e.path)?.path;
      if (section.kind === "collection" && first) setOpenItem(Number(first.split(".")[0]));
      if (first) setTimeout(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 50);
    });
  }, [sectionKey, value, rev, section.kind, setErrors]);

  // Ctrl+S or Cmd+S saves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "s") return;
      e.preventDefault();
      if (dirty && !saving && canSave) save();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dirty, saving, canSave, save]);

  const savedSlugs = section.kind === "collection" ? new Set((saved as JsonObject[]).map((i) => i.slug).filter(Boolean)) : new Set<Json>();
  const ctx: FormContext = {
    errors,
    options,
    isLockedSlug: (slug) => savedSlugs.has(slug),
    touched,
    onTouch: (path) => errors.has(path) && setTouched((t) => new Set(t).add(path)),
    onReorder: () => setErrors(new Map()),
  };
  const items = section.kind === "collection" ? (value as JsonObject[]) : [];
  const item = openItem !== null ? items[openItem] : undefined;

  const show = (index: number | null) => {
    setOpenItem(index);
    window.scrollTo({ top: 0 });
  };

  let view: string = section.view;
  if (section.kind === "collection" && item && section.viewItem && savedSlugs.has(item.slug) && item.draft !== true) view = section.viewItem + item.slug;

  return (
    <div ref={root} className="max-w-4xl pb-28">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 basis-72">
          {item && section.kind === "collection" ? (
            <>
              <button type="button" onClick={() => show(null)} className="-ml-2 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-2 font-medium text-muted hover:text-night">
                <ArrowLeft className="size-4" aria-hidden="true" />
                {section.label}
              </button>
              <h1 className="mt-1 text-2xl font-medium [overflow-wrap:anywhere] sm:text-3xl">{(item[section.titleKey] as string) || `New ${section.itemName}`}</h1>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-medium sm:text-4xl">{section.label}</h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{section.description}</p>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={view} target="_blank" rel="noopener" className={buttonClass.secondary}>
            <ExternalLink className="size-4" aria-hidden="true" />
            View page
          </a>
          {!item && (
            <Versions
              sectionKey={sectionKey}
              edited={edited}
              rev={rev}
              onPick={(data) => {
                change(data);
                setErrors(new Map());
                setNotice({ kind: "ok", text: "The earlier version is loaded. Check it, then press Save to use it." });
              }}
              onError={(text) => setNotice({ kind: "error", text })}
            />
          )}
        </div>
      </div>

      <div className="mt-8">
        {section.kind === "single" ? (
          <Fields fields={section.fields} value={value as JsonObject} path="" onChange={change} ctx={ctx} />
        ) : item && openItem !== null ? (
          <>
            <Fields key={openItem} fields={section.fields} value={item} path={String(openItem)} onChange={(next) => change(items.map((x, i) => (i === openItem ? next : x)))} ctx={ctx} />
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-night/12 pt-6">
              <button
                type="button"
                className={buttonClass.secondary}
                onClick={() => {
                  setErrors(new Map());
                  change([...items.slice(0, openItem + 1), copyOf(section, item, items), ...items.slice(openItem + 1)]);
                  show(openItem + 1);
                }}
              >
                <Copy className="size-4" aria-hidden="true" />
                Make a copy
              </button>
              <DeleteButton
                title={(item[section.titleKey] as string) || section.itemName}
                onDelete={() => {
                  change(items.filter((_, i) => i !== openItem));
                  setErrors(new Map());
                  show(null);
                }}
              />
            </div>
          </>
        ) : (
          <ItemList
            section={section}
            items={items}
            onChange={(next) => {
              setErrors(new Map());
              change(next);
            }}
            onOpen={show}
            onAdd={() => {
              const fresh = newItem(section);
              const first = NEWEST_FIRST.includes(section.key);
              change(first ? [fresh, ...items] : [...items, fresh]);
              setErrors(new Map());
              show(first ? 0 : items.length);
            }}
          />
        )}
      </div>

      <SaveBar
        dirty={dirty}
        saving={saving}
        canSave={canSave}
        notice={notice}
        onSave={save}
        onUndo={() => {
          setValue(saved);
          setErrors(new Map());
          setNotice(null);
          if (openItem !== null && openItem >= (saved as JsonObject[]).length) show(null);
        }}
      />
    </div>
  );
}

function newItem(section: CollectionSection): JsonObject {
  const item = blankItem(section.fields);
  if (section.key === "posts") {
    item.draft = true;
    item.published = new Date().toLocaleDateString("en-CA");
  }
  if (section.key === "services" || section.key === "industries") item.icon = "sparkles";
  return item;
}

function copyOf(section: CollectionSection, item: JsonObject, items: JsonObject[]): JsonObject {
  const copy: JsonObject = { ...structuredClone(item), [section.titleKey]: `${item[section.titleKey]} (copy)` };
  if ("draft" in copy) copy.draft = true;
  if (section.fields.some((f) => f.type === "slug")) {
    const base = slugify(String(copy[section.titleKey]));
    let slug = base;
    for (let n = 2; items.some((i) => i.slug === slug); n++) slug = `${base}-${n}`;
    copy.slug = slug;
  } else if ("slug" in copy) copy.slug = "";
  return copy;
}

function ItemList({ section, items, onChange, onOpen, onAdd }: { section: CollectionSection; items: JsonObject[]; onChange: (items: JsonObject[]) => void; onOpen: (index: number) => void; onAdd: () => void }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const visible = items.map((item, index) => ({ item, index })).filter(({ item }) => !q || `${item[section.titleKey]} ${section.subtitleKey ? item[section.subtitleKey] : ""}`.toLowerCase().includes(q));
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={buttonClass.primary} onClick={onAdd}>
          <Plus className="size-4" aria-hidden="true" />
          Add {section.itemName}
        </button>
        {items.length > 6 && <input type="search" aria-label={`Search ${section.label.toLowerCase()}`} placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} className={cn(inputClass, "max-w-64")} />}
      </div>
      {items.length === 0 && <p className="mt-6 rounded-2xl bg-white p-6 text-muted ring-1 ring-night/12">Nothing here yet. Add your first {section.itemName}.</p>}
      {items.length > 0 && visible.length === 0 && <p className="mt-6 text-muted">Nothing matches “{query}”.</p>}
      <ul className="mt-5 space-y-2.5">
        {visible.map(({ item, index }) => {
          const title = (item[section.titleKey] as string) || `New ${section.itemName}`;
          const badge = item.draft === true ? "Draft" : item.verified === false ? "Hidden" : item.isSample === true ? "Sample" : null;
          return (
            <li key={index} className="flex items-center gap-1 rounded-2xl bg-white pr-2 ring-1 ring-night/12 transition-shadow hover:ring-night">
              <button type="button" onClick={() => onOpen(index)} className="min-w-0 flex-1 cursor-pointer rounded-2xl px-4 py-3.5 text-left sm:px-5">
                <span className="flex items-center gap-2.5">
                  <span className="truncate font-semibold">{title}</span>
                  {badge && <span className="shrink-0 rounded-full bg-night/[0.07] px-2.5 py-0.5 text-sm text-muted">{badge}</span>}
                </span>
                {section.subtitleKey && <span className="mt-0.5 block truncate text-sm text-muted">{item[section.subtitleKey] as string}</span>}
              </button>
              {!q && <MoveButtons index={index} count={items.length} title={title} onMove={(from, to) => onChange(moveItem(items, from, to))} />}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function SaveBar({ dirty, saving, canSave, notice, onSave, onUndo }: { dirty: boolean; saving: boolean; canSave: boolean; notice: Notice; onSave: () => void; onUndo: () => void }) {
  const text = notice?.text ?? (dirty ? "You have changes that are not saved yet." : "");
  return (
    <div className={cn("fixed inset-x-0 bottom-0 z-30 border-t border-night/12 bg-white lg:left-[264px]", !text && "invisible")}>
      <div className="flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-8 lg:px-12">
        <p role="status" className={cn("min-w-0 flex-1 basis-52 text-[0.95rem]", notice?.kind === "error" ? "font-medium text-red-700" : "text-night")}>
          {text}
        </p>
        {dirty && (
          <div className="flex gap-2">
            <button type="button" className={buttonClass.secondary} disabled={saving} onClick={onUndo}>
              Undo changes
            </button>
            <button type="button" className={buttonClass.primary} disabled={saving || !canSave} onClick={onSave}>
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Versions({ sectionKey, edited, rev, onPick, onError }: { sectionKey: string; edited: boolean; rev: number; onPick: (data: Json) => void; onError: (text: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [asking, setAsking] = useState(false);
  const [busy, startTransition] = useTransition();
  if (!edited) return null;

  const open = () => {
    setAsking(false);
    dialog.current?.showModal();
    startTransition(async () => setItems(await getHistory(sectionKey)));
  };
  return (
    <>
      <button type="button" className={buttonClass.secondary} onClick={open}>
        <History className="size-4" aria-hidden="true" />
        Earlier versions
      </button>
      <dialog ref={dialog} aria-labelledby="versions-title" className="m-auto w-[min(480px,calc(100vw-2rem))] rounded-3xl p-6 text-night backdrop:bg-night/50 sm:p-7">
        <h2 id="versions-title" className="text-2xl font-medium">
          Earlier versions
        </h2>
        <p className="mt-2 text-muted">Choose one to load it here. The website changes only after you press Save.</p>
        <ul className="mt-5 max-h-72 space-y-2 overflow-y-auto p-px">
          {items?.map((h) => (
            <li key={h.id}>
              <button
                type="button"
                disabled={busy}
                className="flex min-h-12 w-full cursor-pointer items-center rounded-xl px-4 text-left font-medium ring-1 ring-night/15 hover:ring-night"
                onClick={() =>
                  startTransition(async () => {
                    const data = await getHistoryVersion(sectionKey, h.id);
                    dialog.current?.close();
                    if (data === null) onError("This version could not be opened.");
                    else onPick(data);
                  })
                }
              >
                {new Date(h.savedAt).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })}
              </button>
            </li>
          ))}
        </ul>
        {items === null ? <p className="text-muted">Loading…</p> : items.length === 0 && <p className="text-muted">No earlier edits yet. The original website text is below.</p>}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-night/12 pt-5">
          {asking ? (
            <>
              <p className="w-full">This replaces the current text on the website now. You can still find it here afterwards.</p>
              <button
                type="button"
                disabled={busy}
                className={buttonClass.danger}
                onClick={() =>
                  startTransition(async () => {
                    const result = await resetSection(sectionKey, rev);
                    if (result.ok) window.location.reload();
                    else {
                      dialog.current?.close();
                      onError(result.message);
                    }
                  })
                }
              >
                Use the original text
              </button>
            </>
          ) : (
            <button type="button" className={buttonClass.secondary} onClick={() => setAsking(true)}>
              Original website text
            </button>
          )}
          <button type="button" className={buttonClass.secondary} onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}

/** Warns before unsaved text is lost, both when closing the tab and when using the menu. */
function useLeaveWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      if (!link || link.target === "_blank") return;
      if (!window.confirm("You have changes that are not saved. Leave without saving?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty]);
}
