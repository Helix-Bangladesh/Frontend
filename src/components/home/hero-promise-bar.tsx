"use client";

import { useState } from "react";
import { WARRANTY_MONTHS } from "@/constants/site";
import { useHomePromiseBar } from "@/hooks/use-home-promise-bar";
import { isRenderableImageSrc } from "@/lib/safe-image-src";

const PROMISES = [
  "24/7 Support",
  "100% Original",
  `${WARRANTY_MONTHS} Months Warranty`,
  "Cash on Delivery",
];

export function HeroPromiseBar() {
  const { data } = useHomePromiseBar();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const uploadedDesktop = data?.enabled && isRenderableImageSrc(data.imageUrl)
    ? data.imageUrl.trim()
    : null;
  const uploadedMobile = data?.enabled && isRenderableImageSrc(data.mobileImageUrl)
    ? data.mobileImageUrl.trim()
    : uploadedDesktop;
  const desktopSrc = uploadedDesktop && uploadedDesktop !== failedSrc ? uploadedDesktop : null;
  const mobileSrc = uploadedMobile && uploadedMobile !== failedSrc ? uploadedMobile : desktopSrc;
  const hasDedicatedMobileArt = Boolean(mobileSrc && desktopSrc && mobileSrc !== desktopSrc);

  if (desktopSrc) {
    return (
      <section
        aria-label="Offers and promises"
        className={`hero-promise-upload${hasDedicatedMobileArt ? " hero-promise-upload--art-directed" : ""}`}
      >
        <picture>
          {hasDedicatedMobileArt ? (
            <source media="(max-width: 1023px)" srcSet={mobileSrc ?? undefined} />
          ) : null}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={desktopSrc}
            alt={data?.altText?.trim() || "Helix offers and promises"}
            onError={() => setFailedSrc(desktopSrc)}
          />
        </picture>
      </section>
    );
  }

  return (
    <section aria-label="Our promises" className="hero-promise-bar">
      <ul className="hero-promise-list">
        {PROMISES.map((promise) => (
          <li key={promise} className="hero-promise-item">
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
}
