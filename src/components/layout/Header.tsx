"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import type { NavItem } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function Header({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  // Once scrolled, the floating pill docks into a solid full-width bar so page content never shows around it.
  const docked = scrolled && !mobileOpen;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn("sticky top-0 z-50 px-3 pt-3 transition-colors duration-300 sm:px-4 sm:pt-4", mobileOpen && "bg-paper")}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[64px] bg-night shadow-[0_8px_24px_rgba(20,24,43,0.18)] transition-transform duration-300",
          docked ? "translate-y-0" : "invisible -translate-y-[calc(100%+32px)]",
        )}
        aria-hidden="true"
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-night focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div
        ref={navRef}
        className={cn(
          "on-dark relative mx-auto flex h-[64px] max-w-[1180px] items-center justify-between gap-6 rounded-full bg-night pr-2 pl-5 text-white transition-transform duration-300 sm:pl-6",
          docked && "-translate-y-3 sm:-translate-y-4",
        )}
      >
        <Logo reversed />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.children ? (
                <li key={item.href} className="relative" onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-controls={`menu-${item.label}`}
                    onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.94rem] font-medium transition-colors hover:text-lime",
                      isActive(item.href) ? "text-lime" : "text-white/85",
                    )}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform", openMenu === item.label && "rotate-180")} aria-hidden="true" />
                  </button>
                  <div
                    id={`menu-${item.label}`}
                    className={cn(
                      "absolute top-full left-1/2 w-[min(760px,90vw)] -translate-x-1/2 pt-3 transition-colors duration-200",
                      openMenu === item.label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                    )}
                  >
                    <div className="rounded-[20px] border border-line bg-white p-3 text-night shadow-[0_12px_32px_rgba(20,24,43,0.12)]">
                      <ul className="grid grid-cols-2 gap-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className="block rounded-xl px-4 py-3 transition-colors hover:bg-cloud focus-visible:bg-cloud">
                              <span className="block text-[0.94rem] font-semibold text-night">{child.label}</span>
                              <span className="mt-0.5 line-clamp-1 block text-[0.82rem] text-muted">{child.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={item.href} className="mt-2 flex items-center justify-between rounded-xl bg-cloud px-4 py-3 text-sm font-semibold text-night hover:bg-cloud-deep">
                        View all {item.label.toLowerCase()}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[0.94rem] font-medium transition-colors hover:text-lime",
                      isActive(item.href) ? "text-lime" : "text-white/85",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            data-track="consultation_click"
            className="hidden min-h-12 items-center rounded-full bg-lime px-6 text-sm font-semibold text-night transition-colors hover:bg-lime-deep sm:inline-flex"
          >
            Free consultation
          </Link>
          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-full bg-lime text-night lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto bg-paper sm:top-[80px] lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-line">
            {nav.map((item) =>
              item.children ? (
                <li key={item.href}>
                  <details className="group py-1">
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between text-lg font-semibold text-night">
                      {item.label}
                      <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="grid gap-1 pb-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block rounded-lg px-3 py-2.5 text-[0.98rem] text-muted hover:bg-cloud hover:text-night">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={item.href} className="block rounded-lg px-3 py-2.5 font-semibold text-night underline">
                          All {item.label.toLowerCase()}
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-14 items-center text-lg font-semibold text-night">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link href="/contact" className="flex min-h-14 items-center text-lg font-semibold text-night">
                Contact
              </Link>
            </li>
          </ul>
          <Link
            href="/contact"
            data-track="consultation_click"
            className="mt-6 flex min-h-13 items-center justify-center rounded-full bg-night px-6 py-3.5 font-medium text-white"
          >
            Get a free consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
