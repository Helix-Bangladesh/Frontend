"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CubexoLogo } from "@/components/cubexo/cubexo-logo";
import { CUBEXO_BASE_PATH, CUBEXO_NAV } from "@/constants/cubexo";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const clean = href.split("#")[0];
  if (clean === CUBEXO_BASE_PATH) {
    return pathname === clean || pathname === `${clean}/`;
  }
  return pathname === clean || pathname.startsWith(`${clean}/`);
}

export function CubexoHeader() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <CubexoLogo />

        <nav aria-label="CUBEXO HITECH" className="hidden items-center gap-7 md:flex">
          {CUBEXO_NAV.map((item) => {
            const active = isActive(pathname, item.href);
            const primary = item.label === "Register Warranty";
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-[13px] font-medium tracking-[-0.01em] no-underline transition-colors",
                  primary
                    ? "rounded-full bg-[#0a0a0a] px-4 py-2.5 text-white hover:bg-[#262626]"
                    : active
                      ? "text-[#0a0a0a]"
                      : "text-black/55 hover:text-[#0a0a0a]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="cubexo-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#0a0a0a] transition-colors hover:bg-black/[0.04] md:hidden"
        >
          {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
        </button>
      </div>

      {open ? (
        <nav
          id="cubexo-mobile-nav"
          aria-label="CUBEXO HITECH mobile"
          className="border-t border-black/[0.06] bg-white px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col">
            {CUBEXO_NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium no-underline transition-colors",
                      active ? "bg-black/[0.05] text-[#0a0a0a]" : "text-black/65 hover:bg-black/[0.03]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
