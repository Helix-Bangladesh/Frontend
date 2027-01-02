// Explicit `.ts` extension: `src/lib/seo/json-ld.ts` (and therefore
// `scripts/verify-seo.ts`, which runs under Node's type stripping) imports this
// module, and Node resolves relative specifiers by their real file name.

/**
 * Social profiles shown in the storefront footer and mirrored in the
 * Organization JSON-LD `sameAs` list. Networks not listed here render as
 * "coming soon" instead of linking to an unrelated account.
 */

/** Social network keys used by the footer icons and the SEO sameAs map. */
export type SocialIconName = "facebook" | "instagram" | "tiktok" | "youtube";

export type SocialLink = {
  name: string;
  href: string;
  icon: SocialIconName;
};

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/helixbangladeshofficial",
    icon: "facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/helix_bangladesh/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@helix.bangladesh",
    icon: "tiktok",
  },
];
