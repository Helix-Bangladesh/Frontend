"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { Bell, Heart, ShoppingCart } from "lucide-react";
import { ProductImage } from "@/components/common/product-image";
import { getProductAvailability } from "@/lib/pre-order";
import { getCartAddOptions } from "@/lib/cart-add-interaction";
import { productShortName } from "@/lib/product-name";
import { requestRestockNotify } from "@/lib/restock-notify";
import { productPath } from "@/lib/product-path";
import { firstRenderableImageSrc } from "@/lib/safe-image-src";
import { cn, formatPrice } from "@/lib/utils";
import { getCartItemType, useCartStore } from "@/store/cart.store";
import { useAuthStore } from "@/store/auth.store";
import { useToastStore } from "@/store/toast.store";
import { useWishlistStore } from "@/store/wishlist.store";
import type { Product } from "@/types/product";

/**
 * The one product card used across the storefront, laid out like the reference
 * card: a white, shadowed card with a big picture panel (discount pill, wishlist
 * heart), the product name, a dotted rule, then price on the left and a round
 * black cart button on the right.
 *
 * Text sizes use container queries, so the same card reads well both in a narrow
 * 3-across phone grid and in a wide carousel.
 */
const cardClass =
  "@container group relative block w-[185px] shrink-0 snap-start overflow-hidden rounded-[8px] border border-[#ebebe9] bg-white no-underline transition-colors duration-300 hover:border-[#d6d6d2] sm:w-[236px]";

export function HomeCard({ product, className }: { product: Product; className?: string }) {
  const name = productShortName(product);
  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const percentOff = hasDiscount ? Math.round((1 - product.price / (product.compareAtPrice as number)) * 100) : 0;
  const showDiscountBadge = percentOff >= 5;
  const preOrder = product.availabilityMode === "pre_order";
  const soldOut = !preOrder && product.stock <= 0;
  const fewLeft = !preOrder && product.stock > 0 && product.stock <= 5;
  const availability = getProductAvailability(product);
  const itemType = getCartItemType(product);
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();
  const { isAuthenticated, _ready } = useAuthStore();
  const addToast = useToastStore((s) => s.addToast);
  const wishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isTogglingWishlist = useWishlistStore((s) => s.isToggling === product.id);

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    addItem({ ...product, itemType }, 1, getCartAddOptions(event.currentTarget));
  };

  const handleNotifyMe = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const added = requestRestockNotify(product.id);
    addToast(
      added ? `We'll notify you when ${name} is back in stock` : `You're already on the list for ${name}`,
      "info",
    );
  };

  const handleWishlist = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!_ready || isTogglingWishlist) return;

    if (!isAuthenticated) {
      addToast("Please sign in to use your wishlist", "info");
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    try {
      const nextState = await toggleWishlist(product.id, itemType);
      addToast(nextState ? `${name} added to wishlist` : "Removed from wishlist", "info");
    } catch {
      addToast("Could not update wishlist. Please try again.", "error");
    }
  };

  return (
    <div className={cn(cardClass, className)}>
      <Link
        href={productPath(product)}
        className="absolute inset-0 z-10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
        aria-label={`View ${name}`}
      />
      <div className="p-2 @min-[160px]:p-2.5">
        <div className="relative aspect-square overflow-hidden rounded-[6px] bg-[#f4f4f2]">
          <ProductImage
            src={firstRenderableImageSrc(product.images?.[0])}
            alt={name}
            fill
            sizes="236px"
            className={cn(
              "object-contain p-2 mix-blend-multiply transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.05] @min-[160px]:p-2.5",
              // Sold-out (or no-longer-orderable pre-order) products read as black and white.
              !availability.isAvailable && "grayscale",
            )}
            fallbackId={product.id}
            deliveryPreset="productCard"
          />
          {showDiscountBadge ? (
            <span className="absolute left-2 top-2 z-20 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold leading-none text-white shadow-sm @min-[160px]:px-3 @min-[160px]:py-1.5 @min-[160px]:text-xs">
              -{percentOff}%
            </span>
          ) : null}
          <button
            type="button"
            onClick={(event) => void handleWishlist(event)}
            disabled={isTogglingWishlist}
            aria-label={wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            aria-pressed={wishlisted}
            className={cn(
              "absolute right-1.5 top-1.5 z-20 grid h-8 w-8 place-items-center rounded-full text-ink/80 transition-colors hover:text-accent disabled:cursor-wait disabled:opacity-70",
              wishlisted && "text-accent",
            )}
          >
            <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} aria-hidden="true" />
          </button>
          {soldOut ? (
            <span className="absolute inset-x-0 bottom-0 z-20 bg-ink/80 py-1 text-center text-[10px] font-semibold text-white @min-[160px]:text-xs">
              Out of stock
            </span>
          ) : null}
        </div>

        <div className="px-0.5 pb-0.5 pt-2.5 @min-[160px]:pt-3">
          <p className="line-clamp-2 min-h-[2.2rem] text-left text-[13.5px] font-semibold leading-snug text-ink @min-[160px]:min-h-[2.6rem] @min-[160px]:text-[15px] @min-[200px]:text-base">
            {name}
          </p>
          {fewLeft ? (
            <p className="mt-0.5 text-[10px] font-medium text-[#b45309] @min-[160px]:text-xs">Only {product.stock} left</p>
          ) : null}

          <div className="mt-2.5 border-t border-dotted border-ink/25" aria-hidden="true" />

          <div className="mt-2.5 flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 flex-nowrap items-baseline gap-x-1.5">
              <span className="shrink-0 text-[15px] font-bold leading-none text-ink @min-[180px]:text-[17px] @min-[200px]:text-lg @min-[220px]:text-xl">
                {formatPrice(product.price)}
              </span>
              {hasDiscount ? (
                <span className="truncate text-[11px] font-medium text-ink-muted line-through @min-[180px]:text-xs @min-[220px]:text-[13px]">
                  {formatPrice(product.compareAtPrice as number)}
                </span>
              ) : null}
            </div>
            {soldOut ? null : (
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!availability.isAvailable}
                aria-label={`${availability.ctaLabel}: ${name}`}
                title={availability.ctaLabel}
                className={cn(
                  "relative z-20 grid h-9 w-9 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors active:scale-95 @min-[180px]:h-10 @min-[180px]:w-10 @min-[200px]:h-11 @min-[200px]:w-11",
                  availability.isAvailable
                    ? "border-ink/80 text-ink hover:border-ink hover:bg-ink hover:text-white"
                    : "cursor-not-allowed border-border bg-[#f4f4f2] text-ink-muted",
                )}
              >
                <ShoppingCart
                  aria-hidden="true"
                  className="h-4 w-4 @min-[180px]:h-[18px] @min-[180px]:w-[18px] @min-[200px]:h-5 @min-[200px]:w-5"
                />
              </button>
            )}
          </div>
          {soldOut ? (
            <button
              type="button"
              onClick={handleNotifyMe}
              className="relative z-20 mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-ink/10 bg-[#f6f6f4] px-3 text-[12px] font-medium text-ink-soft transition-colors hover:border-ink/20 hover:bg-white hover:text-ink @min-[160px]:text-[13px]"
            >
              <Bell aria-hidden="true" className="h-4 w-4" />
              Notify me
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
