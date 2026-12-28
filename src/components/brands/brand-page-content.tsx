"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Filter, Search, X } from "lucide-react";
import { BrandFilters } from "@/components/brands/brand-filters";
import { BrandHero } from "@/components/brands/brand-hero";
import { HomeCard } from "@/components/home/home-card";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { brandProfileBySlug, brandSlug } from "@/constants/brands";
import { SORT_OPTIONS } from "@/constants/site";
import { useBrands } from "@/hooks/use-brands";
import { useCategories } from "@/hooks/use-categories";
import { useProducts } from "@/hooks/use-products";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const PAGE_LIMIT = "12";
const GRID_CLASSES = "grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4 xl:gap-4";
const CARD_CLASSES = "w-full sm:w-full";

/** The phone cart tab is fixed to the right edge; leave it clear where possible. */
function paramOrNull(value: string | null): string | null {
  const trimmed = value?.trim();
  if (!trimmed || trimmed === "all") return null;
  return trimmed;
}

function normalizeSort(value: string | null): string {
  if (!value) return "newest";
  if (value === "popularity") return "popular";
  return value;
}

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "Helix";
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function CategoryChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-9 shrink-0 rounded-full border px-4 text-sm transition-colors",
        active
          ? "border-ink bg-ink font-medium text-white"
          : "border-[#e5e7eb] bg-white text-ink hover:border-ink/30",
      )}
    >
      {children}
    </button>
  );
}

export function BrandPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-3 sm:px-6 lg:px-12">
      <Skeleton className="h-[136px] w-full rounded-[18px] bg-ink/[0.05] sm:h-[180px] sm:rounded-[22px] lg:h-[220px]" />
      <div className="mt-5 flex items-center gap-4 lg:mt-7 lg:gap-6">
        <Skeleton className="h-[72px] w-[72px] shrink-0 rounded-full bg-ink/[0.05] lg:h-[104px] lg:w-[104px]" />
        <div className="space-y-2">
          <Skeleton className="h-7 w-40 bg-ink/[0.05]" />
          <Skeleton className="h-3.5 w-52 bg-ink/[0.05]" />
        </div>
      </div>
      <Skeleton className="mt-5 h-[118px] w-full rounded-[18px] bg-ink/[0.05] lg:mt-6" />
      <div className={cn(GRID_CLASSES, "mt-6")}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[3/4] w-full rounded-[18px] bg-ink/[0.05]" />
        ))}
      </div>
    </div>
  );
}

/**
 * Brand page: the reference brand header (cover, breadcrumb, round mark, name +
 * verified badge + tagline) above a search & category-chip bar, with the filter
 * panel in a laptop sidebar and in a phone drawer opened by the "Filter" button.
 * Products, filters, sort and paging all live in the query string.
 */
export function BrandPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { brands, isLoading: brandsLoading } = useBrands();
  const { categories } = useCategories();

  const normalizedSlug = brandSlug(slug);
  const profile = brandProfileBySlug(normalizedSlug);
  const apiBrand = brands.find(
    (brand) => brand.slug?.toLowerCase() === normalizedSlug || brandSlug(brand.name) === normalizedSlug,
  );
  const brandName = apiBrand?.name ?? profile?.name ?? null;
  const tagline = profile?.tagline ?? (brandName ? `Official ${brandName} range at Helix` : "");
  const logoSrc = apiBrand?.logoUrl && isRenderableImageSrc(apiBrand.logoUrl) ? apiBrand.logoUrl.trim() : null;

  const selectedCategory = paramOrNull(searchParams.get("category"));
  const activeSort = normalizeSort(searchParams.get("sort"));
  const searchQuery = paramOrNull(searchParams.get("search")) || "";
  const activeMinPrice = searchParams.get("minPrice") || "";
  const activeMaxPrice = searchParams.get("maxPrice") || "";
  const inStock = paramOrNull(searchParams.get("inStock")) === "true";
  const basePath = `/brands/${encodeURIComponent(normalizedSlug)}`;
  const [filtersOpen, setFiltersOpen] = useState(false);

  const pushParams = useCallback(
    (mutate: (next: URLSearchParams) => void, resetPage = true) => {
      const next = new URLSearchParams(searchParams.toString());
      mutate(next);
      if (resetPage) next.delete("page");
      const query = next.toString();
      router.push(query ? `${basePath}?${query}` : basePath, { scroll: false });
    },
    [basePath, router, searchParams],
  );

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      pushParams((next) => {
        if (value === null || value === "all" || value === "") next.delete(key);
        else next.set(key, value);
      }, key !== "page");
    },
    [pushParams],
  );

  const applyPriceRange = useCallback(
    (min: number, max: number) => {
      pushParams((next) => {
        if (min > 0) next.set("minPrice", String(min));
        else next.delete("minPrice");
        if (max > 0) next.set("maxPrice", String(max));
        else next.delete("maxPrice");
      });
    },
    [pushParams],
  );

  const clearFilters = useCallback(() => {
    pushParams((next) => {
      ["category", "minPrice", "maxPrice", "inStock"].forEach((key) => next.delete(key));
    });
  }, [pushParams]);

  const setPage = useCallback(
    (page: number) => {
      pushParams((next) => {
        if (page <= 1) next.delete("page");
        else next.set("page", String(page));
      }, false);
    },
    [pushParams],
  );

  // Search box: typed text lands in the URL after a short pause, and the URL
  // stays the single source of truth (back/forward and shared links keep working).
  const [searchText, setSearchText] = useState(searchQuery);
  useEffect(() => {
    setSearchText(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const trimmed = searchText.trim();
    if (trimmed === searchQuery) return;
    const timer = window.setTimeout(() => updateParam("search", trimmed || null), 350);
    return () => window.clearTimeout(timer);
  }, [searchQuery, searchText, updateParam]);

  const apiParams = useMemo(() => {
    const api: Record<string, string> = {
      brand: brandName ?? "__unknown__",
      limit: PAGE_LIMIT,
      sort: activeSort,
    };
    if (selectedCategory) api.category = selectedCategory;
    if (searchQuery) api.search = searchQuery;
    if (activeMinPrice) api.minPrice = activeMinPrice;
    if (activeMaxPrice) api.maxPrice = activeMaxPrice;
    if (inStock) api.inStock = "true";
    const page = searchParams.get("page");
    if (page) api.page = page;
    return api;
  }, [
    activeMaxPrice,
    activeMinPrice,
    activeSort,
    brandName,
    inStock,
    searchParams,
    searchQuery,
    selectedCategory,
  ]);

  const { data, isLoading, isError, refetch } = useProducts(apiParams);
  const products = data?.products ?? [];
  const totalProducts = data?.count ?? products.length;
  const currentPage = data?.page ?? 1;
  const totalPages = data?.totalPages ?? 1;

  useEffect(() => {
    if (isLoading || !data) return;
    const requestedPage = Number(searchParams.get("page") || 1);
    if (data.totalPages > 0 && requestedPage > data.totalPages) {
      setPage(data.totalPages);
    }
  }, [data, isLoading, searchParams, setPage]);

  if (!brandName) {
    if (brandsLoading) return <BrandPageSkeleton />;

    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Brands</p>
        <h1 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">Brand not found</h1>
        <p className="mt-2 text-sm text-ink-soft">
          We could not find that brand. Browse every brand we stock instead.
        </p>
        <Link
          href="/brands"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-dark"
        >
          All brands
        </Link>
      </div>
    );
  }

  const activeFilterCount =
    (selectedCategory ? 1 : 0) + (activeMinPrice || activeMaxPrice ? 1 : 0) + (inStock ? 1 : 0);
  const chosenCategoryLabel = categories.find((category) => category.slug === selectedCategory)?.label;

  const activeChips: { id: string; label: string; remove: () => void }[] = [];
  if (selectedCategory) {
    activeChips.push({
      id: "category",
      label: chosenCategoryLabel ?? selectedCategory,
      remove: () => updateParam("category", null),
    });
  }
  if (activeMinPrice || activeMaxPrice) {
    activeChips.push({
      id: "price",
      label: `\u09f3${activeMinPrice || 0} \u2013 \u09f3${activeMaxPrice || "\u221e"}`,
      remove: () =>
        pushParams((next) => {
          next.delete("minPrice");
          next.delete("maxPrice");
        }),
    });
  }
  if (inStock) {
    activeChips.push({ id: "inStock", label: "In stock", remove: () => updateParam("inStock", null) });
  }

  const filterProps = {
    categories,
    category: selectedCategory,
    onCategory: (next: string | null) => updateParam("category", next),
    minPrice: Number(activeMinPrice) || 0,
    maxPrice: Number(activeMaxPrice) || 0,
    onApplyPrice: applyPriceRange,
    inStock,
    onStockChange: (next: boolean) => updateParam("inStock", next ? "true" : null),
    activeCount: activeFilterCount,
    onClear: clearFilters,
  };

  const initials = initialsOf(brandName);
  const shownFrom = totalProducts === 0 ? 0 : (currentPage - 1) * Number(PAGE_LIMIT) + 1;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-3 sm:px-6 lg:px-12">
      <BrandHero
        name={brandName}
        tagline={tagline}
        logoSrc={logoSrc}
        logoAlt={apiBrand?.logoAlt}
        initials={initials}
      />

      {/* Search and category chips, like the reference brand page. */}
      <div className="mt-5 rounded-[18px] border border-border bg-white p-3 shadow-[0_4px_18px_rgba(15,17,22,0.05)] sm:p-4 lg:mt-6">
        <div className="flex items-center gap-2.5">
          <label className="relative flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[10px] bg-[#f4f4f2] px-3.5">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder={`Search ${brandName}...`}
              aria-label={`Search ${brandName} products`}
              className="h-full w-full min-w-0 bg-transparent text-sm text-ink outline-hidden placeholder:text-ink-muted [&::-webkit-search-cancel-button]:hidden"
            />
            {searchText ? (
              <button
                type="button"
                onClick={() => {
                  setSearchText("");
                  updateParam("search", null);
                }}
                aria-label="Clear search"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-black/5 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </label>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex h-11 shrink-0 items-center gap-2 rounded-md border border-[#e5e7eb] bg-white px-4 text-base font-medium text-ink shadow-sm transition-colors hover:border-ink/20 lg:hidden"
          >
            <Filter className="h-4 w-4 text-ink-soft" aria-hidden="true" />
            Filter
            {activeFilterCount > 0 ? (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <CategoryChip active={selectedCategory === null} onClick={() => updateParam("category", null)}>
            All
          </CategoryChip>
          {categories.map((category) => (
            <CategoryChip
              key={category.slug}
              active={selectedCategory === category.slug}
              onClick={() => updateParam("category", selectedCategory === category.slug ? null : category.slug)}
            >
              {category.label}
            </CategoryChip>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-start gap-6 lg:mt-7 lg:gap-8">
        <aside className="hidden w-[260px] shrink-0 lg:block">
          <div className="sticky top-24">
            <BrandFilters {...filterProps} />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {activeChips.length > 0 ? (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={chip.remove}
                  className="inline-flex h-8 items-center gap-2 rounded-full bg-[#efefec] px-3 text-sm text-ink"
                >
                  {chip.label}
                  <X className="h-3.5 w-3.5 text-ink/50" aria-hidden="true" />
                </button>
              ))}
              <button type="button" onClick={clearFilters} className="h-8 px-1 text-sm font-semibold text-accent">
                Clear all
              </button>
            </div>
          ) : null}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-xl font-bold tracking-[-0.025em] text-ink sm:text-2xl">
                {brandName} products
              </h2>
              <span className="text-sm text-ink-muted">
                {isLoading
                  ? "Loading..."
                  : `${totalProducts} ${totalProducts === 1 ? "item" : "items"}`}
              </span>
            </div>
            <label className="relative flex items-center">
              <span className="sr-only">Sort by</span>
              <select
                value={activeSort}
                onChange={(event) => updateParam("sort", event.target.value === "newest" ? null : event.target.value)}
                className="h-10 appearance-none rounded-full border border-border bg-white pl-4 pr-9 text-sm text-ink outline-hidden focus-visible:ring-2 focus-visible:ring-accent"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.value === "newest" ? "Sort by: Newest" : option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-ink-soft" aria-hidden="true" />
            </label>
          </div>

          {isLoading ? (
            <div className={GRID_CLASSES}>
              {Array.from({ length: 8 }).map((_, index) => (
                <Skeleton key={index} className="aspect-[3/4] w-full rounded-[18px] bg-ink/[0.05]" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className={GRID_CLASSES}>
                {products.map((product: Product) => (
                  <HomeCard key={product.id} product={product} className={CARD_CLASSES} />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-ink disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="text-sm font-medium text-ink/50">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-ink disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              ) : totalProducts > Number(PAGE_LIMIT) ? (
                <p className="mt-6 text-center text-xs text-ink-muted">
                  Showing {shownFrom}–{Math.min(currentPage * Number(PAGE_LIMIT), totalProducts)} of {totalProducts}
                </p>
              ) : null}
            </>
          ) : (
            <div className="flex flex-col items-center rounded-[16px] bg-[#f4f4f2] px-4 py-16 text-center">
              <Filter className="mb-4 h-7 w-7 text-ink/20" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-ink">
                {isError ? "Unable to load products" : "No products found"}
              </h3>
              <p className="mt-1 max-w-sm text-sm text-ink/50">
                {isError
                  ? "Please try again in a moment."
                  : activeFilterCount > 0 || searchQuery
                    ? "Try another category or clear the filters."
                    : `${brandName} products are on the way. Explore the rest of the store meanwhile.`}
              </p>
              {isError ? (
                <button
                  type="button"
                  onClick={() => void refetch()}
                  className="mt-5 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white"
                >
                  Retry
                </button>
              ) : activeFilterCount > 0 || searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchText("");
                    pushParams((next) => {
                      ["category", "minPrice", "maxPrice", "inStock", "search"].forEach((key) => next.delete(key));
                    });
                  }}
                  className="mt-5 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white"
                >
                  Clear filters
                </button>
              ) : (
                <Link
                  href="/shop"
                  className="mt-5 inline-flex rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white no-underline"
                >
                  Browse the shop
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Phone filters: the Filter button above opens this drawer. */}
      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent
          side="left"
          aria-describedby={undefined}
          className="w-[min(88vw,360px)] bg-white p-0 sm:max-w-[360px]"
        >
          <SheetTitle className="sr-only">Filters</SheetTitle>
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4 pr-12">
              <p className="text-base font-semibold text-ink">Filters</p>
              {activeFilterCount > 0 ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-md border border-[#e5e7eb] bg-white px-3 py-1 text-sm text-ink shadow-sm"
                >
                  Reset
                </button>
              ) : null}
            </div>
            <div className="flex-1 overflow-y-auto px-4 pb-4">
              <BrandFilters {...filterProps} showHeader={false} />
            </div>
            <div className="border-t border-border bg-white p-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="h-11 w-full rounded-full bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                Show {isLoading ? "products" : `${totalProducts} ${totalProducts === 1 ? "item" : "items"}`}
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
