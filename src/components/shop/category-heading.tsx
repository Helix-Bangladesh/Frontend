import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CategoryBannerFallback } from "@/components/shop/category-banner-fallback";
import { BUNDLED_CATEGORY_BANNERS } from "@/constants/category-banners";
import { useCategoryBanners } from "@/hooks/use-category-banners";
import { isRenderableImageSrc } from "@/lib/safe-image-src";

/**
 * Category header: title on the left, breadcrumb on the right, then the wide
 * category banner. An uploaded banner wins, then bundled artwork, then the
 * generated Helix fallback.
 */
export function CategoryHeading({ slug, title, art }: { slug: string; title: string; art?: string }) {
  const { bySlug } = useCategoryBanners();
  const banner = bySlug[slug];
  const uploadedSrc = banner && isRenderableImageSrc(banner.imageUrl) ? banner.imageUrl.trim() : null;
  const bundled = BUNDLED_CATEGORY_BANNERS[slug];
  const bannerSrc = uploadedSrc ?? bundled?.src ?? null;
  const bannerSrcSet = uploadedSrc ? undefined : bundled?.srcSet;
  const bannerAlt = uploadedSrc ? banner?.altText || `${title} at Helix` : bundled?.alt ?? `${title} at Helix`;

  return (
    <div className="pb-1.5 sm:pb-2 md:pb-4">
      <div className="flex items-center justify-between gap-3 py-3">
        <h1 className="min-w-0 flex-1 text-[18px] font-[700] leading-[1.2] tracking-[-0.04em] text-ink min-[380px]:tracking-[-0.025em] sm:text-[22px] md:text-[24px]">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="min-w-0 shrink-0">
          <ol className="flex items-center gap-1 whitespace-nowrap text-[13px] leading-5 text-ink/65 sm:gap-1.5 sm:text-sm">
            <li>
              <Link href="/" className="text-ink/65 no-underline transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="flex items-center">
              <ChevronRight className="h-3.5 w-3.5 text-ink/40 sm:h-4 sm:w-4" strokeWidth={1.75} />
            </li>
            <li aria-current="page" className="max-w-[112px] truncate text-ink/80 sm:max-w-none">
              {title}
            </li>
          </ol>
        </nav>
      </div>

      <div
        data-category-banner
        className="overflow-hidden rounded-[8px] bg-surface-warm shadow-[inset_0_0_0_1px_rgba(11,11,12,0.06)]"
      >
        {bannerSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={bannerSrc}
            srcSet={bannerSrcSet}
            sizes={bannerSrcSet ? "(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), min(calc(100vw - 6rem), 1344px)" : undefined}
            alt={bannerAlt}
            className="block h-auto w-full rounded-[8px]"
          />
        ) : (
          <CategoryBannerFallback slug={slug} title={title} art={art} />
        )}
      </div>
    </div>
  );
}
