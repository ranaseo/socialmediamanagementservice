import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Harbour Wave mark in the lime brand.
 * reversed (dark grounds): lime bubble, wave cut out, blue sun.
 * default (light grounds): ink bubble with lime wave and sun.
 */
export function LogoMark({ className = "size-10", reversed = false }: { className?: string; reversed?: boolean }) {
  const bubble = "M22 16h56a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H46L28 92V78h-6A14 14 0 0 1 8 64V30a14 14 0 0 1 14-14z";
  const wave = "M14 58q8-8 16 0t16 0 16 0 16 0 16 0";
  if (reversed) {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <defs>
          <mask id="hw-mask-r">
            <rect width="100" height="100" fill="#fff" />
            <path d={wave} fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
          </mask>
        </defs>
        <path d={bubble} fill="#D2E823" mask="url(#hw-mask-r)" />
        <circle cx="64" cy="38" r="9" fill="#2A3FBF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d={bubble} fill="#14182B" />
      <path d={wave} fill="none" stroke="#D2E823" strokeWidth="6" strokeLinecap="round" />
      <circle cx="64" cy="38" r="9" fill="#D2E823" />
    </svg>
  );
}

export function Logo({ reversed = false, className }: { reversed?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="Social Media Management Service, home">
      <LogoMark className="size-9 shrink-0" reversed={reversed} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1rem] font-semibold tracking-tight", reversed ? "text-white" : "text-night")}>Social Media Management</span>
        <span className={cn("mt-1 text-[0.75rem] font-medium", reversed ? "text-lime" : "text-muted")}>service.com.au</span>
      </span>
    </Link>
  );
}
