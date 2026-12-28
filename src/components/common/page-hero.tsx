import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The storefront's section hero — one shared design for every main-menu page.
 *
 * Extracted from the `/shop` banner so Brands, Blog and any future page (Sales)
 * cannot drift from it: the watermark opacity, heading colour, subtitle contrast,
 * corner radius, padding and stacking order live here once.
 *
 * Layering is explicit: the gradient and watermark are `z-0`, the text block is
 * `z-10`. The watermark is `aria-hidden` and `pointer-events-none`, so it is a
 * texture for sighted users and invisible to assistive tech.
 */
export interface PageHeroProps {
  /** Large, faint background word, e.g. `SHOP`, `BRANDS`, `BLOG`. */
  watermarkText: string;
  /** The page's `<h1>`. */
  headingText: ReactNode;
  /** Supporting line under the heading. Omitted when empty. */
  subtitleText?: ReactNode;
  /** Extra classes for the outer container, e.g. spacing overrides. */
  className?: string;
}

export function PageHero({ watermarkText, headingText, subtitleText, className }: PageHeroProps) {
  return (
    <div
      className={cn(
        // Fixed-height band: `min-h` + flex centring means a one-line and a
        // two-line subtitle produce the SAME 250px box on every page.
        "liquid-glass relative mb-6 flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-[24px] px-4 py-10 text-center sm:mb-8",
        className
      )}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/60 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="font-display text-7xl font-medium uppercase tracking-[0.12em] text-ink/[0.04] sm:text-9xl md:text-[160px]"
        >
          {watermarkText}
        </span>
      </div>
      <div className="relative z-10 w-full max-w-3xl">
        <h1 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink md:text-[32px]">
          {headingText}
        </h1>
        {subtitleText ? <p className="mt-3 text-base text-ink-soft">{subtitleText}</p> : null}
      </div>
    </div>
  );
}
