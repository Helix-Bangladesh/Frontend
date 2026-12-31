/**
 * The editorial picks in the homepage "Your New Favourite!" rail.
 *
 * PLACEHOLDERS: the clips, product pictures, prices and review figures are demo
 * merchandising data. Replace them with real product records before launch. A
 * clip lives in `public/videos/top-picks/` as a portrait 4:5 MP4; a pick with no
 * clip (or whose clip fails) keeps its picture or `art` drawing in the same
 * media frame. `thumbnail` is the small product square overlapping the media.
 */
export type TopPick = {
  /** Short product name printed under the media. */
  name: string;
  href: string;
  /** Portrait lifestyle clip, e.g. "/videos/top-picks/cable.mp4". */
  video?: string;
  /** Still shown when there is no clip. */
  mediaImage?: string;
  /** Product picture for the overlapping thumbnail; falls back to `art`. */
  thumbnail?: string;
  /** Bundled drawing behind a clip while it loads, or when no picture exists. */
  art: string;
  /** Tailwind gradient behind the drawing. */
  tone: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
};

export const TOP_PICKS: TopPick[] = [
  {
    name: "Power Bank 20K",
    href: "/shop?category=power-banks",
    video: "/videos/top-picks/power-bank.mp4",
    art: "power-bank",
    tone: "from-[#2a2f3a] to-[#0b0c10]",
    price: 2990,
    compareAtPrice: 3999,
    rating: 4.3,
    reviewCount: 128,
  },
  {
    name: "Car Charger",
    href: "/shop?category=car-chargers",
    video: "/videos/top-picks/car-charger.mp4",
    thumbnail: "/products/toocki-test/23.webp",
    art: "car-charger",
    tone: "from-[#ecece9] to-[#c4c4be]",
    price: 2300,
    compareAtPrice: 3200,
    rating: 4.4,
    reviewCount: 96,
  },
  {
    name: "Wireless Pad",
    href: "/shop?category=wireless-chargers",
    video: "/videos/top-picks/wireless-charger.mp4",
    art: "wireless-charger",
    tone: "from-[#f9c9cb] to-[#b90f15]",
    price: 1990,
    compareAtPrice: 2490,
    rating: 4.2,
    reviewCount: 74,
  },
  {
    name: "Braided Cable",
    href: "/shop?category=cables",
    video: "/videos/top-picks/cable.mp4",
    thumbnail: "/products/toocki-test/05.webp",
    art: "cable",
    tone: "from-[#f4f4f2] to-[#d2d2cd]",
    price: 610,
    compareAtPrice: 850,
    rating: 4.4,
    reviewCount: 186,
  },
  {
    name: "Charging Hub",
    href: "/shop?category=chargers",
    mediaImage: "/products/toocki-test/21.webp",
    thumbnail: "/products/toocki-test/21.webp",
    art: "charger",
    tone: "from-[#eaf1fb] via-[#f3f4f6] to-[#ffe8e6]",
    price: 1840,
    compareAtPrice: 2550,
    rating: 4.3,
    reviewCount: 92,
  },
];
