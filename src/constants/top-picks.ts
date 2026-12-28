/**
 * The four cards in "Toocki's Top Picks" on the homepage, like Ambrane's: a short
 * silent looping video, a bold headline and the product name underneath.
 *
 * PLACEHOLDERS: replace the headline, name and link with real products. To add a
 * video, put an .mp4 (portrait, 4:5, under about 3 MB, no sound needed) in
 * `public/videos/top-picks/` and write its path in `video`; or use an ImageKit
 * link. Until the file exists the card shows the drawing in `art`.
 */
export type TopPick = {
  headline: string;
  name: string;
  href: string;
  /** e.g. "/videos/top-picks/power-bank.mp4". */
  video?: string;
  /** Still picture shown before the video loads, and when it cannot play. */
  poster?: string;
  art: string;
  tone: string;
};

export const TOP_PICKS: TopPick[] = [
  { headline: "20000mAh Power Bank", name: "Toocki Power Bank", href: "/shop?category=power-banks", video: "/videos/top-picks/power-bank.mp4", art: "power-bank", tone: "from-[#2a2f3a] to-[#0b0c10]" },
  { headline: "30W Car Charger", name: "Toocki Car Charger", href: "/shop?category=car-chargers", video: "/videos/top-picks/car-charger.mp4", art: "car-charger", tone: "from-[#ecece9] to-[#c4c4be]" },
  { headline: "15W Wireless Charger", name: "Toocki Wireless Pad", href: "/shop?category=wireless-chargers", video: "/videos/top-picks/wireless-charger.mp4", art: "wireless-charger", tone: "from-[#f9c9cb] to-[#b90f15]" },
  { headline: "100W Braided Cable", name: "Toocki USB-C Cable", href: "/shop?category=cables", video: "/videos/top-picks/cable.mp4", art: "cable", tone: "from-[#f4f4f2] to-[#d2d2cd]" },
];
