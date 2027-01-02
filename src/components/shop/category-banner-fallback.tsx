import { SITE_TAGLINE } from "@/constants/site";

/** Short banner lines used until the admin uploads a picture for the category. */
const TAGLINE_BY_SLUG: Record<string, string> = {
  cables: "Power, without the tangle.",
  accessories: "The details that make a difference.",
  chargers: "Fast, safe power. Every day.",
  "car-chargers": "Stay charged on every drive.",
  "power-banks": "Backup power, wherever you go.",
  "wireless-chargers": "Just set it down. Power follows.",
  earphones: "Sound that moves with you.",
  speakers: "Big sound. Anywhere.",
  "smart-watches": "Your day, right on your wrist.",
  "cooling-fans": "Cool comfort, wherever you are.",
  "power-stations": "Power for off the grid.",
  "mobile-holders": "Hands-free, wherever the road leads.",
  "gaming-gear": "Play longer. React faster.",
  "smart-gadgets": "Clever upgrades for every day.",
  "storage-memory": "Room for every memory.",
  "home-appliances": "Smart comfort for everyday living.",
};

const DEFAULT_TAGLINE = `${SITE_TAGLINE}.`;

/**
 * Helix artwork shown when a category has no uploaded banner. It keeps the
 * same wide, rounded strip as an uploaded banner so the page header never
 * collapses or jumps to a different shape.
 */
export function CategoryBannerFallback({ slug, title, art }: { slug: string; title: string; art?: string }) {
  const tagline = TAGLINE_BY_SLUG[slug] ?? DEFAULT_TAGLINE;
  const artSrc = `/art/${art || "category-default"}.svg`;

  return (
    <div
      data-category-fallback-banner
      role="img"
      aria-label={`${title}: ${tagline}`}
      className="relative aspect-[1440/278] min-h-[64px] w-full overflow-hidden rounded-[8px] bg-[linear-gradient(110deg,#fff8f6_0%,#fff0ee_34%,#ffe2e2_68%,#ffd0d2_100%)] ring-1 ring-inset ring-ink/[0.06] sm:min-h-0"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[7%] top-1/2 aspect-square w-[52%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.32)_55%,rgba(255,255,255,0)_74%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 aspect-square w-[28%] -translate-y-1/2 rounded-full border border-white/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] top-1/2 aspect-square w-[36%] -translate-y-1/2 rounded-full border border-white/40"
      />

      <div className="relative z-10 flex h-full max-w-[72%] flex-col justify-center pl-[18px] sm:max-w-[68%] sm:pl-8 lg:pl-12 xl:pl-16">
        <p className="flex items-center gap-1.5 text-[9px] font-[700] uppercase leading-none tracking-[0.26em] text-accent sm:gap-2 sm:text-[10px] lg:text-[12px]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2" />
          Helix
        </p>
        <p className="mt-1.5 text-balance text-[17px] font-[700] leading-[1.08] tracking-[-0.03em] text-ink min-[420px]:text-[19px] sm:mt-2 sm:text-[30px] md:text-[34px] lg:mt-3 lg:text-[42px] xl:text-[46px]">
          {tagline}
        </p>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={artSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[1%] top-1/2 h-[114%] w-auto max-w-none -translate-y-[46%]"
      />
    </div>
  );
}
