"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { ShoppingCart, Sparkles } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart.store";
import { createImageKitLoader, isImageKitUrl } from "@/lib/imagekit-delivery";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import { getProductAvailability } from "@/lib/pre-order";
import { getCartAddOptions } from "@/lib/cart-add-interaction";
import { productShortName } from "@/lib/product-name";
import { productPath } from "@/lib/product-path";
import type { Product } from "@/types/product";

/** Extra metadata for bundle / combo cards (rendered only for combos). */
export interface ComboCardMeta {
  /** Image badge label, e.g. "TRAVEL KIT", "DESK SET", "CAR PACK" */
  badge?: string;
  /** Total amount saved (BDT), e.g. 350 -> "Save ৳350 when bought together" */
  savings?: number;
  /** Short included-product names, e.g. ["Power Bank", "Cable"] */
  includedItems?: string[];
  /** Bundle label, e.g. "For Travel", "For Your Desk" */
  routineTag?: string;
}

interface ProductCardProps {
  product: Product;
  onNavigate?: (product: Product) => void;
  /** Optional combo metadata - renders the extra bundle features on the card */
  combo?: ComboCardMeta;
  /** Compact image treatment used by the Featured Products homepage grid */
  compactImage?: boolean;
}

function formatCategoryLabel(category: string): string {
  return category.trim().replace(/-/g, " ").toUpperCase();
}

function formatVolumeLabel(product: Product): string {
  return (product.volume ?? product.size ?? "").trim();
}

/** "3-piece set" -> "3-PIECE SET" - bundle descriptor for the combo top row */
function comboSetLabel(product: Product): string {
  const size = (product.size ?? product.volume ?? "").trim();
  return size ? size.toUpperCase() : "BUNDLE";
}

const UI_COLORS = {
  cart: "bg-cart text-white hover:bg-cart-dark",
  newBadge: "bg-[#edf4fc] text-[#2f6bff]",
  bestBadge: "bg-[#fff3df] text-[#b76e00]",
};

const PRODUCT_CARD_IMAGEKIT_LOADER = createImageKitLoader({ preset: "productCard" });

/**
 * The stored image URLs `next/image` can actually render.
 *
 * `onError` cannot cover this: `next/image`'s default loader *throws* for a host
 * absent from `images.remotePatterns`, so the fallback chain below would never
 * run. Filtering here means a row pointing at a removed host falls through to
 * the card's placeholder. See `lib/safe-image-src.ts`.
 */
function renderableImages(product: Product): string[] {
  return (product.images ?? []).filter(isRenderableImageSrc);
}

export function ProductCard({ product, onNavigate, combo, compactImage }: ProductCardProps) {
  const availableImages = renderableImages(product);
  const [mainImgSrc, setMainImgSrc] = useState<string>(availableImages[0] ?? "");
  const [mainFailed, setMainFailed] = useState<boolean>(false);
  const [hoverFailed, setHoverFailed] = useState<boolean>(false);

  const addItem = useCartStore((s) => s.addItem);
  const itemType = product.itemType ?? (product.category === "combo" ? "combo" : "product");

  const displayCompareAt =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice
      : undefined;
  const volumeLabel = formatVolumeLabel(product);
  const availability = getProductAvailability(product);
  const cardHref = itemType === "combo" ? `/combo/${product.slug}` : productPath(product);
  const productCardImageLoader = isImageKitUrl(mainImgSrc) ? PRODUCT_CARD_IMAGEKIT_LOADER : undefined;

  const handleCardNavigate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addItem(
      {
        ...product,
        itemType,
      },
      1,
      getCartAddOptions(e.currentTarget)
    );
  };

  /* Combo-specific metadata (only for combo cards) */
  const isCombo = product.category === "combo" || !!combo;
  /**
   * The admin-selected hover image. Filtered for the same reason as the main
   * image: `next/image` throws for a host outside `images.remotePatterns`, and an
   * `onError` fallback cannot catch that. A URL equal to the visible image is
   * skipped because the crossfade would show nothing.
   */
  const storedHoverImage = product.hoverImage ?? "";
  const hoverImgSrc =
    !isCombo &&
    !hoverFailed &&
    isRenderableImageSrc(storedHoverImage) &&
    storedHoverImage !== mainImgSrc
      ? storedHoverImage
      : "";
  const productCardHoverLoader = isImageKitUrl(hoverImgSrc)
    ? PRODUCT_CARD_IMAGEKIT_LOADER
    : undefined;
  const comboSavings = isCombo
    ? combo?.savings ??
    (product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0)
    : 0;
  const comboIncludedItems =
    isCombo && combo?.includedItems && combo.includedItems.length > 0
      ? combo.includedItems
      : null;
  const comboRoutineTag = isCombo ? combo?.routineTag : undefined;
  const badgeLabel = !isCombo
    ? product.isNew || product.tag === "new"
      ? "NEW"
      : product.isBestSeller || product.tag === "best"
        ? "BEST SELLER"
        : null
    : null;
  const badgeClass =
    badgeLabel === "NEW"
      ? UI_COLORS.newBadge
      : badgeLabel === "BEST SELLER"
        ? UI_COLORS.bestBadge
        : "";

  if (!isCombo) {
    return (
      <div
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
        id={`product-card-${product.id}`}
      >
        <Link
          href={cardHref}
          onClick={handleCardNavigate}
          className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          aria-label={`View ${productShortName(product)}`}
        />
        <div
          className={`relative m-2 overflow-hidden rounded-2xl bg-[#f7f7f5] ${compactImage ? "aspect-square" : "aspect-[4/5]"
            }`}
        >
          {badgeLabel && (
            <div
              className={`pointer-events-none absolute right-3 top-3 z-30 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${badgeClass}`}
            >
              {badgeLabel}
            </div>
          )}

          {!mainFailed && mainImgSrc ? (
            <>
              <Image
                src={mainImgSrc}
                alt={productShortName(product)}
                fill
                referrerPolicy="no-referrer"
                loader={productCardImageLoader}
                sizes="(max-width: 640px) calc((100vw - 24px) / 2), (max-width: 1024px) calc((100vw - 52px) / 3), 320px"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                loading="lazy"
                onError={() => {
                  const idx = availableImages.indexOf(mainImgSrc);
                  const nextImg = idx >= 0 ? availableImages[idx + 1] : undefined;
                  if (nextImg && nextImg !== mainImgSrc) {
                    setMainImgSrc(nextImg);
                  } else {
                    setMainFailed(true);
                  }
                }}
              />
              {hoverImgSrc ? (
                <Image
                  src={hoverImgSrc}
                  alt=""
                  aria-hidden="true"
                  fill
                  referrerPolicy="no-referrer"
                  loader={productCardHoverLoader}
                  sizes="(max-width: 640px) calc((100vw - 24px) / 2), (max-width: 1024px) calc((100vw - 52px) / 3), 320px"
                  className="pointer-events-none z-10 object-cover opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
                  loading="lazy"
                  onError={() => setHoverFailed(true)}
                />
              ) : null}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-ink/[0.04]">
              <Sparkles className="h-8 w-8 text-ink-muted/40" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-accent sm:text-xs lg:text-[10px]">
              {product.brand} <span className="text-accent-light">{"\u00b7"}</span> {formatCategoryLabel(product.category)}
            </div>

            {/* Reserve two lines so the rows below line up across cards */}
            <h3 className="product-card-name line-clamp-2 min-h-[2.75em] break-words text-[14px] leading-snug text-ink sm:text-[16px]">
              {productShortName(product)}
            </h3>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold uppercase tracking-wider sm:text-xs">
              <span
                className={cn(
                  "flex items-center gap-1 text-[10px] sm:text-[11px]",
                  availability.isAvailable ? "text-success" : "text-ink-muted"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    availability.isAvailable ? "animate-stock-radar bg-success" : "bg-ink-muted"
                  )}
                />
                {availability.label}
              </span>
              {volumeLabel && (
                <>
                  <span className="text-border">|</span>
                  <span className="font-medium normal-case tracking-normal text-ink-soft">
                    {volumeLabel}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="relative z-20 mt-4 flex flex-wrap flex-row items-end justify-between gap-3 border-t border-border pt-3 max-[479px]:flex-col max-[479px]:items-stretch max-[479px]:gap-2.5">
            <div className="flex min-w-[4.5rem] flex-wrap items-baseline justify-start gap-1.5">
              {displayCompareAt && (
                <span className="whitespace-nowrap text-sm font-normal line-through text-ink-soft sm:text-base">
                  {formatPrice(displayCompareAt)}
                </span>
              )}
              <span className="whitespace-nowrap text-base font-semibold tracking-tight text-ink sm:text-xl">
                {formatPrice(product.price)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!availability.isAvailable}
              className={cn(
                "ml-auto flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-all duration-150 max-[359px]:px-2 max-[479px]:w-full sm:h-11 sm:px-5 sm:text-sm",
                !availability.isAvailable
                  ? "cursor-not-allowed bg-[#e1e1de] text-ink-muted shadow-none"
                  : UI_COLORS.cart +
                  " border border-white/25 shadow-[0_5px_14px_-8px_rgba(229,22,29,0.28)] hover:shadow-card hover:brightness-[0.98] active:scale-95"
              )}
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0 max-[359px]:h-3 max-[359px]:w-3 sm:h-5 sm:w-5" />
              <span>{availability.ctaLabel}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
      id={`product-card-${product.id}`}
    >
      <Link
        href={cardHref}
        onClick={handleCardNavigate}
        className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        aria-label={`View ${productShortName(product)}`}
      />
      {/* Image container */}
      <div
        className={`relative m-2 overflow-hidden rounded-2xl bg-[#f7f7f5] ${compactImage ? "aspect-square" : "aspect-[4/5]"
          }`}
      >
        {!mainFailed && mainImgSrc ? (
          <Image
            src={mainImgSrc}
            alt={productShortName(product)}
            fill
            referrerPolicy="no-referrer"
            loader={productCardImageLoader}
            sizes="(max-width: 640px) calc((100vw - 24px) / 2), (max-width: 1024px) calc((100vw - 52px) / 3), 420px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            loading="lazy"
            onError={() => {
              const idx = availableImages.indexOf(mainImgSrc);
              const nextImg = idx >= 0 ? availableImages[idx + 1] : undefined;
              if (nextImg && nextImg !== mainImgSrc) {
                setMainImgSrc(nextImg);
              } else {
                setMainFailed(true);
              }
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-ink/[0.04]">
            <Sparkles className="h-8 w-8 text-ink-muted/40" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
        <div>
          {/* Combo top row - bundle descriptor (left) + savings (right) */}
          {isCombo && (
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="min-w-0 truncate text-[11px] font-bold uppercase tracking-wider text-accent sm:text-xs lg:text-[10px]">
                BUNDLE · {comboSetLabel(product)}
              </span>
              {comboSavings > 0 && (
                <span className="shrink-0 whitespace-nowrap text-[14px] font-bold text-success sm:text-xs lg:text-[14px]">
                  Save {formatPrice(comboSavings)}
                </span>
              )}
            </div>
          )}

          {/* Brand and category - non-combo cards only */}
          {!isCombo && (
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-accent sm:text-xs lg:text-[10px]">
              {product.brand} <span className="text-accent-light">{"\u00b7"}</span> {formatCategoryLabel(product.category)}
            </div>
          )}

          {/* Product name */}
          <h3
            className={cn(
              "product-card-name line-clamp-2 min-h-[2.75em] break-words text-[14px] leading-snug text-ink sm:text-[16px]"
            )}
          >
            {productShortName(product)}
          </h3>

          {/* Combo included items */}
          {comboIncludedItems && (
            <p className="mb-2.5 mt-0.5 truncate text-sm font-normal leading-tight text-ink-soft">
              {comboIncludedItems.join(" + ")}
            </p>
          )}

          {/* In stock and volume - non-combo cards only */}
          {!isCombo && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  availability.isAvailable ? "animate-stock-radar bg-success" : "bg-ink-muted"
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-bold uppercase tracking-wider sm:text-[11px] lg:text-[10px]",
                  availability.isAvailable ? "text-success" : "text-ink-muted"
                )}
              >
                {availability.label}
              </span>
              {volumeLabel && (
                <>
                  <span className="text-border text-[10px]">|</span>
                  <span className="text-[11px] font-medium tracking-normal text-ink-soft sm:text-xs lg:text-[10px]">
                    {volumeLabel}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Combo label - bottom of card, above price section */}
          {comboRoutineTag && (
            <div className="mt-2 flex items-center sm:mt-2.5 lg:mt-2">
              <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent-pale/50 px-2 py-0.5 text-[9px] font-semibold text-accent-dark sm:text-[10px] lg:text-[9px]">
                {comboRoutineTag}
              </span>
            </div>
          )}
        </div>

        {/* Footer: Price + Add to Cart */}
        <div className="relative z-20 mt-4 flex flex-wrap flex-row items-end justify-between gap-3 border-t border-border pt-3 max-[479px]:flex-col max-[479px]:items-stretch max-[479px]:gap-2.5">
          {/* Price */}
          <div className="flex min-w-[4.5rem] flex-wrap items-baseline justify-start gap-1.5">
            {displayCompareAt && (
              <span className="whitespace-nowrap text-sm font-normal line-through text-ink-soft sm:text-base">
                {formatPrice(displayCompareAt)}
              </span>
            )}
            <span className="whitespace-nowrap text-base font-semibold tracking-tight text-ink sm:text-xl">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!availability.isAvailable}
            className={cn(
              "ml-auto flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-all duration-150 max-[359px]:px-2 max-[479px]:w-full sm:h-11 sm:px-5 sm:text-sm",
              !availability.isAvailable
                ? "cursor-not-allowed bg-[#e1e1de] text-ink-muted shadow-none"
                : UI_COLORS.cart +
                " border border-white/25 shadow-[0_5px_14px_-8px_rgba(229,22,29,0.28)] hover:shadow-card hover:brightness-[0.98] active:scale-95"
            )}
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0 max-[359px]:h-3 max-[359px]:w-3 sm:h-5 sm:w-5" />
            <span>{availability.ctaLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
