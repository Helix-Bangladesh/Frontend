import Link from "next/link";
import { ArrowUpRight, FileText, Info } from "lucide-react";
import {
  CUBEXO_CONTACT,
  CUBEXO_DEFAULT_WARRANTY_MONTHS,
  CUBEXO_NAME,
  CUBEXO_POLICY_SECTIONS,
  cubexoHref,
} from "@/constants/cubexo";
import { buildCubexoMetadata } from "@/lib/cubexo-metadata";

export const metadata = buildCubexoMetadata({
  title: "Warranty Policy",
  description:
    "CUBEXO HITECH warranty policy information: default warranty duration, coverage topics, exclusions, proof of purchase and claim procedure. Placeholder policy pending company approval.",
  path: "/warranty-policy",
});

export default function CubexoWarrantyPolicyPage() {
  const hasContact = Boolean(CUBEXO_CONTACT.email || CUBEXO_CONTACT.phone || CUBEXO_CONTACT.address);

  return (
    <div>
      <section className="cubexo-mesh relative isolate overflow-hidden border-b border-black/[0.06]">
        <div aria-hidden="true" className="cubexo-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="cubexo-rise text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">
            {CUBEXO_NAME} · Warranty terms
          </p>
          <h1 className="cubexo-rise cubexo-rise-1 mt-4 max-w-3xl text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0a0a0a] sm:text-[54px] lg:text-[64px]">
            Warranty policy.
          </h1>
          <p className="cubexo-rise cubexo-rise-2 mt-5 max-w-2xl text-[15px] leading-7 text-black/55 sm:text-base sm:leading-8">
            A clear overview of the CUBEXO HITECH warranty framework. The default registration
            period is {CUBEXO_DEFAULT_WARRANTY_MONTHS} months from purchase, with individual
            product durations configurable in the warranty system.
          </p>
          <div className="cubexo-rise cubexo-rise-3 mt-7 flex max-w-2xl items-start gap-3 rounded-2xl border border-amber-700/15 bg-amber-50/80 px-4 py-3.5 text-amber-950 backdrop-blur">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="text-[12px] leading-5">
              <span className="font-semibold">Editable placeholder policy.</span> Final CUBEXO HITECH
              warranty terms are pending company approval. Sections below describe the intended
              topics and are not final legal commitments.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-black/40">On this page</p>
          <nav aria-label="Warranty policy sections" className="mt-4">
            <ol className="space-y-1">
              {CUBEXO_POLICY_SECTIONS.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex items-start gap-3 rounded-xl px-3 py-2 text-[12px] leading-5 text-black/50 no-underline transition-colors hover:bg-black/[0.04] hover:text-black"
                  >
                    <span className="w-5 shrink-0 text-[10px] font-semibold tabular-nums tracking-[0.08em] text-black/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <Link
            href={`${cubexoHref("/")}#contact`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a0a0a] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
          >
            Contact warranty support
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </aside>

        <article className="min-w-0 rounded-3xl border border-black/[0.08] bg-white px-6 py-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.35)] sm:px-10 sm:py-10">
          <div className="flex items-center gap-3 border-b border-black/[0.07] pb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.05] text-black/55">
              <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#0a0a0a]">Official Warranty Service by {CUBEXO_NAME}</p>
              <p className="mt-0.5 text-[11px] text-black/40">Policy status: placeholder pending approval</p>
            </div>
          </div>

          <div className="divide-y divide-black/[0.07]">
            {CUBEXO_POLICY_SECTIONS.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 py-7 first:pt-8 last:pb-0">
                <div className="flex items-baseline gap-3">
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.1em] text-black/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-semibold tracking-[-0.025em] text-[#0a0a0a] sm:text-[22px]">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-3 space-y-3 pl-7 text-[14.5px] leading-7 text-black/60">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-black/[0.08] bg-[#fafaf9] p-5">
            <p className="text-sm font-semibold text-[#0a0a0a]">Need help with a claim?</p>
            <p className="mt-1.5 text-[12px] leading-5 text-black/50">
              {hasContact
                ? "Use the contact details on the CUBEXO HITECH company page to reach official warranty support."
                : "Official CUBEXO HITECH support contact details are not published yet. They will appear on the company page once confirmed."}
            </p>
            <Link
              href={`${cubexoHref("/")}#contact`}
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0a0a0a] underline decoration-black/20 underline-offset-4 hover:decoration-black"
            >
              View contact section
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
