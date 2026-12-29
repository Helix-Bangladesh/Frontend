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
  { name: "Anker", slug: "anker", tagline: "Power your everyday" },
  { name: "Xiaomi", slug: "xiaomi", tagline: "Innovation for everyone" },
  { name: "Baseus", slug: "baseus", tagline: "Smart accessories, every day" },
  { name: "UGREEN", slug: "ugreen", tagline: "Connect with confidence" },
  { name: "Black Shark", slug: "black-shark", tagline: "Built for gamers" },
  { name: "Plextone", slug: "plextone", tagline: "Sound without limits" },
  { name: "Jcally", slug: "jcally", tagline: "Precision audio gear" },
  { name: "QKZ", slug: "qkz", tagline: "Hear every detail" },
  { name: "Piva", slug: "piva", tagline: "Everyday tech essentials" },
  { name: "Kinyo", slug: "kinyo", tagline: "Smart living, simplified" },
  { name: "Toocki", slug: "toocki", tagline: "Charging, simplified" },
  { name: "SIO", slug: "sio", tagline: "Fast charging, built to last" },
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
