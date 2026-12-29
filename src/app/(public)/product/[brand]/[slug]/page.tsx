"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Bell, Check, Heart, Loader2, Minus, Plus, ShieldCheck, ShoppingCart, Star, Zap } from "lucide-react";
import { useProduct, useRelatedProducts } from "@/hooks/use-products";
import { useAuthStore } from "@/store/auth.store";
import { cartLineId, useCartStore } from "@/store/cart.store";
import { useToastStore } from "@/store/toast.store";
import { useRecentlyViewedStore } from "@/store/recently-viewed.store";
import { useWishlistStore } from "@/store/wishlist.store";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductReviews, ReviewHeader } from "@/components/product/product-reviews";
import { PdpGallery } from "@/components/product/pdp-gallery";
import { ManualDownload, PdpTrustStrip, ProductHighlights, ProductSpecifications } from "@/components/product/pdp-sections";
import { BuyBar } from "@/components/product/buy-bar";
import { HomeCard } from "@/components/home/home-card";
import { WARRANTY_MONTHS } from "@/constants/site";
import { categoryHref } from "@/constants/toocki";
import { categoryLabelFor, useCategories } from "@/hooks/use-categories";
import { cn, formatPrice } from "@/lib/utils";
import {
  formatPreOrderDate,
  getProductAvailability,
  isPreOrderProduct,
} from "@/lib/pre-order";
import { firstRenderableImageSrc, isRenderableImageSrc } from "@/lib/safe-image-src";
import { productFullName, productShortName } from "@/lib/product-name";
import { getCartAddOptions } from "@/lib/cart-add-interaction";
import { trackViewItem } from "@/lib/analytics";
import { requestRestockNotify } from "@/lib/restock-notify";
import { sampleProduct } from "@/lib/sample-product";
import type { SizeOption } from "@/types/product";

function getErrorStatus(error: unknown) {
  return (error as { response?: { status?: number } } | undefined)?.response?.status;
}

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { categories } = useCategories();
  const {
    data: fetched,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useProduct(slug);
  // Development only: `/product/toocki/sample-…` shows the layout with no backend.
  const sample = isError ? sampleProduct(slug) : undefined;
  const product = sample ?? fetched;
  const { addItem } = useCartStore();
  const addToast = useToastStore((s) => s.addToast);
  const router = useRouter();
  const { isAuthenticated, _ready } = useAuthStore();
  const isWishlisted = useWishlistStore((s) => Boolean(product && s.isWishlisted(product.id)));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isTogglingWishlist = useWishlistStore((s) => Boolean(product && s.isToggling === product.id));
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const buyButton = useRef<HTMLButtonElement>(null);
  const syncItemStock = useCartStore((s) => s.syncItemStock);
  const { data: relatedProducts = [] } = useRelatedProducts(
    fetched?.category ?? "",
    fetched?.id ?? ""
  );

  const sizeOptions: SizeOption[] = product?.sizeOptions ?? [];
  const selectedOption = sizeOptions[selectedSize] ?? sizeOptions[0];
  const selectedOptionIndex = selectedOption ? Math.max(sizeOptions.indexOf(selectedOption), 0) : 0;
  const selectedSizeOption = selectedOption;
  // An option saved without a price uses the product's, as the SEO layout does.
  const displayPrice = selectedSizeOption?.price || product?.price || 0;
  const compareAtPrice = selectedSizeOption?.compareAtPrice ?? product?.compareAtPrice;
  const effectiveStock = selectedSizeOption?.stock ?? product?.stock ?? 0;
  const productItemType = product?.itemType ?? (product?.category === "combo" ? "combo" : "product");
  const isPreOrder = isPreOrderProduct(product);
  // The chosen option's stock decides, not the product total.
  const availability = product ? getProductAvailability({ ...product, stock: effectiveStock }) : null;
  const canPurchase = availability?.isAvailable ?? false;

  useEffect(() => {
    if (!fetched || isPreOrder) return;
    const lineId = cartLineId(fetched.id, selectedOption?.label);
    syncItemStock(lineId, effectiveStock, productItemType);
  }, [effectiveStock, fetched, isPreOrder, productItemType, selectedOption?.label, syncItemStock]);

  const recordViewed = useRecentlyViewedStore((s) => s.record);
  useEffect(() => {
    if (fetched) {
      recordViewed(fetched);
      trackViewItem(fetched);
    }
  }, [fetched, recordViewed]);

  // At most what is in stock (or what a pre-order allows), and never more than 10 at once.
  const maxQuantity = Math.max(1, Math.min(availability?.quantityLimit ?? 1, 10));
  const chosenQuantity = Math.min(quantity, maxQuantity);

  const addToCart = (goToCheckout = false, source?: HTMLElement) => {
    if (!product || !canPurchase) return;

    if (sample) {
      addToast("This is a sample, so it cannot be added to the cart.", "info");
      return;
    }

    addItem(
      { ...product, price: displayPrice, compareAtPrice, itemType: productItemType },
      chosenQuantity,
      {
        ...getCartAddOptions(goToCheckout ? undefined : source),
        variantLabel: selectedOption?.label,
      },
    );
    if (goToCheckout) {
      router.push("/checkout");
      return;
    }
  };

  const handleWishlist = async () => {
    if (!product || !_ready || isTogglingWishlist) return;

    if (!isAuthenticated) {
      addToast("Please sign in to use your wishlist", "info");
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    try {
      const nextState = await toggleWishlist(product.id, productItemType);
      addToast(nextState ? `${productShortName(product)} added to wishlist` : "Removed from wishlist", "info");
    } catch {
      addToast("Could not update wishlist. Please try again.", "error");
    }
  };

  const statusCode = getErrorStatus(error);
  const isNotFound = statusCode === 404 || statusCode === 400 || !slug;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-4 lg:px-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-10">
          <Skeleton className="aspect-square w-full rounded-sm bg-ink/[0.04]" />
          <div className="space-y-4">
            <Skeleton className="h-5 w-24 bg-ink/[0.04]" />
            <Skeleton className="h-10 w-3/4 bg-ink/[0.04]" />
            <Skeleton className="h-6 w-1/3 bg-ink/[0.04]" />
            <Skeleton className="h-28 w-full bg-ink/[0.04]" />
            <Skeleton className="h-12 w-full bg-ink/[0.04]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product && isError && isNotFound) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 py-20 text-center">
        <h1 className="text-2xl font-display text-ink">Product Not Found</h1>
        <p className="mt-2 text-ink-soft">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/shop"
          className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  if (!product && isError) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <AlertCircle className="mx-auto h-16 w-16 text-[#f3a1a4]" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Could not load product
        </h1>
        <p className="mt-3 text-ink-muted">
          We could not load this product right now. Please try again.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Retrying...
              </>
            ) : (
              "Retry"
            )}
          </Button>
          <Button asChild variant="outline">
            <Link href="/shop">View Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  // Only URLs `next/image` can render: the default loader throws for a host that
  // is not in `images.remotePatterns`, and a throw here removes the whole page.
  const variantImages = (
    selectedOption?.images?.length
      ? selectedOption.images
      : selectedOption?.image
        ? [selectedOption.image]
        : []
  ).filter(isRenderableImageSrc);
  const storedImages = (variantImages.length ? variantImages : product.images ?? []).filter(isRenderableImageSrc);
  const images = storedImages.length
    ? storedImages
    : [product.hoverImage].filter(isRenderableImageSrc);
  const shortName = productShortName(product);
  const fullName = productFullName(product);
  const optionLabels = sizeOptions.map((option) => option.volume || option.label);
  const hasDiscount = !!compareAtPrice && compareAtPrice > displayPrice;
  // The sample shows where the prices go without inventing any.
  const priceText = sample ? "৳0,000" : formatPrice(displayPrice);
  const compareText = sample ? "৳0,000" : hasDiscount ? formatPrice(compareAtPrice) : undefined;
  const percentOff = hasDiscount ? Math.round((1 - displayPrice / (compareAtPrice as number)) * 100) : 0;
  const savedAmount = hasDiscount && compareAtPrice ? compareAtPrice - displayPrice : 0;
  const outOfStock = !canPurchase && !isPreOrder;
  const buttonLabel = outOfStock ? "Notify me" : (availability?.ctaLabel ?? "Add to Cart");
  const handleNotifyMe = () => {
    const added = requestRestockNotify(product.id);
    addToast(
      added ? `We'll notify you when ${shortName} is back in stock` : `You're already on the list for ${shortName}`,
      "info",
    );
  };
  const badge = product.isNew || product.tag === "new" ? "New" : product.isBestSeller || product.tag === "best" ? "Bestseller" : undefined;
  const categoryLabel = categoryLabelFor(product.category, categories);
  const brandLabel = product.brand?.trim() || "Toocki";
  const keyFeatures = (product.keyIngredients ?? [])
    .map((item) => item.name?.trim())
    .filter((name): name is string => Boolean(name));
  const selectedOptionLabel = selectedOption?.volume || selectedOption?.label || "";
  const optionAvailable = selectedOption ? isPreOrder || selectedOption.stock > 0 : canPurchase;
  const stockLabel = isPreOrder
    ? "Pre-order"
    : !canPurchase
      ? "Out of stock"
      : effectiveStock <= 5
        ? `Only ${effectiveStock} left`
        : "In stock";
  const stockPillClass = isPreOrder
    ? "bg-[#fff3df] text-[#b76e00]"
    : !canPurchase
      ? "bg-[#fef3f3] text-accent"
      : effectiveStock <= 5
        ? "bg-[#fff3df] text-[#b76e00]"
        : "bg-[#e6f4ec] text-success";

  return (
    <div className="bg-surface pb-10">
      <div className="mx-auto max-w-[1240px] px-4 pt-1 lg:px-6">
        <nav className="mb-3 flex items-center gap-1.5 overflow-hidden text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="shrink-0 hover:text-accent">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href={categoryHref(product.category)} className="shrink-0 hover:text-accent">{categoryLabel}</Link>
          <span aria-hidden="true">›</span>
          <span className="truncate text-ink">{shortName}</span>
        </nav>

        <section className="rounded-[1.75rem] bg-white p-4 shadow-xl shadow-zinc-900/5 ring-1 ring-border sm:p-5 lg:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:gap-10">
            <PdpGallery key={`${product.id}:${selectedOption?.label ?? "default"}`} images={images} name={fullName} badge={badge} />

            <div className="min-w-0">
              {sample ? (
                <p className="mb-3 rounded-xl bg-ink px-3 py-2 text-xs font-semibold text-white">
                  SAMPLE PAGE – not a real product. Shown only while you are building.
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-surface-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                  {brandLabel}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                    stockPillClass,
                  )}
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                  {stockLabel}
                </span>
              </div>

              <h1 className="mt-3 break-words text-2xl font-bold leading-tight text-ink sm:text-[1.75rem]">
                {shortName}
              </h1>

              {keyFeatures.length > 0 ? (
                <ul className="mt-4 grid grid-cols-2 gap-2" aria-label="Key features">
                  {keyFeatures.map((feature, index) => (
                    <li
                      key={`${feature}-${index}`}
                      className="flex items-start gap-2 rounded-xl bg-surface-warm px-2.5 py-2 text-xs leading-5 text-ink-soft ring-1 ring-border sm:px-3 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-pale text-accent">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <a
                href="/warranty-registration"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#edf4fc] px-3.5 py-1.5 text-sm font-medium text-[#2f6bff] ring-1 ring-[#dbe8fd] transition hover:bg-[#e2eefc]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {WARRANTY_MONTHS} Months Brand Warranty
              </a>

              <div className="mt-5 rounded-[20px] bg-[#f7f7f5] p-4 ring-1 ring-border sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-3xl font-bold tracking-tight text-ink sm:text-[2rem]">{priceText}</p>
                      {hasDiscount && percentOff > 0 ? (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
                          -{percentOff}%
                        </span>
                      ) : null}
                    </div>
                    {compareText || savedAmount > 0 ? (
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                        {compareText ? <span className="text-ink-muted line-through">{compareText}</span> : null}
                        {savedAmount > 0 ? (
                          <span className="font-semibold text-success">You save {formatPrice(savedAmount)}</span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleWishlist()}
                    disabled={isTogglingWishlist}
                    aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                    className={cn(
                      "liquid-control flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/75 text-ink-soft shadow-glass backdrop-blur-md transition hover:text-accent disabled:cursor-wait disabled:opacity-70",
                      isWishlisted && "text-accent",
                    )}
                  >
                    <Heart className={cn("h-[18px] w-[18px]", isWishlisted && "fill-current")} aria-hidden="true" />
                  </button>
                </div>

                <a
                  href="#reviews"
                  className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm text-ink-muted"
                  aria-label={`${product.rating} out of 5 stars, ${product.reviewCount} ratings`}
                >
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-4 w-4",
                          star <= Math.round(product.rating > 0 ? product.rating : 5)
                            ? "fill-[#f2a93b] text-[#f2a93b]"
                            : "text-ink/20",
                        )}
                      />
                    ))}
                  </span>
                  <span>
                    {product.reviewCount > 0
                      ? `${product.rating.toFixed(1)} (${product.reviewCount} ratings)`
                      : "0 ratings"}
                  </span>
                </a>
              </div>

              {sizeOptions.length > 0 ? (
                <div className="mt-5">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
                    <span className="font-semibold text-ink">Colour:</span>
                    <span className="text-ink-soft">{selectedOptionLabel}</span>
                    <span className={cn("font-medium", optionAvailable ? "text-success" : "text-accent")}>
                      · {optionAvailable ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {sizeOptions.map((option, index) => {
                      const optionLabel = option.label || option.volume || "";
                      const available = isPreOrder || option.stock > 0;
                      const active = (selectedOption?.label ?? "") === option.label;
                      const swatch = optionLabel.trim().toLowerCase();
                      const lightSwatch = swatch === "white" || swatch === "gray" || swatch === "grey";
                      const swatchClass =
                        swatch === "black" ? "border-zinc-900 bg-zinc-900"
                          : swatch === "white" ? "border-zinc-300 bg-white"
                            : swatch === "orange" ? "border-orange-500 bg-orange-500"
                              : swatch === "gray" || swatch === "grey" ? "border-zinc-400 bg-zinc-400"
                                : "border-zinc-300 bg-zinc-200";
                      return (
                        <button
                          key={`${option.label}-${index}`}
                          type="button"
                          onClick={() => setSelectedSize(index)}
                          aria-pressed={active}
                          aria-label={`${option.label}${option.sku ? ` (${option.sku})` : ""}`}
                          className={cn(
                            "flex min-w-[4.75rem] flex-col items-center gap-1.5 rounded-xl px-3 py-2.5 ring-1 transition",
                            active
                              ? "bg-accent-pale ring-2 ring-accent"
                              : "bg-white ring-border hover:ring-ink/25",
                            !available && "opacity-50",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 items-center justify-center rounded-full border",
                              swatchClass,
                            )}
                          >
                            <Check
                              className={cn(
                                "h-3.5 w-3.5",
                                active ? (lightSwatch ? "text-ink" : "text-white") : "text-transparent",
                              )}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="text-[11px] font-medium leading-tight text-ink-soft">{optionLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {isPreOrder ? (
                <div className="mt-5 rounded-2xl bg-accent-pale p-4 text-sm text-ink">
                  <p className="font-semibold text-accent">{availability?.label}</p>
                  <p className="mt-1">Expected arrival: {formatPreOrderDate(product.preOrder?.expectedArrivalDate)}</p>
                  {product.preOrder?.customerMessage ? <p className="mt-1">{product.preOrder.customerMessage}</p> : null}
                </div>
              ) : null}

              {canPurchase ? (
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-sm font-medium text-ink-soft">Quantity</span>
                  <div className="flex h-10 items-center rounded-xl border border-border">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, chosenQuantity - 1))}
                      disabled={chosenQuantity <= 1}
                      className="flex h-10 w-10 items-center justify-center rounded-l-xl disabled:opacity-30"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{chosenQuantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(maxQuantity, chosenQuantity + 1))}
                      disabled={chosenQuantity >= maxQuantity}
                      className="flex h-10 w-10 items-center justify-center rounded-r-xl disabled:opacity-30"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              <div className={cn("mt-5 grid w-full gap-2.5", canPurchase ? "grid-cols-2" : "grid-cols-1")}>
                {outOfStock ? (
                  <button
                    ref={buyButton}
                    type="button"
                    onClick={handleNotifyMe}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] border border-ink/10 bg-[#f6f6f4] px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-ink/20 hover:bg-white hover:text-ink lg:h-[52px] lg:text-base"
                  >
                    <Bell className="h-[18px] w-[18px] lg:h-5 lg:w-5" aria-hidden="true" />
                    Notify me
                  </button>
                ) : (
                  <button
                    ref={buyButton}
                    type="button"
                    onClick={(event) => addToCart(false, event.currentTarget)}
                    disabled={!canPurchase}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1c1c1e] disabled:cursor-not-allowed disabled:opacity-50 lg:h-[52px] lg:text-base"
                  >
                    <ShoppingCart className="h-[18px] w-[18px] lg:h-5 lg:w-5" aria-hidden="true" />
                    {buttonLabel}
                  </button>
                )}
                {canPurchase ? (
                  <button
                    type="button"
                    onClick={() => addToCart(true)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-dark lg:h-[52px] lg:text-base"
                  >
                    <Zap className="h-[18px] w-[18px] lg:h-5 lg:w-5" aria-hidden="true" />
                    Buy now
                  </button>
                ) : null}
              </div>

              <div className="mt-5">
                <PdpTrustStrip />
              </div>
            </div>
          </div>
        </section>
      </div>

      <ProductHighlights product={product} />

      <ProductSpecifications product={product} priceText={priceText} compareText={compareText} />

      <ManualDownload manual={product.howToUse} productName={fullName} slug={product.slug} />

      {relatedProducts.length > 0 && (
        <section className="mx-auto mt-14 max-w-[1440px] px-4 lg:px-12" aria-label="Recommended products">
          <h2 className="font-sans text-2xl font-bold text-ink sm:text-3xl">Recommended products</h2>
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
            {relatedProducts.map((p) => (
              <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-full">
                <HomeCard product={p} className="w-full sm:w-full" />
              </div>
            ))}
          </div>
        </section>
      )}

      <div id="reviews" className="mx-auto mt-14 max-w-[1100px] scroll-mt-28 px-4">
        {sample ? (
          <>
            <ReviewHeader average={0} count={0} />
            <p className="py-8 text-center text-sm text-ink-soft">No reviews yet.</p>
          </>
        ) : (
          <ProductReviews productId={product.id} productName={fullName} />
        )}
      </div>

      <BuyBar
        anchor={buyButton}
        image={firstRenderableImageSrc(...images) ?? undefined}
        name={shortName}
        price={priceText}
        comparePrice={compareText}
        options={optionLabels}
        selected={selectedOptionIndex}
        onSelect={setSelectedSize}
        label={buttonLabel}
        disabled={!canPurchase && !outOfStock}
        notify={outOfStock}
        onBuy={(event) => (outOfStock ? handleNotifyMe() : addToCart(false, event.currentTarget))}
      />
    </div>
  );
}
