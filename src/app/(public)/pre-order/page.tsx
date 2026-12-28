import type { Metadata } from "next";
import { CalendarClock, PhoneCall, PackageCheck } from "lucide-react";
import { PreOrderForm } from "@/components/common/pre-order-form";
import { SITE_NAME } from "@/constants/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Pre-order",
  description: `Ask ${SITE_NAME} to reserve an upcoming or out-of-stock product for you. Send a pre-order request and our team will call you to confirm.`,
  path: "/pre-order",
});

const STEPS = [
  {
    icon: PackageCheck,
    title: "Tell us what you want",
    text: "A product that is coming soon, or one that sold out before you got it.",
  },
  {
    icon: PhoneCall,
    title: "We call to confirm",
    text: "Our team checks the next shipment and confirms price and delivery with you.",
  },
  {
    icon: CalendarClock,
    title: "Yours when it lands",
    text: "Your piece is kept aside from the shipment and delivered as soon as it arrives.",
  },
];

export default function PreOrderPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="overflow-hidden rounded-[8px] bg-[linear-gradient(160deg,#2a2f3a_0%,#15181e_55%,#0b0c10_100%)] px-5 py-7 text-white sm:px-7">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Pre-order</p>
        <h1 className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl">Reserve what&rsquo;s next.</h1>
        <p className="mt-3 max-w-md text-sm text-white/65">
          Looking for something that is not in stock yet? Send us the details and we will reserve it for you from the
          next shipment.
        </p>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.title} className="rounded-[8px] border border-[#ebebe9] bg-white p-4">
            <step.icon className="h-5 w-5 text-accent" aria-hidden="true" />
            <p className="mt-2.5 text-sm font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">{step.text}</p>
          </li>
        ))}
      </ul>

      <PreOrderForm />
    </div>
  );
}
