"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { categoryHref } from "@/constants/toocki";
import { categoryImageSrc, useCategories } from "@/hooks/use-categories";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import { cn } from "@/lib/utils";
import type { StoreCategory } from "@/types/category";

/** Phones and tablets advance four cards at a time; desktops fit eight. */
const MOBILE_PAGE_SIZE = 4;
const DESKTOP_PAGE_SIZE = 8;
const DESKTOP_QUERY = "(min-width: 1024px)";
const AUTO_ADVANCE_MS = 6000;
const RESET_AFTER_IDLE_MS = 140;
const RESUME_AFTER_MS = 1200;

function chunk<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }
  return pages;
}

function imageFor(category: StoreCategory): { src: string; alt: string; uploaded: boolean } {
  const uploaded = Boolean(category.imageUrl && isRenderableImageSrc(category.imageUrl));
  return {
    src: categoryImageSrc(category),
    alt: uploaded ? category.altText?.trim() || category.label : "",
    uploaded,
  };
}

type DragState = {
  active: boolean;
  pointerId: number | null;
  startX: number;
  startScroll: number;
  moved: boolean;
};

/**
 * Homepage Product Categories: an Inter heading over a rail of white, lightly
 * outlined cards with large product artwork and plain sans labels. Four cards
 * fill a phone row; desktop fits eight compact cards so more categories are
 * visible at once. After a short pause the visible set glides forward together,
 * looping seamlessly; hover, focus, touch or mouse-drag holds it still, and
 * reduced-motion users swipe page by page manually.
 */
export function CategoryTiles() {
  const { categories } = useCategories();
  const count = categories.length;
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const drag = useRef<DragState>({ active: false, pointerId: null, startX: 0, startScroll: 0, moved: false });
  const [pageSize, setPageSize] = useState(MOBILE_PAGE_SIZE);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => {
      setPageSize(query.matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE);
      if (scroller.current) scroller.current.scrollLeft = 0;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const pageGroups = chunk(categories, pageSize);
  const pageCount = pageGroups.length;
  const slides = pageCount > 0 ? [...pageGroups, ...pageGroups] : [];

  useEffect(() => {
    const element = scroller.current;
    if (!element || pageCount < 2) return;

    let settleTimer: number | null = null;

    // The second copy mirrors the first, so landing there is visually identical
    // to the start. Once the glide settles, jump back to the real first slide.
    const normalize = () => {
      const pageWidth = element.clientWidth;
      if (pageWidth <= 0) return;
      const nearest = Math.round(element.scrollLeft / pageWidth);
      if (nearest >= pageCount) element.scrollLeft = (nearest - pageCount) * pageWidth;
    };

    const onScroll = () => {
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(normalize, RESET_AFTER_IDLE_MS);
    };

    element.addEventListener("scroll", onScroll, { passive: true });

    const autoAdvance = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interval = autoAdvance
      ? window.setInterval(() => {
          if (paused.current || drag.current.active) return;
          const pageWidth = element.clientWidth;
          if (pageWidth <= 0) return;
          const current = Math.round(element.scrollLeft / pageWidth);
          const next = current >= pageCount ? 1 : current + 1;
          element.scrollTo({ left: next * pageWidth, behavior: "smooth" });
        }, AUTO_ADVANCE_MS)
      : null;

    return () => {
      if (interval) window.clearInterval(interval);
      element.removeEventListener("scroll", onScroll);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [pageCount]);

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

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const element = scroller.current;
    if (!element) return;
    pause();
    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: element.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const element = scroller.current;
    if (!element || !state.active || event.pointerId !== state.pointerId) return;
    const distance = event.clientX - state.startX;
    if (!state.moved && Math.abs(distance) > 4) {
      state.moved = true;
      try {
        // Capture only once this is a drag. Capturing on pointerdown would
        // retarget the click from the card link to the scroller.
        element.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is an enhancement; dragging still works without it.
      }
    }
    if (state.moved) {
      element.scrollLeft = state.startScroll - distance;
      if (event.cancelable) event.preventDefault();
    }
  };

  const onPointerLeave = () => {
    const state = drag.current;
    if (!state.active || state.moved) return;
    state.active = false;
    state.pointerId = null;
    resume();
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const element = scroller.current;
    if (!element || !state.active || event.pointerId !== state.pointerId) return;
    state.active = false;
    try {
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    } catch {
      // Nothing to release when capture was unavailable.
    }
    if (state.moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 140);
    }
    resume();
  };

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick.current = false;
  };

  const stepPage = (direction: 1 | -1) => {
    const element = scroller.current;
    if (!element) return;
    const pageWidth = element.clientWidth;
    if (pageWidth <= 0) return;

    pause();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const nearest = Math.round(element.scrollLeft / pageWidth);
    const current = nearest >= pageCount ? nearest - pageCount : nearest;

    if (direction > 0) {
      element.scrollTo({ left: (current + 1) * pageWidth, behavior });
    } else if (current === 0) {
      // The final duplicate mirrors the last real page, so stepping back from
      // the first page lands there and the idle normaliser returns it in place.
      element.scrollLeft = (2 * pageCount - 1) * pageWidth;
    } else {
      element.scrollTo({ left: (current - 1) * pageWidth, behavior });
    }
    resume();
  };

  if (count === 0) return null;

  return (
    <section
      aria-labelledby="home-categories-heading"
      className="mb-[25px] overflow-hidden bg-surface-warm pb-4 pt-5 sm:pb-6 sm:pt-7 lg:pb-7 lg:pt-8"
    >
      <div className="mx-auto max-w-[720px] px-5 text-center">
        <h2
          id="home-categories-heading"
          className="font-sans text-[clamp(1.5rem,4.2vw,2.5rem)] font-[650] leading-[1.1] tracking-[-0.03em] text-ink"
        >
          Product Categories
        </h2>
        <p className="mx-auto mt-2 max-w-[540px] text-[14px] leading-[1.65] text-ink-soft sm:mt-2.5 sm:text-[15px]">
          Chosen for everyday life.
        </p>
      </div>

      <div className="relative mx-auto mt-3 w-[calc(100%-20px)] max-w-[1344px] sm:mt-4">
        <div
          ref={scroller}
          id="product-categories-rail"
          role="region"
          aria-label="Product categories carousel"
          tabIndex={0}
          data-swipe-ignore="true"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
          onTouchCancel={resume}
          onFocus={pause}
          onBlur={resume}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={onClickCapture}
          className="relative flex w-full snap-x snap-mandatory cursor-grab select-none overflow-x-auto overflow-y-hidden overscroll-x-contain outline-hidden active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-inset [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((page, pageIndex) => {
          const duplicate = pageIndex >= pageCount;

          return (
            <div
              key={`${duplicate ? "loop" : "set"}-${pageIndex}`}
              aria-hidden={duplicate ? true : undefined}
              inert={duplicate ? true : undefined}
              className="grid w-full flex-none snap-start grid-cols-4 gap-x-1.5 pb-2 sm:gap-x-4 sm:pb-3 lg:grid-cols-8 lg:gap-x-3"
            >
              {page.map((category, index) => {
                const image = imageFor(category);

                return (
                  <div
                    key={`${duplicate ? "loop" : "set"}-${pageIndex}-${category.slug}-${index}`}
                    data-category-card="true"
                    className="group relative z-10 min-w-0 hover:z-20"
                  >
                    <Link
                      href={categoryHref(category.slug)}
                      draggable={false}
                      onDragStart={(event) => event.preventDefault()}
                      className="relative flex w-full flex-col items-center rounded-[14px] border border-[#e8e5df] bg-white px-0.5 pb-1.5 pt-1 text-center no-underline shadow-[0_2px_10px_rgba(15,17,22,0.025)] transition-[transform,box-shadow,border-color] duration-300 ease-out group-hover:scale-[1.04] group-hover:border-[#d6d6d2] group-hover:shadow-[0_10px_22px_rgba(15,17,22,0.09)] sm:rounded-[20px] sm:px-2 sm:pb-3 sm:pt-3 sm:group-hover:shadow-[0_14px_28px_rgba(15,17,22,0.1)] lg:rounded-[16px] lg:pb-2.5 lg:pt-2.5"
                    >
                      <span className="flex aspect-square w-[90%] shrink-0 items-center justify-center sm:mb-1 lg:w-[80%]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          draggable={false}
                          className={cn(
                            "h-full w-full select-none object-contain transition-transform duration-500 ease-out group-hover:scale-105",
                            image.uploaded && "p-1 drop-shadow-[0_4px_7px_rgba(15,23,42,0.08)] sm:p-1.5",
                          )}
                        />
                      </span>
                      <h3 className="m-0 mb-0.5 flex h-[2.5em] w-full items-center justify-center text-center text-[clamp(12px,3.3vw,13.5px)] font-normal leading-[1.25] tracking-[-0.01em] text-ink sm:mb-0 sm:text-[15px] xl:text-[16px]">
                        <span className="line-clamp-2">{category.label}</span>
                      </h3>
                    </Link>
                  </div>
                );
              })}
            </div>
          );
          })}
        </div>

        <button
          type="button"
          aria-label="Previous product categories"
          aria-controls="product-categories-rail"
          onClick={() => stepPage(-1)}
          className="absolute left-1 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-ink/70 shadow-[0_6px_18px_rgba(15,17,22,0.12)] transition-[color,border-color,box-shadow,transform] duration-200 hover:border-[#2c5cf2]/40 hover:text-[#2c5cf2] hover:shadow-[0_8px_22px_rgba(15,17,22,0.16)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c5cf2] lg:flex min-[1440px]:-left-12"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next product categories"
          aria-controls="product-categories-rail"
          onClick={() => stepPage(1)}
          className="absolute right-1 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-ink/70 shadow-[0_6px_18px_rgba(15,17,22,0.12)] transition-[color,border-color,box-shadow,transform] duration-200 hover:border-[#2c5cf2]/40 hover:text-[#2c5cf2] hover:shadow-[0_8px_22px_rgba(15,17,22,0.16)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c5cf2] lg:flex min-[1440px]:-right-12"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
