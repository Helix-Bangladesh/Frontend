import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import { Section } from "@/components/home/section";

/** Homepage strip that leads to the Pre-order form. */
export function PreOrderBanner() {
  return (
    <Section className="pt-2 sm:pt-4">
      <div className="relative overflow-hidden rounded-[8px] bg-[linear-gradient(160deg,#2a2f3a_0%,#15181e_55%,#0b0c10_100%)] px-5 py-7 text-white sm:px-9 sm:py-9">
        <CalendarClock
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-white/[0.06] sm:h-56 sm:w-56"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Pre-order</p>
            <h2 className="mt-2 text-xl font-semibold leading-tight sm:text-2xl">Want something before it lands?</h2>
            <p className="mt-2 max-w-lg text-sm text-white/60">
              Tell us the product and we will reserve it from the next shipment — we call you to confirm.
            </p>
          </div>
          <Link
            href="/pre-order"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-dark"
          >
            Place a pre-order
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
