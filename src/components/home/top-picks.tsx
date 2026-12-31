"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { TOP_PICKS, type TopPick } from "@/constants/top-picks";
import { cn, formatPrice } from "@/lib/utils";

/** Each slide's width leaves two full cards and 30% of the next on a phone. */
const SLIDE_CLASS =
  "min-w-0 shrink-0 snap-start w-[calc((100%_-_24px)/2.3)] sm:w-[calc((100%_-_48px)/3.3)] lg:w-[calc((100%_-_64px)/4.3)] xl:w-[calc((100%_-_64px)/5)]";

/**
 * One editorial product card: a portrait clip (or still) fills the top, with the
 * product picture overlapping its lower edge, then the name, rating and prices.
 *
 * The clip plays silently on a loop only while it is on screen, and never for
 * people who ask their device for less motion. Artwork remains behind it while
 * it loads and if it cannot play.
 */
function PickCard({ pick, duplicate = false }: { pick: TopPick; duplicate?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const showVideo = Boolean(pick.video) && !failed;
  const stars = Math.max(0, Math.min(5, Math.round(pick.rating)));
  const hasCompare = Boolean(pick.compareAtPrice && pick.compareAtPrice > pick.price);
  const thumbnailSrc = pick.thumbnail ?? `/art/${pick.art}.svg`;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.4 },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [showVideo]);

  return (
    <Link
      href={pick.href}
      aria-label={`${pick.name}, ${formatPrice(pick.price)}`}
      aria-hidden={duplicate ? true : undefined}
      inert={duplicate ? true : undefined}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[10px] border border-ink/[0.07] bg-white text-center no-underline shadow-[0_3px_14px_rgba(15,17,22,0.07)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,17,22,0.13)] motion-reduce:transition-none"
    >
      <span className={cn("relative flex aspect-[4/5] w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b", pick.tone)}>
        {!pick.mediaImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/art/${pick.art}.svg`}
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 w-[84%] max-w-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : null}
        {showVideo ? (
          <video
            ref={video}
            src={pick.video}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        {!showVideo && pick.mediaImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pick.mediaImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
      </span>

      <span className="relative flex flex-1 flex-col items-center px-1.5 pb-1.5 min-[380px]:px-2.5 min-[380px]:pb-[5px] sm:pb-2.5">
        <span className="relative z-10 -mt-[30px] flex h-[75px] w-full shrink-0 justify-center pb-[5px]">
          <span className="block h-[70px] w-[70px] overflow-hidden rounded-[4px] border border-[#eeeeee] bg-white p-[3px] shadow-[0_1px_2px_rgba(15,17,22,0.05)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumbnailSrc} alt="" aria-hidden="true" className="h-full w-full object-contain" />
          </span>
        </span>

        <span className="block w-full truncate text-[13px] font-[700] leading-[22px] tracking-[-0.025em] text-ink min-[380px]:text-[14px] min-[380px]:leading-[25px] min-[380px]:tracking-[-0.01em] sm:text-[16px] sm:leading-[26px] lg:text-[18px] lg:leading-[30px] xl:text-[20px] xl:leading-[34px]">
          {pick.name}
        </span>

        <span
          role="img"
          aria-label={`${pick.rating.toFixed(1)} out of 5 stars from ${pick.reviewCount} reviews`}
          className="mt-0.5 flex items-center justify-center whitespace-nowrap sm:mt-1"
        >
          <span aria-hidden="true" className="inline-flex items-center gap-1 min-[380px]:gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                strokeWidth={0}
                className={cn(
                  "h-3 w-3 min-[380px]:h-3.5 min-[380px]:w-3.5 sm:h-4 sm:w-4 xl:h-[18px] xl:w-[18px]",
                  star <= stars ? "fill-[#f5b301] text-[#f5b301]" : "fill-[#d4d4d4] text-[#d4d4d4]",
                )}
              />
            ))}
          </span>
          <span aria-hidden="true" className="ml-1 inline-block h-3 w-px bg-ink/30 min-[380px]:ml-1.5 min-[380px]:h-3.5 sm:ml-2 sm:h-4 xl:h-[18px]" />
          <span aria-hidden="true" className="pl-1 text-[10px] font-medium leading-none text-ink/75 min-[380px]:pl-1.5 min-[380px]:text-xs sm:pl-2 sm:text-sm">
            ({pick.reviewCount})
          </span>
        </span>

        <span className="mt-1.5 flex items-baseline justify-center whitespace-nowrap sm:mt-2.5">
          <span className="text-[13px] font-[700] leading-[20px] text-ink min-[380px]:text-[14px] min-[380px]:leading-[22px] sm:text-base sm:leading-6 lg:text-[18px] xl:text-[20px] xl:leading-[34px]">
            {formatPrice(pick.price)}
          </span>
          {hasCompare ? (
            <span className="ml-[5px] text-[9px] font-normal leading-[16px] text-[#808080] line-through decoration-[1px] min-[380px]:text-[10px] min-[380px]:leading-[18px] sm:text-xs lg:text-[13px] xl:text-sm">
              {formatPrice(pick.compareAtPrice as number)}
            </span>
          ) : null}
        </span>
      </span>
    </Link>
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

/**
 * One swipeable rail for every screen. At 1440px five cards fill the row; as the
 * viewport narrows it shows 4 + 30% of the next, 3 + 30%, then 2 + 30% on phones.
 * On phones only it also glides one card forward every few seconds, stopping
 * while a finger, pointer or keyboard focus is on it.
 */
function TopPicksRail() {
  const isLooping = useIsMobile();
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);
  const items = isLooping ? [...TOP_PICKS, ...TOP_PICKS] : TOP_PICKS;

  useEffect(() => {
    if (!isLooping) return;
    const element = scroller.current;
    if (!element) return;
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

      const logicalIndex = nearestIndex % TOP_PICKS.length;
      if (logicalIndex === TOP_PICKS.length - 1) {
        const duplicateFirst = children[TOP_PICKS.length];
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
  }, [isLooping]);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const pause = () => {
    if (!isLooping) return;
    paused.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
  };

  const resume = () => {
    if (!isLooping) return;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      paused.current = false;
    }, 2200);
  };

  return (
    <div
      ref={scroller}
      role="region"
      aria-roledescription="carousel"
      aria-label="Your New Favourite picks"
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
      className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
    >
      {items.map((pick, index) => (
        <div key={`${pick.name}-${index}`} className={SLIDE_CLASS}>
          <PickCard pick={pick} duplicate={index >= TOP_PICKS.length} />
        </div>
      ))}
    </div>
  );
}

export function TopPicks() {
  return (
    <section
      aria-labelledby="top-picks-title"
      className="mx-auto mb-[25px] max-w-[1440px] px-4 sm:px-6 lg:px-12"
    >
      <h2
        id="top-picks-title"
        className="mb-4 text-left text-[24px] font-[700] leading-[1.3] tracking-[-0.025em] text-ink sm:mb-5 sm:text-[28px] lg:text-[32px]"
      >
        Your New Favourite!
      </h2>
      <TopPicksRail />
    </section>
  );
}
