import { cn } from "@/lib/utils";

export function PillTag({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.8rem] font-semibold",
        dark ? "bg-white/10 text-cloud ring-1 ring-white/15" : "bg-white text-night ring-1 ring-line",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-clay" aria-hidden="true" />
      {children}
    </span>
  );
}
