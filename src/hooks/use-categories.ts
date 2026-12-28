"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services/category.service";
import { TOOCKI_CATEGORIES } from "@/constants/toocki";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import type { ApiCategory, StoreCategory } from "@/types/category";

const CATEGORIES_STALE_TIME = 5 * 60 * 1000;

const ART_BY_SLUG: Record<string, string> = Object.fromEntries(
  TOOCKI_CATEGORIES.map((category) => [category.slug, category.art]),
);

/**
 * Bundled fallback used when the API is unreachable (for example when the
 * storefront is run by itself), so the categories section is never empty.
 */
export const FALLBACK_CATEGORIES: StoreCategory[] = TOOCKI_CATEGORIES.map((category) => ({
  slug: category.slug,
  label: category.label,
  art: category.art,
}));

function toStoreCategory(category: ApiCategory): StoreCategory {
  return {
    id: category.id,
    slug: category.slug,
    label: category.name,
    art: ART_BY_SLUG[category.slug],
    imageUrl: category.imageUrl,
    altText: category.imageAlt,
    order: category.order,
  };
}

/** Storefront categories from the admin-managed API, with a bundled fallback. */
export function useCategories() {
  const query = useQuery<ApiCategory[]>({
    queryKey: ["store-categories"],
    queryFn: () => categoryService.getAll(),
    staleTime: CATEGORIES_STALE_TIME,
    retry: 1,
  });

  const categories = useMemo<StoreCategory[]>(() => {
    const fromApi = (query.data ?? []).map(toStoreCategory);
    return fromApi.length > 0 ? fromApi : FALLBACK_CATEGORIES;
  }, [query.data]);

  return {
    categories,
    isLoading: query.isLoading,
    usesFallback: !query.data?.length,
  };
}

/** Uploaded image first, then bundled art, then a neutral Helix illustration. */
export function categoryImageSrc(category: Pick<StoreCategory, "imageUrl" | "art">): string {
  if (category.imageUrl && isRenderableImageSrc(category.imageUrl)) {
    return category.imageUrl.trim();
  }

  return category.art ? `/art/${category.art}.svg` : "/art/category-default.svg";
}

/** Display label for a slug, even if the category has since been hidden or deleted. */
export function categoryLabelFor(slug: string, categories: StoreCategory[]): string {
  const found = categories.find((category) => category.slug === slug);
  if (found) return found.label;

  const words = slug.replace(/[-_]+/g, " ").trim();
  return words ? words.replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Products";
}
