import { ButtonLink } from "@/components/ui/Button";
import { PillTag } from "@/components/ui/PillTag";
import { PostTile } from "@/components/ui/PostTile";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import type { PlatformKey } from "@/components/ui/platform-paths";

const heroPlatforms: PlatformKey[] = ["facebook", "instagram", "linkedin", "tiktok", "pinterest", "youtube"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div className="grain absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative pt-14 pb-10 text-center sm:pt-20">
        <PillTag>Australian social media management agency</PillTag>
        <h1 className="mx-auto mt-7 max-w-5xl text-[2.6rem] leading-[1] font-extrabold tracking-[-0.045em] text-night sm:text-[4rem] lg:text-[5.2rem]">
          Social Media Management Services That Help <span className="text-brand">Australian Businesses</span> Grow
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Build a stronger online presence with professional social media management, strategic content creation and data-driven marketing designed for Australian businesses.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow track="consultation_click">
            Get a Free Consultation
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore Our Services
          </ButtonLink>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-muted">
          <ul className="flex -space-x-2" aria-label="Facebook, Instagram, LinkedIn, TikTok, Pinterest and YouTube">
            {heroPlatforms.map((p) => (
              <li key={p} className="flex size-9 items-center justify-center rounded-full bg-night text-white ring-2 ring-cloud">
                <PlatformIcon platform={p} className="size-4" />
              </li>
            ))}
          </ul>
          <span>Managing all six major platforms for businesses Australia-wide</span>
        </div>
      </div>

      {/* Collage of illustrative posts (decorative) */}
      <div className="relative mx-auto max-w-[1320px] px-4 pb-16 sm:pb-24" aria-hidden="true">
        <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-4 sm:gap-5">
          <PostTile variant="reel" className="aspect-[4/5] sm:-rotate-2" />
          <PostTile variant="tip" className="aspect-square sm:translate-y-8" />
          <PostTile variant="checklist" className="hidden aspect-square sm:block sm:-translate-y-4" />
          <PostTile variant="quote" className="hidden aspect-[4/5] sm:block sm:rotate-2" />
        </div>
      </div>
    </section>
  );
}
