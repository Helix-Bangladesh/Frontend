import type { Product } from "@/types/product";
// Explicit .ts extension: `scripts/verify-seo.ts` imports this module (and its
// consumers in `src/lib/seo/`) directly under Node's type stripping, which
// resolves relative specifiers by their real file name.
import { CATALOG_2026_PRODUCTS } from "./catalog-2026.ts";

export const SITE_NAME = "Helix";
export const SITE_TAGLINE = "The Biggest Online Gadget Shop in Bangladesh";
export const SITE_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  "The ultimate destination for all your gadget needs in your daily life at the best price in Bangladesh, with exceptional customer service.";
export const SITE_URL = "https://helixbangladesh.com";

/** Shared “last updated” date shown on the company policy pages. */
export const POLICY_LAST_UPDATED = "1 January 2027";

// Public contact details. The Helix phone number is the default; environment
// variables can override it per deployment without a code change.
const DEFAULT_SITE_PHONE = "+8801303100179";
export const SITE_EMAIL: string = process.env.NEXT_PUBLIC_SITE_EMAIL?.trim() || "hello@helixbangladesh.com";
export const SITE_PHONE: string = process.env.NEXT_PUBLIC_SITE_PHONE?.trim() || DEFAULT_SITE_PHONE;
const rawWhatsApp = process.env.NEXT_PUBLIC_SITE_WHATSAPP?.replace(/\D/g, "") || SITE_PHONE.replace(/\D/g, "");
export const SITE_WHATSAPP: string = rawWhatsApp.startsWith("0") ? `880${rawWhatsApp.slice(1)}` : rawWhatsApp;
// Messenger chat page (facebook.com/<name>), configured when the real page is ready.
export const SITE_FACEBOOK_PAGE: string = process.env.NEXT_PUBLIC_SITE_FACEBOOK_PAGE?.trim() || "";

export const SUPPORT_HOURS: string = "10:00 AM – 6:00 PM, Saturday to Thursday";

// TODO: replace with the hashtag you will use.
export const SITE_HASHTAG = "#Helix";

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
