import { cn } from "@/lib/utils";

/** Section label: small dot + text, as a soft lime pill. */
export function PillTag({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium",
        dark ? "bg-white/10 text-lime" : "bg-brand-soft text-night",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dark ? "bg-lime" : "bg-night")} aria-hidden="true" />
      {children}
    </span>
  );
}
