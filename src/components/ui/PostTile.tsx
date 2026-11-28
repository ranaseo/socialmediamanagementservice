import { Heart, MessageCircle, Send, Play, CheckCircle2, TrendingUp } from "lucide-react";
import { LogoMark } from "./Logo";
import { cn } from "@/lib/utils";

type Variant = "tip" | "reel" | "quote" | "checklist" | "insight" | "carousel";

/**
 * Decorative, illustrative social post. Used instead of stock photos.
 * Contains no client names, metrics or reviews.
 */
export function PostTile({ variant, className }: { variant: Variant; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgba(20,24,43,0.45)]", className)} aria-hidden="true">
      {variant === "tip" && (
        <div className="relative flex h-full flex-col justify-end bg-brand p-5 text-white">
          <div className="absolute top-4 right-4 size-8 rounded-full bg-clay sm:size-12" />
          <div className="wave-line absolute inset-x-0 top-[38%] h-4" />
          <span className="self-start rounded-full bg-night px-3 py-1 text-[0.68rem] font-semibold text-cloud">Tip of the week</span>
          <p className="mt-3 font-display text-[1.05rem] leading-[1.05] font-extrabold sm:text-[1.35rem]">Three posts that bring in enquiries</p>
        </div>
      )}
      {variant === "reel" && (
        <div className="relative flex h-full flex-col justify-between bg-night p-5 text-white">
          <div className="flex items-center gap-2">
            <LogoMark reversed className="size-7" />
            <span className="text-[0.72rem] font-semibold">your.business</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-white/15 backdrop-blur">
              <Play className="size-6 fill-white text-white" />
            </span>
          </div>
          <div className="relative">
            <div className="wave-line h-4" />
            <p className="mt-3 text-[0.8rem] text-cloud/80">Behind the scenes, Friday service</p>
          </div>
        </div>
      )}
      {variant === "quote" && (
        <div className="flex h-full flex-col justify-between bg-clay p-5 text-night">
          <span className="font-display text-5xl leading-none font-extrabold text-white/70">“</span>
          <p className="font-display text-[1.2rem] leading-tight font-extrabold">Say what you’ll do, then do it.</p>
          <div className="flex items-center gap-3 text-night/80">
            <Heart className="size-4" />
            <MessageCircle className="size-4" />
            <Send className="size-4" />
          </div>
        </div>
      )}
      {variant === "checklist" && (
        <div className="flex h-full flex-col bg-white p-5 text-night">
          <p className="text-[0.72rem] font-semibold tracking-wider text-brand uppercase">This month</p>
          <ul className="mt-3 space-y-2 text-[0.82rem]">
            {["Content plan approved", "12 posts designed", "4 Reels edited", "Report scheduled"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
      {variant === "insight" && (
        <div className="flex h-full flex-col justify-between bg-cloud p-5 text-night">
          <div className="flex items-center justify-between">
            <p className="text-[0.72rem] font-semibold tracking-wider text-brand uppercase">Monthly report</p>
            <TrendingUp className="size-4 text-brand" />
          </div>
          <div className="flex h-20 items-end gap-1.5">
            {[35, 50, 42, 60, 55, 72, 80].map((h, i) => (
              <span key={i} className={cn("flex-1 rounded-t-md", i === 6 ? "bg-brand" : "bg-brand/25")} style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="text-[0.7rem] text-muted">Illustrative chart</p>
        </div>
      )}
      {variant === "carousel" && (
        <div className="relative flex h-full flex-col justify-between bg-brand-soft p-5 text-night">
          <p className="text-[0.72rem] font-semibold tracking-wider text-brand uppercase">Carousel · 1/5</p>
          <p className="font-display text-[1.25rem] leading-tight font-extrabold">How often should you post?</p>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={cn("h-1.5 flex-1 rounded-full", i === 0 ? "bg-brand" : "bg-brand/20")} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
