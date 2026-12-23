import Image from "next/image";
import { Bookmark, Heart, MessageCircle, Play, Send } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon";
import { cn } from "@/lib/utils";

export type PostKind = "cafe" | "trades" | "clinic" | "property" | "reel" | "retail" | "cleaning";

type PostData = {
  handle: string;
  initial: string;
  caption: string;
  image: string;
  platform: "instagram" | "facebook" | "tiktok" | "linkedin";
};

/* Example posts of the kind we make. Handles are placeholders, not clients; the designs are our own. */
const data: Record<PostKind, PostData> = {
  cafe: { handle: "your.cafe", initial: "C", platform: "instagram", image: "/posts/cafe.webp", caption: "Iced matcha is back for summer. Oat or full cream?" },
  trades: { handle: "your.plumbing", initial: "P", platform: "facebook", image: "/posts/plumbing.webp", caption: "Swipe for three signs your hot water system needs a check." },
  clinic: { handle: "your.dentist", initial: "D", platform: "instagram", image: "/posts/clinic.webp", caption: "Due for a check-up? Book online in two minutes." },
  property: { handle: "your.realestate", initial: "R", platform: "instagram", image: "/posts/real-estate.webp", caption: "Open home this Saturday, 10 to 10:30am. Details in bio." },
  reel: { handle: "your.bakery", initial: "B", platform: "tiktok", image: "/posts/bakery.webp", caption: "5am, first tray out. Sound on." },
  cleaning: { handle: "your.cleaner", initial: "C", platform: "instagram", image: "/posts/cleaning.webp", caption: "We’ll do the floors. Regular cleans for homes and offices." },
  retail: { handle: "your.store", initial: "S", platform: "instagram", image: "/posts/retail.webp", caption: "Back in stock in all sizes. Click and collect available." },
};

function Media({ kind, eager }: { kind: PostKind; eager: boolean }) {
  return (
    <>
      <Image src={data[kind].image} alt="" fill sizes="290px" loading={eager ? "eager" : "lazy"} className="object-cover" />
      {kind === "reel" && (
        <>
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-night/60">
            <Play className="size-6 fill-white text-white" />
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-night/60 px-2 py-0.5 text-[0.75rem] font-medium text-white tabular-nums">0:18</span>
        </>
      )}
    </>
  );
}

/** A realistic social post frame, used instead of stock photos. Decorative. */
export function SocialPost({ kind, className, mediaClass = "aspect-[4/5]", eager = false }: { kind: PostKind; className?: string; mediaClass?: string; eager?: boolean }) {
  const d = data[kind];
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-white text-left ring-1 ring-night/[0.08] shadow-[0_1px_2px_rgba(20,24,43,0.05),0_12px_32px_rgba(20,24,43,0.08)]", className)} aria-hidden="true">
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-night text-[0.75rem] font-medium text-white">{d.initial}</span>
        <span className="flex-1 truncate text-[0.8125rem] font-medium text-night">{d.handle}</span>
        <PlatformIcon platform={d.platform} className="size-4 text-muted" />
      </div>
      <div className={cn("relative", mediaClass)}>
        <Media kind={kind} eager={eager} />
      </div>
      <div className="flex items-center gap-3.5 px-3.5 pt-3 text-night">
        <Heart className="size-[18px]" strokeWidth={1.5} />
        <MessageCircle className="size-[18px]" strokeWidth={1.5} />
        <Send className="size-[18px]" strokeWidth={1.5} />
        <Bookmark className="ml-auto size-[18px]" strokeWidth={1.5} />
      </div>
      <p className="mx-3.5 mt-2 mb-3.5 line-clamp-2 text-[0.8125rem] leading-snug text-night">
        <span className="font-medium">{d.handle}</span> <span className="text-muted">{d.caption}</span>
      </p>
    </div>
  );
}
