import type { Metadata } from "next";
import { HeroSection } from "@/components/common/hero-section";
import { HeroPromiseBar } from "@/components/home/hero-promise-bar";
import { BlogRow } from "@/components/home/blog-row";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { CategoryTiles } from "@/components/home/category-tiles";
import { JustDropped } from "@/components/home/just-dropped";
import { PreOrderBanner } from "@/components/home/pre-order-banner";
import { BrandStrip } from "@/components/home/brand-strip";
import { TopPicks } from "@/components/home/top-picks";
import { TrustStrip } from "@/components/home/trust-strip";
import { JsonLd } from "@/components/seo/json-ld";
import { generateOrganizationJsonLd, generateWebSiteJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_HOME_TITLE } from "@/constants/site";
import { getInitialHomePromiseBar } from "@/lib/home-promise-bar-server";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_HOME_TITLE,
  description:
    "Explore smarter technology, everyday essentials and useful gadgets — chargers, cables, power banks and mobile accessories at Helix in Bangladesh.",
  path: "/",
  // The title already carries the brand; the root template would repeat it.
  absoluteTitle: true,
});

/** Section order follows the reference homepage layout. */
export default async function HomePage() {
  const initialPromiseBar = await getInitialHomePromiseBar();

  return (
    <div className="bg-surface">
      {/* Site-wide identity: the Organization node is the anchor (via @id) that
          every page's structured data can reference, and the WebSite node
          carries the sitelinks search box. */}
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateWebSiteJsonLd()} />
      <HeroSection />
      <HeroPromiseBar initialData={initialPromiseBar} />
      <BrandStrip />
      <CategoryTiles />
      <JustDropped />
      <PreOrderBanner />
      <TopPicks />
      <CategoryShowcase />
      <TrustStrip />
      <BlogRow />
    </div>
  );
}
