/**
 * Category banner artwork bundled with the storefront. An uploaded banner from
 * the admin Category Banners panel takes priority; these are used when a
 * category has no upload yet.
 */
export type BundledCategoryBanner = {
  src: string;
  srcSet?: string;
  alt: string;
};

export const BUNDLED_CATEGORY_BANNERS: Record<string, BundledCategoryBanner> = {
  cables: {
    src: "/banners/cables-banner.webp",
    srcSet:
      "/banners/cables-banner-960.webp 960w, /banners/cables-banner-1400.webp 1400w, /banners/cables-banner.webp 2000w",
    alt: "Braided charging cables from SIO, Toocki, Xiaomi, Anker and Essager",
  },
};
