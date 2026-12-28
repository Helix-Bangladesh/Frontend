/**
 * Bundled fallback categories, in homepage display order. The live list is
 * managed from the admin Categories page (GET /categories); this is what the
 * storefront falls back to when the API is unreachable.
 * `art` is a generic, unbranded drawing in `public/art` until real photos arrive.
 */
export const TOOCKI_CATEGORIES = [
  { slug: "cables", label: "Cables", single: "Charging Cable", art: "cable" },
  { slug: "accessories", label: "Accessories", single: "Accessory", art: "accessories" },
  { slug: "chargers", label: "Chargers", single: "Wall Charger", art: "charger" },
  { slug: "car-chargers", label: "Car Chargers", single: "Car Charger", art: "car-charger" },
  { slug: "power-banks", label: "Power Banks", single: "Power Bank", art: "power-bank" },
  { slug: "wireless-chargers", label: "Wireless Chargers", single: "Wireless Charger", art: "wireless-charger" },
  { slug: "earphones", label: "Earphones & Headphones", single: "Earphones", art: "earphones" },
  { slug: "speakers", label: "Speakers", single: "Speaker", art: "speaker" },
  { slug: "smart-watches", label: "Smart Watches", single: "Smart Watch", art: "smartwatch" },
  { slug: "cooling-fans", label: "Cooling & Fans", single: "Portable Fan", art: "fan" },
  { slug: "power-stations", label: "Power Stations", single: "Power Station", art: "power-station" },
  { slug: "mobile-holders", label: "Mobile Holders", single: "Mobile Holder", art: "holder" },
  { slug: "gaming-gear", label: "Gaming Gear", single: "Gaming Accessory", art: "gamepad" },
  { slug: "smart-gadgets", label: "Smart Gadgets", single: "Smart Gadget", art: "smart-gadget" },
  { slug: "storage-memory", label: "Storage & Memory", single: "Memory Card", art: "memory" },
  { slug: "home-appliances", label: "Home Appliances", single: "Home Appliance", art: "appliance" },
] as const;

export const categoryHref = (slug: string) => `/shop?category=${slug}`;
