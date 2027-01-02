"use client";

import { useId, useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { blankItem, slugify, type Field, type Json, type JsonObject, type OptionSource } from "@/lib/cms/schema";
import { cn } from "@/lib/utils";
import { ImageField } from "./ImageField";
import { buttonClass, inputClass } from "./styles";

export type Errors = Map<string, string>;
export type OptionMap = Record<OptionSource, { value: string; label: string }[]>;
export type FormContext = {
  errors: Errors;
  options: OptionMap;
  isLockedSlug: (slug: string) => boolean;
  /** Fields edited since the last save attempt. Their old error is no longer shown. */
  touched: ReadonlySet<string>;
  onTouch: (path: string) => void;
  /** Items were added, moved or removed, so error positions no longer match. */
  onReorder: () => void;
};

type Props = { field: Field; value: Json; path: string; onChange: (value: Json) => void; ctx: FormContext };

const hasErrorBelow = (errors: Errors, path: string) => [...errors.keys()].some((p) => p === path || p.startsWith(`${path}.`));

export function Fields({ fields, value, path, onChange, ctx }: { fields: Field[]; value: JsonObject; path: string; onChange: (value: JsonObject) => void; ctx: FormContext }) {
  const set = (field: Field, next: Json) => {
    if (field.type !== "group" && field.type !== "list") ctx.onTouch(path ? `${path}.${field.key}` : field.key);
    const updated = { ...value, [field.key]: next };
    // A new page's address follows its title until someone types their own.
    for (const f of fields) {
      if (f.type !== "slug" || f.from !== field.key) continue;
      const slug = value[f.key] as string;
      if (!ctx.isLockedSlug(slug) && (slug === "" || slug === slugify(value[field.key] as string))) updated[f.key] = slugify(next as string);
    }
    onChange(updated);
  };
  return (
    <div className="space-y-6">
      {fields
        .filter((f) => f.type !== "hidden")
        .map((f) => (
          <FieldView key={f.key} field={f} value={value[f.key]} path={path ? `${path}.${f.key}` : f.key} onChange={(v) => set(f, v)} ctx={ctx} />
        ))}
    </div>
  );
}

function FieldView(props: Props) {
  const { field, value, path, onChange, ctx } = props;
  const id = useId();
  const error = ctx.touched.has(path) ? undefined : ctx.errors.get(path);

  if (field.type === "group") return <GroupField {...props} field={field} />;
  if (field.type === "list") return <ListField {...props} field={field} />;

  const describedBy = [field.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const common = { id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined, "aria-required": field.required || undefined };

  if (field.type === "toggle") {
    return (
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input {...common} type="checkbox" role="switch" checked={value === true} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
          <span
            aria-hidden="true"
            className="relative mt-px h-6 w-11 shrink-0 rounded-full bg-night/25 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-night peer-checked:after:translate-x-5 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime-deep"
          />
          <span className="font-medium">{field.label}</span>
        </label>
        {field.help && (
          <p id={`${id}-help`} className="mt-1 pl-14 text-sm text-muted">
            {field.help}
          </p>
        )}
      </div>
    );
  }

  let control: React.ReactNode;
  switch (field.type) {
    case "textarea":
      control = <AutoTextarea {...common} value={value as string} onChange={onChange} />;
      break;
    case "paragraphs":
      control = <ArrayTextarea {...common} value={value as string[]} separator="paragraph" onChange={onChange} />;
      break;
    case "lines":
      control = <ArrayTextarea {...common} value={value as string[]} separator="line" onChange={onChange} />;
      break;
    case "number":
      control = <input {...common} type="number" inputMode="numeric" min={0} value={value === null ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} className={cn(inputClass, "max-w-48")} />;
      break;
    case "date":
      control = <input {...common} type="date" value={value as string} onChange={(e) => onChange(e.target.value)} className={cn(inputClass, "max-w-56")} />;
      break;
    case "select": {
      const options = Array.isArray(field.options) ? field.options : ctx.options[field.options];
      control = (
        <select {...common} value={value as string} onChange={(e) => onChange(e.target.value)} className={cn(inputClass, "max-w-md")}>
          <option value="">Choose…</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    }
    case "multi": {
      const options = Array.isArray(field.options) ? field.options : ctx.options[field.options];
      const selected = value as string[];
      return (
        <fieldset aria-describedby={describedBy}>
          <legend className="font-medium">{field.label}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {options.map((o) => (
              <label key={o.value} className="flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-[0.95rem] ring-1 ring-night/20 has-checked:bg-lime has-checked:ring-night/40 has-focus-visible:outline-3 has-focus-visible:outline-night">
                <input
                  type="checkbox"
                  className="size-4 accent-night"
                  checked={selected.includes(o.value)}
                  onChange={(e) => onChange(e.target.checked ? [...selected, o.value] : selected.filter((s) => s !== o.value))}
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    case "image":
      control = <ImageField id={id} value={value as string} onChange={onChange} />;
      break;
    case "slug": {
      const locked = ctx.isLockedSlug(value as string);
      control = (
        <div className="flex items-center gap-1.5">
          <span className="shrink-0 text-muted">{field.prefix}</span>
          <input {...common} type="text" value={value as string} readOnly={locked} onChange={(e) => onChange(e.target.value.toLowerCase().replace(/\s+/g, "-"))} className={cn(inputClass, "min-w-0 read-only:bg-[#ecede6] read-only:text-muted")} />
        </div>
      );
      break;
    }
    default:
      control = (
        <input
          {...common}
          type={{ email: "email", url: "url", phone: "tel", text: "text" }[field.type as "text"] ?? "text"}
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      );
  }

  const ideal = (field.type === "text" || field.type === "textarea") && field.ideal;
  const length = typeof value === "string" ? value.length : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium">
          {field.label}
          {!field.required && ["text", "textarea"].includes(field.type) ? <span className="font-normal text-muted"> (optional)</span> : null}
        </label>
        {ideal ? (
          <span className={cn("shrink-0 text-sm tabular-nums", length > ideal ? "font-medium text-red-700" : "text-muted")}>
            {length} of {ideal} characters{length > ideal ? ", may be cut off" : ""}
          </span>
        ) : null}
      </div>
      {field.help && (
        <p id={`${id}-help`} className="mt-0.5 text-sm text-muted">
          {field.help}
        </p>
      )}
      <div className="mt-2">{control}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Text boxes that grow with their text ---------- */

type AreaProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean; "aria-required"?: boolean };

function AutoTextarea({ value, onChange, rows = 2, ...rest }: AreaProps & { value: string; onChange: (value: string) => void; rows?: number }) {
  return <textarea {...rest} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={cn(inputClass, "field-sizing-content min-h-20 leading-relaxed")} />;
}

const split = (text: string, separator: "line" | "paragraph") =>
  text
    .split(separator === "line" ? /\n+/ : /\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

function ArrayTextarea({ value, separator, onChange, ...rest }: AreaProps & { value: string[]; separator: "line" | "paragraph"; onChange: (value: string[]) => void }) {
  const join = (items: string[]) => items.join(separator === "line" ? "\n" : "\n\n");
  const [text, setText] = useState(() => join(value));
  // Follow outside changes (undo, earlier version) without disturbing what is being typed.
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    if (join(split(text, separator)) !== join(value)) setText(join(value));
  }
  return (
    <AutoTextarea
      {...rest}
      rows={3}
      value={text}
      onChange={(next) => {
        setText(next);
        onChange(split(next, separator));
      }}
    />
  );
}

/* ---------- Groups and lists ---------- */

function Disclosure({ title, help, open, onToggle, children, actions, muted }: { title: string; help?: string; open: boolean; onToggle: () => void; children: React.ReactNode; actions?: React.ReactNode; muted?: string }) {
  const id = useId();
  return (
    <div className="rounded-2xl bg-white ring-1 ring-night/12">
      <div className="flex items-center gap-1 pr-2">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} className="flex min-h-14 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left sm:px-5">
          <ChevronDown className={cn("size-5 shrink-0 text-night/50 transition-transform", !open && "-rotate-90")} aria-hidden="true" />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{title}</span>
            {help && <span className="block text-sm text-muted">{help}</span>}
          </span>
          {muted && <span className="ml-auto shrink-0 rounded-full bg-night/[0.07] px-2.5 py-0.5 text-sm text-muted">{muted}</span>}
        </button>
        {actions}
      </div>
      {/* Mounted only while open, which keeps long pages quick to type in. */}
      <div id={id} hidden={!open} className="border-t border-night/10 p-4 sm:p-5">
        {open && children}
      </div>
    </div>
  );
}

function GroupField({ field, value, path, onChange, ctx }: Props & { field: Extract<Field, { type: "group" }> }) {
  const [open, setOpen] = useState(!field.collapsed);
  const invalid = hasErrorBelow(ctx.errors, path);
  const object = value as JsonObject;
  return (
    <Disclosure title={field.label} help={field.help} open={open || invalid} onToggle={() => setOpen(!open)} muted={object.show === false ? "Hidden" : undefined}>
      <Fields fields={field.fields} value={object} path={path} onChange={onChange} ctx={ctx} />
      {field.key === "seo" && <GooglePreview title={object.title as string} description={object.description as string} />}
    </Disclosure>
  );
}

function GooglePreview({ title, description }: { title: string; description: string }) {
  return (
    <div className="mt-6">
      <p className="text-sm text-muted">Preview on Google</p>
      <div className="mt-2 max-w-xl rounded-xl p-4 font-[arial,sans-serif] ring-1 ring-night/12">
        <p className="text-sm text-[#4d5156]">www.socialmediamanagementservice.com.au</p>
        <p className="mt-1 truncate text-xl text-[#1a0dab]">{title || "Your title"}</p>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4d5156]">{description || "Your description"}</p>
      </div>
    </div>
  );
}

function ListField({ field, value, path, onChange, ctx }: Props & { field: Extract<Field, { type: "list" }> }) {
  const items = value as JsonObject[];
  const [open, setOpen] = useState<number | null>(null);
  const move = (from: number, to: number) => {
    ctx.onReorder();
    onChange(moveItem(items, from, to));
    setOpen(open === from ? to : open === to ? from : open);
  };
  return (
    <fieldset>
      <legend className="font-medium">{field.label}</legend>
      {field.help && <p className="mt-0.5 text-sm text-muted">{field.help}</p>}
      <div className="mt-3 space-y-2.5">
        {items.map((item, i) => {
          const title = (item[field.titleKey] as string) || `New ${field.itemName}`;
          return (
            <Disclosure
              key={i}
              title={title}
              open={open === i || hasErrorBelow(ctx.errors, `${path}.${i}`)}
              onToggle={() => setOpen(open === i ? null : i)}
              actions={
                field.fixed ? null : (
                  <>
                    <MoveButtons index={i} count={items.length} title={title} onMove={move} />
                    <DeleteButton
                      title={title}
                      onDelete={() => {
                        ctx.onReorder();
                        onChange(items.filter((_, j) => j !== i));
                        setOpen(null);
                      }}
                    />
                  </>
                )
              }
            >
              <Fields fields={field.fields} value={item} path={`${path}.${i}`} onChange={(next) => onChange(items.map((x, j) => (j === i ? next : x)))} ctx={ctx} />
            </Disclosure>
          );
        })}
      </div>
      {!field.fixed && (
        <button
          type="button"
          className={cn(buttonClass.secondary, "mt-3")}
          onClick={() => {
            ctx.onReorder();
            onChange([...items, blankItem(field.fields)]);
            setOpen(items.length);
          }}
        >
          <Plus className="size-4" aria-hidden="true" />
          Add {field.itemName}
        </button>
      )}
    </fieldset>
  );
}

export function moveItem<T>(items: T[], from: number, to: number) {
  const next = [...items];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function MoveButtons({ index, count, title, onMove }: { index: number; count: number; title: string; onMove: (from: number, to: number) => void }) {
  return (
    <>
      <button type="button" className={buttonClass.icon} disabled={index === 0} aria-label={`Move “${title}” up`} title="Move up" onClick={() => onMove(index, index - 1)}>
        <ChevronUp className="size-5" aria-hidden="true" />
      </button>
      <button type="button" className={buttonClass.icon} disabled={index === count - 1} aria-label={`Move “${title}” down`} title="Move down" onClick={() => onMove(index, index + 1)}>
        <ChevronDown className="size-5" aria-hidden="true" />
      </button>
    </>
  );
}

/** Asks once more in place before deleting. */
export function DeleteButton({ title, onDelete }: { title: string; onDelete: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className={buttonClass.icon} aria-label={`Delete “${title}”`} title="Delete" onClick={() => setAsking(true)}>
        <Trash2 className="size-[18px]" aria-hidden="true" />
      </button>
    );
  }
  return (
    <span className="flex shrink-0 items-center gap-1">
      <button type="button" autoFocus className="min-h-10 cursor-pointer rounded-full bg-red-700 px-4 text-sm font-medium text-white hover:bg-red-800" onClick={onDelete}>
        Delete
      </button>
      <button type="button" className="min-h-10 cursor-pointer rounded-full px-3 text-sm font-medium hover:bg-night/[0.07]" onClick={() => setAsking(false)}>
        Keep
      </button>
    </span>
  );
}
