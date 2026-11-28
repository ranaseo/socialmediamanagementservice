import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className,
  dark = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow", dark && "text-clay-soft")}>
          <span className="inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag className={cn("mt-4 text-[2rem] leading-[1.08] font-extrabold sm:text-[2.6rem] lg:text-[3rem]", dark ? "text-white" : "text-night")}>
        {title}
      </Tag>
      {intro && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-cloud/80" : "text-muted")}>{intro}</p>}
    </div>
  );
}
