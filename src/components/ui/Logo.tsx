import Link from "next/link";
import { cn } from "@/lib/utils";

/** Harbour Wave mark: speech bubble with a harbour wave and a Clay sun. */
export function LogoMark({ className = "size-10", reversed = false }: { className?: string; reversed?: boolean }) {
  const id = reversed ? "hw-mask-r" : "hw-mask";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <mask id={id}>
          <rect width="100" height="100" fill="#fff" />
          <path d="M14 58q8-8 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d="M22 16h56a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H46L28 92V78h-6A14 14 0 0 1 8 64V30a14 14 0 0 1 14-14z"
        fill={reversed ? "#F0EEE9" : "#2A3FBF"}
        mask={`url(#${id})`}
      />
      <circle cx="64" cy="38" r="9" fill="#B88E76" />
    </svg>
  );
}

export function Logo({ reversed = false, className }: { reversed?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Social Media Management Service, home">
      <LogoMark className="size-10 shrink-0 transition-transform duration-300 group-hover:-rotate-3" reversed={reversed} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.02rem] font-extrabold tracking-tight", reversed ? "text-white" : "text-brand")}>
          Social Media Management
        </span>
        <span className={cn("mt-1 text-[0.78rem] font-medium", reversed ? "text-cloud/80" : "text-night")}>service.com.au</span>
      </span>
    </Link>
  );
}
