import { ANALYTICS_CONSENT_KEY, ANALYTICS_PREFERENCES_EVENT, GA_MEASUREMENT_ID } from "@/constants/analytics";
import type { CartItem, Product } from "@/types/product";
import type { Order, OrderItem } from "@/types/order";

export type AnalyticsConsent = "granted" | "denied";
type GtagFn = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  gtag?: GtagFn;
  dataLayer?: unknown[];
};

function analyticsWindow(): AnalyticsWindow | null {
  return typeof window === "undefined" ? null : (window as AnalyticsWindow);
}

export function readAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(value: AnalyticsConsent): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice applies for this page view only.
  }
  const w = analyticsWindow();
  if (typeof w?.gtag === "function") {
    w.gtag("consent", "update", {
      analytics_storage: value,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT));
}

export function openAnalyticsPreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT));
}

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (!GA_MEASUREMENT_ID || readAnalyticsConsent() !== "granted") return;
  const w = analyticsWindow();
  if (typeof w?.gtag !== "function") return;
  w.gtag("event", name, params);
}

function productItem(product: Product, quantity = 1) {
  return {
    item_id: product.id || product.slug,
    item_name: product.name,
    item_type: product.itemType ?? (product.category === "combo" ? "combo" : "product"),
    item_brand: product.brand,
    item_category: product.category,
    price: product.price,
    quantity,
  };
}

export function trackViewItem(product: Product): void {
  trackEvent("view_item", {
    currency: "BDT",
    value: product.price,
    items: [productItem(product)],
  });
}

export function trackAddToCart(product: Product, quantity: number): void {
  if (quantity <= 0) return;
  trackEvent("add_to_cart", {
    currency: "BDT",
    value: product.price * quantity,
    items: [productItem(product, quantity)],
  });
}

export function trackBeginCheckout(items: CartItem[]): void {
  if (items.length === 0) return;
  const value = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  trackEvent("begin_checkout", {
    currency: "BDT",
    value,
    coupon: undefined,
    items: items.map((item) => productItem(item.product, item.quantity)),
  });
}

function orderItem(item: OrderItem) {
  return {
    item_id: item.productId ?? item.comboId ?? item.sourceId,
    item_name: item.title,
    item_type: item.itemType,
    price: item.price,
    quantity: item.quantity,
  };
}

export function trackPurchase(order: Order): void {
  if (readAnalyticsConsent() !== "granted") return;
  const orderKey = order.id || order.orderNumber;
  if (!orderKey) return;

  try {
    const seen = new Set<string>(JSON.parse(window.sessionStorage.getItem("helix-ga-purchases") ?? "[]") as string[]);
    if (seen.has(orderKey)) return;
    seen.add(orderKey);
    window.sessionStorage.setItem("helix-ga-purchases", JSON.stringify([...seen].slice(-25)));
  } catch {
    // Storage blocked: proceed without cross-attempt deduplication.
  }

  trackEvent("purchase", {
    transaction_id: order.orderNumber || order.id,
    currency: "BDT",
    value: order.totalAmount,
    shipping: order.shippingFee,
    tax: 0,
    coupon: order.coupon?.code,
    items: order.items.map(orderItem),
  });
}
