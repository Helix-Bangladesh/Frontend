"use client";

import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { AlertCircle, LoaderCircle, LockKeyhole, Search } from "lucide-react";
import { formatApiError } from "@/lib/api-errors";
import { isBotProtectionSatisfied } from "@/lib/turnstile";
import {
  checkCubexoWarranty,
  type CubexoWarrantyCheckResult,
} from "@/services/cubexo-warranty.service";

type IdentifierType = "serialNumber" | "registrationReference";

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

const STATUS_STYLES: Record<string, string> = {
  Active: "border-black bg-[#0a0a0a] text-white",
  Expired: "border-black/10 bg-black/[0.05] text-black/55",
  "Not Registered": "border-black/10 bg-black/[0.04] text-black/55",
  "Pending Verification": "border-amber-600/25 bg-amber-50 text-amber-900",
  "Under Review": "border-amber-600/25 bg-amber-50 text-amber-900",
  Revoked: "border-red-900/20 bg-red-50 text-red-900",
};

const HEADER_STATUS_STYLES: Record<string, string> = {
  Active: "border-white/30 bg-white text-[#0a0a0a]",
  Expired: "border-white/15 bg-white/10 text-white/70",
  "Pending Verification": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  "Under Review": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  Revoked: "border-red-300/30 bg-red-300/10 text-red-200",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${STATUS_STYLES[status] ?? "border-black/10 bg-black/[0.04] text-black/55"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}

export function CubexoWarrantyStatus() {
  const [identifierType, setIdentifierType] = useState<IdentifierType>("serialNumber");
  const [identifier, setIdentifier] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CubexoWarrantyCheckResult | null>(null);

  const switchType = (type: IdentifierType) => {
    setIdentifierType(type);
    setIdentifier("");
    setResult(null);
    setError(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setError(null);
    setResult(null);
    const trimmed = identifier.trim();
    if (!trimmed) {
      setError(identifierType === "serialNumber" ? "Enter the product serial number." : "Enter the warranty registration reference.");
      return;
    }
    if (!isBotProtectionSatisfied()) {
      setError("The security check is still running. Please try again in a moment.");
      return;
    }
    setLoading(true);
    try {
      const response = await checkCubexoWarranty({
        [identifierType]: trimmed,
        phoneNumber: phoneNumber.trim(),
      } as { serialNumber?: string; registrationReference?: string; phoneNumber: string });
      setResult(response);
    } catch (err) {
      const fallback = "We could not check this warranty right now. Please try again.";
      const noReply = isAxiosError(err) && !err.response;
      setError(noReply ? fallback : formatApiError(err, fallback));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={submit}
        className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_30px_90px_-55px_rgba(0,0,0,0.4)]"
      >
        <div className="border-b border-black/[0.07] px-6 py-7 sm:px-9 sm:py-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-black/40">
            Warranty verification
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#0a0a0a] sm:text-3xl">
            Check your warranty status.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-black/50">
            Search with the product serial number or your registration reference, then confirm the
            registered mobile number. The registered phone number is required before any warranty
            details are shown.
          </p>
        </div>

        <div className="space-y-6 px-6 py-7 sm:px-9 sm:py-9">
          {error ? (
            <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-900/15 bg-red-50 px-4 py-3.5 text-sm text-red-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="leading-6">{error}</p>
            </div>
          ) : null}

          <div>
            <p className="mb-2.5 text-[12px] font-semibold text-black/65">Search by</p>
            <div className="inline-flex rounded-full border border-black/10 bg-[#f7f7f5] p-1">
              {(
                [
                  ["serialNumber", "Serial number"],
                  ["registrationReference", "Registration reference"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => switchType(value)}
                  aria-pressed={identifierType === value}
                  className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-all ${
                    identifierType === value
                      ? "bg-[#0a0a0a] text-white shadow-sm"
                      : "text-black/50 hover:text-black"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-[1.15fr_0.85fr]">
            <div>
              <label htmlFor="warranty-identifier" className="mb-2 block text-[12px] font-semibold text-black/65">
                {identifierType === "serialNumber" ? "Product serial number" : "Warranty registration reference"}
                <span className="ml-0.5 text-black/35">*</span>
              </label>
              <input
                id="warranty-identifier"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                required
                maxLength={60}
                autoCapitalize={identifierType === "serialNumber" ? "characters" : "off"}
                spellCheck={false}
                autoComplete="off"
                placeholder={identifierType === "serialNumber" ? "Serial printed on the product or box" : "CBX-YYYYMMDD-XXXXXX"}
                className={`cubexo-field ${identifierType === "serialNumber" ? "uppercase placeholder:normal-case" : "uppercase placeholder:normal-case"}`}
              />
            </div>
            <div>
              <label htmlFor="warranty-phone" className="mb-2 block text-[12px] font-semibold text-black/65">
                Registered phone number<span className="ml-0.5 text-black/35">*</span>
              </label>
              <input
                id="warranty-phone"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                required
                type="tel"
                maxLength={16}
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                pattern="(?:\+?88)?01[3-9][0-9]{8}"
                title="Enter the mobile number used for the warranty registration"
                className="cubexo-field"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-md items-start gap-2 text-[11px] leading-5 text-black/40">
              <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              We only show the masked serial number and warranty dates. Email, full phone number,
              receipts and customer details are never exposed publicly.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-7 text-sm font-semibold text-white transition-all hover:bg-[#262626] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Search className="h-4 w-4" aria-hidden="true" />}
              {loading ? "Checking..." : "Check warranty"}
            </button>
          </div>
        </div>
      </form>

      {result ? (
        <section
          aria-live="polite"
          className="cubexo-rise overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_30px_90px_-55px_rgba(0,0,0,0.4)]"
        >
          {!result.found ? (
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:p-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-black/50">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <StatusBadge status="Not Registered" />
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a]">
                  No matching warranty registration found.
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-black/50">
                  We could not match those details to a CUBEXO HITECH warranty record. Check the
                  serial number or registration reference and the registered mobile number. If your
                  purchase is new, make sure the product has been registered first.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 border-b border-black/[0.07] bg-[#0a0a0a] px-6 py-7 text-white sm:flex-row sm:items-start sm:justify-between sm:px-9 sm:py-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
                    Warranty status
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                    {result.productName}
                  </h3>
                  {result.productModel ? (
                    <p className="mt-1 text-sm text-white/55">{result.productModel}</p>
                  ) : null}
                </div>
                <div className="shrink-0">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${HEADER_STATUS_STYLES[result.warrantyStatus] ?? HEADER_STATUS_STYLES.Expired}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                    {result.warrantyStatus}
                  </span>
                </div>
              </div>
              <div className="px-6 py-7 sm:px-9 sm:py-8">
                <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                  {(
                    [
                      ["Masked serial number", result.maskedSerialNumber],
                      ["Purchase date", formatDate(result.purchaseDate)],
                      ["Warranty start date", formatDate(result.warrantyStartDate)],
                      ["Warranty expiration date", formatDate(result.warrantyExpirationDate)],
                      ["Warranty duration", `${result.warrantyDurationMonths} ${result.warrantyDurationMonths === 1 ? "month" : "months"}`],
                      ["Warranty status", result.warrantyStatus],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="min-w-0 border-b border-black/[0.06] pb-4">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">{label}</dt>
                      <dd className="mt-1.5 break-words text-sm font-medium text-[#0a0a0a]">{value}</dd>
                    </div>
                  ))}
                </dl>
                {result.warrantyStatus === "Active" ? (
                  <p className="mt-6 rounded-2xl bg-black/[0.035] px-4 py-3.5 text-[12px] leading-5 text-black/55">
                    This product has an active CUBEXO HITECH warranty registration. Keep your proof
                    of purchase and registration reference for any future claim.
                  </p>
                ) : result.warrantyStatus === "Expired" ? (
                  <p className="mt-6 rounded-2xl bg-black/[0.035] px-4 py-3.5 text-[12px] leading-5 text-black/55">
                    The registered warranty period for this product has expired. Contact CUBEXO HITECH
                    support for any service options that may apply.
                  </p>
                ) : result.warrantyStatus === "Revoked" ? (
                  <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3.5 text-[12px] leading-5 text-red-900">
                    This registration has been revoked and is not currently eligible for warranty
                    service. Please contact CUBEXO HITECH for clarification.
                  </p>
                ) : (
                  <p className="mt-6 rounded-2xl bg-amber-50 px-4 py-3.5 text-[12px] leading-5 text-amber-900">
                    This registration needs further review by CUBEXO HITECH before its warranty
                    status is final.
                  </p>
                )}
              </div>
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}
