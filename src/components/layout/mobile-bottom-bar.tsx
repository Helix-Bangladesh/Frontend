"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Home, LayoutGrid, Search, ShoppingCart, User } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useCartStore } from "@/store/cart.store";
import { cn } from "@/lib/utils";
import { MobileMenu } from "@/components/layout/mobile-menu";
import {
  CART_ADD_ANIMATION_EVENT,
  type CartAddAnimationDetail,
} from "@/lib/cart-add-interaction";

/** Event the navbar listens for, so this bar can open the search without sharing state. */
export const OPEN_SEARCH_EVENT = "toocki:open-search";

const itemClass =
  "flex h-full min-w-0 flex-col items-center justify-center gap-0.5 text-[9px] font-medium uppercase tracking-[0.04em] text-ink no-underline";
const iconClass = "h-4 w-4 shrink-0 stroke-[1.8]";
const dockShapePath =
  "M25.5 0.5H130.5C151.5 0.5 151.5 23.5 177.5 23.5C203.5 23.5 203.5 0.5 224.5 0.5H329.5A24.5 24.5 0 0 1 354 25A24.5 24.5 0 0 1 329.5 49.5H25.5A24.5 24.5 0 0 1 1 25A24.5 24.5 0 0 1 25.5 0.5Z";

/** The same dock silhouette as a CSS mask, so the glass blur is clipped to it. */
const dockGlassMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 355 50" preserveAspectRatio="none"><path d="${dockShapePath}" fill="#000"/></svg>`,
)}")`;

const dockGlassMaskStyle = {
  WebkitMaskImage: dockGlassMask,
  maskImage: dockGlassMask,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskPosition: "center",
  maskPosition: "center",
} as const;

type CartFlight = CartAddAnimationDetail & { id: number };

function CartAddFlight({
  flight,
  target,
  onComplete,
}: {
  flight: CartFlight;
  target: RefObject<HTMLButtonElement | null>;
  onComplete: (id: number) => void;
}) {
  const flightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete(flight.id);
      return;
    }

    const targetRect = target.current?.getBoundingClientRect();
    const element = flightRef.current;
    if (!targetRect || !element) {
      onComplete(flight.id);
      return;
    }

    const targetX = targetRect.left + targetRect.width / 2 - flight.x;
    const targetY = targetRect.top + targetRect.height / 2 - flight.y;
    const animation = element.animate(
      [
        {
          transform: "translate(-50%, -50%) scale(1) rotate(0deg)",
          opacity: 1,
          offset: 0,
        },
        {
          transform: `translate(calc(-50% + ${targetX * 0.58}px), calc(-50% + ${targetY * 0.58 - 30}px)) scale(0.72) rotate(-10deg)`,
          opacity: 1,
          offset: 0.58,
        },
        {
          transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0.25) rotate(12deg)`,
          opacity: 0.2,
          offset: 1,
        },
      ],
      { duration: 680, easing: "cubic-bezier(0.22, 0.75, 0.28, 1)", fill: "forwards" },
    );
    animation.onfinish = () => onComplete(flight.id);
    return () => animation.cancel();
  }, [flight, onComplete, target]);

  return (
    <span
      ref={flightRef}
      aria-hidden="true"
      className="pointer-events-none fixed z-[60] flex h-8 w-8 items-center justify-center rounded-full border border-accent/20 bg-white text-accent shadow-lg"
      style={{ left: flight.x, top: flight.y }}
    >
      <ShoppingCart className="h-4 w-4" />
    </span>
  );
}


/** Floating phone navigation dock; hidden from tablet width up. */
export function MobileBottomBar() {
  const pathname = usePathname();
  const toggleCart = useCartStore((state) => state.toggleCart);
  const totalItems = useCartStore((state) => state.totalItems());
  const [flights, setFlights] = useState<CartFlight[]>([]);
  const [cartImpact, setCartImpact] = useState(0);
  const nextFlightId = useRef(0);
  const dockCartButton = useRef<HTMLButtonElement>(null);
  const { isAuthenticated, _ready } = useAuthStore();
  const cartCount = _ready ? totalItems : 0;

  const accountHref = _ready && isAuthenticated ? "/profile" : "/login";
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const tone = (href: string) => (active(href) ? "font-semibold text-ink" : "text-ink");

  useEffect(() => {
    const onCartAdd = (event: Event) => {
      const { detail } = event as CustomEvent<CartAddAnimationDetail>;
      setFlights((current) => [...current, { ...detail, id: nextFlightId.current++ }]);
    };
    window.addEventListener(CART_ADD_ANIMATION_EVENT, onCartAdd);
    return () => window.removeEventListener(CART_ADD_ANIMATION_EVENT, onCartAdd);
  }, []);

  const handleFlightComplete = useCallback((id: number) => {
    setFlights((current) => current.filter((flight) => flight.id !== id));
    setCartImpact((impact) => impact + 1);
  }, []);

  return (
    <>
      {flights.map((flight) => (
        <CartAddFlight
          key={flight.id}
          flight={flight}
          target={dockCartButton}
          onComplete={handleFlightComplete}
        />
      ))}
      <nav
        aria-label="Quick navigation"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-[100px] md:hidden"
      >
        <div className="pointer-events-auto absolute inset-x-2.5 bottom-[max(8px,env(safe-area-inset-bottom))] h-[50px]">
          <div aria-hidden="true" className="mobile-dock-glass pointer-events-none absolute inset-0" style={dockGlassMaskStyle} />
          <svg
            aria-hidden="true"
            viewBox="0 0 355 50"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.16)]"
          >
            <defs>
              <clipPath id="dock-glass-clip">
                <path d={dockShapePath} />
              </clipPath>
              <linearGradient id="dock-glass-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.76)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.5)" />
              </linearGradient>
            </defs>
            <g clipPath="url(#dock-glass-clip)">
              <rect width="355" height="50" fill="url(#dock-glass-fill)" />
            </g>
            <g clipPath="url(#dock-glass-clip)">
              <rect x="0" y="0" width="355" height="1" fill="rgba(255,255,255,0.85)" />
            </g>
            <path
              d={dockShapePath}
              fill="none"
              stroke="rgba(232,232,229,0.95)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute inset-0 grid grid-cols-5">
            <Link href="/" className={cn(itemClass, tone("/"))}>
              <Home className={iconClass} aria-hidden="true" />
              Home
            </Link>
            <MobileMenu
              trigger={(openMenu) => (
                <button type="button" onClick={openMenu} aria-label="Open menu" className={itemClass}>
                  <LayoutGrid className={iconClass} aria-hidden="true" />
                  Menu
                </button>
              )}
            />
            <div className="relative flex h-full min-w-0 flex-col items-center justify-end pb-[5px]">
              <button
                key={cartImpact}
                type="button"
                ref={dockCartButton}
                onClick={toggleCart}
                aria-label={`Cart, ${cartCount} items`}
                className={cn(
                  "absolute left-1/2 top-[-26px] flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/75 bg-white/35 text-ink shadow-[0_3px_14px_rgba(22,22,22,0.16)] backdrop-blur-xl backdrop-saturate-150",
                  cartImpact > 0 && "animate-cart-impact motion-reduce:animate-none",
                )}
              >
                <ShoppingCart className="h-[17px] w-[17px] stroke-[1.8]" aria-hidden="true" />
                <span
                  key={cartCount}
                  className="absolute right-0 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-0.5 text-[9px] font-semibold text-white shadow-sm animate-cart-count-pop motion-reduce:animate-none"
                >
                  {cartCount}
                </span>
              </button>
              <span className="text-[9px] font-medium uppercase tracking-[0.04em] text-ink">Cart</span>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
              className={itemClass}
            >
              <Search className={iconClass} aria-hidden="true" />
              Search
            </button>
            <Link href={accountHref} className={cn(itemClass, tone(accountHref))}>
              <User className={iconClass} aria-hidden="true" />
              Account
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
