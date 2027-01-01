"use client";

import { useEffect, useState } from "react";
import { HelixMark } from "@/components/layout/helix-logo";
import { cn } from "@/lib/utils";

/** Keep the splash visible briefly even on an instant load, so it reads as a brand moment rather than a flicker. */
const MIN_VISIBLE_MS = 550;
const FADE_OUT_MS = 420;
/** Never leave the page behind the splash if a slow asset stalls the window load event. */
const MAX_WAIT_FOR_LOAD_MS = 1800;

type LoaderPhase = "visible" | "leaving" | "hidden";

/** Full-screen brand splash shown while the storefront boots. */
export function SiteLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("visible");

  useEffect(() => {
    const startedAt = performance.now();
    let scheduled = false;
    let leaveTimer: number | undefined;
    let failsafeTimer: number | undefined;

    const scheduleLeave = () => {
      if (scheduled) return;
      scheduled = true;
      window.removeEventListener("load", scheduleLeave);
      if (failsafeTimer) window.clearTimeout(failsafeTimer);
      const remaining = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));
      leaveTimer = window.setTimeout(() => setPhase("leaving"), remaining);
    };

    if (document.readyState === "complete") {
      scheduleLeave();
    } else {
      window.addEventListener("load", scheduleLeave, { once: true });
      failsafeTimer = window.setTimeout(scheduleLeave, MAX_WAIT_FOR_LOAD_MS);
    }

    return () => {
      window.removeEventListener("load", scheduleLeave);
      if (leaveTimer) window.clearTimeout(leaveTimer);
      if (failsafeTimer) window.clearTimeout(failsafeTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => setPhase("hidden"), FADE_OUT_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "hidden") return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [phase]);

  if (phase === "hidden") return null;

  return (
    <>
      <div
        data-site-loader
        aria-hidden="true"
        className={cn(
          "site-loader fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-[420ms] ease-out motion-reduce:transition-none",
          phase === "leaving" && "pointer-events-none opacity-0",
        )}
      >
        <HelixMark
          monochrome
          className="site-loader-mark h-32 w-32 text-[#e1e3e5] sm:h-40 sm:w-40"
        />
      </div>
      <noscript>
        <style>{`.site-loader{display:none!important}`}</style>
      </noscript>
    </>
  );
}
