"use client";

import Link from "next/link";
import { HomeCard } from "@/components/home/home-card";
import { SectionBoxHeader } from "@/components/home/section-box-header";
import { ViewAllLink } from "@/components/home/view-all-link";
import { useCategoryBanners } from "@/hooks/use-category-banners";
import { useProducts } from "@/hooks/use-products";
import { BUNDLED_CATEGORY_BANNERS } from "@/constants/category-banners";
import { categoryHref } from "@/constants/toocki";
import { useCategories } from "@/hooks/use-categories";
import { safeHref } from "@/lib/safe-href";
import { isRenderableImageSrc } from "@/lib/safe-image-src";
import type { CategoryBanner } from "@/types/category-banner";
import type { Product } from "@/types/product";

/**
 * One product block per category, laid out like the reference brand page: the
 * admin's banner image on top, then the category name with a "View All" link on
 * one line, then the grid. A block renders only if the category has products.
 */
/** Bundled sample artwork shown until a banner is uploaded from the admin panel. */
const SAMPLE_BANNER_BY_SLUG: Record<string, string> = {
  chargers: "/banners/chargers-sample.svg",
  "car-chargers": "/banners/car-chargers-sample.svg",
  "power-banks": "/banners/power-banks-sample.svg",
  "wireless-chargers": "/banners/wireless-chargers-sample.svg",
  accessories: "/banners/accessories-sample.svg",
};

/**
 * Wide banner strip. The image keeps its uploaded aspect ratio (no cropping) so
 * the artwork reads the same on phone, tablet and laptop. Recommended upload
 * size is around 1200 × 220 to 1440 × 400 px.
 */
function CategoryBannerImage({ banner, slug, title }: { banner: CategoryBanner | undefined; slug: string; title: string }) {
  const uploaded = banner && isRenderableImageSrc(banner.imageUrl) ? banner.imageUrl.trim() : null;
  const bundled = BUNDLED_CATEGORY_BANNERS[slug];
  const imageUrl = uploaded ?? bundled?.src ?? SAMPLE_BANNER_BY_SLUG[slug];
  if (!imageUrl) return null;

  const srcSet = uploaded ? undefined : bundled?.srcSet;
  const href = safeHref(banner?.targetUrl) ?? categoryHref(slug);
  const image = (
    <img
      src={imageUrl}
      srcSet={srcSet}
      sizes={srcSet ? "(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), min(calc(100vw - 6rem), 1344px)" : undefined}
      alt={uploaded ? banner?.altText || `Helix ${title} banner` : bundled?.alt ?? `Helix ${title} banner`}
      className="block h-auto w-full rounded-[8px]"
    />
  );

  return (
    <Link href={href} className="block no-underline">
      {image}
    </Link>
  );
}

/** Each category block shows at most six cards: two columns × three rows on phones. */
const MAX_PRODUCTS_PER_CATEGORY = 6;

export function CategoryShowcase() {
  const { data } = useProducts({ limit: "100" });
  const { bySlug } = useCategoryBanners();
  const { categories } = useCategories();
  const products = (data?.products ?? []).filter((product) => product.category !== "combo");

  const blocks = categories
    .map((category) => ({
      slug: category.slug,
      title: category.label,
      items: products
        .filter((product) => product.category === category.slug)
        .slice(0, MAX_PRODUCTS_PER_CATEGORY),
    }))
    .filter((block) => block.items.length > 0);

  if (blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block) => (
        <section key={block.slug} className="mx-auto mb-[25px] max-w-[1440px] px-4 sm:px-6 lg:px-12" aria-label={`Helix ${block.title}`}>
          <div className="mb-7 sm:mb-8">
            <CategoryBannerImage banner={bySlug[block.slug]} slug={block.slug} title={block.title} />
          </div>

          <SectionBoxHeader title={`Helix ${block.title}`} action={<ViewAllLink href={categoryHref(block.slug)} />} />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6 lg:gap-6">
            {block.items.map((product: Product) => (
              <HomeCard key={product.id} product={product} className="w-full sm:w-full" />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
