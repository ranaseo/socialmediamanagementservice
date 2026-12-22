import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light" | "lime";

const variants: Record<Variant, string> = {
  primary: "bg-night text-white hover:bg-black",
  secondary: "bg-white text-night ring-1 ring-inset ring-night/15 hover:ring-night",
  ghost: "text-night underline-offset-4 hover:underline",
  light: "bg-lime text-night hover:bg-lime-deep",
  lime: "bg-lime text-night hover:bg-lime-deep",
  "outline-light": "text-white ring-1 ring-inset ring-white/40 hover:bg-white/10",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
  track,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  /** Analytics event name fired on click (only after consent). */
  track?: string;
}) {
  return (
    <Link
      href={href}
      data-track={track}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium transition-colors duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  );
}
