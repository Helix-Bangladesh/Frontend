"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useBrands } from "@/hooks/use-brands";
import { useProducts } from "@/hooks/use-products";

type AvailableBrand = {
  key: string;
  name: string;
  order: number;
};

/**
 * Phone-only brand filters for a category listing.
 *
 * The sidebar that lists brands on tablet and desktop is hidden on phones, so
 * this strip surfaces only the brands that actually have products in the
 * selected category. Tapping one filters the products on this same page; the
 * active pill switches to the filled "marked" state.
 */
export function CategoryBrandStrip({
  categorySlug,
  categoryLabel,
  selectedBrands,
  onToggleBrand,
}: {
  categorySlug: string;
  categoryLabel: string;
  selectedBrands: string[];
  onToggleBrand: (brandName: string) => void;
}) {
  // Only phones render this strip (tablet and laptop show the sidebar brands),
  // so skip the extra catalogue request on wider screens entirely.
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsPhone(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const { data } = useProducts({ category: categorySlug, limit: "100" }, { enabled: isPhone });
  const { brands: publicBrands } = useBrands();

  const availableBrands = useMemo<AvailableBrand[]>(() => {
    const names = new Map<string, string>();
    for (const product of data?.products ?? []) {
      const name = product.brand?.trim();
      if (!name) continue;
      const key = name.toLowerCase();
      if (!names.has(key)) names.set(key, name);
    }
    if (names.size === 0) return [];

    const apiByKey = new Map(publicBrands.map((brand) => [brand.name.trim().toLowerCase(), brand]));
    const orderByKey = new Map(publicBrands.map((brand, index) => [brand.name.trim().toLowerCase(), index]));

    return [...names.entries()]
      .map(([key, name]) => ({
        key,
        name: apiByKey.get(key)?.name?.trim() || name,
        order: orderByKey.get(key) ?? Number.MAX_SAFE_INTEGER,
      }))
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
  }, [data, publicBrands]);

  if (!isPhone || availableBrands.length === 0) return null;

  const selectedKeys = new Set(selectedBrands.map((brand) => brand.toLowerCase()));

  return (
    <section aria-label={`${categoryLabel} brands`} className="pt-3 md:hidden">
      <ul className="flex flex-wrap gap-2">
        {availableBrands.map((brand) => {
          const active = selectedKeys.has(brand.key);
          return (
            <li key={brand.key}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onToggleBrand(brand.name)}
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-full px-3.5 text-[13px] leading-none no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  active
                    ? "border border-transparent bg-[#edf1f4] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                    : "border border-[#9aa8ba] bg-white font-medium text-ink hover:border-accent hover:text-accent",
                )}
              >
                {brand.name}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
