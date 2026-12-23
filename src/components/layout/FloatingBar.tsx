"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BriefcaseBusiness, CircleDollarSign, Menu, Puzzle, X } from "lucide-react";
import { floatingNav, moreNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

const icons = { "/portfolio": BriefcaseBusiness, "/services": Puzzle, "/pricing": CircleDollarSign };

const itemClass =
  "flex w-full flex-col items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition-colors hover:text-lime md:min-h-12 md:py-0 md:text-[0.97rem]";

/**
 * Quick menu fixed to the bottom of the screen: a floating bar from `md` up,
 * a full-width tab bar with a raised contact button on phones.
 */
export function FloatingBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);

  // Close the panel on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      moreRef.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const renderLink = ({ label, href }: (typeof floatingNav)[number]) => {
    const Icon = icons[href];
    return (
      <li key={href}>
        <Link href={href} aria-current={isActive(href) ? "page" : undefined} className={cn(itemClass, isActive(href) && "text-lime")}>
          <Icon className="size-5 md:hidden" strokeWidth={1.75} aria-hidden="true" />
          {label}
        </Link>
      </li>
    );
  };

  return (
    <nav
      ref={barRef}
      aria-label="Quick menu"
      className="on-dark fixed inset-x-0 bottom-0 z-40 text-white md:inset-x-auto md:bottom-5 md:left-1/2 md:w-[712px] md:-translate-x-1/2"
    >
      <ul
        id="quick-menu-more"
        hidden={!open}
        className="absolute right-3 bottom-full mb-3 w-56 rounded-2xl border border-white/10 bg-night p-2 shadow-[0_12px_32px_rgba(20,24,43,0.28)] md:right-0"
      >
        {moreNav.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-xl px-4 text-[0.94rem] font-medium transition-colors hover:bg-white/10",
                isActive(l.href) && "text-lime",
              )}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      <ul className="grid grid-cols-[1fr_1fr_76px_1fr_1fr] items-center rounded-t-2xl border-t-2 border-lime bg-night px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_8px_28px_rgba(20,24,43,0.28)] md:grid-cols-[1fr_1fr_168px_1fr_1fr] md:rounded-2xl md:p-2">
        {floatingNav.slice(0, 2).map(renderLink)}
        <li className="flex justify-center">
          <Link
            href="/contact"
            data-track="consultation_click"
            className="group -mt-9 flex size-16 items-center justify-center rounded-[20px] bg-lime text-night ring-[5px] ring-paper transition-colors hover:bg-lime-deep md:mt-0 md:h-14 md:w-full md:gap-2.5 md:rounded-xl md:ring-0"
          >
            <svg viewBox="0 0 24 24" className="size-7 md:hidden" aria-hidden="true">
              <path d="M12 2.5a9.5 9.5 0 1 1-4.6 17.8L3 21.5l1.2-4.4A9.5 9.5 0 0 1 12 2.5Z" fill="currentColor" />
              <path d="M8.3 13.2a4.4 4.4 0 0 0 7.4 0" fill="none" stroke="var(--brand-lime)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="sr-only font-semibold md:not-sr-only">Let&apos;s talk</span>
            <ArrowRight className="hidden size-5 transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
          </Link>
        </li>
        {floatingNav.slice(2).map(renderLink)}
        <li>
          <button
            ref={moreRef}
            type="button"
            aria-expanded={open}
            aria-controls="quick-menu-more"
            onClick={() => setOpen((o) => !o)}
            className={cn(itemClass, "cursor-pointer", open && "text-lime")}
          >
            {open ? <X className="size-5 md:hidden" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="size-5 md:hidden" strokeWidth={1.75} aria-hidden="true" />}
            More
          </button>
        </li>
      </ul>
    </nav>
  );
}
