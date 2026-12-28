import Link from "next/link";
import { brandSlug } from "@/constants/brands";

/**
 * The electronics brands the Helix store is built to carry. Edit this list as the
 * catalogue grows — each logo links to that brand's page and loads the artwork
 * at `/public/brands/<slug>.svg`.
 */
export const STORE_BRANDS = [
  "Anker",
  "Xiaomi",
  "Baseus",
  "UGREEN",
  "Black Shark",
  "Plextone",
  "Jcally",
  "QKZ",
  "Piva",
  "Kinyo",
] as const;

/**
 * Logo strip between the hero and the category tiles, in the reference store's
 * white logo-card row. Logos rest as white/grey silhouettes and bloom into their
 * brand colours on hover or keyboard focus; the track loops slowly and pauses
 * while hovered, so the card under the cursor stays put to show its colour.
 */
export function BrandStrip() {
  const items = [...STORE_BRANDS, ...STORE_BRANDS];

  return (
    <section aria-label="Brands we carry" className="mx-auto w-full max-w-[1440px]">
      <div className="brand-marquee">
        <ul className="brand-marquee-track">
          {items.map((brand, index) => {
            const duplicate = index >= STORE_BRANDS.length;
            const slug = brandSlug(brand);

            return (
              <li key={`${slug}-${index}`} className="shrink-0 pr-2.5 sm:pr-3">
                <Link
                  href={`/brands/${slug}`}
                  aria-label={brand}
                  aria-hidden={duplicate ? true : undefined}
                  tabIndex={duplicate ? -1 : undefined}
                  className="brand-logo-card group flex h-[58px] w-[132px] items-center justify-center rounded-[8px] border border-[#ebebe9] bg-white px-4 transition-colors duration-300 hover:border-[#d6d6d2] sm:h-[68px] sm:w-[164px] sm:px-5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/brands/${slug}.svg`}
                    alt=""
                    draggable={false}
                    className="brand-logo h-[24px] w-auto max-w-full select-none object-contain sm:h-[28px]"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
