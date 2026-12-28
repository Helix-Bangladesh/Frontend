"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarClock, ChevronDown, LayoutGrid, Search, ShieldCheck, ShoppingCart, Truck, User } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { OPEN_SEARCH_EVENT } from "@/components/layout/mobile-bottom-bar";
import { NavigationItem } from "@/components/layout/navigation-item";
import { UserMenu } from "@/components/layout/user-menu";
import { SearchModal } from "@/components/search/search-modal";
import { PRIMARY_NAV } from "@/constants/navigation";
import { categoryHref } from "@/constants/toocki";
import { useCategories, categoryImageSrc } from "@/hooks/use-categories";
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll";
import { useProducts } from "@/hooks/use-products";
import { isActiveNavPath, navLinkClass } from "@/lib/nav-active";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import { useCartStore } from "@/store/cart.store";

/** Header labels: quiet ink, deepening under the cursor. */
const barLabelClass = "text-[13px]! font-medium! normal-case! tracking-[-0.01em]! duration-200 hover:text-ink!";

const iconClass =
  "liquid-control relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06]";
const badgeClass =
  "absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white shadow-sm";

const QUICK_LINKS = [
  { label: "All products", href: "/shop", icon: <LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" /> },
  { label: "Pre-order", href: "/pre-order", icon: <CalendarClock className="h-[18px] w-[18px]" aria-hidden="true" /> },
  { label: "Track order", href: "/track-order", icon: <Truck className="h-[18px] w-[18px]" aria-hidden="true" /> },
  {
    label: "Warranty Registration",
    href: "/warranty-registration",
    icon: <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />,
  },
];

/**
 * "Shop All": a white panel under the header card with one tile per category
 * (picture, name, product count) and a quick-links column on the right.
 */
function ShopMenu({ label, href }: { label: string; href: string }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const { categories } = useCategories();
  const { data } = useProducts({ limit: "100" });

  const counts = new Map<string, number>();
  for (const product of data?.products ?? []) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const close = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(false);
  };
  // A short grace period, so a slanted move towards the menu does not shut it.
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 200);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const isActive = isActiveNavPath(pathname, href);

  return (
    <div onMouseEnter={show} onMouseLeave={closeSoon} onKeyDown={(event) => event.key === "Escape" && close()}>
      {/* As tall as the card, so the cursor can travel down into the menu. */}
      <div className="flex h-[68px] items-center gap-1">
        <Link
          href={href}
          onClick={close}
          className={cn(navLinkClass(isActive), barLabelClass, !isActive && "text-ink-soft!", open && "text-ink!")}
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={(event) => (event.detail === 0 && open ? close() : show())}
          aria-expanded={open}
          aria-label="Show categories"
          className={cn("transition-colors hover:text-accent", open && "text-accent")}
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
      {open ? (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-50 grid grid-cols-[minmax(0,1fr)_220px] gap-8 rounded-[20px] border border-border bg-white px-7 pb-7 pt-6 shadow-[0_24px_60px_rgba(15,17,22,0.16)] transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 xl:grid-cols-4">
            {categories.map((category) => {
              const count = counts.get(category.slug) ?? 0;
              return (
                <li key={category.slug} className="min-w-0">
                  <Link
                    href={categoryHref(category.slug)}
                    onClick={close}
                    className="group flex items-center gap-3 rounded-[14px] p-2.5 no-underline transition-colors hover:bg-[#f6f6f4]"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#f4f4f2]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={categoryImageSrc(category)}
                        alt=""
                        className="h-[88%] w-[88%] object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-semibold text-ink transition-colors group-hover:text-accent">
                        {category.label}
                      </span>
                      <span className="block text-xs text-ink-muted">
                        {count} {count === 1 ? "product" : "products"}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="border-l border-border pl-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">Quick links</p>
            <ul className="mt-4 space-y-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex items-center gap-3 rounded-[10px] px-2 py-2.5 text-[15px] text-ink-soft no-underline transition-colors hover:bg-[#f6f6f4] hover:text-accent"
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const open = () => setSearchOpen(true);
    window.addEventListener(OPEN_SEARCH_EVENT, open);
    return () => window.removeEventListener(OPEN_SEARCH_EVENT, open);
  }, []);
  const pathname = usePathname();
  const hidden = useHideOnScroll();
  const { toggleCart, totalItems } = useCartStore();
  const { isAuthenticated, _ready } = useAuthStore();
  const cartCount = _ready ? totalItems() : 0;

  return (
    <>
      {/* Floating glass header: sticks near the top, slides away on the way down and
          returns on the way up. It stays put while one of its menus is open or the
          keyboard is on one of its controls. */}
      <header
        className={cn(
          "sticky top-0 z-[70] px-3 pt-2 transition-transform duration-150 ease-out motion-reduce:transition-none lg:px-6 lg:pt-3",
          hidden && "-translate-y-[calc(100%+12px)] has-[[aria-expanded=true]]:translate-y-0 has-[:focus-visible]:translate-y-0",
        )}
      >
        <div className="liquid-glass relative mx-auto flex h-14 max-w-[1360px] items-center justify-between rounded-[14px] px-1.5 lg:h-16 lg:rounded-[16px] lg:px-3">
          <div className="lg:hidden">
            <MobileMenu />
          </div>
          <BrandLogo size="header" className="max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2" />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-11">
            {PRIMARY_NAV.map((entry) => {
              if (entry.kind === "mega") return <ShopMenu key={entry.id} label={entry.label} href={entry.href} />;
              const href = entry.kind === "link" ? entry.href : undefined;
              const active = isActiveNavPath(pathname, href);
              return (
                <NavigationItem
                  key={entry.id}
                  label={entry.label}
                  href={href}
                  comingSoon={entry.kind === "soon"}
                  active={active}
                  className={cn(navLinkClass(active), barLabelClass, !active && "text-ink-soft!")}
                />
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5">
            <button type="button" onClick={() => setSearchOpen(true)} className={iconClass} aria-label="Search">
              <Search className="h-[20px] w-[20px]" />
            </button>
            <div className="hidden lg:block">
              {_ready && isAuthenticated ? (
                <UserMenu />
              ) : (
                <Link href="/login" className={iconClass} aria-label="Sign in">
                  <User className="h-[20px] w-[20px]" />
                </Link>
              )}
            </div>
            <button type="button" onClick={toggleCart} className={cn(iconClass, "hidden md:flex")} aria-label="Cart">
              <ShoppingCart className="h-[20px] w-[20px]" />
              {cartCount > 0 ? <span className={badgeClass}>{cartCount}</span> : null}
            </button>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
