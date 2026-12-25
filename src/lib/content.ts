import "server-only";
import { cacheTag } from "next/cache";
import { buildContent } from "./cms/build-content";
import { readContentDoc } from "./cms/store";

export const CONTENT_TAG = "site-content";

/** All website content, with edits from /admin applied. Refreshed as soon as something is saved. */
export async function getContent() {
  "use cache: remote";
  cacheTag(CONTENT_TAG);
  const { doc } = await readContentDoc();
  return buildContent(doc);
}
