import Link from "next/link";
import { ArrowUpRight, Eye, KeyRound, ShieldCheck } from "lucide-react";
import { CubexoWarrantyStatus } from "@/components/cubexo/warranty-status";
import { CUBEXO_NAME, cubexoHref } from "@/constants/cubexo";
import { buildCubexoMetadata } from "@/lib/cubexo-metadata";

export const metadata = buildCubexoMetadata({
  title: "Check Warranty Status",
  description:
    "Verify a CUBEXO HITECH product warranty by serial number or registration reference plus the registered mobile number. Privacy-safe warranty status results.",
  path: "/check-warranty",
});

const PRIVACY_POINTS = [
  {
    icon: KeyRound,
    title: "Two-factor lookup",
    text: "A serial number or registration reference alone is not enough — the registered mobile number must also match.",
  },
  {
    icon: Eye,
    title: "Masked by default",
    text: "Results show only the masked serial number and warranty dates. Customer contact details and receipts stay private.",
  },
  {
    icon: ShieldCheck,
    title: "Authorized records only",
    text: "A warranty becomes visible only after a valid registration has been matched against authorized CUBEXO HITECH serial inventory.",
  },
];

export default function CubexoCheckWarrantyPage() {
  return (
    <div>
      <section className="cubexo-mesh relative isolate overflow-hidden border-b border-black/[0.06]">
        <div aria-hidden="true" className="cubexo-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="cubexo-rise text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">
            Warranty verification
          </p>
          <h1 className="cubexo-rise cubexo-rise-1 mt-4 max-w-3xl text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a] sm:text-[54px] lg:text-[64px]">
            Check your warranty status.
          </h1>
          <p className="cubexo-rise cubexo-rise-2 mt-5 max-w-2xl text-[15px] leading-7 text-black/55 sm:text-base sm:leading-8">
            Confirm whether a product carries an active, expired or pending {CUBEXO_NAME} warranty
            registration — without exposing private customer information.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.28fr_0.72fr] lg:gap-14">
        <div className="min-w-0">
          <CubexoWarrantyStatus />
        </div>

        <aside>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">Privacy by design</p>
          <div className="mt-6 space-y-3">
            {PRIVACY_POINTS.map((point) => (
              <div key={point.title} className="flex gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.05] text-black/55">
                  <point.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-[-0.01em] text-[#0a0a0a]">{point.title}</p>
                  <p className="mt-1 text-[12px] leading-5 text-black/50">{point.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-black/[0.08] bg-[#0a0a0a] p-5 text-white">
            <p className="text-sm font-semibold">Haven&apos;t registered yet?</p>
            <p className="mt-1.5 text-[12px] leading-5 text-white/55">
              Register an authorized product first, then return here to verify its warranty status.
            </p>
            <Link
              href={cubexoHref("/warranty")}
              className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
            >
              Register your product
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
