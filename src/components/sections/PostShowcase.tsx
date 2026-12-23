import Image from "next/image";
import { cn } from "@/lib/utils";

/* Original example designs in public/posts, not client work. Neighbours contrast in colour, and the ones also shown in the phone come last. */
const posts = ["clinic", "burger", "real-estate", "beauty", "plumbing", "retail", "gym", "pets", "cafe", "accounting", "cleaning", "bakery"];

/* Full-screen posts shown in the phone, one after the other. The count must match the `story` keyframes. */
const stories = ["bakery", "cafe", "cleaning", "pets"];
const STORY_SECONDS = 4;

function Phone() {
  return (
    <div className="relative z-10 w-[216px] rounded-[40px] bg-night p-[7px] shadow-[0_24px_60px_rgba(20,24,43,0.35)] ring-1 ring-night/30 sm:w-[302px] sm:rounded-[54px] sm:p-2.5">
      <div className="relative aspect-[282/584] overflow-hidden rounded-[33px] bg-night sm:rounded-[44px]">
        {stories.map((name, i) => (
          <Image
            key={name}
            src={`/posts/story-${name}.webp`}
            alt=""
            fill
            sizes="(min-width: 640px) 282px, 202px"
            loading="eager"
            className={cn("animate-story object-cover", i > 0 && "opacity-0")}
            /* Negative delays start each post partway through the loop, so the first one is showing at 0s */
            style={{ animationDelay: `${(i - stories.length) * STORY_SECONDS}s` }}
          />
        ))}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-3 text-[0.6875rem] font-semibold text-white sm:px-7 sm:pt-4 sm:text-[0.8125rem]">
          <span className="tabular-nums">9:41</span>
          <span className="h-[18px] w-14 rounded-full bg-black sm:h-6 sm:w-20" />
          <svg viewBox="0 0 42 12" className="h-2.5 fill-current sm:h-3">
            <path d="M0 8h2.5v4H0zM4 5.5h2.5V12H4zM8 3h2.5v9H8zM12 0h2.5v12H12z" />
            <rect x="21" y="1" width="18" height="10" rx="3" />
            <rect x="40" y="4" width="1.5" height="4" rx=".75" />
          </svg>
        </div>
        <span className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/80" />
      </div>
    </div>
  );
}

/** A strip of example posts drifting behind a phone. Decorative, so hidden from assistive tech. */
export function PostShowcase() {
  return (
    <div className="relative mt-14 pb-16 sm:pb-20">
      <div className="group relative flex justify-center" aria-hidden="true">
        <div className="absolute top-1/2 left-0 flex w-max -translate-y-1/2">
          {/* The list is repeated once, so shifting the track by half its width loops without a jump */}
          <div className="flex animate-post-strip group-hover:[animation-play-state:paused]">
            {[...posts, ...posts].map((name, i) => (
              <div key={i} className="relative mr-4 aspect-[4/5] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:w-[296px]">
                <Image src={`/posts/${name}.webp`} alt="" fill sizes="(min-width: 640px) 296px, 240px" loading="eager" fetchPriority="low" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <Phone />
      </div>
      <p className="mt-8 px-5 text-center text-sm text-muted">Sample designs we made to show our style. They are not client work.</p>
    </div>
  );
}
