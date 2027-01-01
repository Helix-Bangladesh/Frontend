import Link from "next/link";
import { ViewAllLink } from "@/components/home/view-all-link";
import { brandSlug } from "@/constants/brands";

/**
 * The brands shown in the home logo strip, in display order. Each logo links
 * to its brand page and loads the optimised artwork in `/public/brands/<file>`.
 * Wordmarks and square marks are sized separately so they stay optically even
 * inside the same white card.
 */
export const STORE_BRANDS = [
  "OnePlus",
  "Plextone",
  "SIO",
  "Anker",
  "Toocki",
  "ABEEL",
  "Xiaomi",
  "Baseus",
  "realme",
  "UGREEN",
  "Essager",
] as const;

type LogoSize = "wordmark" | "stacked" | "badge-lg" | "badge" | "tile";

const BRAND_LOGOS: Record<string, { file: string; size: LogoSize }> = {
  oneplus: { file: "oneplus.svg", size: "wordmark" },
  sio: { file: "sio.webp", size: "wordmark" },
  toocki: { file: "toocki.webp", size: "wordmark" },
  xiaomi: { file: "xiaomi.svg", size: "badge" },
  realme: { file: "realme.webp", size: "tile" },
  essager: { file: "essager.jpeg", size: "tile" },
  plextone: { file: "Plextone.webp", size: "wordmark" },
  anker: { file: "anker.webp", size: "wordmark" },
  baseus: { file: "baseus.png", size: "tile" },
  ugreen: { file: "ugreen.png", size: "wordmark" },
  abeel: { file: "abeel.svg", size: "stacked" },
};

/**
 * Full-colour brand logo cards in the MotionView style: two across on phones,
 * three on tablets and six on desktop, moving continuously on one shared track.
 * The second copy is hidden from assistive tech and produces the seamless loop.
 */
export function BrandStrip() {
  const items = [...STORE_BRANDS, ...STORE_BRANDS];

  return (
    <section aria-label="Brands we carry" className="brand-strip">
      <div className="brand-marquee">
        <ul className="brand-marquee-track">
          {items.map((brand, index) => {
            const duplicate = index >= STORE_BRANDS.length;
            const slug = brandSlug(brand);
            const logo = BRAND_LOGOS[slug];
            if (!logo) return null;

            return (
              <li key={`${slug}-${index}`} className="brand-marquee-item">
                <Link
                  href={`/brands/${slug}`}
                  aria-label={brand}
                  aria-hidden={duplicate ? true : undefined}
                  tabIndex={duplicate ? -1 : undefined}
                  className="brand-logo-card"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/brands/${logo.file}`}
                    alt=""
                    draggable={false}
                    className={`brand-logo brand-logo--${logo.size}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="-mt-1.5 flex justify-center pb-1.5 md:hidden">
        <ViewAllLink href="/brands" label="View all brands" />
      </div>
    </section>
  );
}
