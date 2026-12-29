/**
 * Google Analytics 4 configuration.
 *
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID (for example G-XXXXXXXXXX) in the
 * storefront environment. With no ID configured every analytics helper is a
 * safe no-op and no Google script or consent banner is loaded.
 */
export const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim();

export const GA_SCRIPT_SRC = GA_MEASUREMENT_ID
  ? `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  : "";

export const ANALYTICS_CONSENT_KEY = "helix-analytics-consent";
export const ANALYTICS_PREFERENCES_EVENT = "helix:analytics-preferences";
