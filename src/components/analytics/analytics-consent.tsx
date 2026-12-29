"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GA_MEASUREMENT_ID } from "@/constants/analytics";
import { readAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

export function AnalyticsConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const sync = () => setOpen(readAnalyticsConsent() === null);
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("helix:analytics-preferences", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("helix:analytics-preferences", sync);
    };
  }, []);

  if (!GA_MEASUREMENT_ID || !open) return null;

  const choose = (value: "granted" | "denied") => {
    setAnalyticsConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics cookie preferences"
      className="fixed inset-x-3 bottom-[calc(112px+env(safe-area-inset-bottom))] z-[75] mx-auto max-w-2xl rounded-3xl border border-white/70 bg-white/95 p-4 shadow-[0_18px_50px_rgba(15,17,22,0.2)] backdrop-blur-xl md:bottom-5 md:flex md:items-center md:gap-4 md:p-5"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">Help us improve Helix</p>
        <p className="mt-1 text-xs leading-5 text-ink-soft sm:text-sm">
          With your permission we use Google Analytics to understand which products and pages are useful.
          Essential checkout and security cookies always stay on.{" "}
          <Link href="/privacy" className="font-medium text-accent underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
      </div>
      <div className="mt-3 flex gap-2 md:mt-0 md:shrink-0">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="h-10 flex-1 rounded-full border border-ink/10 bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-warm md:flex-none"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="h-10 flex-1 rounded-full bg-ink px-4 text-xs font-semibold text-white transition-transform active:scale-95 md:flex-none"
        >
          Accept analytics
        </button>
      </div>
    </div>
  );
}
