import { BadgeCheck, Clock3, FileText, ShieldCheck } from "lucide-react";
import { CubexoWarrantyForm } from "@/components/cubexo/warranty-form";
import { CUBEXO_DEFAULT_WARRANTY_MONTHS, CUBEXO_NAME } from "@/constants/cubexo";
import { buildCubexoMetadata } from "@/lib/cubexo-metadata";

export const metadata = buildCubexoMetadata({
  title: "Register Product Warranty",
  description:
    "Register your CUBEXO HITECH product warranty using an authorized serial number and purchase details. Check eligibility and receive your warranty registration reference.",
  path: "/warranty",
});

const STEPS = [
  {
    icon: FileText,
    title: "Share your purchase details",
    text: "Enter your contact information, product and purchase date from the invoice or receipt.",
  },
  {
    icon: BadgeCheck,
    title: "We verify the serial",
    text: "The serial number must exist in CUBEXO HITECH authorized inventory and must not be registered already.",
  },
  {
    icon: ShieldCheck,
    title: "Receive your warranty record",
    text: "Once verified, you get a unique registration reference with the warranty start and expiration dates.",
  },
];

export default function CubexoWarrantyRegistrationPage() {
  return (
    <div>
      <section className="cubexo-mesh relative isolate overflow-hidden border-b border-black/[0.06]">
        <div aria-hidden="true" className="cubexo-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="cubexo-rise text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">
            Official Warranty Service by {CUBEXO_NAME}
          </p>
          <h1 className="cubexo-rise cubexo-rise-1 mt-4 max-w-3xl text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a] sm:text-[54px] lg:text-[64px]">
            Register your product warranty.
          </h1>
          <p className="cubexo-rise cubexo-rise-2 mt-5 max-w-2xl text-[15px] leading-7 text-black/55 sm:text-base sm:leading-8">
            Product registration links your purchase to an authorized serial number. Default
            warranty duration is {CUBEXO_DEFAULT_WARRANTY_MONTHS} months from the purchase date,
            unless the individual product is configured with a different period.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">How it works</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-3xl">
            Simple, verified, recorded.
          </h2>
          <ol className="mt-7 space-y-6">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black/60">
                  <step.icon className="h-[17px] w-[17px]" aria-hidden="true" />
                </span>
                <div className="pt-0.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/30">
                    Step {index + 1}
                  </p>
                  <p className="mt-1 text-sm font-semibold tracking-[-0.01em] text-[#0a0a0a]">{step.title}</p>
                  <p className="mt-1.5 text-[13px] leading-6 text-black/50">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-black/[0.08] bg-white p-4">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-black/45" aria-hidden="true" />
            <p className="text-[12px] leading-5 text-black/50">
              Registering your product does not extend or replace the requirement to keep your
              original proof of purchase.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          <CubexoWarrantyForm />
        </div>
      </section>
    </div>
  );
}
