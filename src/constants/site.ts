import type { Product } from "@/types/product";
// Explicit .ts extension: `scripts/verify-seo.ts` imports this module (and its
// consumers in `src/lib/seo/`) directly under Node's type stripping, which
// resolves relative specifiers by their real file name.
import { CATALOG_2026_PRODUCTS } from "./catalog-2026.ts";

export const SITE_NAME = "G";
export const SITE_DESCRIPTION =
  "Thoughtfully chosen technology, everyday essentials and useful gadgets from G in Bangladesh.";
// TODO: set the real G domain before deploying.
export const SITE_URL = "http://localhost:3000";

// WhatsApp order number (international format, digits only).
// PLACEHOLDERS: replace these three with the real G details before launch.
export const SITE_WHATSAPP: string = "123456789";
export const SITE_EMAIL: string = "hello@g.example";
export const SITE_PHONE: string = "123456789";
// PLACEHOLDER Facebook page name (used for the Messenger chat button): facebook.com/<name>.
export const SITE_FACEBOOK_PAGE: string = "g.bd";

// PLACEHOLDER hours: confirm before launch.
export const SUPPORT_HOURS: string = "10:00 AM – 6:00 PM, Saturday to Thursday";

// TODO: replace with the hashtag you will use.
export const SITE_HASHTAG = "#G";

// TODO: confirm the warranty period before launch.
export const WARRANTY_MONTHS = 6;

export type NavLinkConfig = {
  label: string;
  href?: string;
  comingSoon?: boolean;
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/shop" },
  { label: "Combo", href: "/combo" },
  { label: "Offers", comingSoon: true },
  { label: "New Arrival", href: "/shop?tab=new" },
  { label: "Best Seller", href: "/shop?bestSeller=true" },
] as const satisfies readonly NavLinkConfig[];

export const BRANDS = ["Toocki"];

export const CATEGORIES: { name: string; slug: string }[] = [];

/** No products are bundled with the site: they come from the admin. */
export const DUMMY_PRODUCTS: Product[] = [...CATALOG_2026_PRODUCTS];

export const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Most Popular", value: "popular" },
];
