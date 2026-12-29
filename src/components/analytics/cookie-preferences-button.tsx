"use client";

import { GA_MEASUREMENT_ID } from "@/constants/analytics";
import { openAnalyticsPreferences } from "@/lib/analytics";

export function CookiePreferencesButton() {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <button
      type="button"
      onClick={openAnalyticsPreferences}
      className="text-left text-white/45 transition-colors hover:text-white"
    >
      Cookie settings
    </button>
  );
}
