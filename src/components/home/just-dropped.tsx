"use client";

import { useEffect, useRef, useState } from "react";
import { HomeCard } from "@/components/home/home-card";
import { SectionBoxHeader } from "@/components/home/section-box-header";
import { ViewAllLink } from "@/components/home/view-all-link";
import { useJustDropped } from "@/hooks/use-just-dropped";
import { useProducts } from "@/hooks/use-products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const GRID_CLASS = "grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 lg:gap-4";
const MAX_PRODUCTS = 6;

/**
 * Homepage "Just dropped" — the trending products an admin picks in the Just
 * Dropped page, in the admin's order. With no picks it shows the newest products.
 * On tablet/desktop it is a single-row grid (four cards, six from lg). On phones it
 * becomes a hand-swipeable snap carousel showing two cards at a time and gliding to
 * the next pair every few seconds, like the reference storefront.
 */
export function JustDropped() {
  const { settings, ready } = useJustDropped();
  const { data, isLoading } = useProducts({ limit: "100" });
  const isMobile = useIsMobile();

  // The list arrives newest first, so the fallback needs no extra sort.
  const all = (data?.products ?? []).filter((product) => product.category !== "combo");
  const picked = settings?.productIds ?? [];
  const chosen = picked
    .map((id) => all.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
  const products = (chosen.length > 0 ? chosen : all).slice(0, MAX_PRODUCTS);
  const loading = isLoading || !ready;

  if (!loading && products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20" aria-label="Just dropped">
      <SectionBoxHeader
        title="Just dropped"
        action={<ViewAllLink href="/shop?tab=new" label="See all new" />}
      />
      {loading ? (
        <div className={GRID_CLASS}>
          {Array.from({ length: MAX_PRODUCTS }).map((_, index) => (
            <div key={index} className="aspect-[3/4] animate-pulse rounded-[22px] bg-[#f4f4f2]" />
          ))}
        </div>
      ) : isMobile ? (
        <MobileJustDroppedCarousel products={products} />
      ) : (
        <div className={GRID_CLASS}>
          {products.map((product, index) => (
            <HomeCard
              key={product.id}
              product={product}
              className={cn("w-full sm:w-full", index >= 4 && "hidden lg:block")}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}

/** Two cards per page, swipeable by hand, moving a full pair at a time every few seconds. */
function MobileJustDroppedCarousel({ products }: { products: Product[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);
  const pages: Product[][] = [];
  for (let index = 0; index < products.length; index += 2) {
    pages.push(products.slice(index, index + 2));
  }
  const loop = [...pages, ...pages];

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const totalPages = Math.ceil(products.length / 2);
    if (totalPages <= 1) return;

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

      if (nearestIndex >= totalPages) {
        element.scrollLeft = 0;
        nearestIndex = 0;
      }

      const logicalIndex = nearestIndex;
      if (logicalIndex === totalPages - 1) {
        const duplicateFirst = children[totalPages];
        const targetLeft = duplicateFirst ? duplicateFirst.offsetLeft : 0;
        if (targetLeft > element.scrollLeft) {
          element.scrollTo({ left: targetLeft, behavior: "smooth" });
        }
        if (resetTimer.current) window.clearTimeout(resetTimer.current);
        resetTimer.current = window.setTimeout(() => {
          if (scroller.current) scroller.current.scrollLeft = 0;
        }, 550);
      } else {
        const target = children[logicalIndex + 1];
        if (target) element.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      }
    };

    const interval = window.setInterval(advance, 3200);
    return () => {
      window.clearInterval(interval);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, [products.length]);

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
    }, 2200);
  };

  return (
    <div className="overflow-hidden">
      <div
        ref={scroller}
        data-swipe-ignore="true"
        onTouchStart={pause}
        onTouchEnd={resume}
        onPointerDown={pause}
        onPointerUp={resume}
        onPointerCancel={resume}
        onMouseDown={pause}
        onMouseUp={resume}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loop.map((page, pageIndex) => {
          const duplicate = pageIndex >= pages.length;
          return (
            <div
              key={`just-dropped-page-${pageIndex}-${page[0]?.id ?? "empty"}`}
              aria-hidden={duplicate ? true : undefined}
              inert={duplicate ? true : undefined}
              className="flex min-w-0 shrink-0 basis-full snap-start gap-3"
            >
              {page.map((product) => (
                <div key={`just-dropped-${product.id}`} className="min-w-0 w-[calc((100%-0.75rem)/2)] shrink-0">
                  <HomeCard product={product} className="h-full w-full sm:w-full" />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
