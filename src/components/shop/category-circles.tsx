"use client";

import { categoryImageSrc, useCategories } from "@/hooks/use-categories";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import { cn } from "@/lib/utils";

type CircleOption = {
  slug: string | null;
  label: string;
  art?: string;
  imageUrl?: string;
  altText?: string;
};

/** Round picture shortcuts between categories; scrolls sideways on phones. */
export function CategoryCircles({ selected, onSelect }: { selected: string | null; onSelect: (slug: string | null) => void }) {
  const { categories } = useCategories();
  const options: CircleOption[] = [
    { slug: null, label: "All", art: "power-bank" },
    ...categories.map((category) => ({
      slug: category.slug,
      label: category.label,
      art: category.art,
      imageUrl: category.imageUrl,
      altText: category.altText,
    })),
  ];

  return (
    <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:px-0">
      <ul className="mx-auto flex w-max gap-4 py-5 md:gap-10 lg:gap-14 lg:py-10">
        {options.map((option) => {
          const active = selected === option.slug;
          const uploaded = Boolean(option.imageUrl && isRenderableImageSrc(option.imageUrl));
          return (
            <li key={option.slug ?? "all"}>
              <button type="button" onClick={() => onSelect(option.slug)} aria-pressed={active} className="group flex w-16 flex-col items-center lg:w-20">
                <span className={cn("flex h-14 w-14 items-center justify-center rounded-full border border-border bg-white shadow-sm transition-all lg:h-20 lg:w-20", active ? "bg-accent-pale ring-2 ring-accent" : "bg-white hover:border-ink/20")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={categoryImageSrc(option)}
                    alt={uploaded ? option.altText?.trim() || option.label : ""}
                    className={uploaded ? "h-full w-full object-contain p-1.5 transition-transform group-hover:scale-110" : "h-[85%] w-[85%] object-contain transition-transform group-hover:scale-110"}
                  />
                </span>
                <span className="mt-2 text-center text-xs leading-4 text-ink group-hover:text-accent lg:text-sm lg:leading-5">{option.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
