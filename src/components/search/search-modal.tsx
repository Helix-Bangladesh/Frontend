"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { ProductImage } from "@/components/common/product-image";
import { useProductSearch } from "@/hooks/use-product-search";
import { productShortName } from "@/lib/product-name";
import { productPath } from "@/lib/product-path";
import { categoryHref } from "@/constants/toocki";
import { BRAND_PROFILES, brandSlug } from "@/constants/brands";
import { useBrands } from "@/hooks/use-brands";
import { useCategories } from "@/hooks/use-categories";

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { categories } = useCategories();
  const { brands } = useBrands();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    data: results = [],
    isLoading,
    isError,
    isSettling,
    refetch,
  } = useProductSearch(query, { enabled: open, limit: 8 });

  useEffect(() => {
    if (open) {
      setQuery("");
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
    setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const q = query.trim();

  // Brands and categories the query names, so "toocki" finds the brand page even
  // when no product row mentions it in the snippet.
  const brandMatches = useMemo(() => {
    if (q.length < 2) return [];
    const term = q.toLowerCase();
    const all = [
      ...brands.map((brand) => ({ name: brand.name, slug: brand.slug || brandSlug(brand.name) })),
      ...BRAND_PROFILES.map((profile) => ({ name: profile.name, slug: profile.slug })),
    ];
    const seen = new Set<string>();
    return all.filter((brand) => {
      if (seen.has(brand.slug) || !brand.name.toLowerCase().includes(term)) return false;
      seen.add(brand.slug);
      return true;
    });
  }, [brands, q]);

  const categoryMatches = useMemo(() => {
    if (q.length < 2) return [];
    const term = q.toLowerCase();
    return categories.filter((category) => category.label.toLowerCase().includes(term));
  }, [categories, q]);

  if (!open) return null;

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const nextQuery = query.trim();
    if (nextQuery) {
      router.push(`/shop?search=${encodeURIComponent(nextQuery)}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[95] overflow-y-auto bg-[#0b0c10]/35 px-3 pb-8 pt-[max(9vh,64px)] backdrop-blur-md animate-in fade-in duration-200">
      <div className="liquid-glass-strong mx-auto flex w-full max-w-3xl flex-col overflow-hidden rounded-[24px]">
        <div className="border-b border-ink/10">
          <form
            onSubmit={submit}
            className="mx-auto flex w-full max-w-3xl items-center gap-3 px-5 py-4 sm:px-6"
          >
            <Search className="h-5 w-5 shrink-0 text-ink/40" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="flex-1 bg-transparent text-lg text-ink placeholder:text-ink/30 outline-hidden"
            />
            <button
              type="button"
              onClick={onClose}
              className="liquid-control grid h-9 w-9 place-items-center rounded-full text-ink/50 transition-colors hover:bg-ink/[0.06] hover:text-ink"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </form>
        </div>

        <div className="max-h-[64vh] overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-4 py-5 sm:px-6">
            {q.length < 2 ? (
              <div className="py-4">
                <p className="text-sm font-semibold text-ink">Popular categories</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={categoryHref(category.slug)}
                        onClick={onClose}
                        className="liquid-control inline-block rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm text-ink no-underline shadow-sm backdrop-blur-md hover:border-accent/30 hover:text-accent"
                      >
                        {category.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-ink/40">Or start typing to see matching products.</p>
              </div>
            ) : isLoading || isSettling ? (
              <div className="flex items-center justify-center gap-2 py-12 text-sm text-ink/40">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching...
              </div>
            ) : isError ? (
              <div className="rounded-2xl border border-brand-100 bg-brand-50 px-4 py-8 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-500">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-ink">
                  Couldn&apos;t load search results.
                </p>
                <p className="mt-1 text-sm text-ink/50">
                  Please try again in a moment.
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="liquid-control mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry
                </button>
              </div>
            ) : results.length === 0 && brandMatches.length === 0 && categoryMatches.length === 0 ? (
              <p className="py-12 text-center text-ink/40">
                No products found for &ldquo;{q}&rdquo;
              </p>
            ) : (
              <div className="space-y-1">
                {brandMatches.length > 0 ? (
                  <div className="pb-2">
                    <p className="px-3 text-xs font-semibold uppercase tracking-wide text-ink/40">Brands</p>
                    <ul className="mt-2 flex flex-wrap gap-2 px-3">
                      {brandMatches.map((brand) => (
                        <li key={brand.slug}>
                          <Link
                            href={`/brands/${brand.slug}`}
                            onClick={onClose}
                            className="liquid-control inline-block rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-ink no-underline shadow-sm backdrop-blur-md hover:border-accent/30 hover:text-accent"
                          >
                            {brand.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {categoryMatches.length > 0 ? (
                  <div className="pb-2">
                    <p className="px-3 text-xs font-semibold uppercase tracking-wide text-ink/40">Categories</p>
                    <ul className="mt-2 flex flex-wrap gap-2 px-3">
                      {categoryMatches.map((category) => (
                        <li key={category.slug}>
                          <Link
                            href={categoryHref(category.slug)}
                            onClick={onClose}
                            className="liquid-control inline-block rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm text-ink no-underline shadow-sm backdrop-blur-md hover:border-accent/30 hover:text-accent"
                          >
                            {category.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {results.length > 0 ? (
                  <p className="px-3 pt-1 text-xs font-semibold uppercase tracking-wide text-ink/40">Products</p>
                ) : null}
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={productPath(p)}
                    onClick={onClose}
                    className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-ink/[0.05]"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/70">
                      <ProductImage
                        src={p.images[0]}
                        alt={productShortName(p)}
                        fallbackId={p.id}
                        fill
                        className="object-cover"
                        sizes="56px"
                        deliveryPreset="thumbnail"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {productShortName(p)}
                      </p>
                      <p className="text-xs text-ink/50">
                        {p.brand} · ৳{p.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => submit()}
                  className="w-full rounded-xl px-3 py-3 text-left text-sm font-medium text-accent transition-colors hover:bg-ink/[0.05]"
                >
                  See all results for &ldquo;{query}&rdquo; &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
