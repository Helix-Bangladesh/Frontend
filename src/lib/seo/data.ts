/**
 * SEO — server-side data access for metadata, JSON-LD and the sitemap.
 *
 * The storefront renders its catalogue on the client (React Query over
 * `src/services/*`), so nothing about a product is known on the server by
 * default. `generateMetadata` and JSON-LD, however, only exist if they are in
 * the *server* HTML — a crawler that does not execute JavaScript never sees a
 * client-rendered `<title>`.
 *
 * So this module re-reads the same public API on the server. It is deliberately
 * best-effort:
 *
 *   - `NEXT_PUBLIC_API_URL` unset (CI, a fresh checkout) → no request at all;
 *   - a slow or failing API → a bounded timeout, then `null`, never a throw.
 *
 * `generateMetadata` must not be able to fail a page render. Bundled fixtures
 * (`CATALOG_2026_PRODUCTS`, `DUMMY_PRODUCTS`) are used only when no API base
 * is configured (offline CI); a configured production site never exposes demo
 * products as metadata, JSON-LD or sitemap entries.
 *
 * The explicit `.ts` extensions are required because `scripts/verify-seo.ts`
 * imports this chain under Node's type stripping.
 */
import { cache } from "react";
import type { Product } from "@/types/product";
import { CATALOG_2026_PRODUCTS } from "../../constants/catalog-2026.ts";
import { DUMMY_PRODUCTS } from "../../constants/site.ts";
import { BLOG_POSTS } from "../../constants/blog.ts";

/** Abort a metadata fetch after this long; a page render must never hang. */
const FETCH_TIMEOUT_MS = 4000;

/** How long a successful catalogue metadata fetch stays warm. */
const REVALIDATE_SECONDS = 3600;

/** Blog publishing is immediate, so sitemap discovery refreshes more often. */
export const BLOG_SITEMAP_REVALIDATE_SECONDS = 300;

/** Max rows requested when building the sitemap. */
const CATALOG_PAGE_SIZE = 200;

type NextFetchInit = RequestInit & { next?: { revalidate?: number } };

/** Read lazily so a harness can clear the variable before calling in. */
function apiBase(): string {
  return (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
}

function isProduct(value: unknown): value is Product {
  const candidate = value as Partial<Product> | null | undefined;
  return (
    !!candidate &&
    typeof candidate === "object" &&
    typeof candidate.slug === "string" &&
    candidate.slug.length > 0 &&
    typeof candidate.name === "string" &&
    candidate.name.length > 0
  );
}

/** GET a JSON document, or `null` for any failure. Never throws. */
async function fetchJson(path: string, revalidateSeconds = REVALIDATE_SECONDS): Promise<unknown | null> {
  const base = apiBase();
  if (!base) {
    return null;
  }

  try {
    const init: NextFetchInit = {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: revalidateSeconds },
    };
    const response = await fetch(`${base}${path}`, init);
    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch {
    return null;
  }
}

/** Everything the storefront ships, combos included. */
const LOCAL_PRODUCTS: readonly Product[] = [...CATALOG_2026_PRODUCTS, ...DUMMY_PRODUCTS];

function isCombo(product: Product): boolean {
  return product.itemType === "combo" || product.category === "combo";
}

function dedupeBySlug(products: readonly Product[]): Product[] {
  const seen = new Map<string, Product>();
  for (const product of products) {
    if (!seen.has(product.slug)) {
      seen.set(product.slug, product);
    }
  }

  return Array.from(seen.values());
}

/** Bundled non-combo products — the offline fallback for `/product/[brand]/[slug]`. */
export const LOCAL_CATALOG_PRODUCTS: readonly Product[] = dedupeBySlug(
  LOCAL_PRODUCTS.filter((product) => !isCombo(product)),
);

/** Bundled combo products — the offline fallback for `/combo/[slug]`. */
export const LOCAL_CATALOG_COMBOS: readonly Product[] = dedupeBySlug(
  LOCAL_PRODUCTS.filter(isCombo),
);

function asProduct(payload: unknown, key: "product" | "combo"): Product | null {
  const value = (payload as Record<string, unknown> | null)?.[key];
  return isProduct(value) ? value : null;
}

export type ProductLookup =
  | { status: "found"; product: Product }
  | { status: "missing" }
  | { status: "unavailable" };

type DetailedResponse =
  | { status: "ok"; payload: unknown }
  | { status: "missing" }
  | { status: "unavailable" };

/** Like `fetchJson`, but keeps a definitive 404 apart from every other failure. */
async function fetchJsonDetailed(path: string): Promise<DetailedResponse> {
  const base = apiBase();
  if (!base) {
    return { status: "unavailable" };
  }

  try {
    const init: NextFetchInit = {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    };
    const response = await fetch(`${base}${path}`, init);
    if (response.status === 404) {
      return { status: "missing" };
    }

    if (!response.ok) {
      return { status: "unavailable" };
    }

    return { status: "ok", payload: await response.json() };
  } catch {
    return { status: "unavailable" };
  }
}

/**
 * A product, plus why it is absent when it is.
 *
 * `getProductBySlug` flattens "the API answered 404" and "the request failed"
 * into `null`, which is right for metadata but wrong for an HTTP status: a
 * deleted product must answer 404, while a transient outage must not. The
 * product layout uses this so only a definitive answer becomes `notFound()`.
 *
 * Wrapped in `cache()`: `generateMetadata` and the segment layout both ask for
 * the same slug during one render, and React's request-scoped cache collapses
 * that into a single API call.
 */
export const lookupProductBySlug = cache(async (slug: string): Promise<ProductLookup> => {
  if (!slug) {
    return { status: "missing" };
  }

  // Bundled demo products are only an offline/CI fixture. Once an API base is
  // configured (including production), an absent or unpublished product is
  // never resurrected from the fixture as indexable content.
  if (!apiBase()) {
    const local = LOCAL_CATALOG_PRODUCTS.find((product) => product.slug === slug);
    return local ? { status: "found", product: local } : { status: "missing" };
  }

  const result = await fetchJsonDetailed(`/products/${encodeURIComponent(slug)}`);
  if (result.status === "ok") {
    const product = asProduct(result.payload, "product");
    if (product && !isCombo(product)) {
      return { status: "found", product };
    }
  }

  return result.status === "missing" ? { status: "missing" } : { status: "unavailable" };
});

/** Combo counterpart of {@link lookupProductBySlug}. */
export const lookupComboBySlug = cache(async (slug: string): Promise<ProductLookup> => {
  if (!slug) {
    return { status: "missing" };
  }

  if (!apiBase()) {
    const local = LOCAL_CATALOG_COMBOS.find((combo) => combo.slug === slug);
    return local ? { status: "found", product: local } : { status: "missing" };
  }

  const result = await fetchJsonDetailed(`/combos/${encodeURIComponent(slug)}`);
  if (result.status === "ok") {
    const combo = asProduct(result.payload, "combo");
    if (combo && isCombo(combo)) {
      return { status: "found", product: combo };
    }
  }

  return result.status === "missing" ? { status: "missing" } : { status: "unavailable" };
});

/** A single product, API first, bundled constants second. */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const result = await lookupProductBySlug(slug);
  return result.status === "found" ? result.product : null;
}

/** A single combo — API/offline fixture via the lookup that separates 404 from outage. */
export async function getComboBySlug(slug: string): Promise<Product | null> {
  const result = await lookupComboBySlug(slug);
  return result.status === "found" ? result.product : null;
}

export interface SeoCatalog {
  products: Product[];
  combos: Product[];
}

interface SeoBlogPost {
  slug: string;
  createdAt?: string;
}

function isBlogSummary(value: unknown): value is { slug: string; publishedAt?: string; createdAt?: string } {
    const candidate = value as { slug?: unknown } | null | undefined;
    return !!candidate && typeof candidate.slug === "string" && candidate.slug.length > 0;
}

/**
 * The blog slugs for the sitemap.
 *
 * Live API when it is reachable; the bundled constants only for the offline CI
 * path — `verify-seo` clears `NEXT_PUBLIC_API_URL` and asserts the blog rows are
 * present. The published blog *pages* never use this fallback.
 */
export async function getSeoBlogPosts(): Promise<SeoBlogPost[]> {
    if (!apiBase()) {
        return BLOG_POSTS.map((post) => ({ slug: post.slug, createdAt: post.date }));
    }

    const payload = await fetchJson("/blog", BLOG_SITEMAP_REVALIDATE_SECONDS);
    const remote = (payload as { posts?: unknown } | null)?.posts;
    if (!Array.isArray(remote)) return [];

    return remote
        .filter(isBlogSummary)
        .map((post) => ({ slug: post.slug, createdAt: post.publishedAt ?? post.createdAt }));
}

/**
 * The catalogue as a whole, for the sitemap. Falls back **per collection**, so an
 * API that serves products but not combos still yields a useful sitemap rather
 * than none.
 */
export async function getSeoCatalog(): Promise<SeoCatalog> {
  // Offline/CI harness with no API configured: keep the deterministic fixture
  // so the sitemap verifier can exercise the builder.
  if (!apiBase()) {
    return {
      products: [...LOCAL_CATALOG_PRODUCTS],
      combos: [...LOCAL_CATALOG_COMBOS],
    };
  }

  const [productsPayload, combosPayload] = await Promise.all([
    fetchJson(`/products?limit=${CATALOG_PAGE_SIZE}`),
    fetchJson(`/combos?limit=${CATALOG_PAGE_SIZE}`),
  ]);

  const remoteProducts = (productsPayload as { products?: unknown } | null)?.products;
  const remoteCombos = (combosPayload as { combos?: unknown } | null)?.combos;

  const products = Array.isArray(remoteProducts) ? remoteProducts.filter(isProduct) : [];
  const combos = Array.isArray(remoteCombos) ? remoteCombos.filter(isProduct) : [];

  // Configured API: the published catalogue is the only source of truth. An
  // empty collection means an empty sitemap section — never bundled demo rows.
  return {
    products: dedupeBySlug(products.filter((product) => !isCombo(product))),
    combos: dedupeBySlug(combos.filter(isCombo)),
  };
}
