import { MEDIA_PATH } from "@/lib/cms/schema";
import { readMedia } from "@/lib/cms/store";

const types: Record<string, string> = { webp: "image/webp", jpg: "image/jpeg", png: "image/png", gif: "image/gif" };

/** Serves images uploaded in /admin. Names are unique, so they can be cached for good. */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!MEDIA_PATH.test(`/media/${name}`)) return new Response("Not found", { status: 404 });
  const file = await readMedia(name);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.body), {
    headers: {
      "Content-Type": types[name.split(".").pop()!],
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
