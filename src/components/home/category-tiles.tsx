"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { SectionBoxHeader } from "@/components/home/section-box-header";
import { ViewAllLink } from "@/components/home/view-all-link";
import { categoryHref } from "@/constants/toocki";
import { categoryImageSrc, useCategories } from "@/hooks/use-categories";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import type { StoreCategory } from "@/types/category";

/** One carousel page holds eight cards; with more categories the row glides to the next eight. */
const PAGE_SIZE = 8;
/** Same cadence as the Just dropped carousel: hold, then glide after a short delay. */
const AUTO_ADVANCE_MS = 3200;
const RESET_AFTER_MS = 550;
const RESUME_AFTER_MS = 2200;

/**
 * The homepage Categories section, in the reference store's grid: a card per
 * category with the artwork on white and a normal-weight label centred beneath.
 * Cards are paged eight at a time (4 × 2 on phones/tablets, 8 across on
 * laptops) and the track advances to the next eight on a timer, looping
 * seamlessly like the Just dropped carousel. Swiping, hovering, focusing or
 * pressing pauses the timer; reduced-motion users keep a manual scroll row.
 */
function imageFor(category: StoreCategory): { src: string; alt: string } {
  const uploaded = Boolean(category.imageUrl && isRenderableImageSrc(category.imageUrl));
  return {
    src: categoryImageSrc(category),
    alt: uploaded ? category.altText?.trim() || category.label : "",
  };
}

function chunk<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }
  return pages;
}

export function CategoryTiles() {
  const { categories } = useCategories();
  const pages = chunk(categories, PAGE_SIZE);
  const totalPages = pages.length;
  const loop = totalPages > 1 ? [...pages, ...pages] : pages;

  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    const element = scroller.current;
    if (!element || totalPages <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const advance = () => {
      if (paused.current) return;
      const children = Array.from(element.children) as HTMLElement[];
      if (children.length === 0) return;

      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;
      children.forEach((child, index) => {
        const distance = Math.abs(child.offsetLeft - element.scrollLeft);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      // After the duplicated tail has scrolled in, jump quietly to the real start.
      if (nearestIndex >= totalPages) {
        element.scrollLeft = 0;
        nearestIndex = 0;
      }

      if (nearestIndex === totalPages - 1) {
        const duplicateFirst = children[totalPages];
        const targetLeft = duplicateFirst ? duplicateFirst.offsetLeft : 0;
        if (targetLeft > element.scrollLeft) {
          element.scrollTo({ left: targetLeft, behavior: "smooth" });
        }
        if (resetTimer.current) window.clearTimeout(resetTimer.current);
        resetTimer.current = window.setTimeout(() => {
          if (scroller.current) scroller.current.scrollLeft = 0;
        }, RESET_AFTER_MS);
      } else {
        const target = children[nearestIndex + 1];
        if (target) element.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      }
    };

    const interval = window.setInterval(advance, AUTO_ADVANCE_MS);
    return () => {
      window.clearInterval(interval);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, [totalPages]);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const pause = () => {
    paused.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
  };

  const resume = () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      paused.current = false;
    }, RESUME_AFTER_MS);
  };

  return (
    <section
      aria-labelledby="home-categories-heading"
      className="mx-auto w-full max-w-[1440px] px-3 pb-2 pt-1 sm:px-6 lg:px-12 lg:pb-4 lg:pt-2"
    >
      <SectionBoxHeader
        id="home-categories-heading"
        title="Categories"
        action={<ViewAllLink href="/shop" label="All Products" />}
      />

      <div className="overflow-hidden">
        <div
          ref={scroller}
          data-swipe-ignore="true"
          onTouchStart={pause}
          onTouchEnd={resume}
          onPointerDown={pause}
          onPointerUp={resume}
          onPointerCancel={resume}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loop.map((page, pageIndex) => {
            const duplicate = pageIndex >= totalPages;

            return (
              <div
                key={`${pageIndex}-${page[0]?.slug ?? "empty"}`}
                aria-hidden={duplicate ? true : undefined}
                inert={duplicate ? true : undefined}
                className="w-full min-w-0 shrink-0 snap-start"
              >
                <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8 lg:gap-4">
                  {page.map((category) => {
                    const image = imageFor(category);

                    return (
                      <li key={category.slug} className="min-w-0">
                        <Link
                          href={categoryHref(category.slug)}
                          className="group flex h-full flex-col items-center rounded-[8px] border border-[#ebebe9] bg-white p-2 no-underline transition-colors duration-300 hover:border-[#d6d6d2] sm:p-2.5"
                        >
                          <span className="flex aspect-[5/4] w-full items-center justify-center overflow-hidden sm:aspect-[4/3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={image.src}
                              alt={image.alt}
                              loading="lazy"
                              draggable={false}
                              className="h-full w-full scale-[1.08] select-none object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.14]"
                            />
                          </span>
                          <span className="mt-1.5 flex min-h-[1.2rem] w-full items-start justify-center px-0.5 text-center text-[10px] font-light leading-[1.25] tracking-[-0.02em] text-ink sm:mt-2 sm:min-h-[1.3rem] sm:text-[13px] lg:text-[14px]">
                            <span className="line-clamp-2">{category.label}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
