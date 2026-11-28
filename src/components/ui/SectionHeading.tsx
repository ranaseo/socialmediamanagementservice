import { cn } from "@/lib/utils";
import { PillTag } from "./PillTag";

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
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&_p]:mx-auto", className)}>
      {eyebrow && (
        <p>
          <PillTag dark={dark}>{eyebrow}</PillTag>
        </p>
      )}
      <Tag className={cn("mt-4 text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.04em] sm:text-[2.75rem] lg:text-[3.25rem]", dark ? "text-white" : "text-night")}>
        {title}
      </Tag>
      {intro && <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-cloud/80" : "text-muted")}>{intro}</p>}
    </div>
  );
}
