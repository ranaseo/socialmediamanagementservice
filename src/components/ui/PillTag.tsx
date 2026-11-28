import { cn } from "@/lib/utils";

/** Section label: quiet text, sentence case. */
export function PillTag({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return <span className={cn("text-[0.9375rem] font-medium", dark ? "text-cloud/70" : "text-brand", className)}>{children}</span>;
}
