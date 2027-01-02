"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { safeHref } from "@/lib/safe-href";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import { useHeroSlides } from "@/hooks/use-hero-slides";
import { cn } from "@/lib/utils";

/** A poster image slide, either uploaded from the admin or bundled with the storefront. */
type HeroImageSlide = {
  kind: "image";
  id: string;
  imageUrl: string;
  targetUrl: string;
  altText?: string;
  /** Alternative artwork shown in place of the desktop image on smaller screens. */
  mobileImageUrl?: string;
  /** Breakpoint for the alternative artwork: `sm` below 640px, `md` below 768px. */
  mobileBreakpoint?: "sm" | "md";
  /** Uploaded posters cover their art-directed frame; the bundled promo keeps contain. */
  posterFit?: "cover" | "contain";
};

/** The Helix-branded fallback shown while no banners have been published. */
type HeroGSlide = {
  kind: "g";
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  footnote: string;
  imageUrl: string;
  imageAlt: string;
  noteOverline: string;
  noteTitle: string;
  noteText: string;
  tone: "paper" | "graphite";
};

type Slide = HeroImageSlide | HeroGSlide;

const G_SLIDES: HeroGSlide[] = [
  {
    kind: "g",
    id: "g-discover",
    eyebrow: "The Helix edit / Everyday gadgets",
    title: "Discover what's next.",
    text: "The ultimate destination for all your gadget needs — at the best price, with exceptional customer service.",
    primaryLabel: "Explore products",
    primaryHref: "/shop",
    secondaryLabel: "View the power edit",
    secondaryHref: "/shop?category=chargers",
    footnote: "A considered edit, not an endless aisle.",
    imageUrl: "/products/toocki-test/21.webp",
    imageAlt: "Toocki 80W desktop charging station with wireless pad and retractable USB-C cable",
    noteOverline: "Featured product",
    noteTitle: "80W Charging Station",
    noteText: "GaN · wireless pad · retractable USB-C",
    tone: "paper",
  },
  {
    kind: "g",
    id: "g-power",
    eyebrow: "The power edit",
    title: "Power without limits.",
    text: "Charging essentials built for your desk, your bag and everywhere between.",
    primaryLabel: "Explore charging",
    primaryHref: "/shop?category=chargers",
    secondaryLabel: "Shop all products",
    secondaryHref: "/shop",
    footnote: "Less waiting. More happening.",
    imageUrl: "/products/toocki-test/07.webp",
    imageAlt: "Toocki 140W USB-C to dual USB-C charging cable in cherry red",
    noteOverline: "Charging essential",
    noteTitle: "140W Power Splitter",
    noteText: "Dual USB-C · 1.2m braided",
    tone: "graphite",
  },
  {
    kind: "g",
    id: "g-connection",
    eyebrow: "Everyday connections",
    title: "Make every link count.",
    text: "Braided cables and smart accessories for the devices you use every day.",
    primaryLabel: "Shop cables",
    primaryHref: "/shop?category=cables",
    secondaryLabel: "New arrivals",
    secondaryHref: "/shop?tab=new",
    footnote: "Useful things, chosen well.",
    imageUrl: "/products/toocki-test/01.webp",
    imageAlt: "Toocki 2-in-1 USB-C cable with Apple Watch wireless charger",
    noteOverline: "New arrival",
    noteTitle: "2-in-1 Watch Cable",
    noteText: "100W USB-C · magnetic watch puck",
    tone: "paper",
  },
];

const SIO_PROMO_SLIDE: HeroImageSlide = {
  kind: "image",
  id: "sio-nano-65w-promo",
  imageUrl: "/banners/sio-nano-65w-banner.webp",
  mobileImageUrl: "/banners/sio-nano-65w-mobile.webp",
  targetUrl: "/product/sio/sio-nano-65w-gan-fast-charger-single-usb-c-port",
  altText: "SIO Nano 65W GaN fast charger — Power, refined. From ৳2,390",
};

const STATIC_SLIDES: Slide[] = [SIO_PROMO_SLIDE, ...G_SLIDES];

function mobileShadeFor(slide: Slide): string {
  if (slide.kind !== "g") return "#1a2024";
  return slide.tone === "graphite" ? "#0b0c10" : "#d9d7d1";
}

const IMAGEKIT_HOST = "ik.imagekit.io";

/** One full rotation of the hero carousel. The active indicator fills for this long. */
const HERO_AUTOPLAY_MS = 6500;

/**
 * Appends an ImageKit transformation to an ImageKit URL.
 *
 * `w-1600` matches the widest the banner is ever painted, `q-85` is visually
 * lossless for photography, and `f-auto` lets ImageKit serve AVIF/WebP. A URL
 * that already carries a `tr=` is left alone so the admin's crop is preserved.
 */
function posterSrc(imageUrl: string): string {
  if (!imageUrl.includes(IMAGEKIT_HOST) || /[?&]tr=/.test(imageUrl)) {
    return imageUrl;
  }

  return `${imageUrl}${imageUrl.includes("?") ? "&" : "?"}tr=w-1600,q-85,f-auto`;
}

/** An absolute link leaves the site, so it opens in a new tab with `noopener`. */
function isExternalHref(targetUrl: string): boolean {
  return targetUrl.startsWith("http://") || targetUrl.startsWith("https://");
}

/** A banner uploaded in the admin: finished artwork, so the whole poster is the link. */
function ImageSlidePoster({ slide, priority }: { slide: HeroImageSlide; priority: boolean }) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={posterSrc(slide.imageUrl)}
      alt={slide.altText?.trim() || "Helix promotion"}
      className={cn(
        "h-full w-full",
        slide.posterFit === "cover" ? "object-cover" : slide.mobileImageUrl ? "object-contain" : "object-cover",
      )}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );

  if (!slide.mobileImageUrl) return image;

  return (
    <picture className="block h-full w-full">
      <source
        media={slide.mobileBreakpoint === "md" ? "(max-width: 767px)" : "(max-width: 639px)"}
        srcSet={posterSrc(slide.mobileImageUrl)}
      />
      {image}
    </picture>
  );
}

/**
 * The Helix Liquid Glass banner — a compact strip with copy on the left and the
 * product stage on the right, sized to the Motion View banner proportion
 * (~2.9:1 on desktop) rather than a tall hero.
 */
function GSlideContent({
  slide,
  index,
  total,
  priority,
}: {
  slide: HeroGSlide;
  index: number;
  total: number;
  priority: boolean;
}) {
  const dark = slide.tone === "graphite";
  const HeadingTag = index === 0 ? "h1" : "h2";

  return (
    <div
      className={cn(
        "relative grid h-full w-full grid-cols-[1.08fr_0.92fr] items-stretch overflow-hidden rounded-[16px] sm:rounded-none",
        dark ? "text-white" : "text-ink",
      )}
      style={{
        background: dark
          ? "linear-gradient(155deg, #2a2f3a 0%, #15181e 54%, #0b0c10 100%)"
          : "radial-gradient(110% 120% at 78% 0%, #ffffff 0%, rgba(255,255,255,0) 58%), linear-gradient(160deg, #f6f6f4 0%, #ecece9 100%)",
      }}
    >
      <div className="relative z-10 flex flex-col justify-center px-5 pb-9 pt-4 sm:px-7 sm:py-6 lg:py-7 lg:pl-[76px] lg:pr-10 xl:pl-[88px] xl:pr-12">
        <p
          className={cn(
            "flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.14em] sm:gap-2.5 sm:text-[10px] sm:tracking-[0.2em]",
            dark ? "text-white/60" : "text-ink-soft",
          )}
        >
          <span className="h-px w-5 shrink-0 bg-accent sm:w-7" aria-hidden="true" />
          <span className="sm:hidden">{slide.eyebrow.split(" / ")[0]}</span>
          <span className="hidden sm:inline">{slide.eyebrow}</span>
        </p>
        <HeadingTag className="mt-2.5 max-w-[15ch] text-balance text-[26px] font-semibold leading-[1.01] tracking-[-0.04em] sm:mt-3 sm:text-[32px] lg:mt-3.5 lg:text-[clamp(32px,3.3vw,46px)]">
          {slide.title}
        </HeadingTag>
        {/* Phones get a two-line summary; the full line returns from tablet width up. */}
        <div
          className={cn(
            "mt-1.5 max-w-[34ch] text-[11px] leading-[1.45] sm:hidden",
            dark ? "text-white/70" : "text-ink-soft",
          )}
        >
          <p className="line-clamp-2">{slide.text}</p>
        </div>
        <p
          className={cn(
            "mt-2.5 hidden max-w-[46ch] text-[13px] leading-[1.6] sm:block lg:mt-3 lg:text-[14px]",
            dark ? "text-white/70" : "text-ink-soft",
          )}
        >
          {slide.text}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
          <Link
            href={slide.primaryHref}
            className="liquid-control inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(229,22,29,0.28)] hover:bg-accent-dark sm:h-10 sm:gap-2 sm:px-5 sm:text-[13px]"
          >
            {slide.primaryLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={slide.secondaryHref}
            className={cn(
              "liquid-control hidden h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold sm:inline-flex",
              dark ? "liquid-glass-dark text-white" : "liquid-glass text-ink",
            )}
          >
            {slide.secondaryLabel}
          </Link>
        </div>
        <p
          className={cn(
            "mt-3.5 hidden items-center gap-2 text-[10px] sm:flex",
            dark ? "text-white/55" : "text-ink-muted",
          )}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
          {slide.footnote}
        </p>
      </div>

      <div className="relative flex items-center justify-center px-3 pb-8 pt-4 sm:px-5 sm:py-5 lg:px-8">
        <span
          className={cn(
            "pointer-events-none absolute right-4 top-3 text-[9px] font-medium tracking-[0.14em] sm:right-5 sm:top-4 sm:text-[10px]",
            dark ? "text-white/50" : "text-ink-muted",
          )}
        >
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <div
          className={cn(
            "relative flex items-center justify-center",
            dark &&
              "h-[124px] w-[124px] overflow-hidden rounded-[22px] border border-white/15 bg-[radial-gradient(120%_120%_at_50%_35%,#ffffff_0%,#ecece9_78%)] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.4)] sm:h-[210px] sm:w-[220px] sm:rounded-[26px] lg:h-[250px] lg:w-[266px]",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.imageUrl}
            alt={slide.imageAlt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className={cn(
              "object-contain",
              dark
                ? "h-full w-full"
                : "h-[124px] w-[124px] max-w-full select-none mix-blend-multiply sm:h-[196px] sm:w-[196px] lg:h-[236px] lg:w-[236px]",
            )}
          />
        </div>

        <div
          className={cn(
            "absolute bottom-3 right-3 hidden max-w-[200px] items-center gap-3 rounded-[14px] px-3 py-2 sm:flex lg:bottom-4 lg:right-5 lg:max-w-[220px] lg:px-4 lg:py-2.5",
            dark ? "liquid-glass-dark text-white" : "liquid-glass-strong text-ink",
          )}
        >
          <div className="min-w-0">
            <span
              className={cn(
                "block text-[7px] font-semibold uppercase tracking-[0.16em] sm:text-[8px]",
                dark ? "text-white/55" : "text-ink-muted",
              )}
            >
              {slide.noteOverline}
            </span>
            <strong className="mt-0.5 block truncate text-[11px] font-semibold sm:text-[12px]">
              {slide.noteTitle}
            </strong>
            <span
              className={cn(
                "mt-0.5 block truncate text-[9px] sm:text-[10px]",
                dark ? "text-white/60" : "text-ink-soft",
              )}
            >
              {slide.noteText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { slides: fetchedSlides, isLoading } = useHeroSlides();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const touchStart = useRef<number | null>(null);

  const uploadedSlides: HeroImageSlide[] = fetchedSlides
    .filter((slide) => isRenderableImageSrc(slide.imageUrl))
    .map((slide) => ({
      kind: "image",
      id: slide.id,
      imageUrl: slide.imageUrl,
      mobileImageUrl: isRenderableImageSrc(slide.mobileImageUrl) ? slide.mobileImageUrl.trim() : undefined,
      mobileBreakpoint: "md",
      posterFit: "cover",
      targetUrl: slide.targetUrl,
      altText: slide.altText,
    }));

  const slides: Slide[] = !isLoading && uploadedSlides.length > 0 ? uploadedSlides : STATIC_SLIDES;
  const isStaticFallback = slides.some((slide) => slide.kind === "g");
  const hasStaticPromo =
    isStaticFallback && slides.some((slide) => slide.kind === "image" && slide.mobileImageUrl);
  // Admin-uploaded posters follow boAt's art direction: 1440 × 600 (12:5) on
  // desktop, with an optional dedicated mobile banner (1080 × 720, 3:2) below
  // 768px. Without a mobile upload, the desktop poster simply scales at 12:5.
  const hasUploadedPoster = !isLoading && uploadedSlides.length > 0;
  const slideCountRef = useRef(slides.length);

  useEffect(() => {
    slideCountRef.current = slides.length;
  }, [slides.length]);

  // A shorter list (or a different first slide) can leave the index past the end
  // after a refetch, which would render an empty frame. Clamped during render
  // rather than in an effect, so nothing is written back just to fix a read.
  const activeIndex = current < slides.length ? current : 0;
  const activeSlide = slides[activeIndex];
  const activeHasMobileArtwork =
    activeSlide?.kind === "image" &&
    activeSlide.mobileBreakpoint === "md" &&
    Boolean(activeSlide.mobileImageUrl);
  const activePaper = activeSlide?.kind === "g" && activeSlide.tone === "paper";
  const mobileShade = activeSlide ? mobileShadeFor(activeSlide) : "#1a2024";

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setCycle((value) => value + 1);
  }, []);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slideCountRef.current);
    setCycle((value) => value + 1);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slideCountRef.current) % slideCountRef.current);
    setCycle((value) => value + 1);
  }, []);

  /**
   * Hovering or keyboard focus pauses both the slide timer and its progress
   * animation. Resuming starts a fresh cycle so the bar restarts from a dot.
   */
  const syncPaused = useCallback((hovered: boolean, focused: boolean) => {
    const wasPaused = hoveredRef.current || focusedRef.current;
    hoveredRef.current = hovered;
    focusedRef.current = focused;
    const nowPaused = hovered || focused;
    setPaused(nowPaused);
    if (wasPaused && !nowPaused) setCycle((value) => value + 1);
  }, []);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(next, HERO_AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [next, paused, slides.length, activeIndex, activeSlide?.id, cycle]);

  return (
    <section
      className="relative w-full"
      data-swipe-ignore="true"
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") syncPaused(true, focusedRef.current);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") syncPaused(false, focusedRef.current);
      }}
      onFocus={(event) => {
        const keyboardFocus = event.target instanceof HTMLElement && event.target.matches(":focus-visible");
        syncPaused(hoveredRef.current, keyboardFocus);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          syncPaused(hoveredRef.current, false);
        }
      }}
    >
      <div
        className={cn(
          "hero-ambient mx-auto mt-0 w-full sm:mt-3 sm:w-[calc(100%-48px)] lg:w-[calc(100%-32px)]",
          hasUploadedPoster ? "max-w-[1440px]" : "max-w-[1360px] lg:max-w-[1920px]",
          hasStaticPromo && "hero-ambient--framed",
        )}
        style={{ "--hero-mobile-shade": mobileShade } as CSSProperties}
      >
        <div
          className={cn(
            "relative overflow-hidden",
            hasUploadedPoster
              ? cn(
                  "rounded-[16px] border border-border bg-white sm:rounded-[24px]",
                  activeHasMobileArtwork ? "aspect-[3/2] md:aspect-[12/5]" : "aspect-[12/5]",
                )
              : hasStaticPromo
                ? "h-[259px] sm:h-[300px] sm:rounded-[24px] sm:bg-[#07090d] lg:aspect-[1976/688] lg:h-auto lg:rounded-none"
                : activeSlide?.kind === "g"
                  ? "rounded-[16px] bg-surface-warm sm:rounded-[24px] sm:h-[300px] lg:aspect-[1976/688] lg:h-auto lg:rounded-none"
                  : "h-[140px] rounded-[16px] border border-border bg-white sm:h-[250px] sm:rounded-[24px] lg:h-[340px] xl:h-[360px]",
          )}
          onTouchStart={(event) => {
            touchStart.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const distance = event.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(distance) > 50) (distance < 0 ? next : prev)();
          }}
        >
          <div
            className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, i) => {
              if (slide.kind === "g") {
                return (
                  <div
                    key={slide.id}
                    className={cn(
                      "relative h-full w-full shrink-0",
                      hasStaticPromo && "hero-slide-frame",
                    )}
                    style={
                      hasStaticPromo
                        ? ({ "--hero-slide-shade": mobileShadeFor(slide) } as CSSProperties)
                        : undefined
                    }
                    aria-hidden={i === activeIndex ? undefined : true}
                    inert={i === activeIndex ? undefined : true}
                  >
                    <GSlideContent
                      slide={slide}
                      index={i}
                      total={slides.length}
                      priority={i === 0}
                    />
                  </div>
                );
              }

              const label = `${slide.altText?.trim() || "Promotion"} — shop now`;
              // Stored destination, so it goes through the href guard: an unsafe or
              // missing value sends the visitor to the shop instead of becoming an
              // anchor that a `javascript:` string could occupy.
              const targetHref = safeHref(slide.targetUrl) ?? "/shop";
              const linkClass = cn(
                "absolute inset-0 block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                hasStaticPromo &&
                  "inset-[10px] overflow-hidden rounded-[16px] sm:inset-0 sm:rounded-none",
              );

              return (
                <div
                  key={slide.id}
                  className={cn(
                    "relative h-full w-full shrink-0",
                    hasStaticPromo && "hero-slide-frame",
                  )}
                  style={
                    hasStaticPromo
                      ? ({ "--hero-slide-shade": mobileShadeFor(slide) } as CSSProperties)
                      : undefined
                  }
                  aria-hidden={i === activeIndex ? undefined : true}
                  inert={i === activeIndex ? undefined : true}
                >
                  {isExternalHref(targetHref) ? (
                    <a
                      href={targetHref}
                      className={linkClass}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ImageSlidePoster slide={slide} priority={i === 0} />
                    </a>
                  ) : (
                    <Link href={targetHref} className={linkClass} aria-label={label}>
                      <ImageSlidePoster slide={slide} priority={i === 0} />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {slides.length > 1 ? (
            <>
              <button
                type="button"
                onClick={prev}
                className="absolute left-5 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1a2024]/90 text-white shadow-[0_6px_18px_rgba(0,0,0,0.24)] backdrop-blur-md transition-colors hover:bg-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80 lg:flex"
                aria-label="Previous banner"
              >
                <ChevronLeft className="h-[18px] w-[18px]" />
              </button>

              <div
                className={cn("hero-dots", activePaper && "hero-dots--light")}
                role="group"
                aria-label="Choose a banner"
                data-paused={paused ? "true" : undefined}
                style={{ "--hero-interval": `${HERO_AUTOPLAY_MS}ms` } as CSSProperties}
              >
                {slides.map((slide, i) => {
                  const isActive = i === activeIndex;

                  return (
                    <button
                      key={`dot-${slide.id}`}
                      type="button"
                      onClick={() => goTo(i)}
                      className="hero-dot"
                      aria-label={`Go to banner ${i + 1}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        key={isActive ? `fill-${cycle}` : "core"}
                        aria-hidden="true"
                        className={cn("hero-dot-core", isActive && "hero-dot-core--active")}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                className="absolute right-5 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1a2024]/90 text-white shadow-[0_6px_18px_rgba(0,0,0,0.24)] backdrop-blur-md transition-colors hover:bg-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/80 lg:flex"
                aria-label="Next banner"
              >
                <ChevronRight className="h-[18px] w-[18px]" />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
