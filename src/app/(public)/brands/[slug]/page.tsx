import { Suspense } from "react";
import type { Metadata } from "next";
import { BrandPageContent, BrandPageSkeleton } from "@/components/brands/brand-page-content";
import { brandProfileBySlug, brandSlug } from "@/constants/brands";
import { decodePathSegment } from "@/lib/utils";
import { buildPageMetadata } from "@/lib/seo/metadata";

type BrandRouteParams = { slug: string };

/** Brand display name from the bundled profiles, or the slug in title case. */
function brandTitle(slug: string): string {
  const profile = brandProfileBySlug(slug);
  if (profile) return profile.name;

  return (
    brandSlug(slug)
      .split("-")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") || "Brand"
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<BrandRouteParams>;
}): Promise<Metadata> {
  const slug = decodePathSegment((await params).slug);
  const name = brandTitle(slug);

  return buildPageMetadata({
    title: `${name} Products Price in Bangladesh`,
    description: `Shop ${name} products at Helix — genuine warranty, cash on delivery and delivery all over Bangladesh.`,
    path: `/brands/${slug}`,
  });
}

export default async function BrandPage({ params }: { params: Promise<BrandRouteParams> }) {
  const slug = decodePathSegment((await params).slug);

  return (
    <Suspense fallback={<BrandPageSkeleton />}>
      <BrandPageContent slug={slug} />
    </Suspense>
  );
}
