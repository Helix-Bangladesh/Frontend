"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cubexoHref } from "@/constants/cubexo";
import type { CubexoRegistrationConfirmation } from "@/services/cubexo-warranty.service";

const formatDate = (value: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export function RegistrationSuccess({
  confirmation,
  onReset,
}: {
  confirmation: CubexoRegistrationConfirmation;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(confirmation.registrationReference);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable; the reference stays visible above.
    }
  };

  const rows: Array<[string, string]> = [
    ["Customer name", confirmation.customerName],
    ["Product name", confirmation.productName],
    ["Product model", confirmation.productModel || "—"],
    ["Serial number", confirmation.serialNumber],
    ["Purchase date", formatDate(confirmation.purchaseDate)],
    ["Warranty start date", formatDate(confirmation.warrantyStartDate)],
    ["Warranty expiration date", formatDate(confirmation.warrantyExpirationDate)],
    [
      "Warranty duration",
      `${confirmation.warrantyDurationMonths} ${confirmation.warrantyDurationMonths === 1 ? "month" : "months"}`,
    ],
    ["Warranty status", confirmation.registrationStatus],
  ];

  return (
    <section
      aria-live="polite"
      className="cubexo-rise overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_30px_90px_-55px_rgba(0,0,0,0.4)]"
    >
      <div className="border-b border-black/[0.07] bg-[#0a0a0a] px-6 py-8 text-white sm:px-9 sm:py-10">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a0a0a]">
          <Check className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
        </span>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
          Registration confirmed
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Your product is registered with CUBEXO HITECH.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
          Please keep your registration reference for future warranty services. Keep your proof of
          purchase as well — it may be requested when a claim is reviewed.
        </p>
      </div>

      <div className="px-6 py-7 sm:px-9 sm:py-8">
        <div className="rounded-2xl border border-black/[0.08] bg-[#fafaf9] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-black/40">
              Registration reference
            </p>
            <p className="mt-1.5 break-all text-xl font-semibold tracking-[0.04em] text-[#0a0a0a] sm:text-2xl">
              {confirmation.registrationReference}
            </p>
          </div>
          <button
            type="button"
            onClick={copyReference}
            className="mt-4 inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-[#0a0a0a] transition-colors hover:border-black/30 sm:mt-0"
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? "Copied" : "Copy reference"}
          </button>
        </div>

        <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="min-w-0 border-b border-black/[0.06] pb-4">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">{label}</dt>
              <dd className="mt-1.5 break-words text-sm font-medium text-[#0a0a0a]">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-xs leading-5 text-black/45">
          Invoice or receipt attached: <span className="font-medium text-black/65">{confirmation.invoiceAttached ? "Yes — stored privately for authorized warranty review." : "Not attached"}</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#0a0a0a] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
          >
            Register another product
          </button>
          <a
            href={cubexoHref("/check-warranty")}
            className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0a0a0a] no-underline transition-colors hover:border-black/30"
          >
            Check warranty status
          </a>
        </div>
      </div>
    </section>
  );
}
