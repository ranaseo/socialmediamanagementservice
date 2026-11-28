import { Bookmark, Heart, MessageCircle, Play, Send } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon";
import { cn } from "@/lib/utils";

export type PostKind = "cafe" | "trades" | "clinic" | "property" | "reel" | "retail";

type PostData = {
  handle: string;
  initial: string;
  caption: string;
  platform: "instagram" | "facebook" | "tiktok" | "linkedin";
};

/* Example posts of the kind we make. Handles are placeholders, not clients. */
const data: Record<PostKind, PostData> = {
  cafe: { handle: "your.cafe", initial: "C", platform: "instagram", caption: "Autumn menu lands Monday. Which one are you ordering first?" },
  trades: { handle: "your.plumbing", initial: "P", platform: "facebook", caption: "Swipe for three signs your hot water system needs a check." },
  clinic: { handle: "your.clinic", initial: "H", platform: "instagram", caption: "First visit? Here’s what to bring so we can start on time." },
  property: { handle: "your.realestate", initial: "R", platform: "instagram", caption: "Open home this Saturday, 10 to 10:30am. Details in bio." },
  reel: { handle: "your.bakery", initial: "B", platform: "tiktok", caption: "5am, first tray out. Sound on." },
  retail: { handle: "your.store", initial: "S", platform: "instagram", caption: "Back in stock in all sizes. Click and collect available." },
};

function Media({ kind }: { kind: PostKind }) {
  switch (kind) {
    case "cafe":
      return (
        <div className="flex h-full flex-col justify-between bg-clay p-5 text-night">
          <p className="text-[0.8125rem] font-medium">New this week</p>
          <p className="font-display text-[1.6rem] leading-[1.02] font-semibold tracking-[-0.03em]">The autumn menu is here</p>
        </div>
      );
    case "trades":
      return (
        <div className="flex h-full flex-col justify-between bg-night p-5 text-white">
          <p className="text-[0.8125rem] text-cloud/70">1 / 4</p>
          <p className="font-display text-[1.45rem] leading-[1.05] font-semibold tracking-[-0.03em]">3 signs your hot water system needs a check</p>
          <div className="flex gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1 flex-1 rounded-full", i === 0 ? "bg-white" : "bg-white/25")} />
            ))}
          </div>
        </div>
      );
    case "clinic":
      return (
        <div className="flex h-full flex-col justify-between bg-cloud p-5 text-night">
          <p className="text-[0.8125rem] font-medium text-brand">Patient guide</p>
          <div>
            <p className="font-display text-[1.45rem] leading-[1.05] font-semibold tracking-[-0.03em]">Your first appointment</p>
            <ul className="mt-3 space-y-1.5 text-[0.8125rem] text-muted">
              <li>Medicare card</li>
              <li>Referral, if you have one</li>
              <li>Arrive 10 minutes early</li>
            </ul>
          </div>
        </div>
      );
    case "property":
      return (
        <div className="flex h-full flex-col justify-between bg-brand p-5 text-white">
          <p className="text-[0.8125rem] text-cloud/80">Just listed</p>
          <div>
            <p className="font-display text-[1.6rem] leading-[1.02] font-semibold tracking-[-0.03em]">Open home Saturday</p>
            <p className="mt-3 text-[0.8125rem] text-cloud/80 tabular-nums">3 bed · 2 bath · 1 car</p>
          </div>
        </div>
      );
    case "reel":
      return (
        <div className="relative flex h-full flex-col justify-end bg-night-soft p-5 text-white">
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15">
            <Play className="size-6 fill-white text-white" />
          </span>
          <p className="text-[0.8125rem] text-cloud/80 tabular-nums">0:18</p>
        </div>
      );
    case "retail":
      return (
        <div className="flex h-full flex-col justify-between bg-brand-soft p-5 text-night">
          <p className="text-[0.8125rem] font-medium text-brand">Back in stock</p>
          <p className="font-display text-[1.6rem] leading-[1.02] font-semibold tracking-[-0.03em]">All sizes, this week only online</p>
        </div>
      );
  }
}

/** A realistic social post frame, used instead of stock photos. Decorative. */
export function SocialPost({ kind, className, mediaClass = "aspect-[4/5]" }: { kind: PostKind; className?: string; mediaClass?: string }) {
  const d = data[kind];
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-white text-left ring-1 ring-night/[0.08] shadow-[0_1px_2px_rgba(20,24,43,0.05),0_12px_32px_rgba(20,24,43,0.08)]", className)} aria-hidden="true">
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-night text-[0.75rem] font-medium text-white">{d.initial}</span>
        <span className="flex-1 truncate text-[0.8125rem] font-medium text-night">{d.handle}</span>
        <PlatformIcon platform={d.platform} className="size-4 text-muted" />
      </div>
      <div className={mediaClass}>
        <Media kind={kind} />
      </div>
      <div className="flex items-center gap-3.5 px-3.5 pt-3 text-night">
        <Heart className="size-[18px]" strokeWidth={1.5} />
        <MessageCircle className="size-[18px]" strokeWidth={1.5} />
        <Send className="size-[18px]" strokeWidth={1.5} />
        <Bookmark className="ml-auto size-[18px]" strokeWidth={1.5} />
      </div>
      <p className="line-clamp-2 px-3.5 pt-2 pb-3.5 text-[0.8125rem] leading-snug text-night">
        <span className="font-medium">{d.handle}</span> <span className="text-muted">{d.caption}</span>
      </p>
    </div>
  );
}
