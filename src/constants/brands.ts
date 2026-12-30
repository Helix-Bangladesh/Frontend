/**
 * Bundled brand profiles for the brand pages.
 *
 * The admin's brand collection may be empty (or carry only a logo and ordering),
 * so a brand page resolves its display name and tagline from here when the API
 * has no matching row. Product filtering always uses the resolved brand name,
 * which matches `product.brand` in the catalogue.
 */
export type BrandProfile = {
  name: string;
  slug: string;
  tagline: string;
};

export const BRAND_PROFILES: BrandProfile[] = [
  { name: "OnePlus", slug: "oneplus", tagline: "Never Settle" },
  { name: "Plextone", slug: "plextone", tagline: "Sound without limits" },
  { name: "SIO", slug: "sio", tagline: "Fast charging, built to last" },
  { name: "Anker", slug: "anker", tagline: "Power your everyday" },
  { name: "Toocki", slug: "toocki", tagline: "Charging, simplified" },
  { name: "ABEEL", slug: "abeel", tagline: "Quality, Fast, Reliable" },
  { name: "Xiaomi", slug: "xiaomi", tagline: "Innovation for everyone" },
  { name: "Baseus", slug: "baseus", tagline: "Smart accessories, every day" },
  { name: "realme", slug: "realme", tagline: "Dare to Leap" },
  { name: "UGREEN", slug: "ugreen", tagline: "Connect with confidence" },
  { name: "Essager", slug: "essager", tagline: "Make life more meaningful" },
];

/** URL slug for a brand name (`Black Shark` → `black-shark`). */
export function brandSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Profile for a slug, case-insensitive; `undefined` when the slug is unknown. */
export function brandProfileBySlug(slug: string): BrandProfile | undefined {
  const key = brandSlug(slug);
  return BRAND_PROFILES.find((profile) => profile.slug === key);
}
