"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ImagePlus, Images, X } from "lucide-react";
import { getImages, uploadImage } from "@/app/admin/actions";
import { buttonClass } from "./styles";

const MAX_SIDE = 1800;

/** Makes large photos smaller in the browser, so uploads are quick and pages stay fast. */
async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.84));
  let blob = await encode("image/webp");
  // Safari cannot write WebP and returns PNG, which is very large for photos.
  if (blob?.type !== "image/webp" && file.type !== "image/png") blob = await encode("image/jpeg");
  return blob ? new File([blob], file.name, { type: blob.type }) : file;
}

export function ImageField({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  const [message, setMessage] = useState("");
  const [library, setLibrary] = useState<string[] | null>(null);
  const [busy, startTransition] = useTransition();

  // An upload can finish after more typing, so it must use the newest handler, not the one it started with.
  const latest = useRef(onChange);
  useEffect(() => {
    latest.current = onChange;
  });

  const upload = (file: File) =>
    startTransition(async () => {
      setMessage("");
      try {
        const form = new FormData();
        form.set("file", await shrink(file));
        const result = await uploadImage(form);
        if (result.ok) latest.current(result.path);
        else setMessage(result.message);
      } catch {
        setMessage("This image could not be read. Try a JPG or PNG.");
      }
    });

  return (
    <div>
      {value && (
        // The admin shows the stored file itself, not a resized copy.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Chosen image" className="mb-3 max-h-56 rounded-xl ring-1 ring-night/12" />
      )}
      <div className="flex flex-wrap gap-2">
        <label className={`${buttonClass.secondary} has-focus-visible:outline-3 has-focus-visible:outline-night`}>
          <ImagePlus className="size-4" aria-hidden="true" />
          {busy ? "Uploading…" : value ? "Upload a different image" : "Upload image"}
          <input
            id={id}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file);
              e.target.value = "";
            }}
          />
        </label>
        <button type="button" className={buttonClass.secondary} aria-expanded={library !== null} onClick={() => (library ? setLibrary(null) : startTransition(async () => setLibrary(await getImages())))}>
          <Images className="size-4" aria-hidden="true" />
          Uploaded before
        </button>
        {value && (
          <button type="button" className={buttonClass.secondary} onClick={() => onChange("")}>
            <X className="size-4" aria-hidden="true" />
            Remove
          </button>
        )}
      </div>
      {library &&
        (library.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No images yet. Upload your first one.</p>
        ) : (
          <ul className="mt-3 grid max-h-72 grid-cols-3 gap-2 overflow-y-auto rounded-xl bg-night/[0.04] p-2 sm:grid-cols-5">
            {library.map((src) => (
              <li key={src}>
                <button
                  type="button"
                  className="block w-full cursor-pointer overflow-hidden rounded-lg ring-1 ring-night/12 hover:ring-2 hover:ring-night"
                  aria-label={`Use ${src.split("/").pop()}`}
                  onClick={() => {
                    onChange(src);
                    setLibrary(null);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ))}
      <p role="alert" className="mt-1.5 text-sm font-medium text-red-700 empty:hidden">
        {message}
      </p>
    </div>
  );
}
