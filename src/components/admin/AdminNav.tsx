"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { signOut } from "@/app/admin/actions";
import { LogoMark } from "@/components/ui/Logo";
import { sectionGroups, sections } from "@/lib/cms/schema";
import { cn } from "@/lib/utils";

export function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const linkClass = (active: boolean) =>
    cn("flex min-h-10 items-center rounded-lg px-3 text-[0.95rem] transition-colors", active ? "bg-lime font-medium text-night" : "text-white/85 hover:bg-white/10 hover:text-white");

  return (
    <div className="on-dark bg-night text-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto">
      <div className="flex h-16 items-center justify-between px-4 lg:h-20 lg:px-6">
        <Link href="/admin" className="flex items-center gap-3 font-display font-semibold">
          <LogoMark reversed className="size-8" />
          Website admin
        </Link>
        <button type="button" className="inline-flex size-11 items-center justify-center lg:hidden" aria-expanded={open} aria-controls="admin-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>
      <nav id="admin-menu" aria-label="Admin" className={cn("px-3 pb-6 lg:block", !open && "hidden")}>
        <Link href="/admin" className={linkClass(pathname === "/admin")} onClick={() => setOpen(false)}>
          Overview
        </Link>
        {sectionGroups.map((group) => (
          <div key={group} className="mt-5">
            <p className="px-3 pb-1 text-sm text-white/55">{group}</p>
            <ul>
              {sections
                .filter((s) => s.group === group)
                .map((s) => (
                  <li key={s.key}>
                    <Link
                      href={`/admin/${s.key}`}
                      aria-current={pathname === `/admin/${s.key}` ? "page" : undefined}
                      className={linkClass(pathname === `/admin/${s.key}`)}
                      onClick={() => setOpen(false)}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div className="mt-6 border-t border-white/15 pt-4">
          <a href="/" target="_blank" rel="noopener" className={linkClass(false)}>
            <ExternalLink className="mr-2.5 size-4" aria-hidden="true" />
            View website
          </a>
          <form action={signOut}>
            <button type="submit" className={cn(linkClass(false), "w-full cursor-pointer")}>
              <LogOut className="mr-2.5 size-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </div>
      </nav>
    </div>
  );
}
