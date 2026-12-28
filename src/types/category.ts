/** A storefront category, from the public /categories API or the bundled fallback. */
export type StoreCategory = {
  id?: string;
  slug: string;
  label: string;
  /** Bundled fallback artwork name in /public/art for the default categories. */
  art?: string;
  /** Uploaded category artwork URL (from the admin Categories page). */
  imageUrl?: string;
  altText?: string;
  order?: number;
};

/** Raw category row returned by GET /categories. */
export type ApiCategory = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  imageAlt?: string;
  order: number;
  isActive: boolean;
};
