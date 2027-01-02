"use server";

import { randomBytes } from "node:crypto";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword, endSession, isPasswordReady, isSignedIn, startSession } from "@/lib/cms/auth";
import { buildSections, type SectionKey } from "@/lib/cms/build-content";
import { coerceSection, getSection, slugify, validateSection, type FieldError, type Json, type JsonObject } from "@/lib/cms/schema";
import { ConflictError, listHistory, listMedia, readContentDoc, readHistory, saveMedia, saveSectionData, type HistoryItem } from "@/lib/cms/store";
import { CONTENT_TAG } from "@/lib/content";

/* ---------- Sign in ---------- */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 8;
const failures = new Map<string, number[]>();

export async function signIn(_previous: { error: string } | null, form: FormData): Promise<{ error: string }> {
  if (!isPasswordReady()) return { error: "The admin password has not been set up yet." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (failures.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_TRIES) return { error: "Too many tries. Wait 15 minutes, then try again." };

  if (!checkPassword(String(form.get("password") ?? ""))) {
    if (failures.size > 5000) failures.clear();
    failures.set(ip, [...recent, now]);
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { error: "That password is not right. Please try again." };
  }
  failures.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- Content ---------- */

const SIGNED_OUT = "You have been signed out. Open the login page in a new tab, sign in, then save again.";

export type SaveResult = { ok: true; rev: number; data: Json } | { ok: false; message: string; errors?: FieldError[] };

export async function saveSection(key: string, value: unknown, baseRev: number): Promise<SaveResult> {
  if (!(await isSignedIn())) return { ok: false, message: SIGNED_OUT };
  const section = getSection(key);
  if (!section || !Number.isInteger(baseRev)) return { ok: false, message: "This section does not exist." };

  try {
    // Fixed lists and missing keys take their shape from what the site currently uses.
    const current = buildSections((await readContentDoc()).doc)[key as SectionKey];
    const data = coerceSection(section, value, current);
    if (key === "caseStudies") {
      for (const item of data as JsonObject[]) item.slug ||= `${slugify(String(item.client)) || "project"}-${randomBytes(3).toString("hex")}`;
    }
    const errors = validateSection(section, data);
    if (errors.length) return { ok: false, message: errors.length === 1 ? "One thing needs fixing before this can be saved." : `${errors.length} things need fixing before this can be saved.`, errors };
    const rev = await saveSectionData(key, data, baseRev);
    updateTag(CONTENT_TAG);
    return { ok: true, rev, data };
  } catch (error) {
    return failure(error);
  }
}

/** Removes all edits of a section and goes back to the text built into the website. */
export async function resetSection(key: string, baseRev: number): Promise<{ ok: true } | { ok: false; message: string }> {
  if (!(await isSignedIn())) return { ok: false, message: SIGNED_OUT };
  if (!getSection(key)) return { ok: false, message: "This section does not exist." };
  try {
    await saveSectionData(key, null, baseRev);
    updateTag(CONTENT_TAG);
    return { ok: true };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): { ok: false; message: string } {
  if (error instanceof ConflictError) {
    return { ok: false, message: "This was changed in another tab or by someone else. Copy your new text, reload the page, then add it again." };
  }
  console.error("[admin] save failed", error);
  return { ok: false, message: "The change could not be saved. Please try again in a moment." };
}

export async function getHistory(key: string): Promise<HistoryItem[]> {
  if (!(await isSignedIn()) || !getSection(key)) return [];
  return listHistory(key);
}

export async function getHistoryVersion(key: string, id: string): Promise<Json | null> {
  const section = getSection(key);
  if (!(await isSignedIn()) || !section) return null;
  const data = await readHistory(key, id);
  return data === undefined ? null : coerceSection(section, data, data);
}

/* ---------- Images ---------- */

const signatures: { ext: string; type: string; test: (b: Buffer) => boolean }[] = [
  { ext: "webp", type: "image/webp", test: (b) => b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP" },
  { ext: "jpg", type: "image/jpeg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { ext: "png", type: "image/png", test: (b) => b.toString("latin1", 1, 4) === "PNG" },
  { ext: "gif", type: "image/gif", test: (b) => b.toString("latin1", 0, 4) === "GIF8" },
];

export async function uploadImage(form: FormData): Promise<{ ok: true; path: string } | { ok: false; message: string }> {
  if (!(await isSignedIn())) return { ok: false, message: SIGNED_OUT };
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose an image first." };
  if (file.size > 3_800_000) return { ok: false, message: "This image is too large. Use one under 3.8 MB." };
  const body = Buffer.from(await file.arrayBuffer());
  const kind = signatures.find((s) => s.test(body));
  if (!kind) return { ok: false, message: "Use a JPG, PNG, WebP or GIF image." };
  const base = slugify(file.name.replace(/\.[^.]+$/, "")).slice(0, 50) || "image";
  const name = `${base}-${randomBytes(4).toString("hex")}.${kind.ext}`;
  try {
    await saveMedia(name, body, kind.type);
    return { ok: true, path: `/media/${name}` };
  } catch (error) {
    console.error("[admin] upload failed", error);
    return { ok: false, message: "The image could not be uploaded. Please try again." };
  }
}

export async function getImages(): Promise<string[]> {
  if (!(await isSignedIn())) return [];
  return listMedia();
}
