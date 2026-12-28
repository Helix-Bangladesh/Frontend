"use client";

import { useState, type FormEvent } from "react";
import { Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StoreCategory } from "@/types/category";

/**
 * Brand page filters, after the reference store: the white bordered "Filter"
 * button (funnel icon + label) on top with a Reset beside it, then category
 * checkboxes, a min/max price form and the in-stock switch.
 *
 * Shared by the laptop sidebar and the phone filter drawer; every change writes
 * straight to the URL, so the sidebar and the drawer cannot disagree.
 */
const boxClass = "rounded-md border border-[#e5e7eb] bg-white shadow-sm";
const headingClass = "text-[12px] font-semibold uppercase tracking-[0.08em] text-ink";

/** Keyed by the applied range, so the inputs follow the URL without an effect. */
function PriceForm({
  minPrice,
  maxPrice,
  onApplyPrice,
}: {
  minPrice: number;
  maxPrice: number;
  onApplyPrice: (min: number, max: number) => void;
}) {
  const [minText, setMinText] = useState(minPrice > 0 ? String(minPrice) : "");
  const [maxText, setMaxText] = useState(maxPrice > 0 ? String(maxPrice) : "");

  const applyPrice = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const min = Math.max(0, Math.floor(Number(minText) || 0));
    const max = Math.max(0, Math.floor(Number(maxText) || 0));
    onApplyPrice(max > 0 && min > max ? max : min, max);
  };

  return (
    <form className={cn(boxClass, "px-4 py-3.5")} onSubmit={applyPrice} aria-label="Price">
      <h3 className={headingClass}>Price</h3>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <label className="block text-xs text-ink-soft">
          Min Price
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={minText}
            onChange={(event) => setMinText(event.target.value)}
            placeholder="0"
            className="mt-1 h-10 w-full rounded-md border border-[#e5e7eb] bg-white px-3 text-sm text-ink outline-hidden focus:border-accent"
          />
        </label>
        <label className="block text-xs text-ink-soft">
          Max Price
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={maxText}
            onChange={(event) => setMaxText(event.target.value)}
            placeholder="Any"
            className="mt-1 h-10 w-full rounded-md border border-[#e5e7eb] bg-white px-3 text-sm text-ink outline-hidden focus:border-accent"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-3 h-9 w-full rounded-full bg-accent text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-dark"
      >
        Apply price
      </button>
    </form>
  );
}

export function BrandFilters({
  categories,
  category,
  onCategory,
  minPrice,
  maxPrice,
  onApplyPrice,
  inStock,
  onStockChange,
  activeCount,
  onClear,
  showHeader = true,
}: {
  categories: StoreCategory[];
  category: string | null;
  onCategory: (slug: string | null) => void;
  minPrice: number;
  maxPrice: number;
  onApplyPrice: (min: number, max: number) => void;
  inStock: boolean;
  onStockChange: (value: boolean) => void;
  activeCount: number;
  onClear: () => void;
  showHeader?: boolean;
}) {
  return (
    <div className="space-y-3">
      {showHeader ? (
        <div className={cn(boxClass, "flex items-center justify-between gap-2 px-4 py-2")}>
          <span className="flex items-center gap-2 text-base font-medium text-ink">
            <Filter className="h-4 w-4 text-ink-soft" aria-hidden="true" />
            Filter
          </span>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={onClear}
              className="rounded-md border border-[#e5e7eb] bg-white px-3 py-1 text-sm text-ink shadow-sm transition-colors hover:border-ink/25"
            >
              Reset
            </button>
          ) : null}
        </div>
      ) : null}

      <section className={cn(boxClass, "px-4 py-3.5")} aria-label="Categories">
        <h3 className={headingClass}>Categories</h3>
        <ul className="mt-3 space-y-2.5">
          <li>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input
                type="checkbox"
                checked={category === null}
                onChange={() => onCategory(null)}
                className="h-4 w-4 accent-accent"
              />
              All categories
            </label>
          </li>
          {categories.map((item) => (
            <li key={item.slug}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={category === item.slug}
                  onChange={() => onCategory(category === item.slug ? null : item.slug)}
                  className="h-4 w-4 accent-accent"
                />
                {item.label}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <PriceForm key={`${minPrice}-${maxPrice}`} minPrice={minPrice} maxPrice={maxPrice} onApplyPrice={onApplyPrice} />

      <section className={cn(boxClass, "flex items-center justify-between gap-3 px-4 py-3.5")} aria-label="Availability">
        <span className={headingClass}>In stock</span>
        <button
          type="button"
          role="switch"
          aria-checked={inStock}
          aria-label="In stock only"
          onClick={() => onStockChange(!inStock)}
          className={cn(
            "relative h-6 w-11 shrink-0 rounded-full transition-colors",
            inStock ? "bg-accent" : "bg-[#d9d9d6]",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
              inStock ? "left-[22px]" : "left-0.5",
            )}
          />
        </button>
      </section>
    </div>
  );
}
