"use client";

import { Suspense, useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { ANALYTICS_CONSENT_KEY, GA_MEASUREMENT_ID, GA_SCRIPT_SRC } from "@/constants/analytics";
import { readAnalyticsConsent, type AnalyticsConsent } from "@/lib/analytics";

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

let lastReportedPath: string | null = null;

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname || readAnalyticsConsent() !== "granted") return;
    const query = searchParams?.toString() ?? "";
    const pagePath = query ? `${pathname}?${query}` : pathname;
    if (lastReportedPath === pagePath) return;

    let cancelled = false;
    let attempts = 0;
    let timer: number | undefined;

    const send = () => {
      if (cancelled) return;
      if (typeof window.gtag !== "function") {
        attempts += 1;
        if (attempts < 30) timer = window.setTimeout(send, 200);
        return;
      }
      if (lastReportedPath === pagePath) return;
      lastReportedPath = pagePath;
      window.gtag("event", "page_view", {
        page_path: pagePath,
        page_location: window.location.href,
      });
    };
    send();

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [pathname, searchParams]);

  return null;
}

/**
 * Consent-gated GA4 loader. No Google script is requested until the visitor has
 * explicitly granted analytics storage; the choice is stored locally and can
 * be reopened from Cookie settings in the footer.
 */
export function GoogleAnalytics() {
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const sync = () => {
      setConsent(readAnalyticsConsent());
      setRevision((value) => value + 1);
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("helix:analytics-preferences", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("helix:analytics-preferences", sync);
    };
  }, []);

  if (!GA_MEASUREMENT_ID || consent !== "granted") return null;

  return (
    <>
      <Script key={`ga4-gtag-${revision}`} id="ga4-gtag" src={GA_SCRIPT_SRC} strategy="afterInteractive" />
      <Script key={`ga4-init-${revision}`} id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.gtag('js',new Date());window.gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:false});window.dispatchEvent(new Event('${ANALYTICS_CONSENT_KEY}-ready'));`}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
