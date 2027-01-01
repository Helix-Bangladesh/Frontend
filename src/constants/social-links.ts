// Explicit `.ts` extension: `src/lib/seo/json-ld.ts` (and therefore
// `scripts/verify-seo.ts`, which runs under Node's type stripping) imports this
// module, and Node resolves relative specifiers by their real file name.

/**
 * Social profiles shown in the storefront footer.
 *
 * Add Helix's real profile URLs here at launch. Until then each network renders as
 * "coming soon" instead of linking to an account that does not belong to Helix.
 */

/** Social network keys used by the footer icons and the SEO sameAs map. */
export type SocialIconName = "facebook" | "instagram" | "tiktok" | "youtube";

export type SocialLink = {
  name: string;
  href: string;
  icon: SocialIconName;
};

export const SOCIAL_LINKS: readonly SocialLink[] = [];
