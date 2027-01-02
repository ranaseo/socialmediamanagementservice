import { promises as fs } from "node:fs";
import path from "node:path";
import { BlobPreconditionFailedError, del, get, list, put } from "@vercel/blob";
import type { Json } from "./schema";

/**
 * Where edited content and uploaded images live.
 *
 * - On Vercel: a private Blob store connected to the project.
 * - Locally: the `.cms` folder (or CMS_LOCAL_DIR).
 *
 * Production, preview and development each use their own folder, so testing on
 * a preview link never changes the live website.
 */

export type SectionEntry = { data: Json; rev: number; updatedAt: string };
export type ContentDoc = { version: 1; sections: Record<string, SectionEntry> };
export type HistoryItem = { id: string; savedAt: string };

export class ConflictError extends Error {}

const emptyDoc = (): ContentDoc => ({ version: 1, sections: {} });

type Backend = {
  read(name: string): Promise<{ body: Buffer; etag: string } | null>;
  /** `etag`: null means the file must not exist yet, undefined skips the check. */
  write(name: string, body: Buffer | string, contentType: string, etag?: string | null): Promise<void>;
  list(prefix: string): Promise<{ name: string; uploadedAt: string }[]>;
  remove(names: string[]): Promise<void>;
};

const env = process.env.VERCEL_ENV ?? (process.env.NODE_ENV === "production" ? "production" : "development");
const root = `cms/${env}/`;

const blobBackend: Backend = {
  async read(name) {
    const res = await get(root + name, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return { body: Buffer.from(await new Response(res.stream).arrayBuffer()), etag: res.blob.etag };
  },
  async write(name, body, contentType, etag) {
    try {
      await put(root + name, body, {
        access: "private",
        contentType,
        cacheControlMaxAge: 60,
        allowOverwrite: etag !== null,
        ...(etag ? { ifMatch: etag } : {}),
      });
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) throw new ConflictError();
      throw error;
    }
  },
  async list(prefix) {
    const out: { name: string; uploadedAt: string }[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: root + prefix, cursor, limit: 1000 });
      out.push(...page.blobs.map((b) => ({ name: b.pathname.slice(root.length), uploadedAt: new Date(b.uploadedAt).toISOString() })));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return out;
  },
  async remove(names) {
    if (names.length) await del(names.map((n) => root + n));
  },
};

const localDir = () => path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.CMS_LOCAL_DIR || ".cms");

const fileBackend: Backend = {
  async read(name) {
    try {
      const file = path.join(localDir(), name);
      const [body, stat] = await Promise.all([fs.readFile(file), fs.stat(file)]);
      return { body, etag: String(stat.mtimeMs) };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  },
  async write(name, body, _contentType, etag) {
    if (etag !== undefined) {
      const current = await this.read(name);
      if ((current?.etag ?? null) !== etag) throw new ConflictError();
    }
    const file = path.join(localDir(), name);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(`${file}.tmp`, body);
    await fs.rename(`${file}.tmp`, file);
  },
  async list(prefix) {
    const dir = path.join(localDir(), prefix);
    const names = await fs.readdir(dir).catch(() => [] as string[]);
    return Promise.all(names.map(async (n) => ({ name: prefix + n, uploadedAt: (await fs.stat(path.join(dir, n))).mtime.toISOString() })));
  },
  async remove(names) {
    await Promise.all(names.map((n) => fs.rm(path.join(localDir(), n), { force: true })));
  },
};

function backend(): Backend | null {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return blobBackend;
  if (process.env.CMS_LOCAL_DIR || process.env.NODE_ENV === "development") return fileBackend;
  return null;
}

function requireBackend() {
  const b = backend();
  if (!b) throw new Error("Content storage is not connected.");
  return b;
}

export const isStorageReady = () => backend() !== null;

/* ---------- Content ---------- */

const CONTENT = "content.json";

/** Throws when storage is connected but unreachable, so old text is never silently shown as current. */
export async function readContentDoc(): Promise<{ doc: ContentDoc; etag: string | null }> {
  const file = await backend()?.read(CONTENT);
  if (!file) return { doc: emptyDoc(), etag: null };
  return { doc: JSON.parse(file.body.toString("utf8")) as ContentDoc, etag: file.etag };
}

const HISTORY_LIMIT = 20;

/**
 * Saves one section. `data: null` removes the edit and brings back the built-in
 * text. Throws ConflictError if the section changed since `baseRev`.
 */
export async function saveSectionData(key: string, data: Json | null, baseRev: number): Promise<number> {
  const store = requireBackend();
  for (let attempt = 0; ; attempt++) {
    const { doc, etag } = await readContentDoc();
    const previous = doc.sections[key];
    if ((previous?.rev ?? 0) !== baseRev) throw new ConflictError();

    const now = new Date().toISOString();
    if (previous && previous.data !== null) {
      await store.write(`history/${key}/${previous.updatedAt.replace(/[:.]/g, "-")}.json`, JSON.stringify(previous), "application/json");
    }
    const rev = baseRev + 1;
    doc.sections[key] = { data, rev, updatedAt: now };
    try {
      await store.write(CONTENT, JSON.stringify(doc), "application/json", etag);
    } catch (error) {
      // Someone saved a different section at the same moment: read again and retry.
      if (error instanceof ConflictError && attempt < 3) continue;
      throw error;
    }
    const old = (await store.list(`history/${key}/`)).map((h) => h.name).sort().reverse().slice(HISTORY_LIMIT);
    await store.remove(old).catch(() => undefined);
    return rev;
  }
}

const HISTORY_ID = /^[\dTZ-]+$/;

export async function listHistory(key: string): Promise<HistoryItem[]> {
  const items = (await backend()?.list(`history/${key}/`)) ?? [];
  return items
    .map(({ name }) => {
      const id = name.split("/").pop()!.replace(/\.json$/, "");
      const m = id.match(/^(\d{4}-\d{2}-\d{2}T\d{2})-(\d{2})-(\d{2})-(\d{3}Z)$/);
      return { id, savedAt: m ? `${m[1]}:${m[2]}:${m[3]}.${m[4]}` : "" };
    })
    .filter((h) => h.savedAt)
    .sort((a, b) => b.id.localeCompare(a.id));
}

export async function readHistory(key: string, id: string): Promise<Json | undefined> {
  if (!HISTORY_ID.test(id)) return undefined;
  const file = await requireBackend().read(`history/${key}/${id}.json`);
  return file ? (JSON.parse(file.body.toString("utf8")) as SectionEntry).data : undefined;
}

/* ---------- Images ---------- */

export const saveMedia = (name: string, body: Buffer, contentType: string) => requireBackend().write(`media/${name}`, body, contentType, null);

export const readMedia = async (name: string) => (await backend()?.read(`media/${name}`)) ?? null;

export async function listMedia() {
  const items = (await backend()?.list("media/")) ?? [];
  return items.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt)).map((i) => `/media/${i.name.slice("media/".length)}`);
}
